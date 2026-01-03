import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { api, getErrorMessage } from './api/api.js';
import { useAuth } from './auth/AuthProvider.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import useMovieLists from './hooks/useMovieLists.js';

export default function Layout() {
  const { user, logout } = useAuth();

  const displayName = (user && user.name) || 'Profile';
  const initials = String(displayName)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase();

  const {
    saved,
    watched,
    savedSet,
    watchedSet,
    toggleSaved,
    toggleWatched,
    removeSaved,
    removeWatched,
    error: listError
  } = useMovieLists();

  const [genres, setGenres] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [metaLoading, setMetaLoading] = useState(true);
  const [metaError, setMetaError] = useState('');

  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const loadMeta = useCallback(async () => {
    setMetaLoading(true);
    setMetaError('');

    try {
      const [genresRes, languagesRes] = await Promise.all([
        api.get('/meta/genres'),
        api.get('/meta/languages')
      ]);

      const nextGenres = Array.isArray(genresRes.data?.genres) ? genresRes.data.genres : [];
      const nextLanguages = Array.isArray(languagesRes.data?.languages)
        ? languagesRes.data.languages
        : [];

      setGenres(nextGenres);
      setLanguages(nextLanguages);
    } catch (e) {
      setMetaError(getErrorMessage(e));
    } finally {
      setMetaLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMeta();
  }, [loadMeta]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link to="/" className="inline-block text-3xl font-bold tracking-tight hover:opacity-95">
                FlixSpin
              </Link>

              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
                <form
                  className="flex w-full max-w-xl items-center gap-2 sm:w-[520px]"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const q = searchText.trim();
                    if (!q) return;
                    navigate(`/search?q=${encodeURIComponent(q)}`);
                  }}
                >
                  <input
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search a movie title..."
                    className="h-10 w-full rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-950 hover:opacity-95"
                  >
                    Search
                  </button>
                </form>

                <div className="flex items-center justify-end gap-2">
                  <Link
                    to="/profile"
                    className="flex h-10 items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/40 px-3 text-xs font-semibold text-slate-200 hover:bg-slate-800/40"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500/60 to-cyan-400/50 text-[11px] font-extrabold text-slate-950">
                      {initials}
                    </span>
                    <span className="max-w-[140px] truncate">{displayName}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={logout}
                    className="h-10 rounded-xl border border-slate-700 bg-slate-950/40 px-3 text-xs font-semibold text-slate-200 hover:bg-slate-800/40"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              Spin for a random pick, browse by genre, or search by title.
            </p>

            <div className="flex justify-center">
              <nav className="inline-flex overflow-hidden rounded-full border border-slate-700 bg-slate-900/40 text-base">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `px-8 py-2.5 font-semibold transition ${
                      isActive
                        ? 'bg-slate-100 text-slate-950'
                        : 'text-slate-200 hover:bg-slate-800/40'
                    }`
                  }
                >
                  Spin
                </NavLink>
                <NavLink
                  to="/movies"
                  className={({ isActive }) =>
                    `px-8 py-2.5 font-semibold transition ${
                      isActive
                        ? 'bg-slate-100 text-slate-950'
                        : 'text-slate-200 hover:bg-slate-800/40'
                    }`
                  }
                >
                  Movies
                </NavLink>
              </nav>
            </div>
          </div>
        </header>

        <ErrorBanner
          message={metaError}
          onDismiss={metaError ? () => setMetaError('') : undefined}
        />

        <ErrorBanner message={listError} />

        <Outlet
          context={{
            genres,
            languages,
            metaLoading,
            reloadMeta: loadMeta,
            saved,
            watched,
            savedSet,
            watchedSet,
            toggleSaved,
            toggleWatched,
            removeSaved,
            removeWatched
          }}
        />
      </div>
    </div>
  );
}
