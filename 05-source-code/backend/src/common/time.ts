// Implements: BRL-031 (ISO week YYYY-Www, Monday–Sunday), BRL-036 (deadline Monday 12:00), BRL-039 (Wednesday 18:00),
// BRL-034 (today), BRL-027 (overdue). Business time zone: Asia/Ho_Chi_Minh (UTC+7, no daylight saving).
import { invalid } from './errors';

export const TZ_OFFSET_MS = 7 * 3600_000;

/** Calendar date (YYYY-MM-DD) in the business time zone. */
export function todayIso(now = new Date()): string { return new Date(now.getTime() + TZ_OFFSET_MS).toISOString().slice(0, 10); }
/** Date column (UTC midnight) → YYYY-MM-DD. */
export function iso(d: Date | null | undefined): string | null { return d ? d.toISOString().slice(0, 10) : null; }
/** YYYY-MM-DD → Date at UTC midnight (how Prisma stores @db.Date). */
export function dateOnly(s: string): Date { return new Date(s + 'T00:00:00.000Z'); }
export function addDays(s: string, n: number): string { const d = dateOnly(s); d.setUTCDate(d.getUTCDate() + n); return iso(d)!; }

/** Monday of the ISO week that contains the date. */
export function mondayOf(s: string): string { const d = dateOnly(s); const dow = (d.getUTCDay() + 6) % 7; return addDays(s, -dow); }

/** "2026-W50" → Monday "2026-12-07". */
export function weekStart(week: string, field = 'week'): string {
  const m = /^(\d{4})-W(\d{2})$/.exec(week ?? '');
  if (!m) throw invalid(field, 'VALIDATION', 'MSG-013');
  const year = +m[1], w = +m[2];
  const jan4 = `${year}-01-04`;
  const start = addDays(mondayOf(jan4), (w - 1) * 7);
  if (w < 1 || w > 53 || isoWeek(start) !== week) throw invalid(field, 'VALIDATION', 'MSG-013');
  return start;
}
/** Date → "YYYY-Www". */
export function isoWeek(s: string): string {
  const thursday = addDays(mondayOf(s), 3);
  const year = +thursday.slice(0, 4);
  const firstMonday = mondayOf(`${year}-01-04`);
  const w = Math.round((dateOnly(mondayOf(s)).getTime() - dateOnly(firstMonday).getTime()) / (7 * 86400_000)) + 1;
  return `${year}-W${String(w).padStart(2, '0')}`;
}
/** Local wall-clock time in UTC+7 → absolute Date. */
export function localDateTime(dateIso: string, hh: number, mm = 0): Date { return new Date(dateOnly(dateIso).getTime() + (hh * 60 + mm) * 60_000 - TZ_OFFSET_MS); }
/** BRL-036: Monday 12:00 after the week. */
export function submissionDeadline(weekStartIso: string): Date { return localDateTime(addDays(weekStartIso, 7), 12); }
/** BRL-039: Wednesday 18:00 after the week. */
export function approvalDeadline(weekStartIso: string): Date { return localDateTime(addDays(weekStartIso, 9), 18); }
