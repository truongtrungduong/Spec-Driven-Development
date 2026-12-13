// Implements: SCR-02 | US-002 | API-003, API-004 | BRL-004, BRL-007 | MSG-005, MSG-006, MSG-007, MSG-008, MSG-013, MSG-053, MSG-073
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, TextInput, TopBar } from '../../components/ds';
import { InlineAlert } from '../../components/layout/bits';
import { AppShell, useTopUser } from '../../components/layout/AppShell';
import { useToast } from '../../components/layout/Toasts';
import { homeFor, useAuth } from '../../auth/AuthProvider';
import { ApiError, api, errorText, setToken } from '../../api/client';
import { check, password as pwRule, required } from '../../utils/validation';
import { MSG } from '../../utils/messages';

export function ChangePasswordPage() {
  const { user, reload } = useAuth();
  const top = useTopUser();
  const navigate = useNavigate();
  const toast = useToast();
  const forced = !!user?.mustChangePassword;
  const [f, setF] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const save = async () => {
    const v = check({
      currentPassword: [required(f.currentPassword)],
      newPassword: [required(f.newPassword), pwRule(f.newPassword)],
      confirm: [required(f.confirm), f.confirm && f.confirm !== f.newPassword ? MSG['MSG-008'] : undefined],
    });
    setErrors(v); setError(undefined);
    if (Object.keys(v).length) return;
    setBusy(true);
    try {
      const r = await api.post<{ accessToken?: string } | undefined>('/auth/change-password', { currentPassword: f.currentPassword, newPassword: f.newPassword });
      if (r?.accessToken) setToken(r.accessToken);
      await reload();
      toast({ tone: 'success', title: MSG['MSG-007'] });
      navigate(homeFor(user?.systemRole), { replace: true });
    } catch (e) {
      if (e instanceof ApiError && e.messageId === 'MSG-073') setErrors({ currentPassword: e.message });
      else if (e instanceof ApiError && e.status === 422 && e.details.length) setErrors(Object.fromEntries(e.details.map((d) => [d.field ?? 'newPassword', d.message ?? e.message])));
      else setError(errorText(e));
    } finally { setBusy(false); }
  };

  const form = (
    <div className="ax-page">
      <div className="pt-narrow pt-stack">
        {forced && <InlineAlert tone="info" icon="info">{MSG['MSG-006']}</InlineAlert>}
        {error && <InlineAlert tone="danger" icon="alert">{error}</InlineAlert>}
        <Card title="Change password" footer={
          <div className="pt-row-center"><span className="pt-grow" />
            {!forced && <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>}
            <Button loading={busy} loadingText="Saving" onClick={save}>Save</Button></div>}>
          <div className="pt-stack">
            <TextInput label="Current password" type="password" required value={f.currentPassword} onChange={set('currentPassword')} error={errors.currentPassword} />
            <TextInput label="New password" type="password" required hint="At least 10 characters, with a letter and a digit." value={f.newPassword} onChange={set('newPassword')} error={errors.newPassword} />
            <TextInput label="Confirm new password" type="password" required value={f.confirm} onChange={set('confirm')} error={errors.confirm} />
          </div>
        </Card>
      </div>
    </div>
  );
  // Forced: navigation is blocked until the password is saved, so no side navigation (BRL-007).
  if (forced) return <div><TopBar title="Change password" user={top} />{form}</div>;
  return <AppShell active="" top={<TopBar title="Change password" user={top} />}>{form}</AppShell>;
}
