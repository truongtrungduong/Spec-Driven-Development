// Implements: SCR-04 | US-004 | API-007, API-008, API-009, API-010, API-011, API-012, API-013 | BRL-002, BRL-004, BRL-005, BRL-007, BRL-054 | MSG-009, MSG-013, MSG-014, MSG-005
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Modal, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, InlineAlert, WarnTag } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { useAuth } from '../../auth/AuthProvider';
import { api, errorText, fieldErrors, type S } from '../../api/client';
import { SYSTEM_ROLE_OPTIONS } from '../../utils/options';
import { check, email, maxLen, password, required } from '../../utils/validation';
import { useJobRoles } from '../SCR-03-users/UsersPage';

type Form = { fullName: string; email: string; jobRoleId: string; systemRole: string };

export function UserDetailPage() {
  const { userId } = useParams();
  const { user: me } = useAuth();
  const qc = useQueryClient();
  const toast = useToast();
  const q = useQuery({ queryKey: ['user', userId], queryFn: () => api.get<S['User']>(`/users/${userId}`) });
  const jobRoles = useJobRoles();
  const [f, setF] = useState<Form | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dialog, setDialog] = useState<'reset' | 'deactivate' | null>(null);
  const [temp, setTemp] = useState(''); const [tempErr, setTempErr] = useState<string>();
  const reset = () => q.data && setF({ fullName: q.data.fullName, email: q.data.email, jobRoleId: q.data.jobRoleId, systemRole: q.data.systemRole });
  useEffect(reset, [q.data]); // eslint-disable-line react-hooks/exhaustive-deps

  const done = (u: S['User'], title = `User ${u.fullName} saved.`) => {
    qc.setQueryData(['user', userId], u); qc.invalidateQueries({ queryKey: ['users'] }); setDialog(null); toast({ tone: 'success', title });
  };
  const onErr = (e: unknown) => toast({ tone: 'error', title: errorText(e) });
  const save = useMutation({ mutationFn: (b: Form) => api.patch<S['User']>(`/users/${userId}`, b), onSuccess: (u) => done(u),
    onError: (e) => { const fe = fieldErrors(e); if (Object.keys(fe).length) setErrors(fe); else onErr(e); } });
  const action = useMutation({ mutationFn: (a: 'deactivate' | 'activate' | 'unlock') => api.post<S['User']>(`/users/${userId}/${a}`),
    onSuccess: (u, a) => done(u, a === 'unlock' ? `User ${u.fullName} unlocked.` : `User ${u.fullName} is now ${a === 'activate' ? 'Active' : 'Inactive'}.`), onError: (e) => { setDialog(null); onErr(e); } });
  const resetPw = useMutation({ mutationFn: (p: string) => api.post(`/users/${userId}/reset-password`, { temporaryPassword: p }),
    onSuccess: () => { setDialog(null); setTemp(''); qc.invalidateQueries({ queryKey: ['user', userId] }); toast({ tone: 'success', title: 'The temporary password has been set. The user must change it at the next sign-in.' }); },
    onError: (e) => setTempErr(fieldErrors(e).temporaryPassword ?? errorText(e)) });

  const u = q.data;
  const own = u && me && u.id === me.id; // BRL-054: an Admin cannot deactivate their own account
  const inactive = u?.status === 'INACTIVE';
  const submit = () => {
    if (!f) return;
    const v = check({ fullName: [required(f.fullName), maxLen(f.fullName, 100)], email: [required(f.email), maxLen(f.email, 254), email(f.email)], jobRoleId: [required(f.jobRoleId)], systemRole: [required(f.systemRole)] });
    setErrors(v);
    if (!Object.keys(v).length) save.mutate({ ...f, fullName: f.fullName.trim(), email: f.email.trim() });
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f!, [k]: e.target.value });
  const title = u?.fullName ?? 'User detail';

  return (
    <Page active="users" title={title} breadcrumbs={[{ label: 'Users', href: '/users' }, { label: title }]}
      actions={u && <>
        <Button variant="secondary" icon="refresh" onClick={() => { setTemp(''); setTempErr(undefined); setDialog('reset'); }}>Reset password</Button>
        {u.locked && <Button variant="secondary" onClick={() => action.mutate('unlock')}>Unlock</Button>}
        {inactive ? <Button variant="secondary" onClick={() => action.mutate('activate')}>Activate</Button>
          : own ? null : <Button variant="destructive" onClick={() => setDialog('deactivate')}>Deactivate</Button>}
      </>}>
      <div className="ax-page">
        {q.isError && <InlineAlert tone="danger" icon="alert">{errorText(q.error)}</InlineAlert>}
        <Card title={title} loading={q.isLoading}
          actions={u && <span className="pt-row-center"><Badge kind="record" code={u.status} size="md" />{u.locked && <WarnTag>Locked</WarnTag>}</span>}
          footer={<div className="pt-row-center"><span className="pt-grow" /><Button variant="secondary" onClick={() => { reset(); setErrors({}); }}>Cancel</Button><Button loading={save.isPending} onClick={submit}>Save</Button></div>}>
          {f && <div className="ax-grid-2">
            <TextInput label="Full name" required maxLength={100} value={f.fullName} onChange={set('fullName')} error={errors.fullName} />
            <TextInput label="Email" type="email" required maxLength={254} value={f.email} onChange={set('email')} error={errors.email} />
            <Select label="Job role" required value={f.jobRoleId} onChange={set('jobRoleId')} error={errors.jobRoleId}
              options={(jobRoles.data?.items ?? []).map((j) => ({ value: j.id, label: j.name }))} />
            <Select label="System role" required options={SYSTEM_ROLE_OPTIONS} value={f.systemRole} onChange={set('systemRole')} error={errors.systemRole} />
          </div>}
        </Card>
      </div>
      {dialog === 'reset' && <Modal title="Reset password" size="sm" onClose={() => setDialog(null)} loading={resetPw.isPending}
        footer={<><Button variant="secondary" onClick={() => setDialog(null)}>Cancel</Button>
          <Button loading={resetPw.isPending} onClick={() => { const m = required(temp) ?? password(temp); if (m) setTempErr(m); else resetPw.mutate(temp); }}>Reset password</Button></>}>
        <TextInput label="New temporary password" type="password" required hint="At least 10 characters, with a letter and a digit." value={temp} error={tempErr}
          onChange={(e) => { setTemp(e.target.value); setTempErr(undefined); }} />
      </Modal>}
      {dialog === 'deactivate' && u && <Modal title={`Deactivate ${u.fullName}?`} size="sm" tone="danger" onClose={() => setDialog(null)} loading={action.isPending}
        footer={<><Button variant="secondary" onClick={() => setDialog(null)}>Cancel</Button><Button variant="destructive" loading={action.isPending} onClick={() => action.mutate('deactivate')}>Deactivate</Button></>}>
        <p>{u.fullName} will not be able to sign in. The account is kept and can be activated again.</p>
      </Modal>}
    </Page>
  );
}
