// Client-side checks that mirror the data-dictionary limits (frontend-design.md §7). The API repeats every check.
import { MSG } from './messages';

export const required = (v: unknown) => (v === undefined || v === null || String(v).trim() === '' ? MSG['MSG-013'] : undefined);
export const maxLen = (v: string | undefined, n: number) => (v && v.length > n ? MSG['MSG-020'].replace('{n}', String(n)) : undefined);
export const email = (v: string) => (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? MSG['MSG-014'] : undefined);
export const password = (v: string) => (v && !(v.length >= 10 && /[A-Za-z]/.test(v) && /\d/.test(v)) ? MSG['MSG-005'] : undefined); // BRL-004
export const quarter = (n: number) => Math.abs(n * 4 - Math.round(n * 4)) < 1e-9; // BRL-034: steps of 0.25 h

/** Run checks per field and return the first message of each failing field. */
export function check(rules: Record<string, (string | undefined)[]>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, list] of Object.entries(rules)) { const m = list.find(Boolean); if (m) out[k] = m; }
  return out;
}
