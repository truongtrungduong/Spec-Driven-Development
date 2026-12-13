// Implements: ADR-003 (error model { code, message, messageId, details })
import { HttpException, HttpStatus } from '@nestjs/common';
import { msg } from './messages';

export interface ErrorDetail { field?: string; code: string; message: string }

export class ApiError extends HttpException {
  constructor(status: number, public readonly code: string, public readonly messageId: string | undefined, message: string, public readonly details: ErrorDetail[] = []) {
    super({ code, message, messageId, details }, status);
  }
}

/** Business rule broken by valid data → 422 (or another status when given). */
export const rule = (brl: string, msgId: string, params: Record<string, string | number> = {}, status = 422, details: ErrorDetail[] = []) =>
  new ApiError(status, brl, msgId, msg(msgId, params), details);
/** State or uniqueness conflict → 409. */
export const conflict = (brl: string, msgId: string, params: Record<string, string | number> = {}) => rule(brl, msgId, params, HttpStatus.CONFLICT);
export const forbidden = () => new ApiError(HttpStatus.FORBIDDEN, 'FORBIDDEN', 'MSG-029', msg('MSG-029'));
export const notFound = () => new ApiError(HttpStatus.NOT_FOUND, 'NOT_FOUND', undefined, 'The item does not exist.');
export const unauthenticated = (msgId?: string) => new ApiError(HttpStatus.UNAUTHORIZED, 'UNAUTHENTICATED', msgId, msgId ? msg(msgId) : 'Sign in to continue.');
/** Field-level validation error → 400. */
export const invalid = (field: string, code: string, msgId: string, params: Record<string, string | number> = {}) =>
  new ApiError(HttpStatus.BAD_REQUEST, code, msgId, msg(msgId, params), [{ field, code, message: msg(msgId, params) }]);
