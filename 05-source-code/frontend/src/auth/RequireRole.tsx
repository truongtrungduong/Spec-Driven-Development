// Implements: BRL-007 (forced password change), role guards per frontend-design.md §3 (usability only, NFR-022).
import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { Page } from '../components/layout/AppShell';
import { Denied } from '../components/layout/bits';
import type { Role } from '../utils/status';

export function RequireRole({ roles, active = '', children }: { roles?: Role[]; active?: string; children: ReactNode }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return null;
  if (!user) return <Navigate to="/sign-in" replace state={{ from: loc.pathname + loc.search }} />;
  if (user.mustChangePassword && loc.pathname !== '/change-password') return <Navigate to="/change-password" replace />;
  if (roles && !roles.includes(user.systemRole)) return <Page active={active} title="Permission denied"><Denied /></Page>;
  return <>{children}</>;
}
