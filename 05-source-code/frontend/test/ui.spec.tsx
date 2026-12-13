// Front-end tests named by acceptance criterion (05-source-code/frontend/CLAUDE.md).
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { isoWeek, weekLabel, weekStart, dateTime, usd } from '../src/utils/format';
import { quarter, password } from '../src/utils/validation';
import { Badge } from '../src/components/layout/bits';
import { AuthProvider } from '../src/auth/AuthProvider';
import { SignInPage } from '../src/pages/SCR-01-sign-in/SignInPage';

const wrap = (ui: React.ReactNode, path = '/sign-in') => render(
  <QueryClientProvider client={new QueryClient()}><AuthProvider><MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter></AuthProvider></QueryClientProvider>);
afterEach(() => vi.restoreAllMocks());

describe('Formats (ASM-36, ASM-37, US-018)', () => {
  it('US-018/AC-1 week label shows ISO week and dates', () => {
    expect(isoWeek('2026-12-10')).toBe('2026-W50');
    expect(weekStart('2026-W50')).toBe('2026-12-07');
    expect(weekLabel('2026-W50')).toBe('2026-W50 (07 Dec – 13 Dec 2026)');
  });
  it('ASM-36 date-time is dd/mm/yyyy HH:mm in UTC+7; ASM-37 money in USD', () => {
    expect(dateTime('2026-12-14T05:00:00.000Z')).toBe('14/12/2026 12:00');
    expect(usd(66000)).toBe('66,000 USD');
  });
});

describe('Validation mirrors the data dictionary', () => {
  it('US-018/AC-2 hours must be in steps of 0.25 (BRL-033)', () => {
    expect(quarter(7.5)).toBe(true); expect(quarter(2.75)).toBe(true); expect(quarter(2.3)).toBe(false);
  });
  it('US-002/AC-2 password needs 10 characters with a letter and a digit (BRL-004)', () => {
    expect(password('short1')).toBeTruthy(); expect(password('abcdefghij')).toBeTruthy(); expect(password('Northwind2027')).toBeUndefined();
  });
});

describe('Status badges (ASM-35, NFR-014)', () => {
  it('ASM-35 badge carries the PMS label and an icon, not colour only', () => {
    const { container } = render(<Badge kind="project" code="ON_HOLD" />);
    expect(screen.getByText('On Hold')).toBeInTheDocument();
    expect(container.querySelector('.ax-badge-pending-director svg')).not.toBeNull();
  });
});

describe('SCR-01 Sign in (US-001)', () => {
  it('US-001/AC-2 wrong password shows the API message (MSG-001)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ code: 'BRL-003', messageId: 'MSG-001', message: 'Email or password is incorrect.' }), { status: 401 }));
    wrap(<SignInPage />);
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'dev@northwind.example' } });
    fireEvent.change(screen.getByLabelText(/Password/), { target: { value: 'wrong-password1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Email or password is incorrect.');
  });
  it('US-001 required fields and email format are checked before calling the API (MSG-013, MSG-014)', async () => {
    const f = vi.spyOn(globalThis, 'fetch');
    wrap(<SignInPage />);
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'tina.dev@' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    await waitFor(() => expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument());
    expect(screen.getByText('This field is required.')).toBeInTheDocument();
    expect(f).not.toHaveBeenCalled();
  });
  it('US-001/BRL-006 expired session shows MSG-004', () => {
    wrap(<SignInPage />, '/sign-in?expired=1');
    expect(screen.getByText('Your session ended after 30 minutes without activity. Please sign in again.')).toBeInTheDocument();
  });
});
