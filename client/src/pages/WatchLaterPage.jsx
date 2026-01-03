import { useOutletContext } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid.jsx';

export default function WatchLaterPage() {
  const { saved, toggleSaved, toggleWatched, savedSet, watchedSet } = useOutletContext();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-50">Watch later</h2>
        <p className="mt-1 text-sm text-slate-300">
          Movies you saved to watch later (stored in your account).
        </p>
      </div>

      <MovieGrid
        movies={saved}
        emptyMessage="Your watch later list is empty."
        savedSet={savedSet}
        watchedSet={watchedSet}
        onToggleSaved={toggleSaved}
        onToggleWatched={toggleWatched}
      />
    </div>
  );
}
