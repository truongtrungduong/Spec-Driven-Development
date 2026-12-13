// Implements: US-018, US-019, US-020, US-023 (hours submitted/rejected emails), BRL-031…BRL-041, BRL-046, BRL-055, BRL-056
// | API-043…API-052
import { Injectable } from '@nestjs/common';
import { block_status, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { ApiError, ErrorDetail, conflict, notFound } from '../../common/errors';
import { msg } from '../../common/messages';
import { num, paging } from '../../common/paging';
import { addDays, approvalDeadline, dateOnly, iso, isoWeek, mondayOf, submissionDeadline, todayIso, weekStart } from '../../common/time';
import { AuditService } from '../core/audit.service';
import { NotificationsService } from '../core/notifications.service';
import { ApprovalQuery, EntryInput } from './timesheets.dto';

const MAX_DAY = 12; // BRL-033
const blockInc = { project: true, user: true, time_entry: { include: { task: true } }, timesheet_week: { include: { user: true } }, timesheet_approval_history: { include: { user: true }, orderBy: { decided_at: 'asc' as const } } } as const;
type BlockRow = Prisma.timesheet_blockGetPayload<{ include: typeof blockInc }>;
const ddmmyyyy = (s: string) => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`; // ASM-36

@Injectable()
export class TimesheetsService {
  constructor(private prisma: PrismaService, private audit: AuditService, private notify: NotificationsService) {}

  // ------------------------------------------------------------------ My week (US-018, US-019)
  async getWeek(user: AuthUser, week: string) {
    const start = weekStart(week);
    const w = await this.prisma.timesheet_week.findUnique({ where: { user_id_week_start: { user_id: user.id, week_start: dateOnly(start) } },
      include: { timesheet_block: { include: { project: true, user: true, time_entry: { include: { task: true } } } } } });
    const weekSubmitted = !!w && w.status !== 'DRAFT';
    const blockEditable = (s: block_status) => (weekSubmitted ? s === 'REJECTED' : s === 'DRAFT' || s === 'REJECTED'); // BRL-037, BRL-056
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(start, i));
    const rows = new Map<string, any>();
    const blocks = (w?.timesheet_block ?? []).sort((a, b) => a.project.code.localeCompare(b.project.code));
    for (const b of blocks) for (const e of b.time_entry) {
      const r = rows.get(e.task_id) ?? { taskId: e.task_id, taskTitle: e.task.title, projectId: b.project_id, projectCode: b.project.code, blockId: b.id, editable: blockEditable(b.status) && b.project.status === 'ACTIVE', entries: [] };
      r.entries.push({ workDate: iso(e.work_date), hours: num(e.hours) });
      rows.set(e.task_id, r);
    }
    if (!w || (rows.size === 0 && w.status === 'DRAFT')) { // US-018 Empty: rows used last week, without hours
      const prev = await this.prisma.time_entry.findMany({ where: { timesheet_block: { timesheet_week: { user_id: user.id, week_start: dateOnly(addDays(start, -7)) } } }, include: { task: { include: { project: true } } }, distinct: ['task_id'] });
      for (const e of prev) {
        if (e.task.project.status !== 'ACTIVE' || !(await this.isMember(e.task.project_id, user.id))) continue;
        rows.set(e.task_id, { taskId: e.task_id, taskTitle: e.task.title, projectId: e.task.project_id, projectCode: e.task.project.code, blockId: null, editable: true, entries: [] });
      }
    }
    const dayTotals = days.map((d) => ({ workDate: d, hours: [...rows.values()].reduce((a, r) => a + r.entries.filter((e: any) => e.workDate === d).reduce((x: number, e: any) => x + e.hours, 0), 0) }));
    return {
      week, weekStart: start, status: w?.status ?? 'DRAFT', submittedAt: w?.submitted_at?.toISOString() ?? null, late: w?.is_late ?? null, deadline: submissionDeadline(start).toISOString(),
      blocks: blocks.map((b) => ({ id: b.id, projectId: b.project_id, projectCode: b.project.code, projectName: b.project.name, status: b.status, submittedAt: b.submitted_at?.toISOString() ?? null,
        decidedBy: b.user ? { id: b.user.id, fullName: b.user.full_name } : null, decidedAt: b.decided_at?.toISOString() ?? null, decisionComment: b.decision_comment,
        totalHours: b.time_entry.reduce((a, e) => a + num(e.hours), 0), editable: blockEditable(b.status) })),
      rows: [...rows.values()].sort((a, b) => a.projectCode.localeCompare(b.projectCode) || a.taskTitle.localeCompare(b.taskTitle)),
      dayTotals, weekTotal: dayTotals.reduce((a, d) => a + d.hours, 0),
    };
  }

  private isMember(projectId: string, userId: string) { return this.prisma.project_member.findFirst({ where: { project_id: projectId, user_id: userId, removed_at: null } }).then((m) => !!m); }

  /** BRL-035 (+ BRL-056 after submission): tasks of Active projects where the user is a current member. */
  async loggable(user: AuthUser, week: string, q?: string) {
    const start = weekStart(week);
    const w = await this.prisma.timesheet_week.findUnique({ where: { user_id_week_start: { user_id: user.id, week_start: dateOnly(start) } }, include: { timesheet_block: true } });
    const rejectedProjects = w && w.status !== 'DRAFT' ? w.timesheet_block.filter((b) => b.status === 'REJECTED').map((b) => b.project_id) : null;
    const tasks = await this.prisma.task.findMany({ where: { project: { status: 'ACTIVE', project_member: { some: { user_id: user.id, removed_at: null } } }, ...(rejectedProjects ? { project_id: { in: rejectedProjects } } : {}),
      ...(q ? { title: { contains: q, mode: 'insensitive' } } : {}) }, include: { project: true }, orderBy: [{ project: { code: 'asc' } }, { title: 'asc' }], take: 200 });
    return { items: tasks.map((t) => ({ taskId: t.id, title: t.title, projectId: t.project_id, projectCode: t.project.code, projectName: t.project.name })) };
  }

  async save(user: AuthUser, week: string, entries: EntryInput[]) {
    const start = weekStart(week);
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(start, i));
    const today = todayIso();
    const details: ErrorDetail[] = [];
    const fail = (i: number, code: string, m: string, p: Record<string, string> = {}) => details.push({ field: `entries[${i}].hours`, code, message: msg(m, p) });
    let w = await this.prisma.timesheet_week.findUnique({ where: { user_id_week_start: { user_id: user.id, week_start: dateOnly(start) } }, include: { timesheet_block: true } });
    const weekSubmitted = !!w && w.status !== 'DRAFT';
    const tasks = await this.prisma.task.findMany({ where: { id: { in: [...new Set(entries.map((e) => e.taskId))] } }, include: { project: true } });
    const taskById = new Map(tasks.map((t) => [t.id, t]));
    const memberOf = new Set((await this.prisma.project_member.findMany({ where: { user_id: user.id, removed_at: null } })).map((m) => m.project_id));
    for (const [i, e] of entries.entries()) {
      const t = taskById.get(e.taskId);
      if (!days.includes(e.workDate)) { details.push({ field: `entries[${i}].workDate`, code: 'BRL-031', message: msg('MSG-013') }); continue; }
      if (!t || t.project.status !== 'ACTIVE' || !memberOf.has(t.project_id)) { fail(i, 'BRL-035', 'MSG-029'); continue; }
      const block = w?.timesheet_block.find((b) => b.project_id === t.project_id);
      const editable = block ? (weekSubmitted ? block.status === 'REJECTED' : block.status === 'DRAFT' || block.status === 'REJECTED') : !weekSubmitted;
      if (!editable) { fail(i, block ? 'BRL-037' : 'BRL-056', 'MSG-028', { status: block ? block.status.charAt(0) + block.status.slice(1).toLowerCase() : 'Submitted' }); continue; }
      const h = e.hours ?? 0;
      if (h === 0) continue;
      if (e.workDate > today) { fail(i, 'BRL-034', 'MSG-043'); continue; }
      if (h < 0 || Math.round(h * 100) % 25 !== 0) fail(i, 'BRL-033', 'MSG-041');
    }
    if (details.length) throw new ApiError(422, details[0].code, undefined, details[0].message, details);

    // BRL-033 day total ≤ 12 h across all projects: current saved values overlaid with the changes
    const existing = await this.prisma.time_entry.findMany({ where: { timesheet_block: { timesheet_week: { user_id: user.id, week_start: dateOnly(start) } } } });
    const cell = new Map(existing.map((e) => [`${e.task_id}|${iso(e.work_date)}`, num(e.hours)]));
    entries.forEach((e) => cell.set(`${e.taskId}|${e.workDate}`, e.hours ?? 0));
    for (const d of days) {
      const total = [...cell.entries()].filter(([k]) => k.endsWith(d)).reduce((a, [, v]) => a + v, 0);
      if (total > MAX_DAY) entries.forEach((e, i) => { if (e.workDate === d && (e.hours ?? 0) > 0) fail(i, 'BRL-033', 'MSG-042', { date: ddmmyyyy(d) }); });
    }
    if (details.length) throw new ApiError(422, 'BRL-033', 'MSG-042', details[0].message, details);

    await this.prisma.$transaction(async (tx) => {
      if (!w) w = await tx.timesheet_week.create({ data: { user_id: user.id, week_start: dateOnly(start) }, include: { timesheet_block: true } });
      for (const e of entries) {
        const t = taskById.get(e.taskId)!;
        let block = w.timesheet_block.find((b) => b.project_id === t.project_id);
        if (!block) { block = await tx.timesheet_block.create({ data: { timesheet_week_id: w.id, project_id: t.project_id } }); w.timesheet_block.push(block); }
        const key = { timesheet_block_id_task_id_work_date: { timesheet_block_id: block.id, task_id: e.taskId, work_date: dateOnly(e.workDate) } };
        if (!e.hours) await tx.time_entry.deleteMany({ where: { timesheet_block_id: block.id, task_id: e.taskId, work_date: dateOnly(e.workDate) } });
        else await tx.time_entry.upsert({ where: key, create: { timesheet_block_id: block.id, task_id: e.taskId, work_date: dateOnly(e.workDate), hours: e.hours }, update: { hours: e.hours, updated_at: new Date() } }); // BRL-055
      }
    });
    return this.getWeek(user, week);
  }

  /** Approver recipients for a block: the project's PM, or the PMO Managers when the person is the PM (BRL-038). */
  private async approvers(projectPmId: string, ownerId: string) {
    if (projectPmId !== ownerId) return this.prisma.user.findMany({ where: { id: projectPmId } });
    return this.prisma.user.findMany({ where: { system_role: 'PMO_MANAGER', status: 'ACTIVE' } });
  }

  async submit(user: AuthUser, week: string) {
    const start = weekStart(week);
    const now = new Date();
    let w = await this.prisma.timesheet_week.findUnique({ where: { user_id_week_start: { user_id: user.id, week_start: dateOnly(start) } }, include: { timesheet_block: { include: { project: true, time_entry: true } } } });
    if (w && w.status !== 'DRAFT') throw conflict('BRL-036', 'MSG-028', { status: 'Submitted' });
    const late = now > submissionDeadline(start); // BRL-036
    await this.prisma.$transaction(async (tx) => {
      if (!w) w = await tx.timesheet_week.create({ data: { user_id: user.id, week_start: dateOnly(start) }, include: { timesheet_block: { include: { project: true, time_entry: true } } } });
      for (const b of w.timesheet_block) {
        if (b.time_entry.length === 0) { await tx.timesheet_block.delete({ where: { id: b.id } }); continue; } // no empty blocks
        await tx.timesheet_block.update({ where: { id: b.id }, data: { status: 'SUBMITTED', submitted_at: now, updated_at: now } });
        const hours = b.time_entry.reduce((a, e) => a + num(e.hours), 0);
        await this.notify.queue(await this.approvers(b.project.pm_id, user.id), 'MSG-065', { 'full name': user.fullName, code: b.project.code, week }, // US-023 #5
          [`${user.fullName} submitted ${hours} h for ${b.project.code} ${b.project.name}, week ${week}.`], tx);
      }
      await tx.timesheet_week.update({ where: { id: w.id }, data: { status: 'SUBMITTED', submitted_at: now, is_late: late, updated_at: now } });
    });
    return this.getWeek(user, week);
  }

  async resubmit(user: AuthUser, blockId: string) {
    const b = await this.prisma.timesheet_block.findUnique({ where: { id: blockId }, include: { timesheet_week: true, project: true, time_entry: true } });
    if (!b || b.timesheet_week.user_id !== user.id) throw notFound();
    if (b.status !== 'REJECTED') throw conflict('BRL-040', 'MSG-028', { status: b.status.charAt(0) + b.status.slice(1).toLowerCase() });
    const week = isoWeek(iso(b.timesheet_week.week_start)!);
    const now = new Date();
    await this.prisma.timesheet_block.update({ where: { id: blockId }, data: { status: 'SUBMITTED', submitted_at: now, updated_at: now } }); // BRL-040; late mark unchanged (ASM-10)
    await this.notify.queue(await this.approvers(b.project.pm_id, user.id), 'MSG-065', { 'full name': user.fullName, code: b.project.code, week },
      [`${user.fullName} resubmitted ${b.time_entry.reduce((a, e) => a + num(e.hours), 0)} h for ${b.project.code} ${b.project.name}, week ${week}.`]);
    return this.getWeek(user, week);
  }

  // ------------------------------------------------------------------ Approvals (US-020)
  /** BRL-038 scope: PM → blocks of members of PM-own projects; PMO Manager → PMs' own blocks. */
  private async inScope(user: AuthUser, b: { project: { pm_id: string }; timesheet_week: { user_id: string } }) {
    if (user.role === 'PROJECT_MANAGER') return b.project.pm_id === user.id && b.timesheet_week.user_id !== user.id;
    if (user.role === 'PMO_MANAGER') return b.project.pm_id === b.timesheet_week.user_id;
    return false;
  }

  private item(b: BlockRow) {
    const ws = iso(b.timesheet_week.week_start)!;
    return { blockId: b.id, person: { id: b.timesheet_week.user_id, fullName: b.timesheet_week.user.full_name }, project: { id: b.project_id, code: b.project.code, name: b.project.name },
      week: isoWeek(ws), totalHours: b.time_entry.reduce((a, e) => a + num(e.hours), 0), submittedAt: b.submitted_at?.toISOString() ?? null, late: !!b.timesheet_week.is_late, status: b.status,
      overdue: b.status === 'SUBMITTED' && new Date() > approvalDeadline(ws) }; // BRL-039
  }

  async approvals(user: AuthUser, q: ApprovalQuery) {
    const p = paging(q);
    const ws = q.week ? weekStart(q.week) : undefined;
    const rows = await this.prisma.timesheet_block.findMany({ where: { status: q.status ?? { not: 'DRAFT' }, ...(q.projectId ? { project_id: q.projectId } : {}), ...(ws ? { timesheet_week: { week_start: dateOnly(ws) } } : {}),
      ...(user.role === 'PROJECT_MANAGER' ? { project: { pm_id: user.id } } : {}) }, include: blockInc, orderBy: { submitted_at: 'asc' } });
    const scoped = [];
    for (const r of rows) if (await this.inScope(user, r)) scoped.push(r);
    const sortKey = q.sort?.replace('-', '');
    const items = scoped.map((r) => this.item(r));
    if (sortKey && ['person', 'project', 'totalHours', 'submittedAt', 'status'].includes(sortKey)) {
      const dir = q.sort!.startsWith('-') ? -1 : 1;
      const val = (x: any) => (sortKey === 'person' ? x.person.fullName : sortKey === 'project' ? x.project.code : x[sortKey]);
      items.sort((a, b) => (val(a) > val(b) ? dir : val(a) < val(b) ? -dir : 0));
    }
    return { items: items.slice(p.skip, p.skip + p.take), page: p.page, pageSize: p.pageSize, total: items.length };
  }

  private async loadBlock(user: AuthUser, id: string, allowOwner = false) {
    const b = await this.prisma.timesheet_block.findUnique({ where: { id }, include: blockInc });
    if (!b) throw notFound();
    if (!(await this.inScope(user, b)) && !(allowOwner && b.timesheet_week.user_id === user.id)) throw notFound();
    return b;
  }

  async block(user: AuthUser, id: string) {
    const b = await this.loadBlock(user, id, true);
    return { ...this.item(b),
      entries: b.time_entry.map((e) => ({ taskId: e.task_id, taskTitle: e.task.title, workDate: iso(e.work_date), hours: num(e.hours) })).sort((a, c) => a.taskTitle.localeCompare(c.taskTitle) || a.workDate!.localeCompare(c.workDate!)),
      history: b.timesheet_approval_history.map((h) => ({ decision: h.decision, decidedBy: { id: h.decided_by, fullName: h.user.full_name }, decidedAt: h.decided_at.toISOString(), comment: h.comment })) };
  }

  private async decide(user: AuthUser, id: string, decision: 'APPROVED' | 'REJECTED', comment?: string) {
    const b = await this.loadBlock(user, id);
    if (b.status !== 'SUBMITTED') throw conflict('BRL-038', 'MSG-028', { status: b.status.charAt(0) + b.status.slice(1).toLowerCase() });
    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      await tx.timesheet_block.update({ where: { id }, data: { status: decision, approver_id: user.id, decided_at: now, decision_comment: comment ?? null, updated_at: now } });
      await tx.timesheet_approval_history.create({ data: { timesheet_block_id: id, decision, decided_by: user.id, decided_at: now, comment: comment ?? null } }); // BRL-041
      await this.audit.record(decision === 'APPROVED' ? 'TIMESHEET_APPROVED' : 'TIMESHEET_REJECTED', user.id, 'timesheet_block', id, `${b.project.code} ${isoWeek(iso(b.timesheet_week.week_start)!)} ${b.timesheet_week.user.full_name}`, tx); // BRL-046
      if (decision === 'APPROVED') { // BRL-040: week fully approved when all blocks are Approved
        const open = await tx.timesheet_block.count({ where: { timesheet_week_id: b.timesheet_week_id, status: { not: 'APPROVED' } } });
        if (open === 0) await tx.timesheet_week.update({ where: { id: b.timesheet_week_id }, data: { status: 'FULLY_APPROVED', updated_at: now } });
      } else {
        const week = isoWeek(iso(b.timesheet_week.week_start)!);
        await this.notify.queue([b.timesheet_week.user], 'MSG-066', { code: b.project.code, week, comment: comment! }, // US-023 #6
          [`Your hours for ${b.project.code} ${b.project.name}, week ${week}, were rejected by ${user.fullName}.`, `Comment: ${comment}`], tx);
      }
    });
    return this.block(user, id);
  }
  approve(user: AuthUser, id: string) { return this.decide(user, id, 'APPROVED'); }
  reject(user: AuthUser, id: string, comment: string) {
    if (!comment?.trim()) throw new ApiError(400, 'BRL-038', 'MSG-050', msg('MSG-050'), [{ field: 'comment', code: 'BRL-038', message: msg('MSG-050') }]);
    return this.decide(user, id, 'REJECTED', comment.trim());
  }
  async bulkApprove(user: AuthUser, ids: string[]) {
    const approved: string[] = []; const failed: { blockId: string; code: string; message: string }[] = [];
    for (const id of ids) {
      try { await this.decide(user, id, 'APPROVED'); approved.push(id); }
      catch (e: any) { const r = e?.getResponse?.() ?? {}; failed.push({ blockId: id, code: r.code ?? 'ERROR', message: r.message ?? msg('MSG-053') }); }
    }
    return { approved, failed };
  }

  /** Default week for approvals and compliance: the previous week (US-020, US-022). */
  static previousWeek(): string { return isoWeek(addDays(mondayOf(todayIso()), -7)); }
}
