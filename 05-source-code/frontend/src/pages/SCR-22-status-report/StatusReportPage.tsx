// Implements: SCR-22 | US-031 (R2) | API-060, API-061, API-062 | ASM-32 (pre-fill from last week) | MSG-020, MSG-059
import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, DataTable, TextInput } from '../../components/ds';
import { ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { Badge } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, type S } from '../../api/client';
import { date, isoWeek, shiftWeek, todayIso, weekLabel } from '../../utils/format';
import { label } from '../../utils/status';
import { maxLen } from '../../utils/validation';

export function StatusReportPage() {
  const current = isoWeek(todayIso());
  const [week, setWeek] = useState(current);
  const [text, setText] = useState({ risksIssues: '', nextWeekPlan: '' });
  const ctl = { week, setWeek, current, text, setText };
  return <ProjectFrame active="report" extraActions={<ReportActions {...ctl} />}>{(p) => <Report p={p} {...ctl} />}</ProjectFrame>;
}

type Ctl = { week: string; setWeek: (w: string) => void; current: string; text: { risksIssues: string; nextWeekPlan: string }; setText: (t: { risksIssues: string; nextWeekPlan: string }) => void };
const errs = (t: Ctl['text']) => ({ risksIssues: maxLen(t.risksIssues, 2000), nextWeekPlan: maxLen(t.nextWeekPlan, 2000) });

function useProjectId() { return window.location.pathname.split('/')[2]; }

function ReportActions({ week, text }: Ctl) {
  const projectId = useProjectId();
  const qc = useQueryClient();
  const toast = useToast();
  const invalid = Object.values(errs(text)).some(Boolean);
  const save = useMutation({
    mutationFn: () => api.put<S['StatusReport']>(`/projects/${projectId}/status-reports/${week}`, { risksIssues: text.risksIssues || null, nextWeekPlan: text.nextWeekPlan || null }),
    onSuccess: (r) => { qc.setQueryData(['status-report', projectId, week], r); toast({ tone: 'success', title: 'Status report saved.' }); },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const pdf = useMutation({
    mutationFn: async () => {
      await save.mutateAsync();
      const blob = await api.blob(`/projects/${projectId}/status-reports/${week}/pdf`);
      const code = (qc.getQueryData<Project>(['project', projectId]))?.code ?? 'project';
      const name = `${code}_status_${week}.pdf`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
      return { code, name };
    },
    onSuccess: ({ code, name }) => toast({ tone: 'success', title: `Status report for ${code}, week ${week}, exported as PDF.`, message: name }),
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  return <>
    <Button variant="secondary" disabled={invalid} loading={save.isPending && !pdf.isPending} onClick={() => save.mutate()}>Save</Button>
    <Button icon="download" disabled={invalid} loading={pdf.isPending} onClick={() => pdf.mutate()}>Export PDF</Button>
  </>;
}

function Report({ p, week, setWeek, current, text, setText }: Ctl & { p: Project }) {
  const q = useQuery({ queryKey: ['status-report', p.id, week], queryFn: () => api.get<S['StatusReport']>(`/projects/${p.id}/status-reports/${week}`) });
  const r = q.data;
  useEffect(() => { if (r) setText({ risksIssues: r.risksIssues ?? '', nextWeekPlan: r.nextWeekPlan ?? '' }); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const e = errs(text);
  const pct = (v?: number | null) => (v == null ? '–' : v + ' %');
  const pj = r?.project;
  return (
    <>
      <div className="pt-row-center">
        <Button size="sm" variant="tertiary" icon="chevron-left" label="Previous week" onClick={() => setWeek(shiftWeek(week, -1))} />
        <span className="pt-h3 ax-num">{weekLabel(week)}</span>
        <Button size="sm" variant="tertiary" icon="chevron-right" label="Next week" disabled={week >= current} onClick={() => setWeek(shiftWeek(week, 1))} />
      </div>
      <div className="pt-split">
        <div className="pt-stack">
          <Card title="Project data" subtitle="From the system · read-only" loading={q.isLoading} error={q.isError ? errorText(q.error) : undefined}>
            {pj && <div className="pt-stack">
              <dl className="ax-dl">
                <dt>Project</dt><dd>{pj.code} {pj.name}</dd><dt>Client</dt><dd>{pj.client.name}</dd>
                <dt>Start – End</dt><dd className="ax-num">{date(pj.startDate)} – {date(pj.endDate)}</dd>
                <dt>Status</dt><dd><Badge kind="project" code={pj.status} /></dd>
                <dt>Progress</dt><dd className="ax-num">{pct(pj.progressPercent)}</dd>
                <dt>Budget used</dt><dd className="ax-num">Hours {pct(r!.hoursUsedPercent)} · Cost {pct(r!.costUsedPercent)}</dd>
              </dl>
              <DataTable<S['Milestone']> caption="Milestones" density="compact" rowKey="id" rows={r!.milestones ?? []} columns={[
                { key: 'name', header: 'Name' }, { key: 'dueDate', header: 'Due date', render: (m) => date(m.dueDate) },
                { key: 'status', header: 'Status', render: (m) => <Badge kind="milestone" code={m.status} /> },
                { key: 'achievedAt', header: 'Achieved', render: (m) => (m.achievedAt ? date(m.achievedAt) : '–') }]} />
            </div>}
          </Card>
          <Card title="PM input">
            <div className="pt-stack">
              <TextInput label="Risks and issues" optional maxLength={2000} hint="0–2,000 characters · pre-filled from last week" value={text.risksIssues} error={e.risksIssues}
                onChange={(ev) => setText({ ...text, risksIssues: ev.target.value })} />
              <TextInput label="Plan for next week" optional maxLength={2000} hint="0–2,000 characters" value={text.nextWeekPlan} error={e.nextWeekPlan}
                onChange={(ev) => setText({ ...text, nextWeekPlan: ev.target.value })} />
            </div>
          </Card>
        </div>
        <Card title="Preview" subtitle="As it will appear in the PDF">
          {pj && <div className="pt-stack pt-small">
            <div className="pt-h3">Status report – {pj.code} {pj.name}</div>
            <div className="pt-muted ax-num">Week {week} · {pj.client.name}</div>
            <div>Status: {label('project', pj.status)} · Progress {pct(pj.progressPercent)} · Hours {pct(r!.hoursUsedPercent)} · Cost {pct(r!.costUsedPercent)}</div>
            <div><b>Risks and issues: </b>{text.risksIssues || '–'}</div>
            <div><b>Plan for next week: </b>{text.nextWeekPlan || '–'}</div>
          </div>}
        </Card>
      </div>
    </>
  );
}
