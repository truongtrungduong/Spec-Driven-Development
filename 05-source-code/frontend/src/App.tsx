// Implements: frontend-design.md §3 – one route per SCR, role guards, home per role.
import { useEffect } from 'react';
import { createBrowserRouter, Navigate, RouterProvider, Outlet, useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, homeFor, useAuth } from './auth/AuthProvider';
import { RequireRole } from './auth/RequireRole';
import { ToastProvider } from './components/layout/Toasts';
import { onSessionExpired } from './api/client';
import type { Role } from './utils/status';
import { SignInPage } from './pages/SCR-01-sign-in/SignInPage';
import { ChangePasswordPage } from './pages/SCR-02-change-password/ChangePasswordPage';
import { UsersPage } from './pages/SCR-03-users/UsersPage';
import { UserDetailPage } from './pages/SCR-04-user-detail/UserDetailPage';
import { ClientsPage } from './pages/SCR-05-clients/ClientsPage';
import { ProjectsPage } from './pages/SCR-06-projects/ProjectsPage';
import { ProjectFormPage } from './pages/SCR-07-project-form/ProjectFormPage';
import { ProjectDetailPage } from './pages/SCR-08-project-detail/ProjectDetailPage';
import { ProjectMembersPage } from './pages/SCR-09-project-members/ProjectMembersPage';
import { ProjectMilestonesPage } from './pages/SCR-10-project-milestones/ProjectMilestonesPage';
import { ProjectTasksPage } from './pages/SCR-11-project-tasks/ProjectTasksPage';
import { TaskDetailPage } from './pages/SCR-12-task-detail/TaskDetailPage';
import { ProjectApprovalsPage } from './pages/SCR-13-project-approvals/ProjectApprovalsPage';
import { MyTasksPage } from './pages/SCR-14-my-tasks/MyTasksPage';
import { MyTimesheetPage } from './pages/SCR-15-my-timesheet/MyTimesheetPage';
import { TimesheetApprovalsPage } from './pages/SCR-16-timesheet-approvals/TimesheetApprovalsPage';
import { PortfolioPage } from './pages/SCR-17-portfolio/PortfolioPage';
import { CompliancePage } from './pages/SCR-18-timesheet-compliance/CompliancePage';
import { CostRatesPage } from './pages/SCR-19-cost-rates/CostRatesPage';
import { ResourceAllocationPage } from './pages/SCR-20-resource-allocation/ResourceAllocationPage';
import { ProjectAllocationPage } from './pages/SCR-21-project-allocation/ProjectAllocationPage';
import { StatusReportPage } from './pages/SCR-22-status-report/StatusReportPage';

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false }, mutations: { retry: 0 } } });

const PROJECT_ROLES: Role[] = ['PROJECT_MANAGER', 'TEAM_MEMBER', 'DIRECTOR', 'PMO_MANAGER'];
const guard = (el: JSX.Element, roles?: Role[], active?: string) => <RequireRole roles={roles} active={active}>{el}</RequireRole>;

function Root() {
  const navigate = useNavigate();
  const { clear } = useAuth();
  // ADR-002: a 401 ends the session → /sign-in?expired=1 shows MSG-004.
  useEffect(() => onSessionExpired(() => { clear(); qc.clear(); navigate('/sign-in?expired=1'); }), [navigate, clear]);
  return <Outlet />;
}
function Home() {
  const { user, ready } = useAuth();
  if (!ready) return null;
  return <Navigate to={user ? homeFor(user.systemRole) : '/sign-in'} replace />;
}

const router = createBrowserRouter([{
  element: <Root />,
  children: [
    { path: '/', element: <Home /> },
    { path: '/sign-in', element: <SignInPage /> },
    { path: '/change-password', element: guard(<ChangePasswordPage />) },
    { path: '/users', element: guard(<UsersPage />, ['ADMIN'], 'users') },
    { path: '/users/:userId', element: guard(<UserDetailPage />, ['ADMIN'], 'users') },
    { path: '/clients', element: guard(<ClientsPage />, ['ADMIN'], 'clients') },
    { path: '/projects', element: guard(<ProjectsPage />, PROJECT_ROLES, 'projects') },
    { path: '/projects/new', element: guard(<ProjectFormPage />, ['PROJECT_MANAGER'], 'projects') },
    { path: '/projects/:projectId/edit', element: guard(<ProjectFormPage />, ['PROJECT_MANAGER'], 'projects') },
    { path: '/projects/:projectId', element: guard(<ProjectDetailPage />, PROJECT_ROLES, 'projects') },
    { path: '/projects/:projectId/members', element: guard(<ProjectMembersPage />, PROJECT_ROLES, 'projects') },
    { path: '/projects/:projectId/milestones', element: guard(<ProjectMilestonesPage />, PROJECT_ROLES, 'projects') },
    { path: '/projects/:projectId/tasks', element: guard(<ProjectTasksPage />, PROJECT_ROLES, 'projects') },
    { path: '/projects/:projectId/tasks/:taskId', element: guard(<TaskDetailPage />, PROJECT_ROLES, 'projects') },
    { path: '/projects/:projectId/allocation', element: guard(<ProjectAllocationPage />, ['PROJECT_MANAGER', 'PMO_MANAGER'], 'projects') },
    { path: '/projects/:projectId/status-report', element: guard(<StatusReportPage />, ['PROJECT_MANAGER'], 'projects') },
    { path: '/project-approvals', element: guard(<ProjectApprovalsPage />, ['DIRECTOR'], 'project-approvals') },
    { path: '/my-tasks', element: guard(<MyTasksPage />, ['PROJECT_MANAGER', 'TEAM_MEMBER'], 'my-tasks') },
    { path: '/timesheet', element: guard(<MyTimesheetPage />, ['PROJECT_MANAGER', 'TEAM_MEMBER'], 'timesheet') },
    { path: '/timesheet/:week', element: guard(<MyTimesheetPage />, ['PROJECT_MANAGER', 'TEAM_MEMBER'], 'timesheet') },
    { path: '/approvals', element: guard(<TimesheetApprovalsPage />, ['PROJECT_MANAGER', 'PMO_MANAGER'], 'approvals') },
    { path: '/portfolio', element: guard(<PortfolioPage />, ['DIRECTOR', 'PMO_MANAGER'], 'portfolio') },
    { path: '/reports/timesheet-compliance', element: guard(<CompliancePage />, ['PMO_MANAGER'], 'compliance') },
    { path: '/cost-rates', element: guard(<CostRatesPage />, ['ADMIN'], 'rates') },
    { path: '/allocation', element: guard(<ResourceAllocationPage />, ['PMO_MANAGER'], 'allocation') },
    { path: '*', element: <Home /> },
  ],
}]);

export function App() {
  return (
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
