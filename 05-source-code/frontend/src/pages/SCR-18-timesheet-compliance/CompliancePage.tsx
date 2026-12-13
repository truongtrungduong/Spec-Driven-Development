// Implements: SCR-18 | US-022 | API-054 | BRL-036, BRL-040 | KPI BO (95 % on time)
// The job role filter works on the report rows: API-013 (job roles) is Admin-only in the role/permission matrix.
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, DataTable, EmptyState, Select, SummaryCard } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge } from '../../components/layout/bits';
import { api, errorText, qs, type S } from '../../api/client';
import { dateTime, hours, isoWeek, shiftWeek, todayIso, weekLabel } from '../../utils/format';
import { ROLE_LABEL, type Role } from '../../utils/status';
import { statusOptions, withAll } from '../../utils/options';

type Item = S['ComplianceReport']['items'][number];

export function CompliancePage() {
  const last = shiftWeek(isoWeek(todayIso()), -1);
  const [week, setWeek] = useState(last);
  const [result, setResult] = useState(''); const [jobRole, setJobRole] = useState('');
  const q = useQuery({ queryKey: ['compliance', week, result], queryFn: () => api.get<S['ComplianceReport']>('/reports/timesheet-compliance' + qs({ week, result })) });
  const all = q.data?.items ?? [];
  const rows = all.filter((r) => !jobRole || r.jobRole === jobRole).map((r) => ({ ...r, key: r.user?.id }));
  const c = q.data?.counts;
  const roles = [...new Set(all.map((r) => r.jobRole!))].sort();

  return (
    <Page active="compliance" title="Timesheet compliance">
      <div className="ax-page">
        <div className="pt-row-center">
          <Button size="sm" variant="tertiary" icon="chevron-left" label="Previous week" onClick={() => setWeek(shiftWeek(week, -1))} />
          <span className="pt-h3 ax-num">{weekLabel(week)}</span>
          <Button size="sm" variant="tertiary" icon="chevron-right" label="Next week" disabled={week >= last} onClick={() => setWeek(shiftWeek(week, 1))} />
        </div>
        <div className="pt-tiles">
          <SummaryCard label="On time" value={`${c?.onTime ?? 0} (${q.data?.onTimePercent ?? 0} %)`} meta="Target 95 %" icon="check-circle" loading={q.isLoading} />
          <SummaryCard label="Late" value={String(c?.late ?? 0)} icon="clock" loading={q.isLoading} />
          <SummaryCard label="Not submitted" value={String(c?.notSubmitted ?? 0)} icon="x-circle" loading={q.isLoading} />
        </div>
        <div className="pt-row">
          <div className="pt-w-sm"><Select label="Result" options={withAll(statusOptions('compliance'))} value={result} onChange={(e) => setResult(e.target.value)} /></div>
          <div className="pt-w-sm"><Select label="Job role" options={withAll(roles.map((r) => ({ value: r, label: r })))} value={jobRole} onChange={(e) => setJobRole(e.target.value)} /></div>
        </div>
        <DataTable<Item & { key?: string }> caption="People" rowKey="key" rows={rows} loading={q.isLoading} defaultSort={{ key: 'person', dir: 'asc' }}
          error={q.isError ? errorText(q.error) : undefined} onRetry={() => q.refetch()}
          empty={<EmptyState icon="users" size="sm" title="No people to report for this week." />}
          columns={[
            { key: 'person', header: 'Person', sortable: true, sortValue: (r) => r.user?.fullName ?? '', render: (r) => r.user?.fullName },
            { key: 'jobRole', header: 'Job role', sortable: true },
            { key: 'systemRole', header: 'System role', sortable: true, render: (r) => ROLE_LABEL[r.systemRole as Role] },
            { key: 'result', header: 'Result', sortable: true, render: (r) => <Badge kind="compliance" code={r.result!} /> },
            { key: 'submittedAt', header: 'Submitted on', sortable: true, numeric: true, sortValue: (r) => r.submittedAt ?? '', render: (r) => (r.submittedAt ? dateTime(r.submittedAt) : '–') },
            { key: 'hours', header: 'Hours', sortable: true, align: 'right', render: (r) => <span className="ax-num">{hours(r.hours)}</span> },
          ]} />
      </div>
    </Page>
  );
}
