// Implements: US-006, US-007, US-008, US-009, US-010, US-023 (project emails), BRL-008, BRL-010…BRL-019, BRL-021, BRL-027, BRL-042, BRL-046, DT-03
// | API-019, API-020, API-021, API-022, API-023, API-024
import { Injectable } from '@nestjs/common';
import { Prisma, project, project_status } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { ApiError, conflict, forbidden, invalid, rule } from '../../common/errors';
import { msg } from '../../common/messages';
import { orderBy, paging, num } from '../../common/paging';
import { dateOnly, iso, todayIso } from '../../common/time';
import { AccessService, EDITABLE, statusLabel } from '../core/access.service';
import { AuditService } from '../core/audit.service';
import { NotificationsService } from '../core/notifications.service';
import { ProjectInput, ProjectListQuery, ProjectTransition } from './projects.dto';

type Row = Prisma.projectGetPayload<{ include: { client: true; user_project_pm_idTouser: true } }>;
const inc = { client: true, user_project_pm_idTouser: true } as const;

// BRL-015 (WF-01): action → [from statuses, to status, role]
const TRANSITIONS: Record<ProjectTransition['action'], { from: project_status[]; to: project_status; role: 'PM' | 'DIRECTOR' }> = {
  SUBMIT: { from: ['DRAFT'], to: 'PENDING_APPROVAL', role: 'PM' },
  APPROVE: { from: ['PENDING_APPROVAL'], to: 'ACTIVE', role: 'DIRECTOR' },
  REJECT: { from: ['PENDING_APPROVAL'], to: 'DRAFT', role: 'DIRECTOR' },
  HOLD: { from: ['ACTIVE'], to: 'ON_HOLD', role: 'PM' },
  RESUME: { from: ['ON_HOLD'], to: 'ACTIVE', role: 'PM' },
  COMPLETE: { from: ['ACTIVE'], to: 'COMPLETED', role: 'PM' },
  CANCEL: { from: ['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD'], to: 'CANCELLED', role: 'DIRECTOR' },
};

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService, private access: AccessService, private audit: AuditService, private notify: NotificationsService) {}

  /** BRL-042 progress and BRL-027 overdue count for many projects at once. */
  async stats(ids: string[]) {
    const out = new Map<string, { total: number; done: number; overdue: number; submittedAt: Date | null }>();
    if (!ids.length) return out;
    ids.forEach((id) => out.set(id, { total: 0, done: 0, overdue: 0, submittedAt: null }));
    const today = dateOnly(todayIso());
    const [all, done, overdue, submitted] = await Promise.all([
      this.prisma.task.groupBy({ by: ['project_id'], where: { project_id: { in: ids } }, _count: { _all: true } }),
      this.prisma.task.groupBy({ by: ['project_id'], where: { project_id: { in: ids }, status: 'DONE' }, _count: { _all: true } }),
      this.prisma.task.groupBy({ by: ['project_id'], where: { project_id: { in: ids }, status: { not: 'DONE' }, due_date: { lt: today } }, _count: { _all: true } }),
      this.prisma.project_status_history.groupBy({ by: ['project_id'], where: { project_id: { in: ids }, to_status: 'PENDING_APPROVAL' }, _max: { changed_at: true } }),
    ]);
    all.forEach((r) => (out.get(r.project_id)!.total = r._count._all));
    done.forEach((r) => (out.get(r.project_id)!.done = r._count._all));
    overdue.forEach((r) => (out.get(r.project_id)!.overdue = r._count._all));
    submitted.forEach((r) => (out.get(r.project_id)!.submittedAt = r._max.changed_at));
    return out;
  }

  summary(p: Row, s: { total: number; done: number; overdue: number; submittedAt: Date | null } | undefined) {
    return { id: p.id, code: p.code, name: p.name, client: { id: p.client.id, name: p.client.name }, pm: { id: p.pm_id, fullName: p.user_project_pm_idTouser.full_name },
      status: p.status, startDate: iso(p.start_date), endDate: iso(p.end_date),
      progressPercent: s && s.total > 0 ? Math.round((s.done / s.total) * 100) : null, overdueTaskCount: s?.overdue ?? 0,
      submittedAt: s?.submittedAt?.toISOString() ?? null, budgetAmount: num(p.budget_amount) };
  }

  /** DT-03: actions the current user may take on the project. */
  allowedActions(p: project, u: AuthUser): string[] {
    const a: string[] = [];
    if (u.role === 'PROJECT_MANAGER' && p.pm_id === u.id) {
      if (EDITABLE.includes(p.status)) a.push('EDIT', 'MANAGE_MEMBERS', 'MANAGE_TASKS');
      if (p.status === 'DRAFT') a.push('SUBMIT');
      if (p.status === 'ACTIVE') a.push('HOLD', 'COMPLETE');
      if (p.status === 'ON_HOLD') a.push('RESUME');
    }
    if (u.role === 'DIRECTOR') {
      if (p.status === 'PENDING_APPROVAL') a.push('APPROVE', 'REJECT');
      if (TRANSITIONS.CANCEL.from.includes(p.status)) a.push('CANCEL');
    }
    return a;
  }

  async detail(id: string, u: AuthUser) {
    const p = await this.prisma.project.findUniqueOrThrow({ where: { id }, include: inc });
    const s = (await this.stats([id])).get(id);
    return { ...this.summary(p, s), projectType: p.project_type, budgetHours: num(p.budget_hours), allowedActions: this.allowedActions(p, u) };
  }

  async list(q: ProjectListQuery, u: AuthUser) {
    const p = paging(q);
    const where: Prisma.projectWhereInput = {
      ...(u.role === 'PROJECT_MANAGER' || u.role === 'TEAM_MEMBER' ? { project_member: { some: { user_id: u.id, removed_at: null } } } : {}), // BRL-008
      ...(q.q ? { OR: [{ code: { contains: q.q, mode: 'insensitive' } }, { name: { contains: q.q, mode: 'insensitive' } }] } : {}),
      ...(q.status?.length ? { status: { in: q.status } } : {}), ...(q.pmId ? { pm_id: q.pmId } : {}) };
    const sort = orderBy(q.sort, { code: (d) => ({ code: d }), name: (d) => ({ name: d }), client: (d) => ({ client: { name: d } }), pm: (d) => ({ user_project_pm_idTouser: { full_name: d } }),
      status: (d) => ({ status: d }), startDate: (d) => ({ start_date: d }), endDate: (d) => ({ end_date: d }), budgetAmount: (d) => ({ budget_amount: d }) }, [{ name: 'asc' }]);
    const [rows, total] = await this.prisma.$transaction([this.prisma.project.findMany({ where, include: inc, orderBy: sort as any, skip: p.skip, take: p.take }), this.prisma.project.count({ where })]);
    const st = await this.stats(rows.map((r) => r.id));
    let items = rows.map((r) => this.summary(r, st.get(r.id)));
    if (q.sort?.replace('-', '') === 'submittedAt') { // sort by derived field (SCR-13 default: oldest first)
      const dir = q.sort.startsWith('-') ? -1 : 1;
      items = items.sort((a, b) => dir * String(a.submittedAt).localeCompare(String(b.submittedAt)));
    }
    return { items, page: p.page, pageSize: p.pageSize, total };
  }

  private async validate(b: ProjectInput, previousClientId?: string) {
    if (b.endDate < b.startDate) throw new ApiError(422, 'BRL-013', 'MSG-019', msg('MSG-019'), [{ field: 'endDate', code: 'BRL-013', message: msg('MSG-019') }]);
    if (!(b.budgetHours > 0)) throw new ApiError(422, 'BRL-014', 'MSG-013', msg('MSG-013'), [{ field: 'budgetHours', code: 'BRL-014', message: msg('MSG-013') }]);
    if (!(b.budgetAmount > 0)) throw new ApiError(422, 'BRL-014', 'MSG-013', msg('MSG-013'), [{ field: 'budgetAmount', code: 'BRL-014', message: msg('MSG-013') }]);
    if (b.clientId !== previousClientId) {
      const c = await this.prisma.client.findUnique({ where: { id: b.clientId } });
      if (!c || c.status !== 'ACTIVE') throw new ApiError(422, 'BRL-010', 'MSG-071', msg('MSG-071'), [{ field: 'clientId', code: 'BRL-010', message: msg('MSG-071') }]);
    }
  }

  async create(b: ProjectInput, u: AuthUser) {
    await this.validate(b);
    const year = todayIso().slice(0, 4);
    const p = await this.prisma.$transaction(async (tx) => {
      const last = await tx.project.findFirst({ where: { code: { startsWith: `NW-${year}-` } }, orderBy: { code: 'desc' } });
      const next = last ? Number(last.code.slice(8)) + 1 : 1;
      const code = `NW-${year}-${String(next).padStart(3, '0')}`; // BRL-011
      const created = await tx.project.create({ data: { code, name: b.name.trim(), client_id: b.clientId, project_type: b.projectType, pm_id: u.id, start_date: dateOnly(b.startDate), end_date: dateOnly(b.endDate),
        budget_hours: b.budgetHours, budget_amount: b.budgetAmount, status: 'DRAFT', created_by: u.id, updated_by: u.id } });
      await tx.project_member.create({ data: { project_id: created.id, user_id: u.id } }); // BRL-021
      await tx.project_status_history.create({ data: { project_id: created.id, from_status: null, to_status: 'DRAFT', changed_by: u.id } }); // BRL-019
      return created;
    });
    return this.detail(p.id, u);
  }

  async update(id: string, b: ProjectInput, u: AuthUser) {
    const p = await this.access.pmEditableProject(u, id);
    await this.validate(b, p.client_id);
    await this.prisma.project.update({ where: { id }, data: { name: b.name.trim(), client_id: b.clientId, project_type: b.projectType, start_date: dateOnly(b.startDate), end_date: dateOnly(b.endDate),
      budget_hours: b.budgetHours, budget_amount: b.budgetAmount, updated_by: u.id, updated_at: new Date() } });
    return this.detail(id, u);
  }

  async transition(id: string, b: ProjectTransition, u: AuthUser) {
    const p = await this.access.viewProject(u, id);
    const t = TRANSITIONS[b.action];
    if (t.role === 'PM' && !(u.role === 'PROJECT_MANAGER' && p.pm_id === u.id)) throw forbidden();
    if (t.role === 'DIRECTOR' && u.role !== 'DIRECTOR') throw forbidden();
    if (!t.from.includes(p.status)) throw conflict('BRL-015', 'MSG-028', { status: statusLabel(p.status) });
    const reason = b.reason?.trim() || null;
    if ((b.action === 'REJECT' || b.action === 'CANCEL') && !reason) throw invalid('reason', 'BRL-016', 'MSG-025'); // BRL-016
    await this.prisma.$transaction(async (tx) => {
      await tx.project.update({ where: { id }, data: { status: t.to, updated_by: u.id, updated_at: new Date() } });
      await tx.project_status_history.create({ data: { project_id: id, from_status: p.status, to_status: t.to, changed_by: u.id, reason } }); // BRL-019
      await this.audit.record('PROJECT_STATUS_CHANGED', u.id, 'project', p.code, `${p.status} -> ${t.to}${reason ? ': ' + reason : ''}`, tx); // BRL-046
      const pm = await tx.user.findUniqueOrThrow({ where: { id: p.pm_id } });
      if (b.action === 'SUBMIT') { // US-023 #1
        const directors = await tx.user.findMany({ where: { system_role: 'DIRECTOR', status: 'ACTIVE' } });
        const client = await tx.client.findUniqueOrThrow({ where: { id: p.client_id } });
        await this.notify.queue(directors, 'MSG-061', { code: p.code }, [`Project ${p.code} ${p.name} was submitted for your approval.`, `Client: ${client.name}`, `PM: ${pm.full_name}`, `Budget: ${num(p.budget_hours)} h · ${num(p.budget_amount).toLocaleString('en-US')} USD`], tx);
      }
      if (b.action === 'APPROVE') await this.notify.queue([pm], 'MSG-062', { code: p.code }, [`Project ${p.code} ${p.name} was approved by ${u.fullName}.`], tx); // US-023 #2
      if (b.action === 'REJECT') await this.notify.queue([pm], 'MSG-063', { code: p.code, reason: reason! }, [`Project ${p.code} ${p.name} was rejected by ${u.fullName}.`, `Reason: ${reason}`], tx); // US-023 #3
    });
    return this.detail(id, u);
  }

  async history(id: string, u: AuthUser) {
    await this.access.viewProject(u, id);
    const rows = await this.prisma.project_status_history.findMany({ where: { project_id: id }, include: { user: true }, orderBy: { changed_at: 'desc' } });
    return { items: rows.map((r) => ({ id: r.id, fromStatus: r.from_status, toStatus: r.to_status, changedBy: { id: r.changed_by, fullName: r.user.full_name }, changedAt: r.changed_at.toISOString(), reason: r.reason })) };
  }
}
