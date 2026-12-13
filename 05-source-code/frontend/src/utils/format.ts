// Implements: ASM-36 (dd/mm/yyyy), ASM-37 (USD), US-018 (ISO week label) – frontend-design.md §8
import { formatDate } from '../components/ds';

export const date = (iso?: string | null) => (iso ? formatDate(iso.slice(0, 10)) : '–');
/** dd/mm/yyyy HH:mm in Asia/Ho_Chi_Minh (the API returns UTC instants). */
export function dateTime(iso?: string | null): string {
  if (!iso) return '–';
  const d = new Date(new Date(iso).getTime() + 7 * 3600_000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}
export const usd = (n?: number | null) => (n == null ? '–' : n.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' USD');
export const hours = (n?: number | null) => (n == null ? '–' : Math.round(n * 100) / 100 + ' h');

/** Today in UTC+7 as yyyy-mm-dd. */
export function todayIso(): string { return new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10); }
export function addDays(iso: string, n: number): string {
  const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
}
/** ISO week (yyyy-Www) of a yyyy-mm-dd date. */
export function isoWeek(iso: string): string {
  const d = new Date(iso + 'T00:00:00Z');
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const year = d.getUTCFullYear();
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const week = 1 + Math.round(((d.getTime() - jan4.getTime()) / 86400000 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
  return `${year}-W${String(week).padStart(2, '0')}`;
}
/** Monday (yyyy-mm-dd) of an ISO week. */
export function weekStart(week: string): string {
  const [y, w] = week.split('-W').map(Number);
  const jan4 = new Date(Date.UTC(y, 0, 4));
  const monday = new Date(jan4); monday.setUTCDate(jan4.getUTCDate() - ((jan4.getUTCDay() + 6) % 7) + (w - 1) * 7);
  return monday.toISOString().slice(0, 10);
}
export const shiftWeek = (week: string, n: number) => isoWeek(addDays(weekStart(week), 7 * n));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function shortDay(iso: string) { const d = new Date(iso + 'T00:00:00Z'); return `${String(d.getUTCDate()).padStart(2, '0')} ${MON[d.getUTCMonth()]}`; }
/** "2026-W50 (07 Dec – 13 Dec 2026)" */
export function weekLabel(week: string): string {
  const s = weekStart(week), e = addDays(s, 6);
  return `${week} (${shortDay(s)} – ${shortDay(e)} ${e.slice(0, 4)})`;
}
export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
/** Local calendar date of a DatePicker value → yyyy-mm-dd. */
export function isoOf(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
/** "66,000" → 66000; empty or invalid → NaN. */
export const parseNumber = (s: string) => (s.trim() === '' ? NaN : Number(s.replace(/,/g, '')));
