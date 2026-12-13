// Implements: ADR-002 (JWT), role-permission-matrix.md (RolesGuard)
import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
import { system_role } from '@prisma/client';

export const IS_PUBLIC = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC, true);
export const ROLES = 'roles';
export const Roles = (...roles: system_role[]) => SetMetadata(ROLES, roles);
/** Endpoint usable while must_change_password is true (BRL-007). */
export const ALLOW_PENDING_PASSWORD = 'allowPendingPassword';
export const AllowPendingPassword = () => SetMetadata(ALLOW_PENDING_PASSWORD, true);

export interface AuthUser { id: string; fullName: string; email: string; role: system_role; mustChangePassword: boolean }
export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext): AuthUser => ctx.switchToHttp().getRequest().user);
