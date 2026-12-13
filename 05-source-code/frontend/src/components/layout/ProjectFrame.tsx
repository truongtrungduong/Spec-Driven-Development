// Implements: SCR-08 header and dialogs shared by the project tabs | US-007, US-008, US-009, US-010 | API-021, API-023
// DT-03: header actions come from the server's allowedActions. Tabs are DS Buttons used as links (OQ-17, ASM-39).
// Reason fields use a single-line TextInput: the DS has no text area (OQ-15, ASM-38).
import { useState, type ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, EmptyState, Modal, TextInput, TopBar } from '../ds';
import { api, errorText, fieldErrors, type S } from '../../api/client';
import { useAuth } from '../../auth/AuthProvider';
import { AppShell, useTopUser } from './AppShell';
import { Badge } from './bits';
import { useToast } from './Toasts';
import { label, type Role } from '../../utils/status';

export type Project = Omit<Required<S['Project']>, 'allowedActions' | 'client'> & { allowedActions: string[]; client: { id: string; name: string } };
type Action = 'SUBMIT' | 'APPROVE' | 'REJECT' | 'HOLD' | 'RESUME' | 'COMPLETE' | 'CANCEL';

const TABS: { key: string; label: string; path: string; roles?: Role[] }[] = [
  { key: 'overview', label: 'Overview', path: '' },
  { key: 'tasks', label: 'Tasks', path: '/tasks' },
  { key: 'milestones', label: 'Milestones', path: '/milestones' },
  { key: 'members', label: 'Members', path: '/members' },
  { key: 'history', label: 'History', path: '?tab=history' },
  { key: 'allocation', label: 'Allocation (R2)', path: '/allocation', roles: ['PROJECT_MANAGER', 'PMO_MANAGER'] },
  { key: 'report', label: 'Status report (R2)', path: '/status-report', roles: ['PROJECT_MANAGER'] },
];

export function useProject(projectId?: string) {
  return useQuery({ queryKey: ['project', projectId], enabled: !!projectId, queryFn: () => api.get<Project>(`/projects/${projectId}`) });
}

export function ProjectTabs({ projectId, active }: { projectId: string; active: string }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  return (
    <nav className="pt-tabs" aria-label="Project sections">
      {TABS.filter((t) => !t.roles || (user && t.roles.includes(user.systemRole))).map((t) => (
        <Button key={t.key} size="sm" variant={t.key === active ? 'secondary' : 'tertiary'} aria-current={t.key === active ? 'page' : undefined}
          onClick={() => navigate(`/projects/${projectId}${t.path}`)}>{t.label}</Button>
      ))}
    </nav>
  );
}

