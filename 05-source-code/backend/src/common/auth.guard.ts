// Implements: ADR-002 (JWT HS256, sliding 30-minute session, X-Refreshed-Token, token_version), BRL-006, BRL-007, NFR-022
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { ALLOW_PENDING_PASSWORD, AuthUser, IS_PUBLIC, ROLES } from './auth.decorators';
import { ApiError, forbidden, unauthenticated } from './errors';
import { msg } from './messages';

export const SESSION_MINUTES = 30;

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private reflector: Reflector, private jwt: JwtService, private prisma: PrismaService) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const targets = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, targets)) return true;
    const req = ctx.switchToHttp().getRequest();
    const res = ctx.switchToHttp().getResponse();
    const header: string = req.headers.authorization ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) throw unauthenticated();
    let payload: { sub: string; tv: number };
    try { payload = await this.jwt.verifyAsync(token); } catch { throw unauthenticated('MSG-004'); }
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || user.status !== 'ACTIVE' || user.token_version !== payload.tv) throw unauthenticated('MSG-004');
    const now = new Date();
    if (user.last_activity_at && now.getTime() - user.last_activity_at.getTime() > SESSION_MINUTES * 60_000) throw unauthenticated('MSG-004'); // BRL-006
    await this.prisma.user.update({ where: { id: user.id }, data: { last_activity_at: now } });
    res.setHeader('X-Refreshed-Token', await this.jwt.signAsync({ sub: user.id, tv: user.token_version }));
    const authUser: AuthUser = { id: user.id, fullName: user.full_name, email: user.email, role: user.system_role, mustChangePassword: user.must_change_password };
    req.user = authUser;
    if (authUser.mustChangePassword && !this.reflector.getAllAndOverride<boolean>(ALLOW_PENDING_PASSWORD, targets)) {
      throw new ApiError(403, 'BRL-007', 'MSG-006', msg('MSG-006')); // BRL-007: change the password first
    }
    const roles = this.reflector.getAllAndOverride<string[]>(ROLES, targets);
    if (roles && roles.length && !roles.includes(authUser.role)) throw forbidden();
    return true;
  }
}
