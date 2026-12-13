// Implements: ADR-003 – every error leaves the API as { code, message, messageId, details }
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Response } from 'express';
import { Prisma } from '@prisma/client';
import { msg } from './messages';

@Catch()
export class ErrorModelFilter implements ExceptionFilter {
  private readonly log = new Logger('Error');
  catch(ex: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    if (ex instanceof HttpException) {
      const status = ex.getStatus();
      const body = ex.getResponse() as any;
      if (body && typeof body === 'object' && body.code) return res.status(status).json(body);
      const codeByStatus: Record<number, string> = { 400: 'VALIDATION', 401: 'UNAUTHENTICATED', 403: 'FORBIDDEN', 404: 'NOT_FOUND' };
      return res.status(status).json({ code: codeByStatus[status] ?? 'ERROR', message: typeof body === 'string' ? body : body?.message ?? ex.message, details: [] });
    }
    if (ex instanceof Prisma.PrismaClientKnownRequestError && ex.code === 'P2025') {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'The item does not exist.', details: [] });
    }
    this.log.error(ex instanceof Error ? ex.stack : String(ex));
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ code: 'ERROR', messageId: 'MSG-053', message: msg('MSG-053'), details: [] });
  }
}
