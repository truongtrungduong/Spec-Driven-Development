// Implements: US-001, US-002, BRL-003, BRL-004, BRL-005, BRL-006, BRL-007, BRL-046 | API-001, API-002, API-003, API-004 (ADR-002)
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../core/audit.service';
import { ApiError, rule } from '../../common/errors';
import { msg } from '../../common/messages';
import { AuthUser } from '../../common/auth.decorators';
import { SESSION_MINUTES } from '../../common/auth.guard';

const MAX_FAILED = 5, LOCK_MINUTES = 15; // BRL-005

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService, private audit: AuditService) {}

  async login(email: string, password: string) {
    const now = new Date();
    const user = await this.prisma.user.findUnique({ where: { email }, include: { job_role: true } });
    const wrong = () => new ApiError(401, 'UNAUTHENTICATED', 'MSG-001', msg('MSG-001'));
    if (!user) { await this.audit.record('SIGN_IN_FAILED', null, 'user', null, `email=${email}`); throw wrong(); }
    if (user.locked_until && user.locked_until > now) throw new ApiError(423, 'BRL-005', 'MSG-002', msg('MSG-002'));
    if (!(await bcrypt.compare(password, user.password_hash))) {
      const attempts = user.failed_attempts + 1;
      const lock = attempts >= MAX_FAILED;
      await this.prisma.user.update({ where: { id: user.id }, data: lock ? { failed_attempts: 0, locked_until: new Date(now.getTime() + LOCK_MINUTES * 60_000) } : { failed_attempts: attempts } });
      await this.audit.record('SIGN_IN_FAILED', user.id, 'user', user.id, lock ? 'account locked' : `attempt ${attempts}`);
      if (lock) throw new ApiError(423, 'BRL-005', 'MSG-002', msg('MSG-002'));
      throw wrong();
    }
    if (user.status !== 'ACTIVE') throw new ApiError(401, 'BRL-003', 'MSG-003', msg('MSG-003'));
    await this.prisma.user.update({ where: { id: user.id }, data: { failed_attempts: 0, locked_until: null, last_activity_at: now } });
    await this.audit.record('SIGN_IN', user.id, 'user', user.id);
    const accessToken = await this.jwt.signAsync({ sub: user.id, tv: user.token_version });
    return { accessToken, expiresIn: SESSION_MINUTES * 60, user: this.current(user) };
  }

  async logout(u: AuthUser) {
    await this.prisma.user.update({ where: { id: u.id }, data: { token_version: { increment: 1 }, last_activity_at: null } });
  }

  async me(u: AuthUser) {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: u.id }, include: { job_role: true } });
    return this.current(user);
  }

  async changePassword(u: AuthUser, currentPassword: string, newPassword: string) {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: u.id } });
    if (!(await bcrypt.compare(currentPassword, user.password_hash))) throw rule('US-002', 'MSG-073');
    await this.prisma.user.update({ where: { id: u.id }, data: { password_hash: await bcrypt.hash(newPassword, 12), must_change_password: false } });
  }

  private current(user: { id: string; full_name: string; email: string; system_role: any; must_change_password: boolean; job_role: { name: string } }) {
    return { id: user.id, fullName: user.full_name, email: user.email, systemRole: user.system_role, jobRole: user.job_role.name, mustChangePassword: user.must_change_password };
  }
}
