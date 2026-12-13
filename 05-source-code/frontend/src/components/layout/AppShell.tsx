// Implements: screen-inventory.md §2 (navigation per role) – PT.shell / PT.topbar from proto.js.
import type { MouseEvent, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { SideNav, TopBar, type NavItem } from '../ds';
import { useAuth, initials } from '../../auth/AuthProvider';
import { api, qs, type Page } from '../../api/client';
import { ROLE_LABEL, type Role } from '../../utils/status';

type Item = NavItem & { to?: string };
const NAV: Record<Role, Item[]> = {
  ADMIN: [
    { key: 'users', label: 'Users', icon: 'users', to: '/users' },
    { key: 'clients', label: 'Clients', icon: 'file', to: '/clients' },
    { section: 'Release 2' },
    { key: 'rates', label: 'Cost rates', icon: 'sliders', to: '/cost-rates' }],
  DIRECTOR: [
    { key: 'portfolio', label: 'Portfolio', icon: 'chart', to: '/portfolio' },
    { key: 'projects', label: 'Projects', icon: 'home', to: '/projects' },
    { key: 'project-approvals', label: 'Project approvals', icon: 'inbox', to: '/project-approvals' }],
  PMO_MANAGER: [
    { key: 'portfolio', label: 'Portfolio', icon: 'chart', to: '/portfolio' },
    { key: 'projects', label: 'Projects', icon: 'home', to: '/projects' },
    { key: 'approvals', label: 'Approvals', icon: 'inbox', to: '/approvals' },
    { section: 'Reports' },
    { key: 'compliance', label: 'Timesheet compliance', icon: 'clock', to: '/reports/timesheet-compliance' },
    { section: 'Release 2' },
    { key: 'allocation', label: 'Resource allocation', icon: 'users', to: '/allocation' }],
  PROJECT_MANAGER: [
    { key: 'my-tasks', label: 'My tasks', icon: 'check-circle', to: '/my-tasks' },
    { key: 'projects', label: 'Projects', icon: 'home', to: '/projects' },
    { key: 'timesheet', label: 'Timesheet', icon: 'clock', to: '/timesheet' },
    { key: 'approvals', label: 'Approvals', icon: 'inbox', to: '/approvals' }],
  TEAM_MEMBER: [
    { key: 'my-tasks', label: 'My tasks', icon: 'check-circle', to: '/my-tasks' },
    { key: 'projects', label: 'Projects', icon: 'home', to: '/projects' },
    { key: 'timesheet', label: 'Timesheet', icon: 'clock', to: '/timesheet' }],
};

/** Counts on the inbox items: blocks waiting (API-048) and projects pending approval (API-019). */
function useNavCounts(role?: Role) {
  const approvals = useQuery({ queryKey: ['nav', 'approvals'], enabled: role === 'PROJECT_MANAGER' || role === 'PMO_MANAGER',
    queryFn: () => api.get<Page<unknown>>('/timesheet-blocks' + qs({ status: 'SUBMITTED', pageSize: 1 })) });
  const pending = useQuery({ queryKey: ['nav', 'project-approvals'], enabled: role === 'DIRECTOR',
    queryFn: () => api.get<Page<unknown>>('/projects' + qs({ status: 'PENDING_APPROVAL', pageSize: 1 })) });
  return { approvals: approvals.data?.total, 'project-approvals': pending.data?.total } as Record<string, number | undefined>;
}

export function useTopUser() {
  const { user } = useAuth();
  return user ? { initials: initials(user.fullName), name: user.fullName, role: ROLE_LABEL[user.systemRole] } : undefined;
}

export function AppShell({ active, top, children }: { active: string; top: ReactNode; children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.systemRole;
  const counts = useNavCounts(role);
  const items = (role ? NAV[role] : []).map((i) => (i.key && counts[i.key] ? { ...i, count: counts[i.key] } : i));
  // DS breadcrumbs render plain <a href>: route internal links through the router.
  const onClickCapture = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a');
    const href = a?.getAttribute('href');
    if (a && href && href.startsWith('/') && !e.metaKey && !e.ctrlKey && !a.target) { e.preventDefault(); navigate(href); }
  };
  return (
    <div className="pt-frame" onClickCapture={onClickCapture}>
      <div className="ax-shell">
        <SideNav items={items} active={active}
          onNavigate={(k) => { const it = items.find((i) => i.key === k); if (it?.to) navigate(it.to); }}
          footer={<button type="button" className="pt-small pt-signout" onClick={async () => { await logout(); navigate('/sign-in'); }}>Sign out</button>} />
        <div className="pt-main">{top}{children}</div>
      </div>
    </div>
  );
}

/** Standard page: shell + TopBar with the current user. */
export function Page({ active, title, actions, breadcrumbs, children }: { active: string; title: ReactNode; actions?: ReactNode; breadcrumbs?: { label: string; href?: string }[]; children: ReactNode }) {
  const user = useTopUser();
  return <AppShell active={active} top={<TopBar title={title} actions={actions} breadcrumbs={breadcrumbs} user={user} />}>{children}</AppShell>;
}
