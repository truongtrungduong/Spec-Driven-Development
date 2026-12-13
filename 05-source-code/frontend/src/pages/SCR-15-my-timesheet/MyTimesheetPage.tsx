// Implements: SCR-15 | US-018, US-019 | API-043, API-044, API-045, API-046, API-047
// Rules: BRL-031, BRL-032, BRL-033, BRL-034, BRL-035, BRL-036, BRL-037, BRL-040, BRL-055, BRL-056 | MSG-028, MSG-041, MSG-042, MSG-043, MSG-044, MSG-045, MSG-046, MSG-047, MSG-053
// Grid = DS DataTable with small TextInput cells (screen-inventory.md). Tab order follows the day columns (NFR-003, NFR-015).
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, DataTable, Modal, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, InlineAlert, WarnTag } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { ApiError, api, errorText, type S } from '../../api/client';
import { DAY_NAMES, addDays, date, dateTime, hours, isoWeek, shiftWeek, todayIso, weekLabel } from '../../utils/format';
import { MSG } from '../../utils/messages';
import { quarter } from '../../utils/validation';

type Week = S['TimesheetWeek'];
type Row = { taskId: string; taskTitle: string; projectId: string; projectCode: string; editable: boolean; cells: string[]; total?: false };
type GridRow = Row | { taskId: 'total'; total: true };
const MAX_DAY = 12;

