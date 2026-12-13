// Implements: US-001, US-002, US-003 | API-001, API-002, API-003 | BRL-006, BRL-007 (ADR-002)
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { api, getToken, setToken, type S } from '../api/client';
import type { Role } from '../utils/status';

export type CurrentUser = S['CurrentUser'] & { systemRole: Role };
type Ctx = {
  user: CurrentUser | null; ready: boolean;
  login: (email: string, password: string) => Promise<CurrentUser>;
  logout: () => Promise<void>;
  reload: () => Promise<void>;
  clear: () => void;
};
const AuthCtx = createContext<Ctx>(null as unknown as Ctx);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [ready, setReady] = useState(false);

  const reload = useCallback(async () => {
    if (!getToken()) { setUser(null); return; }
    try { setUser(await api.get<CurrentUser>('/auth/me')); } catch { setUser(null); }
  }, []);
  useEffect(() => { reload().finally(() => setReady(true)); }, [reload]);

  const login = async (email: string, password: string) => {
    const r = await api.post<S['LoginResponse']>('/auth/login', { email, password });
    setToken(r.accessToken);
    const u = r.user as CurrentUser;
    setUser(u);
    return u;
  };
  const logout = async () => { try { await api.post('/auth/logout'); } catch { /* session may already be gone */ } setToken(null); setUser(null); };
  const clear = () => { setToken(null); setUser(null); };
  return <AuthCtx.Provider value={{ user, ready, login, logout, reload, clear }}>{children}</AuthCtx.Provider>;
}

/** Home route per role (screen-inventory.md §2). */
export function homeFor(role?: Role): string {
  switch (role) {
    case 'ADMIN': return '/users';
    case 'DIRECTOR': case 'PMO_MANAGER': return '/portfolio';
    default: return '/my-tasks';
  }
}
export const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join('');
