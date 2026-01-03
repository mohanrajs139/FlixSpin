import { useOutletContext } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid.jsx';
import { useAuth } from '../auth/AuthProvider.jsx';

export default function ProfilePage() {
  const { user } = useAuth();
  const {
    saved,
    watched,
    savedSet,
    watchedSet,
    toggleSaved,
    toggleWatched,
    removeSaved,
    removeWatched
  } = useOutletContext();

  const displayName = (user && user.name) || 'Profile';
  const email = (user && user.email) || '';
  const watchLaterCount = Array.isArray(saved) ? saved.length : 0;
  const watchedCount = Array.isArray(watched) ? watched.length : 0;
  const totalCount = watchLaterCount + watchedCount;

  const initials = String(displayName)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 shadow-xl backdrop-blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500/60 to-cyan-400/50 text-sm font-extrabold text-slate-950">
                {initials}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-50">{displayName}</h2>
                {email ? <p className="mt-1 text-sm text-slate-300">{email}</p> : null}
              </div>
            </div>

            <div className="text-sm text-slate-300">
              <span className="font-semibold text-slate-100">Profile</span>
            </div>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-xl backdrop-blur">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Watch later</div>
            <div className="mt-2 text-2xl font-bold text-slate-50">{watchLaterCount}</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-xl backdrop-blur">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Watched</div>
            <div className="mt-2 text-2xl font-bold text-slate-50">{watchedCount}</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 shadow-xl backdrop-blur">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Total</div>
            <div className="mt-2 text-2xl font-bold text-slate-50">{totalCount}</div>
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-50">Watch later</h3>
              <p className="mt-1 text-sm text-slate-300">{saved.length} movies</p>
            </div>
          </div>

          <MovieGrid
            movies={saved}
            emptyMessage="Your watch later list is empty."
            savedSet={savedSet}
            watchedSet={watchedSet}
            onToggleSaved={toggleSaved}
            onToggleWatched={toggleWatched}
            onRemove={(movie) => {
              if (removeSaved) removeSaved(movie && movie.tmdbId);
            }}
            removeLabel="Remove"
          />
        </section>

        <section className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-50">Watched</h3>
              <p className="mt-1 text-sm text-slate-300">{watched.length} movies</p>
            </div>
          </div>

          <MovieGrid
            movies={watched}
            emptyMessage="You haven't marked any movies as watched yet."
            savedSet={savedSet}
            watchedSet={watchedSet}
            onToggleSaved={toggleSaved}
            onToggleWatched={toggleWatched}
            onRemove={(movie) => {
              if (removeWatched) removeWatched(movie && movie.tmdbId);
            }}
            removeLabel="Remove"
          />
        </section>
      </div>
    </div>
  );
}
