// Implements: US-003, US-004, US-026, BRL-001, BRL-002, BRL-003, BRL-004, BRL-005, BRL-007, BRL-047, BRL-054 | API-005…API-013, API-055
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { conflict, notFound } from '../../common/errors';
import { orderBy, paging, numOrNull } from '../../common/paging';
import { UserCreate, UserListQuery, UserUpdate } from './users.dto';

type UserRow = Prisma.userGetPayload<{ include: { job_role: true } }>;

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  toDto(u: UserRow) {
    return { id: u.id, fullName: u.full_name, email: u.email, jobRoleId: u.job_role_id, jobRole: u.job_role.name, systemRole: u.system_role, status: u.status,
      locked: !!u.locked_until && u.locked_until > new Date(), mustChangePassword: u.must_change_password, createdAt: u.created_at.toISOString() };
  }

  async list(q: UserListQuery) {
    const p = paging(q);
    const where: Prisma.userWhereInput = {
      ...(q.q ? { OR: [{ full_name: { contains: q.q, mode: 'insensitive' } }, { email: { contains: q.q, mode: 'insensitive' } }] } : {}),
      ...(q.systemRole ? { system_role: q.systemRole } : {}), ...(q.status ? { status: q.status } : {}) };
    const sort = orderBy(q.sort, { fullName: (d) => ({ full_name: d }), email: (d) => ({ email: d }), jobRole: (d) => ({ job_role: { name: d } }), systemRole: (d) => ({ system_role: d }), status: (d) => ({ status: d }) }, [{ full_name: 'asc' }]);
    const [items, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({ where, include: { job_role: true }, orderBy: sort as any, skip: p.skip, take: p.take }), this.prisma.user.count({ where })]);
    return { items: items.map((u) => this.toDto(u)), page: p.page, pageSize: p.pageSize, total };
  }

  async get(id: string) {
    const u = await this.prisma.user.findUnique({ where: { id }, include: { job_role: true } });
    if (!u) throw notFound();
    return u;
  }

  private async assertEmailFree(email: string, exceptId?: string) {
    const other = await this.prisma.user.findUnique({ where: { email } });
    if (other && other.id !== exceptId) throw conflict('BRL-001', 'MSG-009');
  }
  private async assertJobRole(id: string) { if (!(await this.prisma.job_role.findUnique({ where: { id } }))) throw notFound(); }

  async create(b: UserCreate, by: AuthUser) {
    await this.assertEmailFree(b.email);
    await this.assertJobRole(b.jobRoleId);
    const u = await this.prisma.user.create({ data: { full_name: b.fullName.trim(), email: b.email.trim(), job_role_id: b.jobRoleId, system_role: b.systemRole,
      password_hash: await bcrypt.hash(b.temporaryPassword, 12), must_change_password: true /* BRL-007, ASM-27 */, created_by: by.id, updated_by: by.id }, include: { job_role: true } });
    return this.toDto(u);
  }

  async update(id: string, b: UserUpdate, by: AuthUser) {
    await this.get(id);
    if (b.email) await this.assertEmailFree(b.email, id);
    if (b.jobRoleId) await this.assertJobRole(b.jobRoleId);
    const u = await this.prisma.user.update({ where: { id }, include: { job_role: true }, data: { full_name: b.fullName?.trim(), email: b.email?.trim(), job_role_id: b.jobRoleId, system_role: b.systemRole, updated_by: by.id, updated_at: new Date() } });
    return this.toDto(u);
  }

  async setStatus(id: string, status: 'ACTIVE' | 'INACTIVE', by: AuthUser) {
    await this.get(id);
    if (status === 'INACTIVE' && id === by.id) throw conflict('BRL-054', 'MSG-029'); // BRL-054: no self-deactivation
    const u = await this.prisma.user.update({ where: { id }, include: { job_role: true },
      data: { status, updated_by: by.id, updated_at: new Date(), ...(status === 'INACTIVE' ? { token_version: { increment: 1 } } : {}) } });
    return this.toDto(u);
  }

  async unlock(id: string, by: AuthUser) {
    await this.get(id);
    const u = await this.prisma.user.update({ where: { id }, include: { job_role: true }, data: { locked_until: null, failed_attempts: 0, updated_by: by.id, updated_at: new Date() } });
    return this.toDto(u);
  }

  async resetPassword(id: string, temporaryPassword: string, by: AuthUser) {
    await this.get(id);
    await this.prisma.user.update({ where: { id }, data: { password_hash: await bcrypt.hash(temporaryPassword, 12), must_change_password: true, token_version: { increment: 1 }, updated_by: by.id, updated_at: new Date() } });
  }

  // ---- Job roles (BRL-002, BRL-047, BRL-048) ----
  async jobRoles() {
    const items = await this.prisma.job_role.findMany({ orderBy: { name: 'asc' } });
    return { items: items.map((j) => ({ id: j.id, name: j.name, hourlyCostRate: numOrNull(j.hourly_cost_rate), rateChangedAt: j.rate_changed_at?.toISOString() ?? null })) };
  }

  async updateRate(id: string, rate: number, by: AuthUser) {
    if (!(await this.prisma.job_role.findUnique({ where: { id } }))) throw notFound();
    const now = new Date();
    const j = await this.prisma.$transaction(async (tx) => {
      await tx.job_role_rate_history.create({ data: { job_role_id: id, hourly_cost_rate: rate, valid_from: now, changed_by: by.id } }); // BRL-048: keep history
      return tx.job_role.update({ where: { id }, data: { hourly_cost_rate: rate, rate_changed_at: now, updated_at: now } });
    });
    return { id: j.id, name: j.name, hourlyCostRate: numOrNull(j.hourly_cost_rate), rateChangedAt: j.rate_changed_at?.toISOString() ?? null };
  }
}
