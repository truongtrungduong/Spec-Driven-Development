// Implements: US-023, BRL-044 (event emails MSG-061…MSG-066), US-024 (MSG-067, MSG-068), US-028 (MSG-069) – written to the email outbox (T-01)
import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { msg } from '../../common/messages';

export interface Recipient { email: string; full_name: string; status?: string }

@Injectable()
export class NotificationsService {
  private readonly log = new Logger('Outbox');
  constructor(private prisma: PrismaService) {}

  /** Queue one email per Active recipient. The user action never fails because of email (US-023 Error state). */
  async queue(recipients: Recipient[], messageId: string, params: Record<string, string | number>, lines: string[], tx?: Prisma.TransactionClient) {
    const db = tx ?? this.prisma;
    const subject = msg(messageId, params).slice(0, 200);
    for (const r of recipients) {
      if (r.status && r.status !== 'ACTIVE') continue; // inactive recipients get no email
      const body = [`Hello ${r.full_name},`, '', ...lines, '', 'Open in Northwind PMS: http://localhost:5173', '', 'This is an automatic message from Northwind PMS.'].join('\n');
      await db.email_outbox.create({ data: { to_address: r.email, subject, body, message_id: messageId } });
    }
  }

  /** Outbox sender (architecture-overview: every minute). Without an SMTP relay configured, emails are written to the log. */
  async flush() {
    const pending = await this.prisma.email_outbox.findMany({ where: { status: 'PENDING', attempts: { lt: 5 } }, take: 50, orderBy: { created_at: 'asc' } });
    for (const e of pending) {
      try {
        this.log.log(`to=${e.to_address} subject="${e.subject}"`);
        await this.prisma.email_outbox.update({ where: { id: e.id }, data: { status: 'SENT', sent_at: new Date(), attempts: { increment: 1 } } });
      } catch (err) {
        await this.prisma.email_outbox.update({ where: { id: e.id }, data: { attempts: { increment: 1 }, last_error: String(err).slice(0, 1000), status: e.attempts + 1 >= 5 ? 'FAILED' : 'PENDING' } });
      }
    }
  }
}
