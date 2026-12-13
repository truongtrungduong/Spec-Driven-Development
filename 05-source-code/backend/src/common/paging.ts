// Implements: ADR-004 (page, pageSize ≤ 100, sort "field,-field")
export interface PageQuery { page?: number; pageSize?: number; sort?: string }
export function paging(q: PageQuery, defaultSize = 20) {
  const page = Math.max(1, Number(q.page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(q.pageSize) || defaultSize));
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}
/** Parse "name,-endDate" into Prisma orderBy using a whitelist map of API field → Prisma path. */
export function orderBy(sort: string | undefined, map: Record<string, (dir: 'asc' | 'desc') => object>, fallback: object[]): object[] {
  if (!sort) return fallback;
  const out: object[] = [];
  for (const raw of sort.split(',')) {
    const dir = raw.startsWith('-') ? 'desc' : 'asc';
    const key = raw.replace(/^[-+]/, '').trim();
    if (map[key]) out.push(map[key](dir));
  }
  return out.length ? out : fallback;
}
export const num = (d: unknown): number => (d === null || d === undefined ? 0 : Number(d));
export const numOrNull = (d: unknown): number | null => (d === null || d === undefined ? null : Number(d));
