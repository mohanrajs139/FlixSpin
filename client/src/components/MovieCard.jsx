import Badge from './Badge.jsx';
import Spinner from './Spinner.jsx';

function Skeleton({ className }) {
  return <div className={`animate-pulse rounded-md bg-slate-700/40 ${className}`} />;
}

function formatDate(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

export default function MovieCard({ movie, spinning, savedSet, watchedSet, onToggleSaved, onToggleWatched }) {
  const isSaved = Boolean(savedSet && movie?.tmdbId && savedSet.has(String(movie.tmdbId)));
  const isWatched = Boolean(watchedSet && movie?.tmdbId && watchedSet.has(String(movie.tmdbId)));

  const genreLabels = Array.isArray(movie?.genres)
    ? movie.genres
        .map((g) => {
          if (!g) return '';
          if (typeof g === 'string') return g;
          if (typeof g === 'object' && typeof g.name === 'string') return g.name;
          return '';
        })
        .filter(Boolean)
    : [];

  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 shadow-xl backdrop-blur">
      <div className="p-6">
        {!movie ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
            <div className="text-4xl font-semibold tracking-tight text-slate-50">Ready to spin?</div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Pick your filters, then hit <span className="font-semibold text-slate-100">Spin</span> to get a
              random movie suggestion.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-[240px_1fr]">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
              {movie.posterUrl ? (
                <img
                  src={movie.posterUrl}
                  alt={`${movie.title} poster`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-[360px] items-center justify-center bg-gradient-to-br from-slate-950 to-slate-800 p-6">
                  <div className="text-center text-base text-slate-200">Poster unavailable</div>
                </div>
              )}
            </div>

            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-semibold leading-tight text-slate-50">{movie.title}</h2>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                  <Badge>{movie.rating.toFixed(1)}/10</Badge>
                  {movie.releaseDate ? <Badge>{formatDate(movie.releaseDate)}</Badge> : null}
                  {movie.originalLanguage ? <Badge>{movie.originalLanguage.toUpperCase()}</Badge> : null}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (onToggleSaved) onToggleSaved(movie);
                    }}
                    className={`h-10 rounded-xl border px-4 text-sm font-semibold transition hover:opacity-95 ${
                      isSaved
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                        : 'border-slate-700 bg-slate-950/40 text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (onToggleWatched) onToggleWatched(movie);
                    }}
                    className={`h-10 rounded-xl border px-4 text-sm font-semibold transition hover:opacity-95 ${
                      isWatched
                        ? 'border-sky-400/40 bg-sky-500/15 text-sky-100'
                        : 'border-slate-700 bg-slate-950/40 text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    {isWatched ? 'Watched' : 'Mark watched'}
                  </button>
                </div>
              </div>

              {genreLabels.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {genreLabels.map((label) => (
                    <Badge key={label}>{label}</Badge>
                  ))}
                </div>
              ) : null}

              {movie.overview ? (
                <p className="text-sm leading-relaxed text-slate-200">{movie.overview}</p>
              ) : (
                <p className="text-sm text-slate-400">No overview available.</p>
              )}
            </div>
          </div>
        )}

        {spinning ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/55 backdrop-blur-sm">
            <div className="rounded-2xl border border-slate-700 bg-slate-900/70 px-6 py-4 shadow-lg">
              <Spinner label="Spinning..." />
            </div>
          </div>
        ) : null}
      </div>

      {spinning && !movie ? (
        <div className="hidden">
          <Skeleton className="h-4 w-32" />
        </div>
      ) : null}
    </section>
  );
}
