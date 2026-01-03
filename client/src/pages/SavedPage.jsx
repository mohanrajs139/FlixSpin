import { useOutletContext } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid.jsx';

export default function SavedPage() {
  const { saved, toggleSaved, toggleWatched, savedSet, watchedSet } = useOutletContext();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-50">Saved movies</h2>
        <p className="mt-1 text-sm text-slate-300">Your saved list is stored in your account.</p>
      </div>

      <MovieGrid
        movies={saved}
        emptyMessage="You have no saved movies yet."
        savedSet={savedSet}
        watchedSet={watchedSet}
        onToggleSaved={toggleSaved}
        onToggleWatched={toggleWatched}
      />
    </div>
  );
}
