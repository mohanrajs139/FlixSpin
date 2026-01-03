import { useOutletContext } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid.jsx';

export default function WatchedPage() {
  const { watched, toggleSaved, toggleWatched, savedSet, watchedSet } = useOutletContext();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-50">Watched movies</h2>
        <p className="mt-1 text-sm text-slate-300">Your watched list is stored in your account.</p>
      </div>

      <MovieGrid
        movies={watched}
        emptyMessage="You haven't marked any movies as watched yet."
        savedSet={savedSet}
        watchedSet={watchedSet}
        onToggleSaved={toggleSaved}
        onToggleWatched={toggleWatched}
      />
    </div>
  );
}
