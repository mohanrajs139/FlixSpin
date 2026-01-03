import Badge from './Badge.jsx';

function formatDate(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

export default function MovieTile({
  movie,
  savedSet,
  watchedSet,
  onToggleSaved,
  onToggleWatched,
  variant = 'default',
  onRemove,
  removeLabel = 'Remove'
}) {
  const tmdbUrl = movie?.tmdbId ? `https://www.themoviedb.org/movie/${movie.tmdbId}` : '';
  const isSaved = Boolean(savedSet && movie?.tmdbId && savedSet.has(String(movie.tmdbId)));
  const isWatched = Boolean(watchedSet && movie?.tmdbId && watchedSet.has(String(movie.tmdbId)));

  const compact = variant === 'compact';
  const paddingClass = compact ? 'space-y-2 p-3' : 'space-y-2 p-4';
  const titleClass = compact
    ? 'text-xs font-semibold leading-snug text-slate-50 line-clamp-2'
    : 'text-sm font-semibold leading-snug text-slate-50 line-clamp-2';
  const overviewClass = compact
    ? 'text-[11px] leading-relaxed text-slate-300 line-clamp-2'
    : 'text-xs leading-relaxed text-slate-300 line-clamp-3';
  const buttonClassBase = compact ? 'h-8 rounded-xl border px-2 text-[11px] font-semibold' : 'h-9 rounded-xl border px-3 text-xs font-semibold';

  return (
    <a
      href={tmdbUrl}
      target="_blank"
      rel="noreferrer"
      className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 shadow-xl backdrop-blur transition hover:border-slate-700"
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-slate-950">
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            className="h-full w-full object-cover transition group-hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-950 to-slate-800 p-6">
            <div className="text-center text-sm text-slate-200">Poster unavailable</div>
          </div>
        )}
      </div>

      <div className={paddingClass}>
        <div className={titleClass}>{movie.title}</div>

        <div className="flex flex-wrap gap-2 text-xs text-slate-300">
          {typeof movie.rating === 'number' ? <Badge>{movie.rating.toFixed(1)}/10</Badge> : null}
          {movie.releaseDate ? <Badge>{formatDate(movie.releaseDate)}</Badge> : null}
          {movie.originalLanguage ? <Badge>{movie.originalLanguage.toUpperCase()}</Badge> : null}
        </div>

        {movie.overview ? (
          <p className={overviewClass}>{movie.overview}</p>
        ) : (
          <p className="text-xs text-slate-500">No overview available.</p>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (onToggleSaved) onToggleSaved(movie);
            }}
            className={`${buttonClassBase} transition hover:opacity-95 ${
              isSaved
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                : 'border-slate-700 bg-slate-950/40 text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (onToggleWatched) onToggleWatched(movie);
            }}
            className={`${buttonClassBase} transition hover:opacity-95 ${
              isWatched
                ? 'border-sky-400/40 bg-sky-500/15 text-sky-100'
                : 'border-slate-700 bg-slate-950/40 text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            {isWatched ? 'Watched' : 'Mark watched'}
          </button>

          {onRemove ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove(movie);
              }}
              className={`${buttonClassBase} border-rose-400/30 bg-rose-500/10 text-rose-100 transition hover:opacity-95`}
            >
              {removeLabel}
            </button>
          ) : null}
        </div>
      </div>
    </a>
  );
}
