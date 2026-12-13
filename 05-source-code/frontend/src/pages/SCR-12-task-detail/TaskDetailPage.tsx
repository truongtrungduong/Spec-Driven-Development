// Implements: SCR-12 | US-013, US-014, US-015, US-016, US-017 | API-025, API-029, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039, API-040, API-041
// Rules: BRL-022, BRL-023, BRL-024, BRL-025, BRL-026, BRL-027, BRL-028, BRL-029, BRL-034 | MSG-013, MSG-020, MSG-034, MSG-035, MSG-036, MSG-037, MSG-038, MSG-041
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, DatePicker, Modal, Select, TextInput } from '../../components/ds';
import { ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { Badge, Priority, WarnTag } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { useAuth } from '../../auth/AuthProvider';
import { api, errorText, fieldErrors, type Page, type S } from '../../api/client';
import { date, dateTime, hours, isoOf, parseNumber } from '../../utils/format';
import { TASK_STATUSES, label } from '../../utils/status';
import { MSG } from '../../utils/messages';
import { check, maxLen, quarter, required } from '../../utils/validation';
import type { Task } from '../SCR-11-project-tasks/ProjectTasksPage';

type T = Task & { loggedHours?: number };
type Form = { title: string; description: string; assigneeId: string; milestoneId: string; priority: string; estimateHours: string; dueDate: string };
const PRIORITIES = [{ value: 'LOW', label: 'Low' }, { value: 'MEDIUM', label: 'Medium' }, { value: 'HIGH', label: 'High' }, { value: 'URGENT', label: 'Urgent' }];
const EDITABLE = ['DRAFT', 'ACTIVE', 'ON_HOLD'];

export function TaskDetailPage() {
  return <ProjectFrame active="tasks">{(p) => <TaskDetail p={p} />}</ProjectFrame>;
}

function TaskDetail({ p }: { p: Project }) {
  const { taskId } = useParams();
  const isNew = taskId === 'new';
  const navigate = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const isPm = p.allowedActions.includes('MANAGE_TASKS');
  const all = useQuery({ queryKey: ['tasks', p.id, 'panel'], queryFn: () => api.get<Page<T>>(`/projects/${p.id}/tasks?sort=dueDate&pageSize=100`) });
  const task = useQuery({ queryKey: ['task', taskId], enabled: !isNew, queryFn: () => api.get<T>(`/tasks/${taskId}`) });
  const [editing, setEditing] = useState(isNew);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => setEditing(isNew), [isNew, taskId]);
  const t = task.data;
  const refresh = () => { qc.invalidateQueries({ queryKey: ['tasks', p.id] }); qc.invalidateQueries({ queryKey: ['task', taskId] }); qc.invalidateQueries({ queryKey: ['my-tasks'] }); };

  const setStatus = useMutation({
    mutationFn: (status: string) => api.put<T>(`/tasks/${taskId}/status`, { status }),
    onSuccess: (r) => { qc.setQueryData(['task', taskId], r); refresh(); toast({ tone: 'success', title: `Task moved to ${label('task', r.status)}.` }); },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const del = useMutation({
    mutationFn: () => api.del(`/tasks/${taskId}`),
    onSuccess: () => { refresh(); toast({ tone: 'success', title: 'Task deleted.' }); navigate(`/projects/${p.id}/tasks`); },
    onError: (e) => { setDeleting(false); toast({ tone: 'error', title: errorText(e) }); },
  });

  const listPanel = (
    <Card title={`Tasks · ${p.code}`} padding loading={all.isLoading}>
      <div className="pt-stack">
        {(all.data?.items ?? []).map((x) => <Link key={x.id} className="pt-link pt-row-center" to={`/projects/${p.id}/tasks/${x.id}`}><Badge kind="task" code={x.status} />{x.title}</Link>)}
        <Link className="pt-link pt-small" to={`/projects/${p.id}/tasks`}>← Back to board</Link>
      </div>
    </Card>
  );

  let panel;
  if (editing && isPm) panel = <TaskForm p={p} t={isNew ? undefined : t} onDone={(r) => { refresh(); setEditing(false); if (isNew) navigate(`/projects/${p.id}/tasks/${r.id}`, { replace: true }); }}
    onCancel={() => (isNew ? navigate(`/projects/${p.id}/tasks`) : setEditing(false))} />;
  else {
    const allowed = t?.allowedStatuses ?? [];
    const go = (s: string, text: string, extra: object = {}) => allowed.includes(s as T['status']) &&
      <Button key={s + text} size="sm" loading={setStatus.isPending && setStatus.variables === s} onClick={() => setStatus.mutate(s)} {...extra}>{text}</Button>;
    const acts = t && [
      t.status === 'TO_DO' && go('IN_PROGRESS', 'Start work'),
      t.status === 'IN_PROGRESS' && go('IN_REVIEW', 'Send to review'),
      t.status === 'IN_REVIEW' && go('IN_PROGRESS', 'Send back', { variant: 'secondary' }),
      t.status === 'IN_REVIEW' && go('DONE', 'Mark done', { icon: 'check' }),
    ].filter(Boolean);
    panel = (
      <Card title={t?.title ?? 'Task'} subtitle={t && <Badge kind="task" code={t.status} />} loading={task.isLoading} error={task.isError ? errorText(task.error) : undefined}
        actions={isPm && t && <Button size="sm" variant="secondary" icon="pencil" onClick={() => setEditing(true)}>Edit</Button>}>
        {t && <div className="pt-stack">
          {(acts!.length > 0 || isPm) && <div className="pt-row-center">{acts}
            {isPm && <div className="pt-w-sm"><Select label="Set status" size="sm" value={t.status} onChange={(e) => setStatus.mutate(e.target.value)}
              options={TASK_STATUSES.map((s) => ({ value: s, label: label('task', s), disabled: s !== t.status && !allowed.includes(s) }))} /></div>}</div>}
          <dl className="ax-dl">
            <dt>Assignee</dt><dd>{t.assignee?.fullName ?? 'Unassigned'}</dd>
            <dt>Milestone</dt><dd>{t.milestone?.name ?? '–'}</dd>
            <dt>Priority</dt><dd><Priority value={t.priority} /></dd>
            <dt>Estimate</dt><dd className="ax-num">{t.estimateHours ? hours(t.estimateHours) : '–'}</dd>
            <dt>Due date</dt><dd>{t.dueDate ? <span className="pt-row-center">{date(t.dueDate)}{t.overdue && <WarnTag>Overdue</WarnTag>}</span> : '–'}</dd>
            <dt>Logged hours</dt><dd className="ax-num">{hours(t.loggedHours ?? 0)}</dd>
            {t.description && <><dt>Description</dt><dd>{t.description}</dd></>}
          </dl>
          <Comments p={p} taskId={t.id} />
          {isPm && <div>
            <Button variant="destructive" size="sm" icon="trash" disabled={t.hasLoggedHours} onClick={() => setDeleting(true)}>Delete task</Button>
            {t.hasLoggedHours && <div className="pt-small pt-muted">{MSG['MSG-038']}</div>}
          </div>}
        </div>}
      </Card>
    );
  }

  return (
    <>
      <div className="pt-with-panel">{listPanel}{panel}</div>
      {deleting && t && <Modal title="Delete task" size="sm" tone="danger" onClose={() => setDeleting(false)} loading={del.isPending}
        footer={<><Button variant="secondary" onClick={() => setDeleting(false)}>Cancel</Button><Button variant="destructive" loading={del.isPending} onClick={() => del.mutate()}>Delete</Button></>}>
        Delete task {t.title}? This cannot be undone.
      </Modal>}
    </>
  );
}

function TaskForm({ p, t, onDone, onCancel }: { p: Project; t?: T; onDone: (t: T) => void; onCancel: () => void }) {
  const toast = useToast();
  const members = useQuery({ queryKey: ['members', p.id], queryFn: () => api.get<S['MemberList']>(`/projects/${p.id}/members`) });
  const milestones = useQuery({ queryKey: ['milestones', p.id], queryFn: () => api.get<S['MilestoneList']>(`/projects/${p.id}/milestones`) });
  const [f, setF] = useState<Form>({ title: t?.title ?? '', description: t?.description ?? '', assigneeId: t?.assignee?.id ?? '', milestoneId: t?.milestone?.id ?? '',
    priority: t?.priority ?? 'MEDIUM', estimateHours: t?.estimateHours ? String(t.estimateHours) : '', dueDate: t?.dueDate ?? '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = useMutation({
    mutationFn: (b: object) => (t ? api.patch<T>(`/tasks/${t.id}`, b) : api.post<T>(`/projects/${p.id}/tasks`, b)),
    onSuccess: (r) => { toast({ tone: 'success', title: 'Task saved.' }); onDone(r); },
    onError: (e) => { const fe = fieldErrors(e); setErrors(fe); if (!Object.keys(fe).length) toast({ tone: 'error', title: errorText(e) }); },
  });
  const submit = () => {
    const est = parseNumber(f.estimateHours);
    const v = check({ title: [required(f.title), maxLen(f.title, 150)], description: [maxLen(f.description, 4000)], priority: [required(f.priority)],
      estimateHours: [f.estimateHours && (!(est > 0) || !quarter(est)) ? MSG['MSG-041'] : undefined] });
    setErrors(v);
    if (Object.keys(v).length) return;
    save.mutate({ title: f.title.trim(), description: f.description.trim() || null, assigneeId: f.assigneeId || null, milestoneId: f.milestoneId || null,
      priority: f.priority, estimateHours: f.estimateHours ? est : null, dueDate: f.dueDate || null });
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <Card title={t ? 'Edit task' : 'New task'} footer={<div className="pt-row-center"><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button loading={save.isPending} onClick={submit}>Save</Button></div>}>
      <div className="pt-stack">
        <TextInput label="Title" required maxLength={150} value={f.title} onChange={set('title')} error={errors.title} />
        <TextInput label="Description" optional maxLength={4000} value={f.description} onChange={set('description')} error={errors.description} />
        <Select label="Assignee" value={f.assigneeId} onChange={set('assigneeId')} error={errors.assigneeId}
          options={[{ value: '', label: 'Unassigned' }, ...(members.data?.items ?? []).map((m) => ({ value: m.userId, label: m.fullName }))]} />
        <Select label="Milestone" value={f.milestoneId} onChange={set('milestoneId')} error={errors.milestoneId}
          options={[{ value: '', label: 'No milestone' }, ...(milestones.data?.items ?? []).map((m) => ({ value: m.id, label: m.name }))]} />
        <Select label="Priority" required options={PRIORITIES} value={f.priority} onChange={set('priority')} error={errors.priority} />
        <TextInput label="Estimate (hours)" type="number" step="0.25" min="0.25" suffix="h" value={f.estimateHours} onChange={set('estimateHours')} error={errors.estimateHours} />
        <DatePicker label="Due date" optional defaultValue={f.dueDate || undefined} error={errors.dueDate} onChange={(d) => setF((x) => ({ ...x, dueDate: isoOf(d) }))} />
        <div><div className="ax-field-label">Status</div><Badge kind="task" code={t?.status ?? 'TO_DO'} /></div>
      </div>
    </Card>
  );
}

function Comments({ p, taskId }: { p: Project; taskId: string }) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const toast = useToast();
  const list = useQuery({ queryKey: ['comments', taskId], queryFn: () => api.get<S['CommentList']>(`/tasks/${taskId}/comments`) });
  const [body, setBody] = useState(''); const [err, setErr] = useState<string>();
  const [edit, setEdit] = useState<{ id: string; body: string } | null>(null);
  const editable = EDITABLE.includes(p.status);
  const isMemberRole = user?.systemRole === 'PROJECT_MANAGER' || user?.systemRole === 'TEAM_MEMBER';
  const refresh = () => { qc.invalidateQueries({ queryKey: ['comments', taskId] }); qc.invalidateQueries({ queryKey: ['tasks', p.id] }); };
  const onErr = (e: unknown) => toast({ tone: 'error', title: errorText(e) });
  const add = useMutation({ mutationFn: (b: string) => api.post(`/tasks/${taskId}/comments`, { body: b }),
    onSuccess: () => { setBody(''); refresh(); toast({ tone: 'success', title: 'Comment added.' }); }, onError: (e) => setErr(fieldErrors(e).body ?? errorText(e)) });
  const upd = useMutation({ mutationFn: (c: { id: string; body: string }) => api.patch(`/comments/${c.id}`, { body: c.body }),
    onSuccess: () => { setEdit(null); refresh(); }, onError: onErr });
  const del = useMutation({ mutationFn: (id: string) => api.del(`/comments/${id}`), onSuccess: refresh, onError: onErr });
  const items = list.data?.items ?? [];
  return (
    <div className="pt-stack">
      <div className="pt-h3">Comments</div>
      {!list.isLoading && !items.length && <p className="pt-muted">No comments yet.</p>}
      {items.map((c) => (
        <div key={c.id} className="pt-stack">
          <div className="pt-row-center pt-small"><b>{c.author.fullName}</b>
            <span className="pt-muted ax-num">{dateTime(c.createdAt)}{c.updatedAt ? ' (edited)' : ''}</span>
            {c.canEdit && editable && edit?.id !== c.id && <span className="pt-row-center">
              <Button size="sm" variant="tertiary" onClick={() => setEdit({ id: c.id, body: c.body })}>Edit</Button>
              <Button size="sm" variant="tertiary" onClick={() => del.mutate(c.id)}>Delete</Button></span>}
          </div>
          {edit?.id === c.id
            ? <div className="pt-row"><div className="pt-grow"><TextInput label="Comment" required maxLength={2000} value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} /></div>
              <Button variant="secondary" onClick={() => setEdit(null)}>Cancel</Button><Button loading={upd.isPending} disabled={!edit.body.trim()} onClick={() => upd.mutate(edit)}>Save</Button></div>
            : <div>{c.body}</div>}
        </div>
      ))}
      {isMemberRole && editable && <div className="pt-row">
        <div className="pt-grow"><TextInput label="Comment" required maxLength={2000} placeholder="Write a comment" value={body} error={err} onChange={(e) => { setBody(e.target.value); setErr(undefined); }} /></div>
        <Button loading={add.isPending} onClick={() => (body.trim() ? add.mutate(body.trim()) : setErr(MSG['MSG-013']))}>Add comment</Button>
      </div>}
    </div>
  );
}
