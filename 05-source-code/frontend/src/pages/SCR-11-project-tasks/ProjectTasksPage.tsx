// Implements: SCR-11 | US-013, US-014 | API-025, API-029, API-032, API-036 | BRL-025, BRL-026, BRL-027 | MSG-029, MSG-036
// Board view: columns of DS Cards; a card can be dragged to another column when the status is in allowedStatuses (BRL-026).
import { useState, type DragEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Checkbox, DataTable, EmptyState, Icon, Select, TextInput } from '../../components/ds';
import { ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { Badge, InlineAlert, Priority, WarnTag } from '../../components/layout/bits';
import { useDebounced } from '../../components/layout/list';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, qs, type Page, type S } from '../../api/client';
import { TASK_STATUSES, label } from '../../utils/status';
import { date, hours } from '../../utils/format';
import { statusOptions, withAll } from '../../utils/options';

export type Task = Omit<S['Task'], 'allowedStatuses'> & { allowedStatuses: S['TaskStatus'][]; commentCount?: number; loggedHours?: number };

export function ProjectTasksPage() {
  return <ProjectFrame active="tasks">{(p) => <Tasks p={p} />}</ProjectFrame>;
}

export function Due({ t }: { t: Task }) {
  return t.dueDate ? <span className="pt-row-center pt-small">{date(t.dueDate)}{t.overdue && <WarnTag>Overdue</WarnTag>}</span>
    : <span className="pt-muted pt-small">No due date</span>;
}

