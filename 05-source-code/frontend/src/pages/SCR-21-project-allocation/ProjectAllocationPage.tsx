// Implements: SCR-21 | US-030 (R2) | API-059 | BRL-051
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, DataTable, EmptyState } from '../../components/ds';
import { ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { api, errorText, qs, type S } from '../../api/client';
import { addDays, date, todayIso } from '../../utils/format';
import { WEEKS, mondayOf, rangeLabel } from '../SCR-20-resource-allocation/ResourceAllocationPage';

type Row = { id: string; person?: string; cells?: Record<string, number | null>; total?: boolean };

export function ProjectAllocationPage() {
  return <ProjectFrame active="allocation">{(p) => <Allocation p={p} />}</ProjectFrame>;
}

function Allocation({ p }: { p: Project }) {
  const [from, setFrom] = useState(() => mondayOf(todayIso()));
  const q = useQuery({ queryKey: ['project-allocations', p.id, from], queryFn: () => api.get<S['AllocationGrid']>(`/projects/${p.id}/allocations` + qs({ fromWeek: from, weeks: WEEKS })) });
  const weeks = q.data?.weeks ?? [];
  const rows: Row[] = (q.data?.people ?? []).map((x) => {
    const r = x.rows?.find((y) => y.project?.id === p.id);
    return { id: x.user!.id, person: x.user!.fullName, cells: Object.fromEntries((r?.cells ?? []).map((c) => [c.weekStart!, c.percent ?? null])) };
  }).filter((r) => Object.values(r.cells).some((v) => v));
  const all = rows.length ? [...rows, { id: 'total', total: true }] : [];
  return (
    <>
      <div className="pt-row-center">
        <Button size="sm" variant="tertiary" icon="chevron-left" label="Earlier weeks" onClick={() => setFrom(addDays(from, -7 * WEEKS))} />
        <span className="pt-h3 ax-num">{rangeLabel(from, WEEKS)}</span>
        <Button size="sm" variant="tertiary" icon="chevron-right" label="Later weeks" onClick={() => setFrom(addDays(from, 7 * WEEKS))} />
      </div>
      <DataTable<Row> caption={`Allocation to ${p.code}`} rowKey="id" rows={all} loading={q.isLoading} error={q.isError ? errorText(q.error) : undefined} onRetry={() => q.refetch()}
        empty={<EmptyState icon="users" size="sm" title="Nobody is allocated to this project in these weeks." />}
        columns={[
          { key: 'person', header: 'Person', render: (r) => (r.total ? <b>Total</b> : r.person) },
          ...weeks.map((w) => ({ key: w, header: date(w).slice(0, 5), align: 'right' as const, render: (r: Row) => (r.total
            ? <b className="ax-num">{rows.reduce((a, x) => a + (x.cells![w] ?? 0), 0)} %</b>
            : <span className="ax-num">{r.cells![w] ? r.cells![w] + ' %' : '–'}</span>) })),
        ]} />
    </>
  );
}
