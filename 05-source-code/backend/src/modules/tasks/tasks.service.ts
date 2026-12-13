// Implements: US-013, US-014, US-015, US-016, US-017, US-023 (task assigned email), BRL-017, BRL-024…BRL-030
// | API-032…API-042
import { Injectable } from '@nestjs/common';
import { Prisma, project, task_status } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { ApiError, conflict, forbidden, notFound } from '../../common/errors';
import { msg } from '../../common/messages';
import { orderBy, paging, numOrNull } from '../../common/paging';
import { dateOnly, iso, todayIso } from '../../common/time';
import { AccessService, EDITABLE } from '../core/access.service';
import { NotificationsService } from '../core/notifications.service';
import { MyTaskQuery, TaskInput, TaskListQuery } from './tasks.dto';

const inc = { project: true, user_task_assignee_idTouser: true, milestone: true, time_entry: { select: { hours: true } }, _count: { select: { time_entry: true, task_comment: true } } } as const;
type Row = Prisma.taskGetPayload<{ include: typeof inc }>;
const ALL: task_status[] = ['TO_DO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];
const LABEL: Record<task_status, string> = { TO_DO: 'To Do', IN_PROGRESS: 'In Progress', IN_REVIEW: 'In Review', DONE: 'Done' };
const PRIORITY: Record<string, string> = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High', URGENT: 'Urgent' };

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService, private access: AccessService, private notify: NotificationsService) {}

  /** BRL-026 (WF-02): statuses the user may move the task to. */
  allowed(t: { status: task_status; assignee_id: string | null }, p: project, u: AuthUser): task_status[] {
    if (!EDITABLE.includes(p.status)) return [];
    if (u.role === 'PROJECT_MANAGER' && p.pm_id === u.id) return ALL.filter((s) => s !== t.status);
    if (t.assignee_id === u.id) return t.status === 'TO_DO' ? ['IN_PROGRESS'] : t.status === 'IN_PROGRESS' ? ['IN_REVIEW'] : [];
    return [];
  }

  dto(t: Row, u: AuthUser) {
    const today = todayIso();
    const due = iso(t.due_date);
    return { id: t.id, projectId: t.project_id, projectCode: t.project.code, projectName: t.project.name, title: t.title, description: t.description,
      assignee: t.user_task_assignee_idTouser ? { id: t.user_task_assignee_idTouser.id, fullName: t.user_task_assignee_idTouser.full_name } : null,
      milestone: t.milestone ? { id: t.milestone.id, name: t.milestone.name } : null, priority: t.priority, status: t.status,
      estimateHours: numOrNull(t.estimate_hours), dueDate: due, overdue: !!due && due < today && t.status !== 'DONE', // BRL-027
      hasLoggedHours: t._count.time_entry > 0, loggedHours: t.time_entry.reduce((a, e) => a + Number(e.hours), 0), commentCount: t._count.task_comment, allowedStatuses: this.allowed(t, t.project, u) };
  }

  private sort(s?: string) {
    return orderBy(s, { title: (d) => ({ title: d }), assignee: (d) => ({ user_task_assignee_idTouser: { full_name: d } }), milestone: (d) => ({ milestone: { name: d } }), priority: (d) => ({ priority: d }),
      status: (d) => ({ status: d }), estimate: (d) => ({ estimate_hours: d }), estimateHours: (d) => ({ estimate_hours: d }), dueDate: (d) => ({ due_date: { sort: d, nulls: 'last' } }), project: (d) => ({ project: { code: d } }) },
      [{ due_date: { sort: 'asc', nulls: 'last' } }, { title: 'asc' }]);
  }

  async list(projectId: string, q: TaskListQuery, u: AuthUser) {
    await this.access.viewProject(u, projectId);
    const p = paging(q, 100);
    const where: Prisma.taskWhereInput = { project_id: projectId, ...(q.q ? { title: { contains: q.q, mode: 'insensitive' } } : {}), ...(q.assigneeId ? { assignee_id: q.assigneeId } : {}),
      ...(q.milestoneId ? { milestone_id: q.milestoneId } : {}), ...(q.priority?.length ? { priority: { in: q.priority } } : {}),
      ...(q.overdueOnly ? { status: { not: 'DONE' }, due_date: { lt: dateOnly(todayIso()) } } : {}) };
    const [rows, total] = await this.prisma.$transaction([this.prisma.task.findMany({ where, include: inc, orderBy: this.sort(q.sort) as any, skip: p.skip, take: p.take }), this.prisma.task.count({ where })]);
    return { items: rows.map((t) => this.dto(t, u)), page: p.page, pageSize: p.pageSize, total };
  }

  async mine(q: MyTaskQuery, u: AuthUser) {
    const p = paging(q, 100);
    const where: Prisma.taskWhereInput = { assignee_id: u.id, project: { project_member: { some: { user_id: u.id, removed_at: null } } }, // BRL-022: no access after removal
      ...(q.projectId ? { project_id: q.projectId } : {}), ...(q.status?.length ? { status: { in: q.status } } : {}) };
    const [rows, total] = await this.prisma.$transaction([this.prisma.task.findMany({ where, include: inc, orderBy: this.sort(q.sort) as any, skip: p.skip, take: p.take }), this.prisma.task.count({ where })]);
    return { items: rows.map((t) => this.dto(t, u)), page: p.page, pageSize: p.pageSize, total };
  }

  async load(id: string, u: AuthUser) {
    const t = await this.prisma.task.findUnique({ where: { id }, include: inc });
    if (!t) throw notFound();
    await this.access.viewProject(u, t.project_id);
    return t;
  }
  async get(id: string, u: AuthUser) { return this.dto(await this.load(id, u), u); }

  private async check(projectId: string, b: TaskInput) {
    const fail = (field: string, code: string, m: string) => new ApiError(422, code, m, msg(m), [{ field, code, message: msg(m) }]);
    if (b.assigneeId && !(await this.access.isMember(projectId, b.assigneeId))) throw fail('assigneeId', 'BRL-024', 'MSG-035');
    if (b.milestoneId && !(await this.prisma.milestone.findFirst({ where: { id: b.milestoneId, project_id: projectId } }))) throw fail('milestoneId', 'BRL-024', 'MSG-029');
    if (b.estimateHours !== undefined && b.estimateHours !== null && (b.estimateHours <= 0 || Math.round(b.estimateHours * 100) % 25 !== 0)) throw fail('estimateHours', 'BRL-024', 'MSG-041');
  }

  private async emailAssignee(taskId: string, assigneeId: string) { // US-023 #4
    const t = await this.prisma.task.findUniqueOrThrow({ where: { id: taskId }, include: { project: true, user_task_assignee_idTouser: true } });
    const a = t.user_task_assignee_idTouser!;
    await this.notify.queue([a], 'MSG-064', { title: t.title }, [`You were assigned a task in ${t.project.code} ${t.project.name}: ${t.title}.`, `Due date: ${iso(t.due_date) ?? '–'}`, `Priority: ${PRIORITY[t.priority]}`]);
  }

  async create(projectId: string, b: TaskInput, u: AuthUser) {
    await this.access.pmEditableProject(u, projectId); // BRL-028
    await this.check(projectId, b);
    const t = await this.prisma.task.create({ data: { project_id: projectId, title: b.title.trim(), description: b.description || null, assignee_id: b.assigneeId || null, milestone_id: b.milestoneId || null,
      priority: b.priority ?? 'MEDIUM', estimate_hours: b.estimateHours ?? null, due_date: b.dueDate ? dateOnly(b.dueDate) : null, status: 'TO_DO', created_by: u.id, updated_by: u.id } });
    if (t.assignee_id && t.assignee_id !== u.id) await this.emailAssignee(t.id, t.assignee_id);
    return this.get(t.id, u);
  }

  async update(id: string, b: TaskInput, u: AuthUser) {
    const t = await this.load(id, u);
    await this.access.pmEditableProject(u, t.project_id);
    await this.check(t.project_id, b);
    await this.prisma.task.update({ where: { id }, data: { title: b.title.trim(), description: b.description ?? null, assignee_id: b.assigneeId ?? null, milestone_id: b.milestoneId ?? null,
      priority: b.priority ?? t.priority, estimate_hours: b.estimateHours ?? null, due_date: b.dueDate ? dateOnly(b.dueDate) : null, updated_by: u.id, updated_at: new Date() } });
    if (b.assigneeId && b.assigneeId !== t.assignee_id && b.assigneeId !== u.id) await this.emailAssignee(id, b.assigneeId);
    return this.get(id, u);
  }

  async changeStatus(id: string, status: task_status, u: AuthUser) {
    const t = await this.load(id, u);
    this.access.assertEditable(t.project); // BRL-017
    if (status === t.status) return this.dto(t, u);
    if (!this.allowed(t, t.project, u).includes(status)) throw forbidden(); // BRL-026
    await this.prisma.task.update({ where: { id }, data: { status, updated_by: u.id, updated_at: new Date() } });
    return this.get(id, u);
  }

  async remove(id: string, u: AuthUser) {
    const t = await this.load(id, u);
    await this.access.pmEditableProject(u, t.project_id);
    if (t._count.time_entry > 0) throw conflict('BRL-029', 'MSG-038'); // BRL-029
    await this.prisma.task.delete({ where: { id } });
  }

  // ---- Comments (US-015, BRL-030) ----
  private commentDto(c: Prisma.task_commentGetPayload<{ include: { user: true } }>, p: project, u: AuthUser) {
    return { id: c.id, taskId: c.task_id, author: { id: c.author_id, fullName: c.user.full_name }, body: c.body, createdAt: c.created_at.toISOString(), updatedAt: c.updated_at?.toISOString() ?? null,
      canEdit: c.author_id === u.id && EDITABLE.includes(p.status) };
  }
  async comments(taskId: string, u: AuthUser) {
    const t = await this.load(taskId, u);
    const rows = await this.prisma.task_comment.findMany({ where: { task_id: taskId }, include: { user: true }, orderBy: { created_at: 'asc' } });
    return { items: rows.map((c) => this.commentDto(c, t.project, u)) };
  }
  async addComment(taskId: string, body: string, u: AuthUser) {
    const t = await this.load(taskId, u);
    if (!(await this.access.isMember(t.project_id, u.id))) throw forbidden(); // current members only
    this.access.assertEditable(t.project);
    const c = await this.prisma.task_comment.create({ data: { task_id: taskId, author_id: u.id, body: body.trim() }, include: { user: true } });
    return this.commentDto(c, t.project, u);
  }
  private async ownComment(id: string, u: AuthUser) {
    const c = await this.prisma.task_comment.findUnique({ where: { id }, include: { task: { include: { project: true } } } });
    if (!c) throw notFound();
    await this.access.viewProject(u, c.task.project_id);
    if (c.author_id !== u.id) throw forbidden();
    this.access.assertEditable(c.task.project);
    return c;
  }
  async updateComment(id: string, body: string, u: AuthUser) {
    const c = await this.ownComment(id, u);
    const n = await this.prisma.task_comment.update({ where: { id }, data: { body: body.trim(), updated_at: new Date() }, include: { user: true } });
    return this.commentDto(n, c.task.project, u);
  }
  async deleteComment(id: string, u: AuthUser) { await this.ownComment(id, u); await this.prisma.task_comment.delete({ where: { id } }); }
}