function Tasks({ p }: { p: Project }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const canEdit = p.allowedActions.includes('MANAGE_TASKS');
  const [view, setView] = useState<'board' | 'list'>('board');
  const [q, setQ] = useState(''); const [assignee, setAssignee] = useState(''); const [priority, setPriority] = useState('');
  const [milestone, setMilestone] = useState(''); const [overdueOnly, setOverdueOnly] = useState(false);
  const dq = useDebounced(q);
  const members = useQuery({ queryKey: ['members', p.id], queryFn: () => api.get<S['MemberList']>(`/projects/${p.id}/members`) });
  const milestones = useQuery({ queryKey: ['milestones', p.id], queryFn: () => api.get<S['MilestoneList']>(`/projects/${p.id}/milestones`) });
  const key = ['tasks', p.id, dq, assignee, priority, milestone, overdueOnly];
  const list = useQuery({ queryKey: key, queryFn: () => api.get<Page<Task>>(`/projects/${p.id}/tasks` + qs({
    q: dq, assigneeId: assignee === 'NONE' ? undefined : assignee, priority, milestoneId: milestone, overdueOnly: overdueOnly || undefined, sort: 'dueDate', pageSize: 100 })) });
  const tasks = (list.data?.items ?? []).filter((t) => assignee !== 'NONE' || !t.assignee);

  const move = useMutation({
    mutationFn: ({ t, status }: { t: Task; status: string }) => api.put<Task>(`/tasks/${t.id}/status`, { status }),
    onSuccess: (_r, v) => { qc.invalidateQueries({ queryKey: ['tasks', p.id] }); qc.invalidateQueries({ queryKey: ['my-tasks'] }); toast({ tone: 'success', title: `Task moved to ${label('task', v.status)}.` }); },
    onError: (e) => toast({ tone: 'error', title: errorText(e), message: 'The card returns to its column.' }),
  });
  const onDrop = (status: string) => (e: DragEvent) => {
    e.preventDefault();
    const t = tasks.find((x) => x.id === e.dataTransfer.getData('text/plain'));
    if (!t || t.status === status) return;
    if (!t.allowedStatuses.includes(status as Task['status'])) { toast({ tone: 'error', title: 'You do not have permission to do this.', message: 'The card returns to its column.' }); return; } // MSG-029
    move.mutate({ t, status });
  };
  const open = (t: Task) => navigate(`/projects/${p.id}/tasks/${t.id}`);
  const addBtn = canEdit && <Button icon="plus" onClick={() => navigate(`/projects/${p.id}/tasks/new`)}>Add task</Button>;

  let main;
  if (list.isError) main = <InlineAlert tone="danger" icon="alert">{errorText(list.error)}</InlineAlert>;
  else if (list.data && !list.data.items.length && !dq && !assignee && !priority && !milestone && !overdueOnly)
    main = <EmptyState icon="check-circle" title="This project has no tasks yet." action={addBtn || undefined} />;
  else if (view === 'board') main = (
    <div className="pt-board">
      {TASK_STATUSES.map((st) => {
        const col = tasks.filter((t) => t.status === st);
        return (
          <section key={st} className="pt-col" aria-label={label('task', st)} onDragOver={(e) => e.preventDefault()} onDrop={onDrop(st)}>
            <div className="pt-col-head"><Badge kind="task" code={st} /><span className="ax-num pt-muted">{col.length}</span></div>
            {list.isLoading ? <Card loading /> : col.map((t) => (
              <div key={t.id} draggable={t.allowedStatuses.length > 0} onDragStart={(e) => e.dataTransfer.setData('text/plain', t.id)}>
                <Card compact interactive onClick={() => open(t)} title={t.title}
                  subtitle={<span className="pt-row-center pt-small"><Icon name="user" size={14} />{t.assignee?.fullName ?? 'Unassigned'}</span>}
                  footer={<div className="pt-row-center"><Priority value={t.priority} /><span className="pt-grow" /><Due t={t} />
                    <span className="pt-row-center pt-small pt-muted" aria-label="Comments"><Icon name="file" size={14} />{t.commentCount ?? 0}</span></div>} />
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
  else main = (
    <DataTable<Task> caption="Tasks" rowKey="id" rows={tasks} loading={list.isLoading} defaultSort={{ key: 'dueDate', dir: 'asc' }}
      empty={<EmptyState icon="search" size="sm" title="No tasks match the filters." />}
      columns={[
        { key: 'title', header: 'Title', sortable: true, render: (t) => <Link className="pt-link" to={`/projects/${p.id}/tasks/${t.id}`}>{t.title}</Link> },
        { key: 'assignee', header: 'Assignee', sortable: true, sortValue: (t) => t.assignee?.fullName ?? '', render: (t) => t.assignee?.fullName ?? 'Unassigned' },
        { key: 'milestone', header: 'Milestone', sortable: true, sortValue: (t) => t.milestone?.name ?? '', render: (t) => t.milestone?.name ?? '–' },
        { key: 'priority', header: 'Priority', sortable: true, sortValue: (t) => ['LOW', 'MEDIUM', 'HIGH', 'URGENT'].indexOf(t.priority), render: (t) => <Priority value={t.priority} /> },
        { key: 'status', header: 'Status', sortable: true, sortValue: (t) => TASK_STATUSES.indexOf(t.status), render: (t) => <Badge kind="task" code={t.status} /> },
        { key: 'estimateHours', header: 'Estimate', sortable: true, align: 'right', render: (t) => (t.estimateHours ? hours(t.estimateHours) : '–') },
        { key: 'dueDate', header: 'Due date', sortable: true, numeric: true, sortValue: (t) => t.dueDate ?? '9999', render: (t) => <Due t={t} /> },
      ]} />
  );

  return (
    <>
      <div className="pt-row-center">
        <Button size="sm" variant={view === 'board' ? 'secondary' : 'tertiary'} onClick={() => setView('board')}>Board</Button>
        <Button size="sm" variant={view === 'list' ? 'secondary' : 'tertiary'} onClick={() => setView('list')}>List</Button>
        <span className="pt-grow" />{addBtn}
      </div>
      <div className="pt-row">
        <div className="pt-w-md"><TextInput label="Search" icon="search" placeholder="Task title" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="pt-w-sm"><Select label="Assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)}
          options={[{ value: '', label: 'All' }, { value: 'NONE', label: 'Unassigned' }, ...(members.data?.items ?? []).map((m) => ({ value: m.userId, label: m.fullName }))]} /></div>
        <div className="pt-w-sm"><Select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)}
          options={withAll([{ value: 'LOW', label: 'Low' }, { value: 'MEDIUM', label: 'Medium' }, { value: 'HIGH', label: 'High' }, { value: 'URGENT', label: 'Urgent' }])} /></div>
        <div className="pt-w-sm"><Select label="Milestone" value={milestone} onChange={(e) => setMilestone(e.target.value)}
          options={withAll((milestones.data?.items ?? []).map((m) => ({ value: m.id, label: m.name })))} /></div>
        <Checkbox label="Overdue only" checked={overdueOnly} onChange={(e) => setOverdueOnly(e.target.checked)} />
      </div>
      {main}
    </>
  );
}
export { statusOptions };
