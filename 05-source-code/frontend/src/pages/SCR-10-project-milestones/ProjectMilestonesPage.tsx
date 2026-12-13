// Implements: SCR-10 | US-012 | API-029, API-030, API-031 | BRL-017, BRL-021 | MSG-013, MSG-028, MSG-033
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, DataTable, DatePicker, EmptyState, Modal, TextInput } from '../../components/ds';
import { ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { Badge, WarnTag } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, fieldErrors, type S } from '../../api/client';
import { date, isoOf, todayIso } from '../../utils/format';
import { check, maxLen, required } from '../../utils/validation';

type M = S['Milestone'];
type Form = { id?: string; name: string; dueDate: string };

export function ProjectMilestonesPage() {
  return <ProjectFrame active="milestones">{(p) => <Milestones p={p} />}</ProjectFrame>;
}

function Milestones({ p }: { p: Project }) {
  const qc = useQueryClient();
  const toast = useToast();
  const canEdit = p.allowedActions.includes('MANAGE_TASKS');
  const list = useQuery({ queryKey: ['milestones', p.id], queryFn: () => api.get<S['MilestoneList']>(`/projects/${p.id}/milestones`) });
  const [form, setForm] = useState<Form | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const today = todayIso();

  const save = useMutation({
    mutationFn: ({ id, ...b }: Form & { status?: string }) => (id ? api.patch<M>(`/milestones/${id}`, b) : api.post<M>(`/projects/${p.id}/milestones`, b)),
    onSuccess: (m) => { qc.invalidateQueries({ queryKey: ['milestones', p.id] }); setForm(null); toast({ tone: 'success', title: `Milestone ${m.name} saved.` }); },
    onError: (e) => { const f = fieldErrors(e); if (Object.keys(f).length && form) setErrors(f); else toast({ tone: 'error', title: errorText(e) }); },
  });
  const submit = () => {
    if (!form) return;
    const v = check({ name: [required(form.name), maxLen(form.name, 100)], dueDate: [required(form.dueDate)] });
    setErrors(v);
    if (!Object.keys(v).length) save.mutate({ ...form, name: form.name.trim() });
  };
  const open = (m?: M) => { setErrors({}); setForm(m ? { id: m.id, name: m.name, dueDate: m.dueDate } : { name: '', dueDate: '' }); };
  const addBtn = canEdit && <Button icon="plus" onClick={() => open()}>Add milestone</Button>;

  return (
    <>
      <div className="pt-row"><span className="pt-h3 pt-grow">Milestones</span>{addBtn}</div>
      <DataTable<M> caption="Milestones" rowKey="id" rows={list.data?.items ?? []} loading={list.isLoading} defaultSort={{ key: 'dueDate', dir: 'asc' }}
        error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()}
        columns={[
          { key: 'name', header: 'Name' },
          { key: 'dueDate', header: 'Due date', sortable: true, numeric: true, render: (r) => <span className="pt-row-center">{date(r.dueDate)}{r.status === 'OPEN' && r.dueDate < today && <WarnTag>Overdue</WarnTag>}</span> },
          { key: 'status', header: 'Status', render: (r) => <Badge kind="milestone" code={r.status} /> },
          { key: 'taskCount', header: 'Tasks', align: 'right', render: (r) => <span className="ax-num">{r.doneTaskCount} / {r.taskCount} done</span> },
        ]}
        empty={<EmptyState icon="calendar" size="sm" title="No milestones yet." action={addBtn || undefined} />}
        rowActions={canEdit ? (r) => [
          { label: 'Edit', icon: 'pencil', onClick: () => open(r) },
          r.status === 'OPEN'
            ? { label: 'Mark achieved', icon: 'check-circle', onClick: () => save.mutate({ id: r.id, name: r.name, dueDate: r.dueDate, status: 'ACHIEVED' }) }
            : { label: 'Reopen', icon: 'refresh', onClick: () => save.mutate({ id: r.id, name: r.name, dueDate: r.dueDate, status: 'OPEN' }) },
        ] : undefined} />
      {form && <Modal title={form.id ? 'Edit milestone' : 'Add milestone'} size="sm" onClose={() => setForm(null)} loading={save.isPending}
        footer={<><Button variant="secondary" onClick={() => setForm(null)}>Cancel</Button><Button loading={save.isPending} onClick={submit}>Save</Button></>}>
        <div className="pt-stack">
          <TextInput label="Milestone name" required maxLength={100} value={form.name} error={errors.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <DatePicker label="Due date" required defaultValue={form.dueDate || undefined} error={errors.dueDate} onChange={(d) => setForm((f) => ({ ...f!, dueDate: isoOf(d) }))} />
        </div>
      </Modal>}
    </>
  );
}