/** Frame for every project tab: shell, project header with DT-03 actions, transition dialogs. */
export function ProjectFrame({ active, extraActions, children }: { active: string; extraActions?: ReactNode; children: (p: Project) => ReactNode }) {
  const { projectId } = useParams();
  const q = useProject(projectId);
  const user = useTopUser();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const [dialog, setDialog] = useState<Action | null>(null);
  const [reason, setReason] = useState('');
  const [reasonErr, setReasonErr] = useState<string>();

  const transition = useMutation({
    mutationFn: (b: { action: Action; reason?: string }) => api.post<Project>(`/projects/${projectId}/transitions`, b),
    onSuccess: (p, b) => {
      qc.invalidateQueries({ queryKey: ['project', projectId] });
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['status-history', projectId] });
      qc.invalidateQueries({ queryKey: ['portfolio'] });
      qc.invalidateQueries({ queryKey: ['nav'] });
      const text: Record<Action, string> = {
        SUBMIT: `Project ${p.code} submitted for approval.`, APPROVE: `Project ${p.code} approved. It is now Active.`,
        REJECT: `Project ${p.code} returned to Draft.`, HOLD: `Project ${p.code} is now On Hold.`, RESUME: `Project ${p.code} is now Active.`,
        COMPLETE: `Project ${p.code} is now Completed.`, CANCEL: `Project ${p.code} is now Cancelled.` };
      toast({ tone: 'success', title: text[b.action] });
      close();
    },
    onError: (e) => { const f = fieldErrors(e); if (f.reason) setReasonErr(f.reason); else { toast({ tone: 'error', title: errorText(e) }); close(); } },
  });
  const close = () => { setDialog(null); setReason(''); setReasonErr(undefined); };
  const open = (a: Action) => { setReason(''); setReasonErr(undefined); setDialog(a); };
  const run = (a: Action) => {
    if ((a === 'REJECT' || a === 'CANCEL') && !reason.trim()) { setReasonErr('Enter a reason.'); return; } // BRL-016, MSG-025
    transition.mutate({ action: a, reason: reason.trim() || undefined });
  };

  if (q.isLoading) return <AppShell active="projects" top={<TopBar title="Project" user={user} />}><div className="ax-page"><EmptyState icon="refresh" title="Loading…" size="sm" /></div></AppShell>;
  if (q.isError || !q.data) {
    return (
      <AppShell active="projects" top={<TopBar title="Project" breadcrumbs={[{ label: 'Projects', href: '/projects' }]} user={user} />}>
        <div className="ax-page"><EmptyState icon="alert" tone="error" title={errorText(q.error)} action={<Button variant="secondary" onClick={() => navigate('/projects')}>Back to projects</Button>} /></div>
      </AppShell>
    );
  }
  const p = q.data;
  const can = (a: string) => p.allowedActions.includes(a);
  const actions = (
    <>
      {extraActions}
      {can('CANCEL') && <Button variant="tertiary" onClick={() => open('CANCEL')}>Cancel project</Button>}
      {can('EDIT') && <Button variant="secondary" icon="pencil" onClick={() => navigate(`/projects/${p.id}/edit`)}>Edit</Button>}
      {can('SUBMIT') && <Button icon="send" onClick={() => open('SUBMIT')}>Submit for approval</Button>}
      {can('HOLD') && <Button variant="secondary" onClick={() => open('HOLD')}>Put on hold</Button>}
      {can('COMPLETE') && <Button icon="check" onClick={() => open('COMPLETE')}>Mark completed</Button>}
      {can('RESUME') && <Button variant="secondary" onClick={() => transition.mutate({ action: 'RESUME' })}>Resume</Button>}
      {can('REJECT') && <Button variant="destructive" icon="x" onClick={() => open('REJECT')}>Reject</Button>}
      {can('APPROVE') && <Button icon="check" onClick={() => transition.mutate({ action: 'APPROVE' })}>Approve</Button>}
    </>
  );
  const busy = transition.isPending;
  const reasonField = (required: boolean) => (
    <TextInput label="Reason" required={required} maxLength={500} value={reason} placeholder={required ? undefined : 'Optional'}
      hint={required ? undefined : '0–500 characters'} error={reasonErr} onChange={(e) => { setReason(e.target.value); setReasonErr(undefined); }} />
  );
  const cancelBtn = (text = 'Cancel') => <Button variant="secondary" onClick={close} disabled={busy}>{text}</Button>;

  return (
    <AppShell active="projects" top={
      <TopBar title={<span className="pt-row-center">{p.code} · {p.name}<Badge kind="project" code={p.status} size="md" /></span>}
        breadcrumbs={[{ label: 'Projects', href: '/projects' }, { label: p.code }]} actions={actions} user={user} />}>
      <div className="ax-page">
        <ProjectTabs projectId={p.id} active={active} />
        {children(p)}
      </div>
      {dialog === 'SUBMIT' && <Modal title="Submit for approval" size="sm" onClose={close} loading={busy}
        footer={<>{cancelBtn()}<Button loading={busy} onClick={() => run('SUBMIT')}>Confirm</Button></>}>
        Submit project {p.code} for approval? You cannot edit it while it waits for the Director.</Modal>}
      {dialog === 'REJECT' && <Modal title={`Reject project ${p.code}`} size="sm" tone="danger" onClose={close} loading={busy}
        footer={<>{cancelBtn()}<Button variant="destructive" loading={busy} onClick={() => run('REJECT')}>Reject</Button></>}>{reasonField(true)}</Modal>}
      {dialog === 'HOLD' && <Modal title="Put on hold" size="sm" onClose={close} loading={busy}
        footer={<>{cancelBtn()}<Button loading={busy} onClick={() => run('HOLD')}>Put on hold</Button></>}>{reasonField(false)}</Modal>}
      {dialog === 'COMPLETE' && <Modal title="Mark completed" size="sm" onClose={close} loading={busy}
        footer={<>{cancelBtn()}<Button icon="check" loading={busy} onClick={() => run('COMPLETE')}>Confirm</Button></>}>
        Mark project {p.code} as Completed? The project becomes read-only.</Modal>}
      {dialog === 'CANCEL' && <Modal title="Cancel project" size="sm" tone="danger" onClose={close} loading={busy}
        footer={<>{cancelBtn('Keep project')}<Button variant="destructive" loading={busy} onClick={() => run('CANCEL')}>Cancel project</Button></>}>
        <div className="pt-stack"><p>Cancel project {p.code}? A cancelled project cannot be reopened.</p>{reasonField(true)}</div></Modal>}
    </AppShell>
  );
}

/** BRL-017: read-only notice for Completed / Cancelled projects. */
export function FinalNotice({ status }: { status: string }) {
  if (status !== 'COMPLETED' && status !== 'CANCELLED') return null;
  return <div className="ax-inline-alert ax-inline-alert-info" role="status">This item is {label('project', status)} and cannot be changed.</div>;
}
