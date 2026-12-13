// Implements: SCR-20 | US-029 (R2) | API-019, API-057, API-058 | BRL-051, BRL-052 | MSG-057, MSG-058, MSG-072
// The job role filter works on the grid rows: API-013 (job roles) is Admin-only.
import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, DataTable, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { InlineAlert, WarnTag } from '../../components/layout/bits';
import { useDebounced } from '../../components/layout/list';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, qs, type Page as P, type S } from '../../api/client';
import { addDays, date, todayIso } from '../../utils/format';
import { MSG } from '../../utils/messages';
import { withAll } from '../../utils/options';

type Grid = S['AllocationGrid'];
type Person = Grid['people'][number];
type Flat = { id: string; kind: 'person' | 'sub' | 'add'; person: Person; projectId?: string; projectCode?: string };
export const WEEKS = 8;
export const mondayOf = (iso: string) => addDays(iso, -((new Date(iso + 'T00:00:00Z').getUTCDay() + 6) % 7));
export const rangeLabel = (from: string, n: number) => `${date(from)} – ${date(addDays(from, 7 * n - 1))} (${n} weeks)`;

export function ResourceAllocationPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const [from, setFrom] = useState(() => mondayOf(todayIso()));
  const [q, setQ] = useState(''); const [jobRole, setJobRole] = useState('');
  const dq = useDebounced(q);
  const grid = useQuery({ queryKey: ['allocations', from, dq], queryFn: () => api.get<Grid>('/allocations' + qs({ fromWeek: from, weeks: WEEKS, q: dq })) });
  const projects = useQuery({ queryKey: ['projects', 'alloc-options'], queryFn: () => api.get<P<S['ProjectSummary']>>('/projects' + qs({ status: 'DRAFT,PENDING_APPROVAL,ACTIVE,ON_HOLD', sort: 'code', pageSize: 100 })) });
  const [cells, setCells] = useState<Record<string, string>>({});   // key userId|projectId|weekStart
  const [extra, setExtra] = useState<Record<string, { id: string; code: string }[]>>({}); // projects added per person
  const [adding, setAdding] = useState<string>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const weeks = grid.data?.weeks ?? [];

  const reset = () => {
    const c: Record<string, string> = {};
    for (const p of grid.data?.people ?? []) for (const r of p.rows ?? []) for (const x of r.cells ?? []) if (x.percent != null) c[`${p.user!.id}|${r.project!.id}|${x.weekStart}`] = String(x.percent);
    setCells(c); setExtra({}); setErrors({});
  };
  useEffect(reset, [grid.data]); // eslint-disable-line react-hooks/exhaustive-deps

  const original = (k: string) => {
    const [u, pr, w] = k.split('|');
    const v = grid.data?.people.find((p) => p.user!.id === u)?.rows?.find((r) => r.project!.id === pr)?.cells?.find((c) => c.weekStart === w)?.percent;
    return v == null ? '' : String(v);
  };
  const save = useMutation({
    mutationFn: async (changes: { userId: string; projectId: string; weekStart: string; percent: number | null }[]) => {
      const warnings: string[] = [];
      for (const c of changes) { const r = await api.put<S['AllocationResult'] & { warning?: { message: string } }>('/allocations', c); if (r.warning) warnings.push(r.warning.message); }
      return warnings;
    },
    onSuccess: (warnings) => {
      qc.invalidateQueries({ queryKey: ['allocations'] }); qc.invalidateQueries({ queryKey: ['project-allocations'] });
      if (warnings.length) toast({ tone: 'warning', title: `Saved. ${warnings[0]}`, message: warnings.length > 1 ? `${warnings.length - 1} more weeks are above 100 %.` : undefined }); // BRL-051
      else toast({ tone: 'success', title: MSG['MSG-058'] });
    },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const submit = () => {
    const errs: Record<string, string> = {};
    const keys = new Set(Object.keys(cells));
    for (const p of grid.data?.people ?? []) for (const r of p.rows ?? []) for (const x of r.cells ?? []) if (x.percent != null) keys.add(`${p.user!.id}|${r.project!.id}|${x.weekStart}`);
    const changes = [];
    for (const k of keys) {
      const v = (cells[k] ?? '').trim();
      if (v === original(k)) continue;
      if (v && !(/^\d+$/.test(v) && +v >= 1 && +v <= 100)) { errs[k] = MSG['MSG-072']; continue; } // BRL-052
      const [userId, projectId, weekStart] = k.split('|');
      changes.push({ userId, projectId, weekStart, percent: v ? +v : null });
    }
    setErrors(errs);
    if (!Object.keys(errs).length && changes.length) save.mutate(changes);
  };

  const people = (grid.data?.people ?? []).filter((p) => !jobRole || p.jobRole === jobRole);
  const roles = [...new Set((grid.data?.people ?? []).map((p) => p.jobRole!))].sort();
  const flat: Flat[] = [];
  for (const p of people) {
    flat.push({ id: p.user!.id, kind: 'person', person: p });
    const rows = [...(p.rows ?? []).map((r) => ({ id: r.project!.id!, code: r.project!.code! })), ...(extra[p.user!.id] ?? [])];
    for (const r of rows) flat.push({ id: p.user!.id + r.id, kind: 'sub', person: p, projectId: r.id, projectCode: r.code });
    flat.push({ id: p.user!.id + '+', kind: 'add', person: p });
  }
  const total = (p: Person, w: string) => Object.entries(cells).filter(([k]) => k.startsWith(p.user!.id + '|') && k.endsWith('|' + w)).reduce((a, [, v]) => a + (Number(v) || 0), 0);

  return (
    <Page active="allocation" title="Resource allocation">
      <div className="ax-page">
        <div className="pt-row-center">
          <Button size="sm" variant="tertiary" icon="chevron-left" label="Earlier weeks" onClick={() => setFrom(addDays(from, -7 * WEEKS))} />
          <span className="pt-h3 ax-num">{rangeLabel(from, WEEKS)}</span>
          <Button size="sm" variant="tertiary" icon="chevron-right" label="Later weeks" onClick={() => setFrom(addDays(from, 7 * WEEKS))} />
        </div>
        <div className="pt-row">
          <div className="pt-w-md"><TextInput label="Search" icon="search" placeholder="Person" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="pt-w-sm"><Select label="Job role" options={withAll(roles.map((r) => ({ value: r, label: r })))} value={jobRole} onChange={(e) => setJobRole(e.target.value)} /></div>
        </div>
        {grid.isError && <InlineAlert tone="danger" icon="alert">{errorText(grid.error)}</InlineAlert>}
        <DataTable<Flat> caption="Allocation % per week" rowKey="id" rows={flat} density="compact" loading={grid.isLoading}
          columns={[
            { key: 'who', header: 'Person / project', render: (x) => {
              if (x.kind === 'person') return <div><div className="ax-cell-title">{x.person.user!.fullName}</div><div className="ax-cell-sub">{x.person.jobRole}</div></div>;
              if (x.kind === 'add') {
                if (adding !== x.person.user!.id) return <Button size="sm" variant="tertiary" icon="plus" onClick={() => setAdding(x.person.user!.id)}>Add project</Button>;
                const taken = flat.filter((f) => f.kind === 'sub' && f.person === x.person).map((f) => f.projectId);
                return <div className="pt-w-md"><Select size="sm" aria-label="Project" placeholder="Choose a project" value=""
                  options={(projects.data?.items ?? []).filter((p) => !taken.includes(p.id)).map((p) => ({ value: p.id, label: `${p.code} ${p.name}` }))}
                  onChange={(e) => { const p = projects.data?.items.find((y) => y.id === e.target.value); if (p) setExtra({ ...extra, [x.person.user!.id]: [...(extra[x.person.user!.id] ?? []), { id: p.id, code: p.code }] }); setAdding(undefined); }} /></div>;
              }
              return <span className="ax-num pt-small">{x.projectCode}</span>;
            } },
            ...weeks.map((w) => ({ key: w, header: date(w).slice(0, 5), align: 'right' as const, render: (x: Flat) => {
              if (x.kind === 'add') return null;
              if (x.kind === 'person') { const t = total(x.person, w); return t > 100 ? <WarnTag>{t} %</WarnTag> : <b className="ax-num">{t} %</b>; }
              const k = `${x.person.user!.id}|${x.projectId}|${w}`;
              return <div className="pt-grid-input"><TextInput size="sm" inputMode="numeric" aria-label={`${x.person.user!.fullName} ${x.projectCode} week ${date(w)}`}
                value={cells[k] ?? ''} error={errors[k]} onChange={(e) => { setCells({ ...cells, [k]: e.target.value }); setErrors((er) => { const n = { ...er }; delete n[k]; return n; }); }} /></div>;
            } })),
          ]} />
        <div className="pt-row-center"><Button variant="secondary" onClick={reset}>Cancel</Button><Button loading={save.isPending} onClick={submit}>Save</Button></div>
      </div>
    </Page>
  );
}
