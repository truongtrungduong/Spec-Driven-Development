// Implements: SCR-08 | US-010 (Overview, History), US-007, US-008, US-009 (header actions in ProjectFrame), US-027 (Budget panel, R2)
// APIs: API-021, API-023, API-024, API-056 | BRL-008, BRL-014, BRL-015, BRL-016, BRL-017, BRL-027, BRL-042, BRL-048, BRL-049, BRL-050
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Card, DataTable, EmptyState } from '../../components/ds';
import { FinalNotice, ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { Badge, InlineAlert, Progress, WarnTag } from '../../components/layout/bits';
import { useAuth } from '../../auth/AuthProvider';
import { api, errorText, type S } from '../../api/client';
import { date, dateTime, usd } from '../../utils/format';

type Change = S['StatusChange'];
const TYPE: Record<string, string> = { FIXED_PRICE: 'Fixed-price', TIME_AND_MATERIALS: 'Time & Materials' };

export function ProjectDetailPage() {
  const [params] = useSearchParams();
  const tab = params.get('tab') === 'history' ? 'history' : 'overview';
  return <ProjectFrame active={tab}>{(p) => <Detail p={p} tab={tab} />}</ProjectFrame>;
}

function Detail({ p, tab }: { p: Project; tab: string }) {
  const { user } = useAuth();
  const showBudget = user?.systemRole === 'DIRECTOR' || user?.systemRole === 'PMO_MANAGER'; // US-027
  const history = useQuery({ queryKey: ['status-history', p.id], queryFn: () => api.get<S['StatusChangeList']>(`/projects/${p.id}/status-history`) });
  const budget = useQuery({ queryKey: ['budget', p.id], enabled: showBudget, queryFn: () => api.get<S['Budget']>(`/projects/${p.id}/budget`) });
  const items = [...(history.data?.items ?? [])].sort((a, b) => b.changedAt.localeCompare(a.changedAt));
  const last = items[0];
  const returned = p.status === 'DRAFT' && last?.fromStatus === 'PENDING_APPROVAL' && last.toStatus === 'DRAFT'; // US-007 rejection shown to the PM

  const overview = (
    <Card title="Overview">
      <dl className="ax-dl">
        <dt>Code</dt><dd className="ax-num">{p.code}</dd>
        <dt>Client</dt><dd>{p.client.name}</dd>
        <dt>Type</dt><dd>{TYPE[p.projectType]}</dd>
        <dt>Project Manager</dt><dd>{p.pm.fullName}</dd>
        <dt>Start – End</dt><dd className="ax-num">{date(p.startDate)} – {date(p.endDate)}</dd>
        <dt>Budget</dt><dd className="ax-num">{p.budgetHours.toLocaleString('en-US')} h · {usd(p.budgetAmount)}</dd>
        <dt>Progress</dt><dd>{p.progressPercent == null ? '–' : <Progress pct={p.progressPercent} text={p.progressPercent + ' %'} />}</dd>
        <dt>Overdue tasks</dt><dd>{p.overdueTaskCount > 0 ? <WarnTag>{p.overdueTaskCount}</WarnTag> : <span className="ax-num">0</span>}</dd>
      </dl>
    </Card>
  );
  const b = budget.data;
  const budgetCard = showBudget && (
    <Card title="Budget" subtitle="Release 2 · approved hours only" loading={budget.isLoading} error={budget.isError ? errorText(budget.error) : undefined}>
      {b && <div className="pt-stack">
        <div><div className="ax-field-label">Hours used</div>
          <Progress pct={b.hoursUsedPercent} warn={b.hoursUsedPercent >= 80}
            text={`${b.approvedHours.toLocaleString('en-US')} / ${b.budgetHours.toLocaleString('en-US')} h (${b.hoursUsedPercent} %)`} /></div>
        <div><div className="ax-field-label">Cost used</div>
          <Progress pct={b.costUsedPercent} warn={b.costUsedPercent >= 80}
            text={`${b.actualCost.toLocaleString('en-US')} / ${usd(b.budgetAmount)} (${b.costUsedPercent} %)`} /></div>
        {(b.hoursUsedPercent >= 80 || b.costUsedPercent >= 80) && <InlineAlert tone="warning" icon="alert">Budget use is at 80 % or more (BRL-050).</InlineAlert>}
      </div>}
    </Card>
  );

  return (
    <>
      {returned && last && <InlineAlert tone="warning" icon="alert"><b>Rejected by {last.changedBy.fullName} on {date(last.changedAt)}: </b>{last.reason}</InlineAlert>}
      <FinalNotice status={p.status} />
      {tab === 'history'
        ? <DataTable<Change> caption="Status history" rowKey="id" rows={items} loading={history.isLoading}
            error={history.isError ? errorText(history.error) : undefined} onRetry={() => history.refetch()}
            empty={<EmptyState icon="clock" size="sm" title="No status changes yet." />}
            columns={[
              { key: 'changedAt', header: 'Date-time', render: (r) => <span className="ax-num">{dateTime(r.changedAt)}</span> },
              { key: 'toStatus', header: 'From → To', render: (r) => <span className="pt-row-center">{r.fromStatus ? <Badge kind="project" code={r.fromStatus} /> : '–'}→<Badge kind="project" code={r.toStatus} /></span> },
              { key: 'changedBy', header: 'By', render: (r) => r.changedBy.fullName },
              { key: 'reason', header: 'Reason', render: (r) => r.reason || '–' },
            ]} />
        : <div className={budgetCard ? 'pt-split' : ''}>{overview}{budgetCard}</div>}
    </>
  );
}
