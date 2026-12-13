// Implements: US-024 (BRL-045 reminders Friday 15:00 / Monday 09:00, MSG-067, MSG-068), US-028 (BRL-050 hourly budget check, MSG-069),
// architecture-overview jobs (outbox sender every minute). Time zone Asia/Ho_Chi_Minh.
import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PrismaService } from '../../prisma/prisma.service';
import { addDays, dateOnly, isoWeek, mondayOf, todayIso } from '../../common/time';
import { NotificationsService } from '../core/notifications.service';
import { BudgetService } from './budget.service';

const TZ = 'Asia/Ho_Chi_Minh';
const enabled = () => process.env.JOBS_ENABLED !== 'false';

@Injectable()
export class JobsService {
  private readonly log = new Logger('Jobs');
  constructor(private prisma: PrismaService, private notify: NotificationsService, private budget: BudgetService) {}

  async remind(weekStartIso: string, messageId: 'MSG-067' | 'MSG-068') {
    const week = isoWeek(weekStartIso);
    const people = await this.prisma.user.findMany({ where: { status: 'ACTIVE', system_role: { in: ['PROJECT_MANAGER', 'TEAM_MEMBER'] },
      timesheet_week: { none: { week_start: dateOnly(weekStartIso), status: { not: 'DRAFT' } } } } });
    for (const p of people) await this.notify.queue([p], messageId, { week }, [messageId === 'MSG-067' ? `Please submit your timesheet for week ${week}.` : `Your timesheet for week ${week} was due Monday 12:00. Please submit it now.`]);
    this.log.log(`${messageId} reminders for ${week}: ${people.length}`);
    return people.length;
  }

  @Cron('0 15 * * 5', { timeZone: TZ }) fridayReminder() { if (enabled()) return this.remind(mondayOf(todayIso()), 'MSG-067'); }
  @Cron('0 9 * * 1', { timeZone: TZ }) mondayReminder() { if (enabled()) return this.remind(addDays(mondayOf(todayIso()), -7), 'MSG-068'); }

  @Cron('0 * * * *', { timeZone: TZ })
  async budgetCheck() {
    if (!enabled()) return 0;
    const projects = await this.prisma.project.findMany({ where: { budget_warning_sent_at: null, status: { in: ['ACTIVE', 'ON_HOLD', 'COMPLETED'] } }, include: { user_project_pm_idTouser: true } });
    const figures = await this.budget.figures(projects.map((p) => p.id));
    const pmo = await this.prisma.user.findMany({ where: { system_role: 'PMO_MANAGER', status: 'ACTIVE' } });
    let sent = 0;
    for (const p of projects) {
      const f = figures.get(p.id)!;
      const n = Math.max(f.hoursUsedPercent ?? 0, f.costUsedPercent ?? 0);
      if (n < 80) continue; // BRL-050
      await this.notify.queue([p.user_project_pm_idTouser, ...pmo], 'MSG-069', { code: p.code, n }, [`Project ${p.code} ${p.name} has used ${f.hoursUsedPercent ?? 0} % of its budget hours and ${f.costUsedPercent ?? 0} % of its budget amount.`]);
      await this.prisma.project.update({ where: { id: p.id }, data: { budget_warning_sent_at: new Date() } }); // once per project (ASM-12)
      sent++;
    }
    return sent;
  }

  @Cron('* * * * *') outbox() { if (enabled()) return this.notify.flush(); }
}
