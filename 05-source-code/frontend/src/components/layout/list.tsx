// ADR-004 list helpers: server-side sort ("field" / "-field"), page and pageSize, debounced search.
import { useEffect, useState } from 'react';
import { Button } from '../ds';

export type SortState = { key: string; dir: 'asc' | 'desc' } | null;
export function useList(defaultSort: SortState, pageSize = 20) {
  const [sort, setSort] = useState<SortState>(defaultSort);
  const [page, setPage] = useState(1);
  const sortParam = sort ? (sort.dir === 'desc' ? '-' : '') + sort.key : undefined;
  return { sort, onSort: (s: SortState) => { setSort(s); setPage(1); }, page, setPage, pageSize, sortParam };
}
export function useDebounced<T>(value: T, ms = 300): T {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}
/** "Page 1 of 3 · 20 rows per page" with previous / next. */
export function Pager({ page, pageSize, total, onPage }: { page: number; pageSize: number; total?: number; onPage: (p: number) => void }) {
  const pages = Math.max(1, Math.ceil((total ?? 0) / pageSize));
  return (
    <span className="pt-row-center">
      <span className="ax-num">Page {page} of {pages} · {pageSize} rows per page</span>
      {pages > 1 && <>
        <Button size="sm" variant="tertiary" icon="chevron-left" label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} />
        <Button size="sm" variant="tertiary" icon="chevron-right" label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} />
      </>}
    </span>
  );
}
export const ALL = '';
