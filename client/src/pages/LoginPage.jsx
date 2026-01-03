import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ErrorBanner from '../components/ErrorBanner.jsx';
import { useAuth } from '../auth/AuthProvider.jsx';

export default function LoginPage() {
  const { login, error, setError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-slate-50">Login</h1>
            <p className="mt-1 text-sm text-slate-300">Sign in to continue.</p>
          </div>

          <ErrorBanner message={error} onDismiss={() => setError('')} />

          <form
            className="mt-4 grid gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (submitting) return;
              setSubmitting(true);
              setError('');

              try {
                await login({ email, password });
                navigate(from, { replace: true });
              } catch {
                // error is displayed via AuthProvider state
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <label className="grid gap-1">
              <span className="text-xs font-medium text-slate-300">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-medium text-slate-300">Password</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="h-11 rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Login'}
            </button>

            <p className="text-center text-sm text-slate-300">
              Don’t have an account?{' '}
              <Link to="/register" className="font-semibold text-slate-100 hover:underline">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
