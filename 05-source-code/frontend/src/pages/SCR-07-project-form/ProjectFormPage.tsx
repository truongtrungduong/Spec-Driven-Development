// Implements: SCR-07 | US-006 | API-014, API-020, API-021, API-022 | BRL-010, BRL-011, BRL-012, BRL-013, BRL-014, BRL-017 | MSG-013, MSG-019, MSG-021, MSG-028, MSG-071
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, DatePicker, EmptyState, Radio, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, InlineAlert } from '../../components/layout/bits';
import { useToast } from '../../components/layout/Toasts';
import { useProject } from '../../components/layout/ProjectFrame';
import { useAuth } from '../../auth/AuthProvider';
import { api, errorText, fieldErrors, qs, type Page as P, type S } from '../../api/client';
import { isoOf, parseNumber } from '../../utils/format';
import { label } from '../../utils/status';
import { MSG } from '../../utils/messages';
import { check, maxLen, required } from '../../utils/validation';

type Form = { name: string; clientId: string; projectType: 'FIXED_PRICE' | 'TIME_AND_MATERIALS'; startDate: string; endDate: string; budgetHours: string; budgetAmount: string };
const EMPTY: Form = { name: '', clientId: '', projectType: 'FIXED_PRICE', startDate: '', endDate: '', budgetHours: '', budgetAmount: '' };

export function ProjectFormPage() {
  const { projectId } = useParams();
  const edit = !!projectId;
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const project = useProject(projectId);
  const clients = useQuery({ queryKey: ['clients', 'active-options'], queryFn: () => api.get<P<S['Client']>>('/clients' + qs({ status: 'ACTIVE', pageSize: 100, sort: 'name' })) });
  const [f, setF] = useState<Form | null>(edit ? null : EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const p = project.data;
  useEffect(() => {
    if (p) setF({ name: p.name, clientId: p.client.id, projectType: p.projectType, startDate: p.startDate, endDate: p.endDate,
      budgetHours: String(p.budgetHours), budgetAmount: (p.budgetAmount ?? 0).toLocaleString('en-US') });
  }, [p]);

  const save = useMutation({
    mutationFn: (b: object) => (edit ? api.patch<S['Project']>(`/projects/${projectId}`, b) : api.post<S['Project']>('/projects', b)),
    onSuccess: (r) => {
      qc.invalidateQueries({ queryKey: ['projects'] }); qc.invalidateQueries({ queryKey: ['project', r.id] });
      toast({ tone: 'success', title: edit ? `Project ${r.code} saved.` : `Project saved as Draft with code ${r.code}.` }); // MSG-021
      navigate(`/projects/${r.id}`);
    },
    onError: (e) => { const fe = fieldErrors(e); setErrors(fe); if (!Object.keys(fe).length) toast({ tone: 'error', title: errorText(e) }); },
  });
  const submit = () => {
    if (!f) return;
    const hrs = parseNumber(f.budgetHours), amt = parseNumber(f.budgetAmount);
    const v = check({
      name: [required(f.name), maxLen(f.name, 100)], clientId: [required(f.clientId)], startDate: [required(f.startDate)],
      endDate: [required(f.endDate), f.startDate && f.endDate && f.endDate < f.startDate ? MSG['MSG-019'] : undefined], // BRL-013
      budgetHours: [required(f.budgetHours), !(hrs > 0) ? MSG['MSG-013'] : undefined], budgetAmount: [required(f.budgetAmount), !(amt > 0) ? MSG['MSG-013'] : undefined] });
    setErrors(v);
    if (!Object.keys(v).length) save.mutate({ name: f.name.trim(), clientId: f.clientId, projectType: f.projectType, startDate: f.startDate, endDate: f.endDate, budgetHours: hrs, budgetAmount: amt });
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f!, [k]: e.target.value });

  const title = edit ? `Edit project ${p?.code ?? ''}` : 'New project';
  const crumbs = [{ label: 'Projects', href: '/projects' }, { label: edit ? p?.code ?? '' : 'New project' }];
  if (edit && p && !p.allowedActions.includes('EDIT')) { // BRL-017
    return <Page active="projects" title={title} breadcrumbs={crumbs}><div className="ax-page">
      <EmptyState icon="alert" title={`This item is ${label('project', p.status)} and cannot be changed.`} /></div></Page>;
  }
  const clientOptions = (clients.data?.items ?? []).map((c) => ({ value: c.id, label: c.name }));
  if (p && !clientOptions.some((o) => o.value === p.client.id)) clientOptions.push({ value: p.client.id, label: p.client.name });

  return (
    <Page active="projects" title={title} breadcrumbs={crumbs} actions={p && <Badge kind="project" code={p.status} size="md" />}>
      <div className="ax-page">
        {project.isError && <InlineAlert tone="danger" icon="alert">{errorText(project.error)}</InlineAlert>}
        {f && <>
          <Card title="General">
            <div className="ax-grid-2">
              <TextInput label="Project code" readOnly disabled value={p?.code ?? 'Assigned on save'} />
              <TextInput label="Project name" required maxLength={100} value={f.name} onChange={set('name')} error={errors.name} />
              <Select label="Client" required placeholder="Choose a client" options={clientOptions} value={f.clientId} onChange={set('clientId')} error={errors.clientId} loading={clients.isLoading} />
              <fieldset className="ax-fieldset"><legend className="ax-field-label">Project type <span className="ax-field-req" aria-hidden="true">*</span></legend>
                <div className="pt-row-center">
                  <Radio name="ptype" label="Fixed-price" checked={f.projectType === 'FIXED_PRICE'} onChange={() => setF({ ...f, projectType: 'FIXED_PRICE' })} />
                  <Radio name="ptype" label="Time & Materials" checked={f.projectType === 'TIME_AND_MATERIALS'} onChange={() => setF({ ...f, projectType: 'TIME_AND_MATERIALS' })} />
                </div>
              </fieldset>
              <TextInput label="Project Manager" readOnly disabled value={p?.pm.fullName ?? user?.fullName ?? ''} />
            </div>
          </Card>
          <Card title="Schedule and budget" footer={<div className="pt-row-center"><span className="pt-grow" />
            <Button variant="secondary" onClick={() => navigate(edit ? `/projects/${projectId}` : '/projects')}>Cancel</Button>
            <Button loading={save.isPending} loadingText="Saving" onClick={submit}>Save</Button></div>}>
            <div className="ax-grid-2">
              <DatePicker label="Start date" required defaultValue={f.startDate || undefined} error={errors.startDate} onChange={(d) => setF((x) => ({ ...x!, startDate: isoOf(d) }))} />
              <DatePicker label="End date" required defaultValue={f.endDate || undefined} error={errors.endDate} onChange={(d) => setF((x) => ({ ...x!, endDate: isoOf(d) }))} />
              <TextInput label="Budget hours" required inputMode="decimal" suffix="h" value={f.budgetHours} onChange={set('budgetHours')} error={errors.budgetHours} />
              <TextInput label="Budget amount (USD)" required inputMode="decimal" suffix="USD" value={f.budgetAmount} onChange={set('budgetAmount')} error={errors.budgetAmount} />
            </div>
          </Card>
        </>}
      </div>
    </Page>
  );
}
