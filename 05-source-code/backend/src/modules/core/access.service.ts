// Implements: BRL-008 (project visibility), BRL-017 (editable statuses, PM-only), role-permission-matrix.md data scopes
import { Injectable } from '@nestjs/common';
import { project, project_status } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/auth.decorators';
import { conflict, forbidden, notFound } from '../../common/errors';

export const EDITABLE: project_status[] = ['DRAFT', 'ACTIVE', 'ON_HOLD'];
const LABEL: Record<project_status, string> = { DRAFT: 'Draft', PENDING_APPROVAL: 'Pending Approval', ACTIVE: 'Active', ON_HOLD: 'On Hold', COMPLETED: 'Completed', CANCELLED: 'Cancelled' };
export const statusLabel = (s: project_status) => LABEL[s];

@Injectable()
export class AccessService {
  constructor(private prisma: PrismaService) {}

  isMember(projectId: string, userId: string) {
    return this.prisma.project_member.findFirst({ where: { project_id: projectId, user_id: userId, removed_at: null } }).then((m) => !!m);
  }

  /** Load a project the user may see (BRL-008); outside the scope it is "not found" (ADR-003). */
  async viewProject(user: AuthUser, projectId: string): Promise<project> {
    const p = await this.prisma.project.findUnique({ where: { id: projectId } });
    if (!p) throw notFound();
    if (user.role === 'DIRECTOR' || user.role === 'PMO_MANAGER') return p;
    if ((user.role === 'PROJECT_MANAGER' || user.role === 'TEAM_MEMBER') && (await this.isMember(p.id, user.id))) return p;
    throw notFound();
  }

  /** PM-own project, editable status (BRL-017, BRL-028). */
  async pmEditableProject(user: AuthUser, projectId: string): Promise<project> {
    const p = await this.viewProject(user, projectId);
    if (p.pm_id !== user.id) throw forbidden();
    this.assertEditable(p);
    return p;
  }

  async pmOwnProject(user: AuthUser, projectId: string): Promise<project> {
    const p = await this.viewProject(user, projectId);
    if (p.pm_id !== user.id) throw forbidden();
    return p;
  }

  assertEditable(p: project) {
    if (!EDITABLE.includes(p.status)) throw conflict('BRL-017', 'MSG-028', { status: LABEL[p.status] });
  }
}
