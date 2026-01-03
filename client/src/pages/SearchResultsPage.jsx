import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { api, getErrorMessage } from '../api/api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 12;

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedSet, watchedSet, toggleSaved, toggleWatched } = useOutletContext();

  const query = useMemo(() => (searchParams.get('q') || '').trim(), [searchParams]);
  const page = useMemo(() => {
    const raw = Number.parseInt(searchParams.get('page') || '1', 10);
    return Number.isFinite(raw) && raw > 0 ? raw : 1;
  }, [searchParams]);

  const [totalPages, setTotalPages] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!query) {
      setMovies([]);
      setTotalPages(1);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.get('/movies/search', {
        params: {
          query,
          page,
          limit: PAGE_SIZE
        }
      });

      setMovies(Array.isArray(res.data?.movies) ? res.data.movies : []);
      setTotalPages(typeof res.data?.totalPages === 'number' ? res.data.totalPages : 1);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [page, query]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">Search results</h2>
          <p className="mt-1 text-sm text-slate-300">
            {query ? (
              <>Showing results for <span className="font-semibold text-slate-100">{query}</span> (page {page} of {totalPages})</>
            ) : (
              'Type a movie name in the search bar above.'
            )}
          </p>
        </div>

        {query ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchParams({ q: query, page: String(Math.max(1, page - 1)) })}
              disabled={loading || page <= 1}
              className="h-10 rounded-xl border border-slate-700 bg-slate-950/40 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800/40 disabled:opacity-60"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => setSearchParams({ q: query, page: String(Math.min(totalPages, page + 1)) })}
              disabled={loading || page >= totalPages}
              className="h-10 rounded-xl border border-slate-700 bg-slate-950/40 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800/40 disabled:opacity-60"
            >
              Next
            </button>
          </div>
        ) : null}
      </div>

      <ErrorBanner message={error} onDismiss={() => setError('')} />

      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
          <Spinner label="Searching..." />
        </div>
      ) : (
        <MovieGrid
          movies={movies}
          emptyMessage={query ? 'No movies found for this search.' : 'Search to see results.'}
          savedSet={savedSet}
          watchedSet={watchedSet}
          onToggleSaved={toggleSaved}
          onToggleWatched={toggleWatched}
        />
      )}
    </div>
  );
}
