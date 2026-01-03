import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ErrorBanner from '../components/ErrorBanner.jsx';
import { useAuth } from '../auth/AuthProvider.jsx';

export default function RegisterPage() {
  const { register, error, setError } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-slate-50">Register</h1>
            <p className="mt-1 text-sm text-slate-300">Create your account.</p>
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
                await register({ name, email, password });
                navigate('/', { replace: true });
              } catch {
                // error is displayed via AuthProvider state
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <label className="grid gap-1">
              <span className="text-xs font-medium text-slate-300">Name (optional)</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
              />
            </label>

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
              <span className="text-xs font-medium text-slate-300">Password (min 6 chars)</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                minLength={6}
                required
                className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="h-11 rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:opacity-60"
            >
              {submitting ? 'Creating account...' : 'Register'}
            </button>

            <p className="text-center text-sm text-slate-300">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-slate-100 hover:underline">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
