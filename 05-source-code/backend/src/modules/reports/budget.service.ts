// Implements: US-027, US-028, BRL-048, BRL-049, BRL-050 | API-056 – approved hours, actual cost at the rate valid when approved
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { num } from '../../common/paging';

export interface BudgetFigures { approvedHours: number; actualCost: number; hoursUsedPercent: number | null; costUsedPercent: number | null }

@Injectable()
export class BudgetService {
  constructor(private prisma: PrismaService) {}

  async figures(projectIds: string[]): Promise<Map<string, BudgetFigures>> {
    const out = new Map<string, BudgetFigures>();
    if (!projectIds.length) return out;
    const [projects, blocks, history, roles] = await Promise.all([
      this.prisma.project.findMany({ where: { id: { in: projectIds } } }),
      this.prisma.timesheet_block.findMany({ where: { project_id: { in: projectIds }, status: 'APPROVED' }, include: { time_entry: true, timesheet_week: { include: { user: true } } } }),
      this.prisma.job_role_rate_history.findMany({ orderBy: { valid_from: 'desc' } }),
      this.prisma.job_role.findMany(),
    ]);
    const rateAt = (jobRoleId: string, at: Date) => { // BRL-048, ASM-25
      const h = history.find((r) => r.job_role_id === jobRoleId && r.valid_from <= at);
      if (h) return num(h.hourly_cost_rate);
      return num(roles.find((r) => r.id === jobRoleId)?.hourly_cost_rate);
    };
    for (const p of projects) {
      let hours = 0, cost = 0;
      for (const b of blocks.filter((x) => x.project_id === p.id)) {
        const h = b.time_entry.reduce((a, e) => a + num(e.hours), 0);
        hours += h;
        cost += h * rateAt(b.timesheet_week.user.job_role_id, b.decided_at ?? b.updated_at);
      }
      const bh = num(p.budget_hours), ba = num(p.budget_amount);
      out.set(p.id, { approvedHours: hours, actualCost: Math.round(cost * 100) / 100, hoursUsedPercent: bh > 0 ? Math.round((hours / bh) * 100) : null, costUsedPercent: ba > 0 ? Math.round((cost / ba) * 100) : null }); // BRL-049
    }
    return out;
  }

  async project(projectId: string) {
    const p = await this.prisma.project.findUniqueOrThrow({ where: { id: projectId } });
    const f = (await this.figures([projectId])).get(projectId)!;
    return { projectId, budgetHours: num(p.budget_hours), approvedHours: f.approvedHours, hoursUsedPercent: f.hoursUsedPercent ?? 0, budgetAmount: num(p.budget_amount), actualCost: f.actualCost,
      costUsedPercent: f.costUsedPercent ?? 0, warningSentAt: p.budget_warning_sent_at?.toISOString() ?? null };
  }
}
