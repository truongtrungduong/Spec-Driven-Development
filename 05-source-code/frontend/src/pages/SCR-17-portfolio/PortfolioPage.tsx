// Implements: SCR-17 | US-021, US-027 (R2 columns) | API-053 | BRL-027, BRL-048, BRL-049, BRL-050
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Checkbox, DataTable, EmptyState, Select, SummaryCard, TextInput, type Column } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, Progress, WarnTag } from '../../components/layout/bits';
import { Pager, useDebounced, useList } from '../../components/layout/list';
import { useAuth } from '../../auth/AuthProvider';
import { api, errorText, qs, type S } from '../../api/client';
import { PROJECT_STATUSES, label } from '../../utils/status';
import { date } from '../../utils/format';

type Row = S['PortfolioItem'] & S['ProjectSummary'] & { hoursUsedPercent?: number | null; costUsedPercent?: number | null };

export function PortfolioPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const l = useList({ key: 'code', dir: 'desc' }, 25);
  const [q, setQ] = useState(''); const [pmId, setPmId] = useState('');
  const [statuses, setStatuses] = useState<string[]>(PROJECT_STATUSES.slice(0, 5));
  const dq = useDebounced(q);
  const data = useQuery({ queryKey: ['portfolio', dq, pmId, statuses, l.sortParam, l.page], placeholderData: keepPreviousData,
    queryFn: () => api.get<S['Portfolio']>('/portfolio' + qs({ q: dq, pmId, status: statuses.join(','), sort: l.sortParam, page: l.page, pageSize: l.pageSize })) });
  const pmSource = useQuery({ queryKey: ['portfolio', 'pm-options'], queryFn: () => api.get<S['Portfolio']>('/portfolio?pageSize=100') });
  const pms = [...new Map((pmSource.data?.items ?? []).map((p) => [p.pm.id, p.pm.fullName])).entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const items = (data.data?.items ?? []) as Row[];
  const r2 = items.some((r) => r.hoursUsedPercent != null || r.costUsedPercent != null);
  const t = data.data?.tiles;
  const toggle = (s: string) => { setStatuses((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s])); l.setPage(1); };
  const pct = (v?: number | null) => (v == null ? '–' : <Progress pct={v} warn={v >= 80} text={v + ' %'} />); // BRL-050 warning at 80 %

  const columns: Column<Row>[] = [
    { key: 'code', header: 'Code', sortable: true, render: (r) => <Link className="pt-link ax-num pt-nowrap" to={`/projects/${r.id}`}>{r.code}</Link> },
    { key: 'name', header: 'Name', sortable: true },
    { key: 'client', header: 'Client', sortable: true, render: (r) => r.client.name },
    { key: 'pm', header: 'PM', sortable: true, render: (r) => r.pm.fullName },
    { key: 'status', header: 'Status', sortable: true, render: (r) => <Badge kind="project" code={r.status} /> },
    { key: 'startDate', header: 'Start', sortable: true, numeric: true, render: (r) => date(r.startDate) },
    { key: 'endDate', header: 'End', sortable: true, numeric: true, render: (r) => date(r.endDate) },
    { key: 'progressPercent', header: 'Progress', sortable: true, render: (r) => (r.progressPercent == null ? '–' : <Progress pct={r.progressPercent} text={r.progressPercent + ' %'} />) },
    { key: 'overdueTaskCount', header: 'Overdue tasks', sortable: true, align: 'right', render: (r) => ((r.overdueTaskCount ?? 0) > 0 ? <WarnTag>{r.overdueTaskCount}</WarnTag> : <span className="ax-num">0</span>) },
    ...(r2 ? [
      { key: 'hoursUsedPercent', header: 'Hours used', sortable: true, render: (r: Row) => pct(r.hoursUsedPercent) },
      { key: 'costUsedPercent', header: 'Cost used', sortable: true, render: (r: Row) => pct(r.costUsedPercent) },
    ] : []),
  ];

  return (
    <Page active="portfolio" title="Portfolio">
      <div className="ax-page">
        <div className="pt-tiles">
          <SummaryCard label="Active projects" value={String(t?.active ?? 0)} icon="check-circle" loading={data.isLoading} />
          <SummaryCard label="On Hold" value={String(t?.onHold ?? 0)} icon="hourglass" loading={data.isLoading} />
          <SummaryCard label="Pending Approval" value={String(t?.pendingApproval ?? 0)} icon="clock" loading={data.isLoading}
            interactive={user?.systemRole === 'DIRECTOR'} onClick={user?.systemRole === 'DIRECTOR' ? () => navigate('/project-approvals') : undefined} />
          <SummaryCard label="Overdue tasks" value={String(t?.overdueTasks ?? 0)} icon="alert" loading={data.isLoading} />
        </div>
        <div className="pt-row">
          <div className="pt-w-md"><TextInput label="Search" icon="search" placeholder="Code or name" value={q} onChange={(e) => { setQ(e.target.value); l.setPage(1); }} /></div>
          <div className="pt-w-sm"><Select label="PM" value={pmId} onChange={(e) => { setPmId(e.target.value); l.setPage(1); }}
            options={[{ value: '', label: 'All' }, ...pms.map(([id, name]) => ({ value: id, label: name }))]} /></div>
          <fieldset className="ax-fieldset"><legend className="ax-field-label">Status</legend>
            <div className="pt-row-center">{PROJECT_STATUSES.map((s) => <Checkbox key={s} label={label('project', s)} checked={statuses.includes(s)} onChange={() => toggle(s)} />)}</div>
          </fieldset>
        </div>
        <DataTable<Row> caption="Portfolio" rowKey="id" rows={items} loading={data.isLoading} sort={l.sort} onSort={l.onSort} columns={columns}
          error={data.isError ? errorText(data.error) : undefined} onRetry={() => data.refetch()}
          empty={<EmptyState icon="search" size="sm" title="No projects match the filters." />}
          footer={<Pager page={l.page} pageSize={l.pageSize} total={data.data?.total} onPage={l.setPage} />} />
      </div>
    </Page>
  );
}
