// Implements: SCR-06 | US-006, US-010 | API-019 | BRL-008 (data scope enforced by the API)
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Button, Checkbox, DataTable, EmptyState, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge } from '../../components/layout/bits';
import { Pager, useDebounced, useList } from '../../components/layout/list';
import { useAuth } from '../../auth/AuthProvider';
import { api, errorText, qs, type Page as P, type S } from '../../api/client';
import { PROJECT_STATUSES, label } from '../../utils/status';
import { date } from '../../utils/format';

type Row = S['ProjectSummary'];

export function ProjectsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const l = useList({ key: 'name', dir: 'asc' });
  const [q, setQ] = useState('');
  const [statuses, setStatuses] = useState<string[]>(['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD']);
  const dq = useDebounced(q);
  const list = useQuery({ queryKey: ['projects', dq, statuses, l.sortParam, l.page], placeholderData: keepPreviousData,
    queryFn: () => api.get<P<Row>>('/projects' + qs({ q: dq, status: statuses.join(','), sort: l.sortParam, page: l.page, pageSize: l.pageSize })) });
  const toggle = (s: string) => { setStatuses((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s])); l.setPage(1); };
  const filtered = !!q || statuses.length < PROJECT_STATUSES.length;

  return (
    <Page active="projects" title="My projects"
      actions={user?.systemRole === 'PROJECT_MANAGER' && <Button icon="plus" onClick={() => navigate('/projects/new')}>New project</Button>}>
      <div className="ax-page">
        <div className="pt-row">
          <div className="pt-w-md"><TextInput label="Search" icon="search" placeholder="Code or name" value={q} onChange={(e) => { setQ(e.target.value); l.setPage(1); }} /></div>
          <fieldset className="ax-fieldset"><legend className="ax-field-label">Status</legend>
            <div className="pt-row-center">{PROJECT_STATUSES.map((s) => <Checkbox key={s} label={label('project', s)} checked={statuses.includes(s)} onChange={() => toggle(s)} />)}</div>
          </fieldset>
        </div>
        <DataTable<Row> caption="Projects" rowKey="id" rows={list.data?.items ?? []} loading={list.isLoading}
          error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()} sort={l.sort} onSort={l.onSort}
          columns={[
            { key: 'code', header: 'Code', sortable: true, render: (r) => <Link className="pt-link ax-num pt-nowrap" to={`/projects/${r.id}`}>{r.code}</Link> },
            { key: 'name', header: 'Name', sortable: true },
            { key: 'client', header: 'Client', sortable: true, render: (r) => r.client?.name },
            { key: 'pm', header: 'PM', sortable: true, render: (r) => r.pm?.fullName },
            { key: 'status', header: 'Status', sortable: true, render: (r) => <Badge kind="project" code={r.status} /> },
            { key: 'endDate', header: 'End date', sortable: true, numeric: true, render: (r) => date(r.endDate) },
            { key: 'progressPercent', header: 'Progress', numeric: true, align: 'right', render: (r) => (r.progressPercent == null ? '–' : r.progressPercent + ' %') },
          ]}
          empty={filtered ? <EmptyState icon="search" size="sm" title="No projects match the filters." />
            : <EmptyState icon="home" size="sm" title="You are not a member of any project yet." />}
          footer={<Pager page={l.page} pageSize={l.pageSize} total={list.data?.total} onPage={l.setPage} />} />
      </div>
    </Page>
  );
}
