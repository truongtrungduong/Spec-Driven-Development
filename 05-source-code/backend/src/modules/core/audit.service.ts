// Implements: US-025, BRL-046 – audit log for sign-in, failed sign-in, project status change, timesheet approval/rejection
import { Injectable } from '@nestjs/common';
import { audit_action, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}
  record(action: audit_action, userId: string | null, entityType: string | null, entityId: string | null, details?: string, tx?: Prisma.TransactionClient) {
    return (tx ?? this.prisma).audit_log.create({ data: { action, user_id: userId, entity_type: entityType, entity_id: entityId, details: details?.slice(0, 1000) } });
  }
}