export function MyTimesheetPage() {
  const params = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const today = todayIso();
  const current = isoWeek(today);
  const week = params.week ?? current;
  const q = useQuery({ queryKey: ['timesheet', week], queryFn: () => api.get<Week>(`/me/timesheets/${week}`) });
  const loggable = useQuery({ queryKey: ['loggable', week], queryFn: () => api.get<S['LoggableTaskList']>(`/me/timesheets/${week}/loggable-tasks`) });
  const [rows, setRows] = useState<Row[]>([]);
  const [removed, setRemoved] = useState<Row[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirm, setConfirm] = useState(false);
  const w = q.data;
  const days = useMemo(() => (w ? [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(w.weekStart, i)) : []), [w]);

  useEffect(() => {
    if (!w) return;
    setRows(w.rows.map((r) => ({ taskId: r.taskId!, taskTitle: r.taskTitle!, projectId: r.projectId!, projectCode: r.projectCode!, editable: !!r.editable,
      cells: [0, 1, 2, 3, 4, 5, 6].map((i) => { const e = r.entries?.find((x) => x.workDate === addDays(w.weekStart, i)); return e?.hours ? String(e.hours) : ''; }) })));
    setRemoved([]); setErrors({});
  }, [w]);

  const val = (s: string) => (s.trim() === '' ? 0 : Number(s));
  const dayTot = days.map((_, i) => rows.reduce((a, r) => a + (val(r.cells[i]) || 0), 0));
  const weekTot = dayTot.reduce((a, b) => a + b, 0);
  const anyEditable = rows.some((r) => r.editable);
  const isDraft = w?.status === 'DRAFT';

  /** Client checks (BRL-033, BRL-034) keyed "taskId|dayIndex"; the API repeats them. */
  const validate = (): Record<string, string> => {
    const out: Record<string, string> = {};
    rows.forEach((r) => r.cells.forEach((c, i) => { const n = val(c); if (c.trim() && (Number.isNaN(n) || n < 0 || !quarter(n))) out[`${r.taskId}|${i}`] = MSG['MSG-041']; }));
    dayTot.forEach((t, i) => { if (t > MAX_DAY) rows.forEach((r) => { if (val(r.cells[i]) > 0) out[`${r.taskId}|${i}`] = MSG['MSG-042'].replace('{date}', date(days[i])); }); });
    return out;
  };
  const entries = () => {
    const list: { taskId: string; workDate: string; hours: number; key: string }[] = [];
    for (const r of rows) if (r.editable) r.cells.forEach((c, i) => { if (days[i] <= today) list.push({ taskId: r.taskId, workDate: days[i], hours: val(c) || 0, key: `${r.taskId}|${i}` }); });
    for (const r of removed) days.forEach((d, i) => { if (d <= today) list.push({ taskId: r.taskId, workDate: d, hours: 0, key: `${r.taskId}|${i}` }); });
    return list;
  };
  const save = useMutation({
    mutationFn: async () => {
      const list = entries();
      try { return await api.put<Week>(`/me/timesheets/${week}/entries`, { entries: list.map(({ key: _k, ...e }) => e) }); }
      catch (e) { // map entries[i].hours back to the grid cell
        if (e instanceof ApiError && e.details.length) {
          const out: Record<string, string> = {};
          for (const d of e.details) { const m = /^entries\[(\d+)\]/.exec(d.field ?? ''); if (m && list[+m[1]]) out[list[+m[1]].key] = d.message ?? e.message; }
          setErrors(out);
        }
        throw e;
      }
    },
    onSuccess: (r) => { qc.setQueryData(['timesheet', week], r); },
  });
  const onSave = async () => {
    const v = validate(); setErrors(v);
    if (Object.keys(v).length) return false;
    try { await save.mutateAsync(); return true; } catch (e) { toast({ tone: 'error', title: errorText(e) }); return false; }
  };
  const submit = useMutation({
    mutationFn: () => api.post<Week>(`/me/timesheets/${week}/submit`),
    onSuccess: (r) => {
      qc.setQueryData(['timesheet', week], r); setConfirm(false);
      toast(r.late ? { tone: 'warning', title: `Week ${week} submitted after the deadline (Monday 12:00) and is marked late.` } : { tone: 'success', title: `Week ${week} submitted.` });
    },
    onError: (e) => { setConfirm(false); toast({ tone: 'error', title: errorText(e) }); },
  });
  const resubmit = useMutation({
    mutationFn: (b: { id: string; projectCode: string }) => api.post(`/timesheet-blocks/${b.id}/resubmit`),
    onSuccess: (_r, b) => { qc.invalidateQueries({ queryKey: ['timesheet', week] }); toast({ tone: 'success', title: `Hours for ${b.projectCode} resubmitted.` }); },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });

  const setCell = (taskId: string, i: number, v: string) => {
    setRows((rs) => rs.map((r) => (r.taskId === taskId ? { ...r, cells: r.cells.map((c, j) => (j === i ? v : c)) } : r)));
    setErrors((er) => { const n = { ...er }; delete n[`${taskId}|${i}`]; return n; });
  };
  const addRow = (taskId: string) => {
    const t = loggable.data?.items.find((x) => x.taskId === taskId);
    if (!t || rows.some((r) => r.taskId === taskId)) return;
    setRows((rs) => [...rs, { taskId, taskTitle: t.title, projectId: t.projectId, projectCode: t.projectCode, editable: true, cells: ['', '', '', '', '', '', ''] }]);
    setRemoved((xs) => xs.filter((x) => x.taskId !== taskId));
  };
  const removeRow = (r: Row) => { setRows((rs) => rs.filter((x) => x.taskId !== r.taskId)); if (r.cells.some((c) => c.trim())) setRemoved((xs) => [...xs, r]); };

  const columns = [
    { key: 'task', header: 'Task', render: (r: GridRow) => (r.total ? <b>Day total</b>
      : <div><div className="ax-cell-title">{r.taskTitle}</div><div className="ax-cell-sub">{r.projectCode}</div></div>) },
    ...days.map((d, i) => ({ key: 'd' + i, header: `${DAY_NAMES[i]} ${date(d).slice(0, 5)}`, align: 'right' as const, render: (r: GridRow) => {
      if (r.total) return <b className={dayTot[i] > MAX_DAY ? 'pt-danger ax-num' : 'ax-num'}>{hours(dayTot[i])}</b>;
      return <div className="pt-grid-input"><TextInput size="sm" aria-label={`${r.taskTitle} ${DAY_NAMES[i]}`} inputMode="decimal" value={r.cells[i]}
        disabled={!r.editable || d > today} error={errors[`${r.taskId}|${i}`]} onChange={(e) => setCell(r.taskId, i, e.target.value)} /></div>;
    } })),
    { key: 'tot', header: 'Total', align: 'right' as const, render: (r: GridRow) => <b className="ax-num">{hours(r.total ? weekTot : r.cells.reduce((a, c) => a + (val(c) || 0), 0))}</b> },
    { key: 'rm', header: '', render: (r: GridRow) => (r.total || !r.editable ? null : <Button size="sm" variant="tertiary" icon="trash" label="Remove row" onClick={() => removeRow(r)} />) },
  ];
  const addOptions = (loggable.data?.items ?? []).filter((t) => !rows.some((r) => r.taskId === t.taskId)).map((t) => ({ value: t.taskId, label: `${t.projectCode} · ${t.title}` }));
  const lockedBlock = !anyEditable && rows.length > 0 && (w?.blocks ?? []).find((b) => b.status === 'SUBMITTED' || b.status === 'APPROVED');
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Page active="timesheet" title="My timesheet" actions={(isDraft || anyEditable) && <>
      <Button variant="secondary" disabled={hasErrors} loading={save.isPending && !confirm} onClick={async () => { if (await onSave()) toast({ tone: 'success', title: 'Timesheet saved.' }); }}>Save</Button>
      {isDraft && <Button icon="send" disabled={hasErrors} onClick={async () => { if (await onSave()) setConfirm(true); }}>Submit week</Button>}
    </>}>
      <div className="ax-page">
        {q.isError && <InlineAlert tone="danger" icon="alert">{errorText(q.error)}</InlineAlert>}
        {w && !rows.length && isDraft && <InlineAlert tone="info" icon="info">Add your hours for this week.</InlineAlert>}
        {lockedBlock && <InlineAlert tone="info" icon="info">This item is {lockedBlock.status === 'APPROVED' ? 'Approved' : 'Submitted'} and cannot be changed.</InlineAlert>}
        <div className="pt-row-center">
          <Button size="sm" variant="tertiary" icon="chevron-left" label="Previous week" onClick={() => navigate(`/timesheet/${shiftWeek(week, -1)}`)} />
          <span className="pt-h3 ax-num">{weekLabel(week)}</span>
          <Button size="sm" variant="tertiary" icon="chevron-right" label="Next week" disabled={week >= current} onClick={() => navigate(`/timesheet/${shiftWeek(week, 1)}`)} />
          {w && <span className="pt-row-center"><Badge kind="week" code={w.status} size="md" />{w.late && <WarnTag>Late</WarnTag>}</span>}
          {w?.deadline && <span className="pt-muted pt-small">Due {dateTime(w.deadline)}</span>}
        </div>
        <div className="pt-stack">
          <div className="pt-stack">
            <DataTable<GridRow> caption={`Hours for ${weekLabel(week)}`} rowKey="taskId" density="compact" loading={q.isLoading}
              rows={[...rows, { taskId: 'total', total: true }]} columns={columns} />
            {(isDraft || anyEditable) && <div className="pt-row"><div className="pt-w-md">
              <Select label="Add row" placeholder="Choose a task from your Active projects" value="" options={addOptions} onChange={(e) => addRow(e.target.value)} /></div></div>}
            <p className="pt-small pt-muted">Tab moves across cells day by day. Hours in steps of 0.25; at most 12 h per day across all projects.</p>
          </div>
          {(w?.blocks.length ?? 0) > 0 && <Card title="Approval by project">
            <div className="pt-stack">
              {w!.blocks.map((b) => (
                <div key={b.id} className="pt-stack">
                  <div className="pt-row-center"><span className="ax-num pt-grow">{b.projectCode} {b.projectName}</span><Badge kind="block" code={b.status} /></div>
                  <div className="pt-small pt-muted">{hours(b.totalHours)}
                    {b.status === 'APPROVED' && b.decidedBy ? ` · approved by ${b.decidedBy.fullName} on ${dateTime(b.decidedAt)}` : ''}
                    {b.status === 'REJECTED' && b.decidedBy ? ` · rejected by ${b.decidedBy.fullName} on ${dateTime(b.decidedAt)}` : ''}
                    {b.status === 'SUBMITTED' ? ' · waiting for approval' : ''}</div>
                  {b.status === 'REJECTED' && <InlineAlert tone="danger" icon="x-circle"><b>Comment: </b>{b.decisionComment}</InlineAlert>}
                  {b.status === 'REJECTED' && w!.status !== 'DRAFT' && <div><Button icon="send" loading={resubmit.isPending}
                    onClick={async () => { if (await onSave()) resubmit.mutate({ id: b.id, projectCode: b.projectCode ?? '' }); }}>Resubmit {b.projectCode}</Button></div>}
                </div>
              ))}
            </div>
          </Card>}
        </div>
      </div>
      {confirm && <Modal title="Submit week" size="sm" onClose={() => setConfirm(false)} loading={submit.isPending}
        footer={<><Button variant="secondary" onClick={() => setConfirm(false)}>Cancel</Button><Button loading={submit.isPending} onClick={() => submit.mutate()}>Submit</Button></>}>
        <div className="pt-stack"><p>Submit week {week}? You cannot change submitted hours unless they are rejected.</p>
          <div className="ax-total"><span>Week total</span><b className="ax-num">{hours(weekTot)}</b></div></div>
      </Modal>}
    </Page>
  );
}
