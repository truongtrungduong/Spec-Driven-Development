// Implements: SCR-16 | US-020 | API-019, API-048, API-049, API-050, API-051, API-052 | BRL-038, BRL-039, BRL-040, BRL-041 | MSG-048, MSG-049, MSG-050, MSG-051
// Selection uses a DS Checkbox column: the DS DataTable keeps its own selection without a callback (design-system gap, screen-inventory.md §6).
import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Checkbox, DataTable, EmptyState, Modal, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, WarnTag } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, qs, type Page as P, type S } from '../../api/client';
import { DAY_NAMES, addDays, dateTime, hours, isoWeek, shiftWeek, todayIso, weekLabel, weekStart } from '../../utils/format';
import { statusOptions } from '../../utils/options';
import { MSG } from '../../utils/messages';

type Item = S['ApprovalItem'];
type Detail = S['BlockDetail'] & Item;

/** Approve by Wednesday 18:00 of the following week (BRL-040). */
const approveBy = (week: string) => `Approve by Wednesday ${dateTime(addDays(weekStart(week), 9) + 'T11:00:00Z')}`;

export function TimesheetApprovalsPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const [week, setWeek] = useState(() => shiftWeek(isoWeek(todayIso()), -1));
  const [projectId, setProjectId] = useState('');
  const [status, setStatus] = useState('SUBMITTED');
  const [picked, setPicked] = useState<string[]>([]);
  const [selId, setSelId] = useState<string>();
  const [rejectId, setRejectId] = useState<string>();
  const [comment, setComment] = useState(''); const [commentErr, setCommentErr] = useState<string>();
  const projects = useQuery({ queryKey: ['projects', 'approval-options'], queryFn: () => api.get<P<S['ProjectSummary']>>('/projects' + qs({ sort: 'code', pageSize: 100 })) });
  const list = useQuery({ queryKey: ['approvals', week, projectId, status], placeholderData: keepPreviousData,
    queryFn: () => api.get<P<Item>>('/timesheet-blocks' + qs({ week, projectId, status, sort: 'submittedAt', pageSize: 100 })) });
  const detail = useQuery({ queryKey: ['block', selId], enabled: !!selId, queryFn: () => api.get<Detail>(`/timesheet-blocks/${selId}`) });
  const rows = list.data?.items ?? [];
  const find = (id?: string) => rows.find((r) => r.blockId === id) ?? (detail.data?.blockId === id ? detail.data : undefined);
  const refresh = () => { qc.invalidateQueries({ queryKey: ['approvals'] }); qc.invalidateQueries({ queryKey: ['nav'] }); qc.invalidateQueries({ queryKey: ['block'] }); };
  const done = (id: string) => { setPicked((xs) => xs.filter((x) => x !== id)); if (selId === id) setSelId(undefined); refresh(); };

  const approve = useMutation({
    mutationFn: (id: string) => api.post(`/timesheet-blocks/${id}/approve`),
    onSuccess: (_r, id) => { const b = find(id); done(id); toast({ tone: 'success', title: `Hours of ${b?.person.fullName} for ${b?.project.code} approved.` }); },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const reject = useMutation({
    mutationFn: ({ id, comment }: { id: string; comment: string }) => api.post(`/timesheet-blocks/${id}/reject`, { comment }),
    onSuccess: (_r, v) => { const b = find(v.id); done(v.id); setRejectId(undefined); toast({ tone: 'success', title: `Hours of ${b?.person.fullName} for ${b?.project.code} rejected and returned to them.` }); },
    onError: (e) => { setRejectId(undefined); toast({ tone: 'error', title: errorText(e) }); },
  });
  const bulk = useMutation({
    mutationFn: (ids: string[]) => api.post<S['BulkApproveResult']>('/timesheet-blocks/bulk-approve', { blockIds: ids }),
    onSuccess: (r) => {
      setPicked([]); refresh();
      toast({ tone: r.failed.length ? 'warning' : 'success', title: `${r.approved.length} blocks approved.`, message: r.failed.length ? `${r.failed.length} could not be approved: ${r.failed[0].message}` : undefined });
    },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const openReject = (id: string) => { setComment(''); setCommentErr(undefined); setRejectId(id); };
  const selectable = rows.filter((r) => r.status === 'SUBMITTED');
  const allPicked = selectable.length > 0 && selectable.every((r) => picked.includes(r.blockId));
  const sel = detail.data;
  const days = sel ? [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(weekStart(sel.week), i)) : [];
  const byTask = sel ? Object.values((sel.entries ?? []).reduce<Record<string, { task: string; h: Record<string, number> }>>((a, e) => {
    const k = e.taskId!; a[k] ??= { task: e.taskTitle!, h: {} }; a[k].h[e.workDate!] = e.hours!; return a; }, {})) : [];

  return (
    <Page active="approvals" title="Timesheet approvals">
      <div className="ax-page">
        <div className="pt-row-center">
          <Button size="sm" variant="tertiary" icon="chevron-left" label="Previous week" onClick={() => { setWeek(shiftWeek(week, -1)); setPicked([]); }} />
          <span className="pt-h3 ax-num">{weekLabel(week)}</span>
          <Button size="sm" variant="tertiary" icon="chevron-right" label="Next week" onClick={() => { setWeek(shiftWeek(week, 1)); setPicked([]); }} />
          <span className="pt-muted pt-small">{approveBy(week)}</span>
        </div>
        <div className="pt-row">
          <div className="pt-w-md"><Select label="Project" value={projectId} onChange={(e) => setProjectId(e.target.value)}
            options={[{ value: '', label: 'All' }, ...(projects.data?.items ?? []).map((p) => ({ value: p.id, label: p.code }))]} /></div>
          <div className="pt-w-sm"><Select label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPicked([]); }}
            options={[...statusOptions('block').filter((o) => o.value !== 'DRAFT'), { value: '', label: 'All' }]} /></div>
          <span className="pt-grow" />
          <Button variant="secondary" icon="check" disabled={!picked.length} loading={bulk.isPending} onClick={() => bulk.mutate(picked)}>Approve selected</Button>
        </div>
        <div className={selId ? 'pt-with-panel' : ''}>
          <DataTable<Item> caption="Hours waiting for approval" rowKey="blockId" rows={rows} loading={list.isLoading} defaultSort={{ key: 'submittedAt', dir: 'asc' }}
            error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()}
            columns={[
              { key: 'sel', header: <Checkbox aria-label="Select all" checked={allPicked} indeterminate={picked.length > 0 && !allPicked}
                  onChange={() => setPicked(allPicked ? [] : selectable.map((r) => r.blockId))} />, width: 40,
                render: (r) => r.status === 'SUBMITTED' && <Checkbox aria-label={`Select ${r.person.fullName} ${r.project.code}`} checked={picked.includes(r.blockId)}
                  onChange={() => setPicked((xs) => (xs.includes(r.blockId) ? xs.filter((x) => x !== r.blockId) : [...xs, r.blockId]))} /> },
              { key: 'person', header: 'Person', sortable: true, sortValue: (r) => r.person.fullName,
                render: (r) => <a className="pt-link" href="#" onClick={(e) => { e.preventDefault(); setSelId(r.blockId); }}>{r.person.fullName}</a> },
              { key: 'project', header: 'Project', sortable: true, sortValue: (r) => r.project.code ?? '', render: (r) => <span className="ax-num">{r.project.code}</span> },
              { key: 'totalHours', header: 'Hours', sortable: true, align: 'right', render: (r) => <span className="ax-num">{hours(r.totalHours)}</span> },
              { key: 'submittedAt', header: 'Submitted on', sortable: true, numeric: true, sortValue: (r) => r.submittedAt ?? '',
                render: (r) => <span className="pt-row-center">{dateTime(r.submittedAt)}{r.late && <WarnTag>Late</WarnTag>}</span> },
              { key: 'status', header: 'Status', sortable: true, render: (r) => <span className="pt-row-center"><Badge kind="block" code={r.status} />{r.overdue && <WarnTag>Overdue</WarnTag>}</span> },
            ]}
            rowActions={(r) => (r.status === 'SUBMITTED' ? [
              { label: 'Approve', icon: 'check', inline: true, onClick: () => approve.mutate(r.blockId) },
              { label: 'Reject', icon: 'x', tone: 'danger', onClick: () => openReject(r.blockId) }] : [])}
            empty={<EmptyState icon="inbox" size="sm" title="No hours are waiting for your approval." />} />
          {selId && <Card title={sel ? `${sel.person.fullName} · ${sel.project.code}` : 'Hours'} subtitle={sel && `Week ${sel.week} · ${hours(sel.totalHours)}`} loading={detail.isLoading}
            actions={<Button size="sm" variant="tertiary" icon="x" label="Close" onClick={() => setSelId(undefined)} />}
            footer={sel?.status === 'SUBMITTED' && <div className="pt-row-center">
              <Button variant="destructive" icon="x" onClick={() => openReject(sel.blockId)}>Reject</Button>
              <Button icon="check" loading={approve.isPending} onClick={() => approve.mutate(sel.blockId)}>Approve</Button></div>}>
            {sel && <DataTable caption="Hours by task and day" density="compact" rowKey="task" rows={byTask}
              columns={[{ key: 'task', header: 'Task' }, ...days.map((d, i) => ({ key: d, header: DAY_NAMES[i], align: 'right' as const,
                render: (r: (typeof byTask)[number]) => (r.h[d] ? <span className="ax-num">{r.h[d]}</span> : '') }))]} />}
          </Card>}
        </div>
      </div>
      {rejectId && <Modal title="Reject hours" size="sm" tone="danger" onClose={() => setRejectId(undefined)} loading={reject.isPending}
        footer={<><Button variant="secondary" onClick={() => setRejectId(undefined)}>Cancel</Button>
          <Button variant="destructive" loading={reject.isPending} onClick={() => (comment.trim() ? reject.mutate({ id: rejectId, comment: comment.trim() }) : setCommentErr(MSG['MSG-050']))}>Reject</Button></>}>
        <TextInput label="Comment" required maxLength={500} hint="1–500 characters" value={comment} error={commentErr} onChange={(e) => { setComment(e.target.value); setCommentErr(undefined); }} />
      </Modal>}
    </Page>
  );
}
