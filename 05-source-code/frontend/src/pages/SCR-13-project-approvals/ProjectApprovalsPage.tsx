// Implements: SCR-13 | US-008 | API-019, API-021, API-023, API-025 | BRL-015, BRL-016 | MSG-022, MSG-023, MSG-025
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, DataTable, EmptyState, Modal, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge } from '../../components/layout/bits';
import { useProject } from '../../components/layout/ProjectFrame';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, fieldErrors, qs, type Page as P, type S } from '../../api/client';
import { date, dateTime, usd } from '../../utils/format';

type Row = S['ProjectSummary'];
const TYPE: Record<string, string> = { FIXED_PRICE: 'Fixed-price', TIME_AND_MATERIALS: 'Time & Materials' };

export function ProjectApprovalsPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const list = useQuery({ queryKey: ['projects', 'pending'], queryFn: () => api.get<P<Row>>('/projects' + qs({ status: 'PENDING_APPROVAL', sort: 'submittedAt', pageSize: 100 })) });
  const [selId, setSelId] = useState<string>();
  const sel = useProject(selId);
  const members = useQuery({ queryKey: ['members', selId], enabled: !!selId, queryFn: () => api.get<S['MemberList']>(`/projects/${selId}/members`) });
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState(''); const [reasonErr, setReasonErr] = useState<string>();

  const decide = useMutation({
    mutationFn: (b: { action: 'APPROVE' | 'REJECT'; reason?: string }) => api.post<S['Project']>(`/projects/${selId}/transitions`, b),
    onSuccess: (p, b) => {
      ['projects', 'portfolio', 'nav'].forEach((k) => qc.invalidateQueries({ queryKey: [k] }));
      qc.invalidateQueries({ queryKey: ['project', selId] });
      setSelId(undefined); setRejecting(false);
      toast({ tone: 'success', title: b.action === 'APPROVE' ? `Project ${p.code} approved. It is now Active.` : `Project ${p.code} rejected and returned to Draft.` });
    },
    onError: (e) => { const f = fieldErrors(e); if (f.reason) setReasonErr(f.reason); else { setRejecting(false); toast({ tone: 'error', title: errorText(e) }); } },
  });
  const p = sel.data;

  return (
    <Page active="project-approvals" title="Project approvals">
      <div className="ax-page">
        <div className={selId ? 'pt-with-panel' : ''}>
          <DataTable<Row> caption="Projects waiting for approval" rowKey="id" rows={list.data?.items ?? []} loading={list.isLoading}
            error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()} defaultSort={{ key: 'submittedAt', dir: 'asc' }}
            columns={[
              { key: 'code', header: 'Code', sortable: true, render: (r) => <a className="pt-link ax-num pt-nowrap" href="#" onClick={(e) => { e.preventDefault(); setSelId(r.id); }}>{r.code}</a> },
              { key: 'name', header: 'Project name', sortable: true },
              { key: 'client', header: 'Client', sortable: true, sortValue: (r) => r.client.name ?? '', render: (r) => r.client.name },
              { key: 'pm', header: 'PM', sortable: true, sortValue: (r) => r.pm.fullName, render: (r) => r.pm.fullName },
              { key: 'budgetAmount', header: 'Budget amount', sortable: true, align: 'right', numeric: true, render: (r) => usd(r.budgetAmount) },
              { key: 'submittedAt', header: 'Submitted on', sortable: true, numeric: true, sortValue: (r) => r.submittedAt ?? '', render: (r) => dateTime(r.submittedAt) },
            ]}
            empty={<EmptyState icon="inbox" size="sm" title="No projects are waiting for your approval." />} />
          {selId && <Card title={p ? `${p.code} · ${p.name}` : 'Project'} subtitle={p && <Badge kind="project" code={p.status} />} loading={sel.isLoading}
            footer={p?.allowedActions.includes('APPROVE') && <div className="pt-row-center">
              <Button variant="destructive" icon="x" onClick={() => { setReason(''); setReasonErr(undefined); setRejecting(true); }}>Reject</Button>
              <Button icon="check" loading={decide.isPending && decide.variables?.action === 'APPROVE'} onClick={() => decide.mutate({ action: 'APPROVE' })}>Approve</Button></div>}>
            {p && <dl className="ax-dl">
              <dt>Client</dt><dd>{p.client.name}</dd>
              <dt>Type</dt><dd>{TYPE[p.projectType]}</dd>
              <dt>Project Manager</dt><dd>{p.pm.fullName}</dd>
              <dt>Start – End</dt><dd className="ax-num">{date(p.startDate)} – {date(p.endDate)}</dd>
              <dt>Budget hours</dt><dd className="ax-num">{p.budgetHours.toLocaleString('en-US')} h</dd>
              <dt>Budget amount</dt><dd className="ax-num">{usd(p.budgetAmount)}</dd>
              <dt>Members</dt><dd>{(members.data?.items ?? []).map((m) => m.fullName).join(', ') || '–'}</dd>
              <dt>Detail</dt><dd><Link className="pt-link" to={`/projects/${p.id}`}>Open project</Link></dd>
            </dl>}
          </Card>}
        </div>
      </div>
      {rejecting && p && <Modal title={`Reject project ${p.code}`} size="sm" tone="danger" onClose={() => setRejecting(false)} loading={decide.isPending}
        footer={<><Button variant="secondary" onClick={() => setRejecting(false)}>Cancel</Button>
          <Button variant="destructive" loading={decide.isPending} onClick={() => (reason.trim() ? decide.mutate({ action: 'REJECT', reason: reason.trim() }) : setReasonErr('Enter a reason.'))}>Reject</Button></>}>
        <TextInput label="Reason" required maxLength={500} hint="1–500 characters" value={reason} error={reasonErr} onChange={(e) => { setReason(e.target.value); setReasonErr(undefined); }} />
      </Modal>}
    </Page>
  );
}
