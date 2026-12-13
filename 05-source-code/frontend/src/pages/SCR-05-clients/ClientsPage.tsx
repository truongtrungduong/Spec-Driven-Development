// Implements: SCR-05 | US-005 | API-014, API-015, API-017, API-018 | BRL-009, BRL-010 | MSG-011, MSG-013, MSG-014, MSG-016, MSG-070
import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, DataTable, EmptyState, Modal, Select, TextInput } from '../../components/ds';
import { Page } from '../../components/layout/AppShell';
import { Badge, InlineAlert } from '../../components/layout/bits';
import { Pager, useDebounced, useList } from '../../components/layout/list';
import { useToast } from '../../components/layout/Toasts';
import { ApiError, api, errorText, fieldErrors, qs, type Page as P, type S } from '../../api/client';
import { RECORD_STATUS_OPTIONS } from '../../utils/options';
import { check, email, maxLen, required } from '../../utils/validation';

type Client = S['Client'];
type Form = { id?: string; name: string; contactPerson: string; contactEmail: string; phone: string };
const EMPTY: Form = { name: '', contactPerson: '', contactEmail: '', phone: '' };

export function ClientsPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const l = useList({ key: 'name', dir: 'asc' });
  const [q, setQ] = useState(''); const [status, setStatus] = useState('');
  const dq = useDebounced(q);
  const list = useQuery({ queryKey: ['clients', dq, status, l.sortParam, l.page], placeholderData: keepPreviousData,
    queryFn: () => api.get<P<Client>>('/clients' + qs({ q: dq, status, sort: l.sortParam, page: l.page, pageSize: l.pageSize })) });
  const [form, setForm] = useState<Form | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<Client | null>(null);
  const [blocked, setBlocked] = useState<string>();
  const refresh = () => qc.invalidateQueries({ queryKey: ['clients'] });

  const save = useMutation({
    mutationFn: ({ id, ...b }: Form) => (id ? api.patch<Client>(`/clients/${id}`, b) : api.post<Client>('/clients', b)),
    onSuccess: (c) => { refresh(); setForm(null); toast({ tone: 'success', title: `Client ${c.name} saved.` }); },
    onError: (e) => { const f = fieldErrors(e); if (Object.keys(f).length) setErrors(f); else toast({ tone: 'error', title: errorText(e) }); },
  });
  const toggle = useMutation({
    mutationFn: (c: Client) => api.patch<Client>(`/clients/${c.id}`, { status: c.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }),
    onSuccess: (c) => { refresh(); toast({ tone: 'success', title: `Client ${c.name} is now ${c.status === 'ACTIVE' ? 'Active' : 'Inactive'}.` }); }, // MSG-070
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const del = useMutation({
    mutationFn: (c: Client) => api.del(`/clients/${c.id}`),
    onSuccess: (_r, c) => { refresh(); setToDelete(null); toast({ tone: 'success', title: `Client ${c.name} deleted.` }); },
    onError: (e) => { setToDelete(null); if (e instanceof ApiError && e.status === 409) setBlocked(e.message); else toast({ tone: 'error', title: errorText(e) }); }, // MSG-016
  });
  const submit = () => {
    if (!form) return;
    const v = check({ name: [required(form.name), maxLen(form.name, 100)], contactPerson: [required(form.contactPerson), maxLen(form.contactPerson, 100)],
      contactEmail: [required(form.contactEmail), maxLen(form.contactEmail, 254), email(form.contactEmail)], phone: [maxLen(form.phone, 30)] });
    setErrors(v);
    if (!Object.keys(v).length) save.mutate({ ...form, name: form.name.trim(), phone: form.phone.trim() });
  };
  const openForm = (c?: Client) => { setErrors({}); setForm(c ? { id: c.id, name: c.name, contactPerson: c.contactPerson, contactEmail: c.contactEmail, phone: c.phone ?? '' } : EMPTY); };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form!, [k]: e.target.value });

  return (
    <Page active="clients" title="Clients" actions={<Button icon="plus" onClick={() => openForm()}>Create client</Button>}>
      <div className="ax-page">
        {blocked && <InlineAlert tone="warning" icon="alert">{blocked}</InlineAlert>}
        <div className="pt-row">
          <div className="pt-w-md"><TextInput label="Search" icon="search" placeholder="Client name" value={q} onChange={(e) => { setQ(e.target.value); l.setPage(1); }} /></div>
          <div className="pt-w-sm"><Select label="Status" options={RECORD_STATUS_OPTIONS} value={status} onChange={(e) => { setStatus(e.target.value); l.setPage(1); }} /></div>
        </div>
        <DataTable<Client> caption="Clients" rowKey="id" rows={list.data?.items ?? []} loading={list.isLoading}
          error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()} sort={l.sort} onSort={l.onSort}
          columns={[
            { key: 'name', header: 'Client name', sortable: true, render: (r) => <span className="ax-cell-title">{r.name}</span> },
            { key: 'contactPerson', header: 'Contact person' },
            { key: 'contactEmail', header: 'Contact email' },
            { key: 'phone', header: 'Phone', render: (r) => r.phone || '–' },
            { key: 'projectCount', header: 'Projects', sortable: true, numeric: true, align: 'right' },
            { key: 'status', header: 'Status', sortable: true, render: (r) => <Badge kind="record" code={r.status} /> },
          ]}
          rowActions={(r) => [
            { label: 'Edit', icon: 'pencil', inline: true, onClick: () => openForm(r) },
            { label: r.status === 'ACTIVE' ? 'Deactivate' : 'Activate', icon: r.status === 'ACTIVE' ? 'minus' : 'check', onClick: () => toggle.mutate(r) },
            { label: 'Delete', icon: 'trash', tone: 'danger', separator: true, onClick: () => { setBlocked(undefined); setToDelete(r); } },
          ]}
          empty={q || status
            ? <EmptyState icon="search" size="sm" title="No clients match the filters." action={<Button variant="tertiary" onClick={() => { setQ(''); setStatus(''); }}>Clear filters</Button>} />
            : <EmptyState icon="file" size="sm" title="No clients yet." action={<Button icon="plus" onClick={() => openForm()}>Create client</Button>} />}
          footer={<Pager page={l.page} pageSize={l.pageSize} total={list.data?.total} onPage={l.setPage} />} />
      </div>
      {form && <Modal title={form.id ? 'Edit client' : 'Create client'} onClose={() => setForm(null)} loading={save.isPending}
        footer={<><Button variant="secondary" onClick={() => setForm(null)}>Cancel</Button><Button loading={save.isPending} onClick={submit}>Save</Button></>}>
        <div className="pt-stack">
          <TextInput label="Client name" required maxLength={100} value={form.name} onChange={set('name')} error={errors.name} />
          <TextInput label="Contact person" required maxLength={100} value={form.contactPerson} onChange={set('contactPerson')} error={errors.contactPerson} />
          <TextInput label="Contact email" type="email" required maxLength={254} value={form.contactEmail} onChange={set('contactEmail')} error={errors.contactEmail} />
          <TextInput label="Phone" optional maxLength={30} value={form.phone} onChange={set('phone')} error={errors.phone} />
        </div>
      </Modal>}
      {toDelete && <Modal title="Delete client" size="sm" tone="danger" onClose={() => setToDelete(null)} loading={del.isPending}
        footer={<><Button variant="secondary" onClick={() => setToDelete(null)}>Cancel</Button><Button variant="destructive" loading={del.isPending} onClick={() => del.mutate(toDelete)}>Delete client</Button></>}>
        <p>Delete client {toDelete.name}? This cannot be undone.</p>
      </Modal>}
    </Page>
  );
}
