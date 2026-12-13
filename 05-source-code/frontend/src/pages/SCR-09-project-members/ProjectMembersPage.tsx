// Implements: SCR-09 | US-011 | API-025, API-026, API-027, API-028 | BRL-017, BRL-018, BRL-020 | MSG-028, MSG-030, MSG-031, MSG-032
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, DataTable, EmptyState, Modal, TextInput } from '../../components/ds';
import { ProjectFrame, type Project } from '../../components/layout/ProjectFrame';
import { InlineAlert } from '../../components/layout/bits';
import { useDebounced } from '../../components/layout/list';
import { useToast } from '../../components/layout/Toasts';
import { api, errorText, qs, type S } from '../../api/client';
import { date } from '../../utils/format';

type Member = S['Member'] & { email?: string };

export function ProjectMembersPage() {
  return <ProjectFrame active="members">{(p) => <Members p={p} />}</ProjectFrame>;
}

function Members({ p }: { p: Project }) {
  const qc = useQueryClient();
  const toast = useToast();
  const canEdit = p.allowedActions.includes('MANAGE_MEMBERS');
  const list = useQuery({ queryKey: ['members', p.id], queryFn: () => api.get<{ items: Member[] }>(`/projects/${p.id}/members`) });
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [pickErr, setPickErr] = useState<string>();
  const [toRemove, setToRemove] = useState<Member | null>(null);
  const dq = useDebounced(q);
  const candidates = useQuery({ queryKey: ['member-candidates', p.id, dq], enabled: adding,
    queryFn: () => api.get<{ items: Member[] }>(`/projects/${p.id}/member-candidates` + qs({ q: dq })) });
  const refresh = () => { qc.invalidateQueries({ queryKey: ['members', p.id] }); qc.invalidateQueries({ queryKey: ['member-candidates', p.id] }); };

  const add = useMutation({
    mutationFn: (userIds: string[]) => api.post(`/projects/${p.id}/members`, { userIds }),
    onSuccess: (_r, ids) => {
      const names = (candidates.data?.items ?? []).filter((c) => ids.includes(c.userId)).map((c) => c.fullName);
      refresh(); setAdding(false); toast({ tone: 'success', title: `${names.join(', ') || ids.length + ' people'} added to the project.` });
    },
    onError: (e) => toast({ tone: 'error', title: errorText(e) }),
  });
  const remove = useMutation({
    mutationFn: (m: Member) => api.del(`/projects/${p.id}/members/${m.userId}`),
    onSuccess: (_r, m) => { refresh(); setToRemove(null); toast({ tone: 'success', title: `${m.fullName} removed from the project.` }); },
    onError: (e) => { setToRemove(null); toast({ tone: 'error', title: errorText(e) }); },
  });
  const rows = list.data?.items ?? [];
  const caption = `Members (${rows.length})`;

  return (
    <>
      {canEdit && rows.length === 1 && <InlineAlert tone="info" icon="info">Only you are a member. Add people to start working together.</InlineAlert>}
      <div className="pt-row"><span className="pt-h3 pt-grow">{caption}</span>
        {canEdit && <Button icon="plus" onClick={() => { setQ(''); setPicked([]); setPickErr(undefined); setAdding(true); }}>Add member</Button>}</div>
      <DataTable<Member> caption={caption} rowKey="userId" rows={rows} loading={list.isLoading} defaultSort={{ key: 'fullName', dir: 'asc' }}
        error={list.isError ? errorText(list.error) : undefined} onRetry={() => list.refetch()}
        columns={[
          { key: 'fullName', header: 'Name', sortable: true, render: (r) => <span className="pt-row-center">{r.fullName}{r.isPm && <span className="pt-muted pt-small">(PM)</span>}</span> },
          { key: 'jobRole', header: 'Job role', sortable: true },
          { key: 'email', header: 'Email', render: (r) => r.email ?? '–' },
          { key: 'addedAt', header: 'Member since', sortable: true, numeric: true, render: (r) => date(r.addedAt) },
        ]}
        rowActions={canEdit ? (r) => [{ label: 'Remove', icon: 'trash', tone: 'danger', onClick: () => {
          if (r.isPm) toast({ tone: 'error', title: 'The project manager cannot be removed from the project.' }); // BRL-018, MSG-032
          else setToRemove(r);
        } }] : undefined} />
      {adding && <Modal title="Add member" onClose={() => setAdding(false)} loading={add.isPending}
        footer={<><Button variant="secondary" onClick={() => setAdding(false)}>Cancel</Button>
          <Button loading={add.isPending} onClick={() => (picked.length ? add.mutate(picked) : setPickErr('This field is required.'))}>Add</Button></>}>
        <div className="pt-stack">
          <TextInput label="Person" required icon="search" placeholder="Search by name" hint="Active Project Managers and Team Members who are not members yet"
            value={q} error={pickErr} onChange={(e) => setQ(e.target.value)} />
          <fieldset className="ax-fieldset"><legend className="ax-field-label">Results</legend>
            <div className="pt-stack">
              {(candidates.data?.items ?? []).map((c) => (
                <Checkbox key={c.userId} label={c.fullName} description={c.jobRole} checked={picked.includes(c.userId)}
                  onChange={() => { setPickErr(undefined); setPicked((xs) => (xs.includes(c.userId) ? xs.filter((x) => x !== c.userId) : [...xs, c.userId])); }} />
              ))}
              {candidates.data && !candidates.data.items.length && <EmptyState icon="search" size="sm" title="No people match the search." />}
            </div>
          </fieldset>
        </div>
      </Modal>}
      {toRemove && <Modal title="Remove member" size="sm" tone="danger" onClose={() => setToRemove(null)} loading={remove.isPending}
        footer={<><Button variant="secondary" onClick={() => setToRemove(null)}>Cancel</Button><Button variant="destructive" loading={remove.isPending} onClick={() => remove.mutate(toRemove)}>Remove</Button></>}>
        Remove {toRemove.fullName} from the project? Hours already logged are kept.
      </Modal>}
    </>
  );
}
