import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import { api, getErrorMessage } from '../api/api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 12;

export default function LanguageResultsPage() {
  const { languageCode } = useParams();
  const { languages, savedSet, watchedSet, toggleSaved, toggleWatched } = useOutletContext();

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const languageName = useMemo(() => {
    const l = Array.isArray(languages)
      ? languages.find((x) => String(x.iso_639_1) === String(languageCode))
      : null;
    return l?.english_name || l?.name || 'Language';
  }, [languageCode, languages]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const res = await api.get('/movies/discover', {
        params: {
          language: String(languageCode),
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
  }, [languageCode, page]);

  useEffect(() => {
    setPage(1);
  }, [languageCode]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">{languageName}</h2>
          <p className="mt-1 text-sm text-slate-300">
            Page {page} of {totalPages}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={loading || page <= 1}
            className="h-10 rounded-xl border border-slate-700 bg-slate-950/40 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800/40 disabled:opacity-60"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={loading || page >= totalPages}
            className="h-10 rounded-xl border border-slate-700 bg-slate-950/40 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800/40 disabled:opacity-60"
          >
            Next
          </button>
        </div>
      </div>

      <ErrorBanner message={error} onDismiss={() => setError('')} />

      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
          <Spinner label="Loading movies..." />
        </div>
      ) : (
        <MovieGrid
          movies={movies}
          emptyMessage="No movies found for this language."
          savedSet={savedSet}
          watchedSet={watchedSet}
          onToggleSaved={toggleSaved}
          onToggleWatched={toggleWatched}
        />
      )}
    </div>
  );
}
