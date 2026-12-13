// Implements: US-021, US-022, US-027, US-029, US-030, US-031, BRL-008, BRL-027, BRL-042, BRL-043, BRL-049, BRL-050, BRL-051, BRL-052, BRL-053
// | API-053, API-054, API-056, API-057, API-058, API-059, API-060, API-061, API-062
import { Injectable } from '@nestjs/common';
import { Prisma, project_status } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { ApiError, conflict, invalid, notFound } from '../../common/errors';
import { msg } from '../../common/messages';
import { num, orderBy, paging } from '../../common/paging';
import { addDays, dateOnly, iso, isoWeek, mondayOf, submissionDeadline, todayIso, weekStart } from '../../common/time';
import { AccessService, statusLabel } from '../core/access.service';
import { ProjectsService } from '../projects/projects.service';
import { BudgetService } from './budget.service';
import { AllocationQuery, AllocationUpsert, ComplianceQuery, PortfolioQuery, StatusReportInput } from './reports.dto';
import { textPdf } from './pdf';

const ALLOCATABLE: project_status[] = ['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD']; // BRL-052, ASM-31

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService, private projects: ProjectsService, private budget: BudgetService, private access: AccessService) {}

  // ---------------- Portfolio (US-021, US-027)
  async portfolio(q: PortfolioQuery) {
    const p = paging(q, 25);
    const base: Prisma.projectWhereInput = { ...(q.q ? { OR: [{ code: { contains: q.q, mode: 'insensitive' } }, { name: { contains: q.q, mode: 'insensitive' } }] } : {}), ...(q.pmId ? { pm_id: q.pmId } : {}) };
    const where: Prisma.projectWhereInput = { ...base, ...(q.status?.length ? { status: { in: q.status } } : {}) };
    const all = await this.prisma.project.findMany({ where, include: { client: true, user_project_pm_idTouser: true } });
    const ids = all.map((r) => r.id);
    const [stats, budget] = await Promise.all([this.projects.stats(ids), this.budget.figures(ids)]);
    let items = all.map((r) => ({ ...this.projects.summary(r, stats.get(r.id)), hoursUsedPercent: budget.get(r.id)?.hoursUsedPercent ?? null, costUsedPercent: budget.get(r.id)?.costUsedPercent ?? null }));
    const tiles = { active: items.filter((i) => i.status === 'ACTIVE').length, onHold: items.filter((i) => i.status === 'ON_HOLD').length,
      pendingApproval: items.filter((i) => i.status === 'PENDING_APPROVAL').length, overdueTasks: items.reduce((a, i) => a + i.overdueTaskCount, 0) };
    const key = (q.sort ?? '-code').replace(/^[-+]/, ''), dir = (q.sort ?? '-code').startsWith('-') ? -1 : 1;
    const val = (i: any) => (key === 'client' ? i.client.name : key === 'pm' ? i.pm.fullName : key === 'progress' ? i.progressPercent ?? -1 : key === 'overdue' ? i.overdueTaskCount : key === 'hoursUsed' ? i.hoursUsedPercent ?? -1 : key === 'costUsed' ? i.costUsedPercent ?? -1 : i[key] ?? '');
    items = items.sort((a, b) => (val(a) > val(b) ? dir : val(a) < val(b) ? -dir : 0));
    return { tiles, items: items.slice(p.skip, p.skip + p.take), page: p.page, pageSize: p.pageSize, total: items.length };
  }

  // ---------------- Timesheet compliance (US-022, BRL-043)
  async compliance(q: ComplianceQuery) {
    const week = q.week ?? isoWeek(addDays(mondayOf(todayIso()), -7));
    const start = weekStart(week);
    const deadline = submissionDeadline(start);
    const people = await this.prisma.user.findMany({ where: { status: 'ACTIVE', system_role: { in: ['PROJECT_MANAGER', 'TEAM_MEMBER'] }, ...(q.jobRoleId ? { job_role_id: q.jobRoleId } : {}) }, // ASM-30
      include: { job_role: true, timesheet_week: { where: { week_start: dateOnly(start) }, include: { timesheet_block: { include: { time_entry: true } } } } }, orderBy: { full_name: 'asc' } });
    let items = people.map((u) => {
      const w = u.timesheet_week[0];
      const submitted = w && w.status !== 'DRAFT' && w.submitted_at;
      const result = !submitted ? 'NOT_SUBMITTED' : w.submitted_at! <= deadline ? 'ON_TIME' : 'LATE';
      const hours = (w?.timesheet_block ?? []).reduce((a, b) => a + b.time_entry.reduce((x, e) => x + num(e.hours), 0), 0);
      return { user: { id: u.id, fullName: u.full_name }, jobRole: u.job_role.name, systemRole: u.system_role, result, submittedAt: submitted ? w.submitted_at!.toISOString() : null, hours };
    });
    const counts = { onTime: items.filter((i) => i.result === 'ON_TIME').length, late: items.filter((i) => i.result === 'LATE').length, notSubmitted: items.filter((i) => i.result === 'NOT_SUBMITTED').length };
    const onTimePercent = items.length ? Math.round((counts.onTime / items.length) * 100) : 0;
    if (q.result) items = items.filter((i) => i.result === q.result);
    if (q.sort) { const k = q.sort.replace('-', ''), d = q.sort.startsWith('-') ? -1 : 1; const v = (i: any) => (k === 'person' ? i.user.fullName : i[k] ?? ''); items.sort((a, b) => (v(a) > v(b) ? d : v(a) < v(b) ? -d : 0)); }
    return { week, onTimePercent, counts, items };
  }

  // ---------------- Budget (US-027)
  async projectBudget(projectId: string, u: AuthUser) { await this.access.viewProject(u, projectId); return this.budget.project(projectId); }

  // ---------------- Allocations (US-029, US-030)
  private weeks(fromWeek: string | undefined, n: number | undefined) {
    const from = mondayOf(fromWeek ?? todayIso());
    return Array.from({ length: n ?? 8 }, (_, i) => addDays(from, i * 7));
  }
  private async grid(weeks: string[], userWhere: Prisma.userWhereInput, projectId?: string) {
    const people = await this.prisma.user.findMany({ where: userWhere, include: { job_role: true }, orderBy: { full_name: 'asc' } });
    const allocs = await this.prisma.resource_allocation.findMany({ where: { user_id: { in: people.map((p) => p.id) }, week_start: { gte: dateOnly(weeks[0]), lte: dateOnly(weeks[weeks.length - 1]) }, ...(projectId ? { project_id: projectId } : {}) },
      include: { project: true } });
    return { weeks, people: people.map((u) => {
      const mine = allocs.filter((a) => a.user_id === u.id);
      const projects = [...new Map(mine.map((a) => [a.project_id, a.project])).values()].sort((a, b) => a.code.localeCompare(b.code));
      return { user: { id: u.id, fullName: u.full_name }, jobRole: u.job_role.name,
        rows: projects.map((p) => ({ project: { id: p.id, code: p.code, name: p.name }, cells: weeks.map((w) => ({ weekStart: w, percent: mine.find((a) => a.project_id === p.id && iso(a.week_start) === w)?.percent ?? null })) })),
        weekTotals: weeks.map((w) => { const t = mine.filter((a) => iso(a.week_start) === w).reduce((x, a) => x + a.percent, 0); return { weekStart: w, percent: t, overAllocated: t > 100 }; }) };
    }).filter((p) => !projectId || p.rows.length > 0) };
  }
  async allocationGrid(q: AllocationQuery) {
    return this.grid(this.weeks(q.fromWeek, q.weeks), { status: 'ACTIVE', system_role: { in: ['PROJECT_MANAGER', 'TEAM_MEMBER'] }, ...(q.jobRoleId ? { job_role_id: q.jobRoleId } : {}),
      ...(q.q ? { full_name: { contains: q.q, mode: 'insensitive' } } : {}) });
  }
  async projectAllocations(projectId: string, q: AllocationQuery, u: AuthUser) {
    if (u.role === 'PROJECT_MANAGER') await this.access.pmOwnProject(u, projectId); else await this.access.viewProject(u, projectId);
    return this.grid(this.weeks(q.fromWeek, q.weeks), { resource_allocation_resource_allocation_user_idTouser: { some: { project_id: projectId } } }, projectId);
  }
  async upsertAllocation(b: AllocationUpsert, u: AuthUser) {
    if (mondayOf(b.weekStart) !== b.weekStart) throw invalid('weekStart', 'VALIDATION', 'MSG-013');
    const [person, project] = await Promise.all([this.prisma.user.findUnique({ where: { id: b.userId } }), this.prisma.project.findUnique({ where: { id: b.projectId } })]);
    if (!person || !project) throw notFound();
    if (person.status !== 'ACTIVE' || !['PROJECT_MANAGER', 'TEAM_MEMBER'].includes(person.system_role)) throw new ApiError(422, 'BRL-052', 'MSG-029', msg('MSG-029'));
    if (!ALLOCATABLE.includes(project.status)) throw new ApiError(422, 'BRL-052', 'MSG-028', msg('MSG-028', { status: statusLabel(project.status) }));
    const key = { user_id_project_id_week_start: { user_id: b.userId, project_id: b.projectId, week_start: dateOnly(b.weekStart) } };
    if (b.percent === null || b.percent === undefined) await this.prisma.resource_allocation.deleteMany({ where: { user_id: b.userId, project_id: b.projectId, week_start: dateOnly(b.weekStart) } }); // clearing deletes
    else await this.prisma.resource_allocation.upsert({ where: key, create: { user_id: b.userId, project_id: b.projectId, week_start: dateOnly(b.weekStart), percent: b.percent, created_by: u.id, updated_by: u.id },
      update: { percent: b.percent, updated_by: u.id, updated_at: new Date() } });
    const total = (await this.prisma.resource_allocation.aggregate({ where: { user_id: b.userId, week_start: dateOnly(b.weekStart) }, _sum: { percent: true } }))._sum.percent ?? 0;
    const warning = total > 100 ? { code: 'BRL-051', messageId: 'MSG-057', message: msg('MSG-057', { 'full name': person.full_name, total, week: isoWeek(b.weekStart) }), details: [] } : undefined; // BRL-051 warn, still saved
    return { weekTotalPercent: total, ...(warning ? { warning } : {}) };
  }

  // ---------------- Status report (US-031, BRL-053)
  async statusReport(projectId: string, week: string, u: AuthUser) {
    const p = await this.access.pmOwnProject(u, projectId);
    const start = weekStart(week);
    const [detail, milestones, budget, report, previous] = await Promise.all([
      this.projects.detail(projectId, u),
      this.prisma.milestone.findMany({ where: { project_id: projectId }, orderBy: { due_date: 'asc' } }),
      this.budget.figures([projectId]),
      this.prisma.status_report.findUnique({ where: { project_id_week_start: { project_id: projectId, week_start: dateOnly(start) } } }),
      this.prisma.status_report.findFirst({ where: { project_id: projectId, week_start: { lt: dateOnly(start) } }, orderBy: { week_start: 'desc' } }),
    ]);
    const { allowedActions, projectType, budgetHours, ...summary } = detail;
    const f = budget.get(projectId)!;
    return { projectId: p.id, week, project: summary,
      milestones: milestones.map((m) => ({ id: m.id, projectId: m.project_id, name: m.name, dueDate: iso(m.due_date), status: m.status, achievedAt: iso(m.achieved_at) })),
      hoursUsedPercent: f.hoursUsedPercent, costUsedPercent: f.costUsedPercent,
      risksIssues: report ? report.risks_issues : previous?.risks_issues ?? null, // ASM-32 pre-fill
      nextWeekPlan: report?.next_week_plan ?? null, updatedAt: report?.updated_at.toISOString() ?? null };
  }
  async saveStatusReport(projectId: string, week: string, b: StatusReportInput, u: AuthUser) {
    const p = await this.access.pmOwnProject(u, projectId);
    if (p.status !== 'ACTIVE' && p.status !== 'ON_HOLD') throw conflict('BRL-053', 'MSG-028', { status: statusLabel(p.status) });
    const start = dateOnly(weekStart(week));
    await this.prisma.status_report.upsert({ where: { project_id_week_start: { project_id: projectId, week_start: start } },
      create: { project_id: projectId, week_start: start, risks_issues: b.risksIssues ?? null, next_week_plan: b.nextWeekPlan ?? null, updated_by: u.id },
      update: { risks_issues: b.risksIssues ?? null, next_week_plan: b.nextWeekPlan ?? null, updated_by: u.id, updated_at: new Date() } });
    return this.statusReport(projectId, week, u);
  }
  async statusReportPdf(projectId: string, week: string, u: AuthUser) {
    const r = await this.statusReport(projectId, week, u);
    const pr = r.project;
    const lines = [`Week ${week} - ${pr.client.name}`, '', `Project: ${pr.code} ${pr.name}`, `Start - End: ${pr.startDate} - ${pr.endDate}`, `Status: ${statusLabel(pr.status)}`,
      `Progress: ${pr.progressPercent === null ? '-' : pr.progressPercent + ' %'}`, `Budget used: Hours ${r.hoursUsedPercent ?? 0} % - Cost ${r.costUsedPercent ?? 0} %`, '', 'Milestones:',
      ...(r.milestones.length ? r.milestones.map((m) => `  ${m.name} - due ${m.dueDate} - ${m.status === 'ACHIEVED' ? 'Achieved ' + m.achievedAt : 'Open'}`) : ['  -']), '',
      'Risks and issues:', ...(r.risksIssues ?? '-').split(/\r?\n/), '', 'Plan for next week:', ...(r.nextWeekPlan ?? '-').split(/\r?\n/)];
    return { filename: `${pr.code}_status_${week}.pdf`, pdf: textPdf(`Status report - ${pr.code} ${pr.name}`, lines) };
  }
}
