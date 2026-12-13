// Implements: SCR-01 | US-001 | API-001 | BRL-003, BRL-005, BRL-006, BRL-007 | MSG-001, MSG-002, MSG-003, MSG-004, MSG-013, MSG-014
import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Card, TextInput } from '../../components/ds';
import { InlineAlert } from '../../components/layout/bits';
import { homeFor, useAuth } from '../../auth/AuthProvider';
import { errorText } from '../../api/client';
import { check, email as emailRule, required } from '../../utils/validation';
import { MSG } from '../../utils/messages';

export function SignInPage() {
  const { login, user, ready } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const [params] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  if (ready && user && !busy) return <Navigate to={user.mustChangePassword ? '/change-password' : homeFor(user.systemRole)} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const v = check({ email: [required(email), emailRule(email)], password: [required(password)] });
    setErrors(v); setError(undefined);
    if (Object.keys(v).length) return;
    setBusy(true);
    try {
      const u = await login(email.trim(), password);
      const from = (loc.state as { from?: string } | null)?.from;
      navigate(u.mustChangePassword ? '/change-password' : from && from !== '/' ? from : homeFor(u.systemRole), { replace: true }); // BRL-007
    } catch (err) {
      setError(errorText(err)); // MSG-001 / MSG-002 / MSG-003 from the API
      setBusy(false);
    }
  };

  return (
    <div className="pt-center">
      <div className="pt-narrow pt-stack">
        <h1 className="pt-h2" style={{ textAlign: 'center' }}>Northwind PMS</h1>
        <Card title="Sign in">
          <form className="pt-stack" onSubmit={submit} noValidate>
            {error && <InlineAlert tone="danger" icon="alert">{error}</InlineAlert>}
            {!error && params.get('expired') && <InlineAlert tone="info" icon="info">{MSG['MSG-004']}</InlineAlert>}
            <TextInput label="Email" type="email" required autoFocus value={email} error={errors.email} autoComplete="username"
              onChange={(e) => setEmail(e.target.value)} />
            <TextInput label="Password" type="password" required value={password} error={errors.password} autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)} />
            <Button type="submit" block loading={busy} loadingText="Signing in">Sign in</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
