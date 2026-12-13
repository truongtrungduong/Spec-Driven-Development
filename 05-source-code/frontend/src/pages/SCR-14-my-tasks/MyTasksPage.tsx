// Implements: SCR-14 | US-017 | API-019, API-036, API-042 | BRL-026, BRL-027 | MSG-036
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Checkbox, DataTable, EmptyState, Select, SummaryCard } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, Priority, WarnTag } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, qs, type Page as P, type S } from '../../api/client';
import { addDays, date, todayIso } from '../../utils/format';
import { TASK_STATUSES, label } from '../../utils/status';
import type { Task } from '../SCR-11-project-tasks/ProjectTasksPage';

export function MyTasksPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const [projectId, setProjectId] = useState('');
  const [statuses, setStatuses] = useState<string[]>(['TO_DO', 'IN_PROGRESS', 'IN_REVIEW']);
  const [selId, setSelId] = useState<string>();
  const projects = useQuery({ queryKey: ['projects', 'mine-options'], queryFn: () => api.get<P<S['ProjectSummary']>>('/projects' + qs({ sort: 'code', pageSize: 100 })) });
  const list = useQuery({ queryKey: ['my-tasks', projectId, statuses], placeholderData: keepPreviousData,
    queryFn: () => api.get<P<Task>>('/me/tasks' + qs({ projectId, status: statuses.join(','), sort: 'dueDate', pageSize: 100 })) });
  const rows = list.data?.items ?? [];
  const sel = rows.find((r) => r.id === selId);
  const today = todayIso();
  const monday = addDays(today, -((new Date(today + 'T00:00:00Z').getUTCDay() + 6) % 7));
  const sunday = addDays(monday, 6);
  const overdue = rows.filter((r) => r.overdue).length;
  const week = rows.filter((r) => r.dueDate && r.dueDate >= monday && r.dueDate <= sunday).length;

  const move = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => api.put<Task>(`/tasks/${id}/status`, { status }),
    onSuccess: (t) => { qc.invalidateQueries({ queryKey: ['my-tasks'] }); qc.invalidateQueries({ queryKey: ['tasks', t.projectId] }); toast({ tone: 'success', title: `Task moved to ${label('task', t.status)}.` }); },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const toggle = (s: string) => setStatuses((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s]));

  return (
    <Page active="my-tasks" title="My tasks">
      <div className="ax-page">
        <div className="pt-tiles">
          <SummaryCard label="Overdue" value={String(overdue)} icon="alert" loading={list.isLoading} />
          <SummaryCard label="Due this week" value={String(week)} icon="calendar" loading={list.isLoading} />
        </div>
        <div className="pt-row">
          <div className="pt-w-md"><Select label="Project" value={projectId} onChange={(e) => setProjectId(e.target.value)}
            options={[{ value: '', label: 'All my projects' }, ...(projects.data?.items ?? []).map((p) => ({ value: p.id, label: `${p.code} ${p.name}` }))]} /></div>
          <fieldset className="ax-fieldset"><legend className="ax-field-label">Status</legend>
            <div className="pt-row-center">{TASK_STATUSES.map((s) => <Checkbox key={s} label={label('task', s)} checked={statuses.includes(s)} onChange={() => toggle(s)} />)}</div>
          </fieldset>
        </div>
        <div className={sel ? 'pt-with-panel' : ''}>
          <DataTable<Task> caption="My tasks" rowKey="id" rows={rows} loading={list.isLoading} defaultSort={{ key: 'dueDate', dir: 'asc' }}
            error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()}
            columns={[
              { key: 'projectCode', header: 'Project', sortable: true },
              { key: 'title', header: 'Title', sortable: true, render: (r) => <a className="pt-link" href="#" onClick={(e) => { e.preventDefault(); setSelId(r.id); }}>{r.title}</a> },
              { key: 'status', header: 'Status', sortable: true, sortValue: (r) => TASK_STATUSES.indexOf(r.status), render: (r) => <Badge kind="task" code={r.status} /> },
              { key: 'priority', header: 'Priority', sortable: true, sortValue: (r) => ['LOW', 'MEDIUM', 'HIGH', 'URGENT'].indexOf(r.priority), render: (r) => <Priority value={r.priority} /> },
              { key: 'dueDate', header: 'Due date', sortable: true, numeric: true, sortValue: (r) => r.dueDate ?? '9999',
                render: (r) => (r.dueDate ? <span className="pt-row-center">{date(r.dueDate)}{r.overdue && <WarnTag>Overdue</WarnTag>}</span> : '–') },
            ]}
            empty={<EmptyState icon="check-circle" size="sm" title="No tasks are assigned to you." />} />
          {sel && <Card title={sel.title} subtitle={<Badge kind="task" code={sel.status} />}
            actions={<Button size="sm" variant="tertiary" icon="x" label="Close" onClick={() => setSelId(undefined)} />}>
            <div className="pt-stack">
              <dl className="ax-dl"><dt>Project</dt><dd>{sel.projectCode} {sel.projectName}</dd><dt>Priority</dt><dd><Priority value={sel.priority} /></dd>
                <dt>Due date</dt><dd>{date(sel.dueDate)}</dd></dl>
              <div className="pt-row-center">
                {sel.status === 'TO_DO' && sel.allowedStatuses.includes('IN_PROGRESS') && <Button size="sm" loading={move.isPending} onClick={() => move.mutate({ id: sel.id, status: 'IN_PROGRESS' })}>Start work</Button>}
                {sel.status === 'IN_PROGRESS' && sel.allowedStatuses.includes('IN_REVIEW') && <Button size="sm" loading={move.isPending} onClick={() => move.mutate({ id: sel.id, status: 'IN_REVIEW' })}>Send to review</Button>}
                <Link className="pt-link pt-small" to={`/projects/${sel.projectId}/tasks/${sel.id}`}>Open full task and comments</Link>
              </div>
            </div>
          </Card>}
        </div>
      </div>
    </Page>
  );
}
