// Implements: ADR-002 (bearer token, sliding session via X-Refreshed-Token, BRL-006), ADR-003 (error model),
// ADR-004 (paging). frontend-design.md §6–7.
import type { components } from './schema';
export type S = components['schemas'];

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/v1';
const KEY = 'pms.token';

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public messageId?: string,
    public details: { field?: string; message?: string; code?: string }[] = []) { super(message); }
}

let token: string | null = sessionStorage.getItem(KEY);
let onExpired: (() => void) | null = null;
export const getToken = () => token;
export function setToken(t: string | null) { token = t; if (t) sessionStorage.setItem(KEY, t); else sessionStorage.removeItem(KEY); }
export function onSessionExpired(fn: () => void) { onExpired = fn; }

export function qs(params: Record<string, unknown>): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') p.set(k, String(v));
  const s = p.toString();
  return s ? '?' + s : '';
}

export async function request<T>(method: string, path: string, body?: unknown, opts: { blob?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  let res: Response;
  try {
    res = await fetch(BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new ApiError(0, 'NETWORK', 'Something went wrong. Please try again.', 'MSG-053');
  }
  const refreshed = res.headers.get('X-Refreshed-Token');
  if (refreshed) setToken(refreshed);
  if (res.status === 401 && token && path !== '/auth/login') {
    setToken(null);
    onExpired?.();
  }
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new ApiError(res.status, e.code ?? String(res.status), e.message ?? 'Something went wrong. Please try again.', e.messageId, e.details ?? []);
  }
  if (opts.blob) return (await res.blob()) as T;
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body: unknown = {}) => request<T>('POST', path, body),
  put: <T>(path: string, body: unknown) => request<T>('PUT', path, body),
  patch: <T>(path: string, body: unknown) => request<T>('PATCH', path, body),
  del: <T = void>(path: string) => request<T>('DELETE', path),
  blob: (path: string) => request<Blob>('GET', path, undefined, { blob: true }),
};

export type Page<T> = { items: T[]; page: number; pageSize: number; total: number };

/** Field errors from a 422 response, keyed by field path (ADR-003). */
export function fieldErrors(e: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (e instanceof ApiError) for (const d of e.details) if (d.field) out[d.field] = d.message ?? e.message;
  return out;
}
export const errorText = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.');
