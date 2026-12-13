// Implements: US-011, US-012, BRL-017, BRL-020, BRL-021, BRL-022, BRL-023, BRL-028 | API-025…API-031
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { conflict, forbidden, notFound } from '../../common/errors';
import { dateOnly, iso, todayIso } from '../../common/time';
import { AccessService } from '../core/access.service';
import { MilestoneInput, MilestoneUpdate } from './projects.dto';

@Injectable()
export class MembersService {
  constructor(private prisma: PrismaService, private access: AccessService) {}

  async members(projectId: string, u: AuthUser) {
    const p = await this.access.viewProject(u, projectId);
    const rows = await this.prisma.project_member.findMany({ where: { project_id: projectId, removed_at: null }, include: { user: { include: { job_role: true } } }, orderBy: { user: { full_name: 'asc' } } });
    return { items: rows.map((m) => ({ userId: m.user_id, fullName: m.user.full_name, email: m.user.email, jobRole: m.user.job_role.name, systemRole: m.user.system_role, addedAt: m.added_at.toISOString(), isPm: m.user_id === p.pm_id })) };
  }

  /** BRL-020: Active Project Managers and Team Members who are not current members. */
  private candidateWhere(projectId: string, q?: string): Prisma.userWhereInput {
    return { status: 'ACTIVE', system_role: { in: ['PROJECT_MANAGER', 'TEAM_MEMBER'] }, project_member: { none: { project_id: projectId, removed_at: null } },
      ...(q ? { OR: [{ full_name: { contains: q, mode: 'insensitive' } }, { email: { contains: q, mode: 'insensitive' } }] } : {}) };
  }

  async candidates(projectId: string, q: string | undefined, u: AuthUser) {
    await this.access.pmOwnProject(u, projectId);
    const rows = await this.prisma.user.findMany({ where: this.candidateWhere(projectId, q), include: { job_role: true }, orderBy: { full_name: 'asc' }, take: 50 });
    return { items: rows.map((x) => ({ userId: x.id, fullName: x.full_name, email: x.email, jobRole: x.job_role.name, systemRole: x.system_role, addedAt: new Date().toISOString(), isPm: false })) };
  }

  async add(projectId: string, userIds: string[], u: AuthUser) {
    await this.access.pmEditableProject(u, projectId);
    const ok = await this.prisma.user.findMany({ where: { id: { in: userIds }, ...this.candidateWhere(projectId) }, select: { id: true } });
    if (ok.length !== new Set(userIds).size) throw conflict('BRL-020', 'MSG-029');
    await this.prisma.project_member.createMany({ data: ok.map((x) => ({ project_id: projectId, user_id: x.id })) });
    return this.members(projectId, u);
  }

  async remove(projectId: string, userId: string, u: AuthUser) {
    const p = await this.access.pmEditableProject(u, projectId);
    if (userId === p.pm_id) throw conflict('BRL-021', 'MSG-032'); // BRL-021
    const m = await this.prisma.project_member.findFirst({ where: { project_id: projectId, user_id: userId, removed_at: null } });
    if (!m) throw notFound();
    await this.prisma.project_member.update({ where: { id: m.id }, data: { removed_at: new Date() } }); // BRL-022: hours are kept
  }

  // ---- Milestones (US-012) ----
  private async milestoneDto(id: string) {
    const m = await this.prisma.milestone.findUniqueOrThrow({ where: { id } });
    const [taskCount, doneTaskCount] = await Promise.all([this.prisma.task.count({ where: { milestone_id: id } }), this.prisma.task.count({ where: { milestone_id: id, status: 'DONE' } })]);
    return { id: m.id, projectId: m.project_id, name: m.name, dueDate: iso(m.due_date), status: m.status, achievedAt: iso(m.achieved_at), taskCount, doneTaskCount };
  }

  async milestones(projectId: string, u: AuthUser) {
    await this.access.viewProject(u, projectId);
    const rows = await this.prisma.milestone.findMany({ where: { project_id: projectId }, orderBy: [{ due_date: 'asc' }, { name: 'asc' }] });
    return { items: await Promise.all(rows.map((m) => this.milestoneDto(m.id))) };
  }

  async createMilestone(projectId: string, b: MilestoneInput, u: AuthUser) {
    await this.access.pmEditableProject(u, projectId);
    const m = await this.prisma.milestone.create({ data: { project_id: projectId, name: b.name.trim(), due_date: dateOnly(b.dueDate) } });
    return this.milestoneDto(m.id);
  }

  async updateMilestone(id: string, b: MilestoneUpdate, u: AuthUser) {
    const m = await this.prisma.milestone.findUnique({ where: { id } });
    if (!m) throw notFound();
    const p = await this.access.viewProject(u, m.project_id);
    if (p.pm_id !== u.id) throw forbidden(); // BRL-028
    this.access.assertEditable(p);
    await this.prisma.milestone.update({ where: { id }, data: { name: b.name?.trim(), due_date: b.dueDate ? dateOnly(b.dueDate) : undefined, updated_at: new Date(),
      ...(b.status ? { status: b.status, achieved_at: b.status === 'ACHIEVED' ? (m.achieved_at ?? dateOnly(todayIso())) : null } : {}) } }); // ASM-15 reopen
    return this.milestoneDto(id);
  }
}
