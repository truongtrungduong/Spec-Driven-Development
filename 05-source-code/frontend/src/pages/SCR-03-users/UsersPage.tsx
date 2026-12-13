// Implements: SCR-03 | US-004 | API-005, API-006, API-013 | BRL-001, BRL-002, BRL-004 | MSG-009, MSG-010, MSG-013, MSG-014, MSG-005
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, DataTable, EmptyState, Modal, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge } from '../../components/layout/bits';
import { Pager, useDebounced, useList } from '../../components/layout/list';
import { useToast } from '../../components/layout/Toasts';
import { api, fieldErrors, errorText, qs, type Page as P, type S } from '../../api/client';
import { ROLE_LABEL, type Role } from '../../utils/status';
import { RECORD_STATUS_OPTIONS, SYSTEM_ROLE_OPTIONS, withAll } from '../../utils/options';
import { check, email, maxLen, password, required } from '../../utils/validation';

export const useJobRoles = () => useQuery({ queryKey: ['job-roles'], queryFn: () => api.get<S['JobRoleList']>('/job-roles') });
const EMPTY = { fullName: '', email: '', jobRoleId: '', systemRole: 'TEAM_MEMBER', temporaryPassword: '' };

export function UsersPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const l = useList({ key: 'fullName', dir: 'asc' });
  const [q, setQ] = useState(''); const [role, setRole] = useState(''); const [status, setStatus] = useState('');
  const dq = useDebounced(q);
  const list = useQuery({ queryKey: ['users', dq, role, status, l.sortParam, l.page], placeholderData: keepPreviousData,
    queryFn: () => api.get<P<S['User']>>('/users' + qs({ q: dq, systemRole: role, status, sort: l.sortParam, page: l.page, pageSize: l.pageSize })) });
  const jobRoles = useJobRoles();
  const [form, setForm] = useState<typeof EMPTY | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const create = useMutation({
    mutationFn: (b: typeof EMPTY) => api.post<S['User']>('/users', b),
    onSuccess: (u) => { qc.invalidateQueries({ queryKey: ['users'] }); setForm(null); toast({ tone: 'success', title: `User ${u.fullName} saved.` }); },
    onError: (e) => { const f = fieldErrors(e); if (Object.keys(f).length) setErrors(f); else toast({ tone: 'error', title: errorText(e) }); },
  });
  const save = () => {
    if (!form) return;
    const v = check({
      fullName: [required(form.fullName), maxLen(form.fullName, 100)], email: [required(form.email), maxLen(form.email, 254), email(form.email)],
      jobRoleId: [required(form.jobRoleId)], systemRole: [required(form.systemRole)], temporaryPassword: [required(form.temporaryPassword), password(form.temporaryPassword)] });
    setErrors(v);
    if (!Object.keys(v).length) create.mutate({ ...form, fullName: form.fullName.trim(), email: form.email.trim() });
  };
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form!, [k]: e.target.value });
  const filtered = !!(q || role || status);

  return (
    <Page active="users" title="Users" actions={<Button icon="plus" onClick={() => { setErrors({}); setForm(EMPTY); }}>Create user</Button>}>
      <div className="ax-page">
        <div className="pt-row">
          <div className="pt-w-md"><TextInput label="Search" icon="search" placeholder="Name or email" value={q} onChange={(e) => { setQ(e.target.value); l.setPage(1); }} /></div>
          <div className="pt-w-sm"><Select label="System role" options={withAll(SYSTEM_ROLE_OPTIONS)} value={role} onChange={(e) => { setRole(e.target.value); l.setPage(1); }} /></div>
          <div className="pt-w-sm"><Select label="Status" options={RECORD_STATUS_OPTIONS} value={status} onChange={(e) => { setStatus(e.target.value); l.setPage(1); }} /></div>
        </div>
        <DataTable<S['User']> caption="Users" rowKey="id" rows={list.data?.items ?? []} loading={list.isLoading}
          error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()} sort={l.sort} onSort={l.onSort}
          columns={[
            { key: 'fullName', header: 'Full name', sortable: true, render: (r) => <Link className="pt-link" to={`/users/${r.id}`}>{r.fullName}</Link> },
            { key: 'email', header: 'Email', sortable: true },
            { key: 'jobRole', header: 'Job role', sortable: true, render: (r) => r.jobRole ?? '–' },
            { key: 'systemRole', header: 'System role', sortable: true, render: (r) => ROLE_LABEL[r.systemRole as Role] },
            { key: 'status', header: 'Status', sortable: true, render: (r) => <span className="pt-row-center"><Badge kind="record" code={r.status} />{r.locked && <Badge kind="record" code="LOCKED" />}</span> },
          ]}
          empty={filtered
            ? <EmptyState icon="search" size="sm" title="No users match the filters." action={<Button variant="tertiary" onClick={() => { setQ(''); setRole(''); setStatus(''); }}>Clear filters</Button>} />
            : <EmptyState icon="users" size="sm" title="No users yet." />}
          footer={<Pager page={l.page} pageSize={l.pageSize} total={list.data?.total} onPage={l.setPage} />} />
      </div>
      {form && <Modal title="Create user" onClose={() => setForm(null)} loading={create.isPending}
        footer={<><Button variant="secondary" onClick={() => setForm(null)}>Cancel</Button><Button loading={create.isPending} onClick={save}>Save</Button></>}>
        <div className="pt-stack">
          <TextInput label="Full name" required maxLength={100} value={form.fullName} onChange={set('fullName')} error={errors.fullName} />
          <TextInput label="Email" type="email" required maxLength={254} value={form.email} onChange={set('email')} error={errors.email} />
          <Select label="Job role" required placeholder="Choose a job role" value={form.jobRoleId} onChange={set('jobRoleId')} error={errors.jobRoleId}
            options={(jobRoles.data?.items ?? []).map((j) => ({ value: j.id, label: j.name }))} />
          <Select label="System role" required options={SYSTEM_ROLE_OPTIONS} value={form.systemRole} onChange={set('systemRole')} error={errors.systemRole} />
          <TextInput label="Temporary password" type="password" required value={form.temporaryPassword} onChange={set('temporaryPassword')} error={errors.temporaryPassword} />
        </div>
      </Modal>}
    </Page>
  );
}
