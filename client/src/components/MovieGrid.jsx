import MovieTile from './MovieTile.jsx';

export default function MovieGrid({
  movies,
  emptyMessage = 'No movies found.',
  savedSet,
  watchedSet,
  onToggleSaved,
  onToggleWatched,
  variant = 'default',
  onRemove,
  removeLabel = 'Remove'
}) {
  if (!Array.isArray(movies) || movies.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-sm text-slate-300">
        {emptyMessage}
      </div>
    );
  }

  const gridClassName =
    variant === 'compact'
      ? 'grid gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
      : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={gridClassName}>
      {movies.map((m) => (
        <MovieTile
          key={m.tmdbId}
          movie={m}
          savedSet={savedSet}
          watchedSet={watchedSet}
          onToggleSaved={onToggleSaved}
          onToggleWatched={onToggleWatched}
          variant={variant}
          onRemove={onRemove}
          removeLabel={removeLabel}
        />
      ))}
    </div>
  );
}
