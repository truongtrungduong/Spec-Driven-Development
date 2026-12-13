// Implements: SCR-19 | US-026 (R2) | API-013, API-055 | BRL-047, BRL-048 | MSG-013, MSG-058
import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, DataTable, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, type S } from '../../api/client';
import { dateTime, parseNumber } from '../../utils/format';
import { MSG } from '../../utils/messages';
import { useJobRoles } from '../SCR-03-users/UsersPage';

type JR = S['JobRole'];

export function CostRatesPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const q = useJobRoles();
  const [vals, setVals] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const reset = () => { setVals(Object.fromEntries((q.data?.items ?? []).map((j) => [j.id, String(j.hourlyCostRate ?? '')]))); setErrors({}); };
  useEffect(reset, [q.data]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = useMutation({
    mutationFn: async (changes: { id: string; rate: number }[]) => { for (const c of changes) await api.patch(`/job-roles/${c.id}`, { hourlyCostRate: c.rate }); },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['job-roles'] }); toast({ tone: 'success', title: 'Hourly cost rates saved.' }); },
    onError: (e) => { qc.invalidateQueries({ queryKey: ['job-roles'] }); toast({ tone: 'error', title: errorText(e) }); },
  });
  const submit = () => {
    const errs: Record<string, string> = {};
    const changes: { id: string; rate: number }[] = [];
    for (const j of q.data?.items ?? []) {
      const s = vals[j.id] ?? '', n = parseNumber(s);
      if (!s.trim()) errs[j.id] = MSG['MSG-013'];
      else if (Number.isNaN(n) || n < 0) errs[j.id] = 'The hourly cost rate must be 0 or more.';
      else if (n !== j.hourlyCostRate) changes.push({ id: j.id, rate: n });
    }
    setErrors(errs);
    if (!Object.keys(errs).length && changes.length) save.mutate(changes);
  };

  return (
    <Page active="rates" title="Hourly cost rates">
      <div className="ax-page">
        <DataTable<JR> caption="Hourly cost rates" rowKey="id" rows={q.data?.items ?? []} loading={q.isLoading}
          error={q.isError ? errorText(q.error) : undefined} onRetry={() => q.refetch()}
          columns={[
            { key: 'name', header: 'Job role' },
            { key: 'hourlyCostRate', header: 'Hourly cost rate (USD)', render: (r) => <div className="pt-w-sm">
              <TextInput size="sm" aria-label={`Hourly cost rate for ${r.name}`} inputMode="decimal" suffix="USD/h" required value={vals[r.id] ?? ''} error={errors[r.id]}
                onChange={(e) => { setVals({ ...vals, [r.id]: e.target.value }); setErrors((x) => { const n = { ...x }; delete n[r.id]; return n; }); }} /></div> },
            { key: 'rateChangedAt', header: 'Last changed', numeric: true, render: (r) => dateTime(r.rateChangedAt) },
          ]} />
        <div className="pt-row-center"><Button variant="secondary" onClick={reset}>Cancel</Button><Button loading={save.isPending} onClick={submit}>Save</Button></div>
      </div>
    </Page>
  );
}
