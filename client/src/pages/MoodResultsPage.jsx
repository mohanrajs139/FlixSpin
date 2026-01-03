import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import { api, getErrorMessage } from '../api/api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 12;

const MOOD_CONFIG = {
  happy: {
    title: 'Happy',
    genreNames: ['Comedy', 'Family'],
    minRating: 6
  },
  romantic: {
    title: 'Romantic',
    genreNames: ['Romance', 'Drama'],
    minRating: 6
  },
  action: {
    title: 'Action',
    genreNames: ['Action', 'Adventure', 'Thriller'],
    minRating: 6
  },
  chill: {
    title: 'Chill',
    genreNames: ['Animation', 'Music', 'Fantasy'],
    minRating: 5
  },
  spooky: {
    title: 'Spooky',
    genreNames: ['Horror', 'Thriller', 'Mystery'],
    minRating: 5
  },
  mindbending: {
    title: 'Mind-bending',
    genreNames: ['Science Fiction', 'Mystery', 'Thriller'],
    minRating: 6
  }
};

function findGenreIdByName(genres, name) {
  if (!Array.isArray(genres)) return null;
  const needle = String(name || '').trim().toLowerCase();
  if (!needle) return null;

  const hit = genres.find((g) => String(g.name || '').trim().toLowerCase() === needle);
  return hit ? String(hit.id) : null;
}

export default function MoodResultsPage() {
  const { moodKey } = useParams();
  const { genres } = useOutletContext();

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const cfg = MOOD_CONFIG[moodKey] || null;

  const genreParam = useMemo(() => {
    if (!cfg) return '';
    const ids = cfg.genreNames
      .map((name) => findGenreIdByName(genres, name))
      .filter(Boolean);

    return ids.join('|');
  }, [cfg, genres]);

  const load = useCallback(async () => {
    if (!cfg) {
      setMovies([]);
      setTotalPages(1);
      setError('Unknown mood.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.get('/movies/discover', {
        params: {
          genre: genreParam || undefined,
          minRating: cfg.minRating,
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
  }, [cfg, genreParam, page]);

  useEffect(() => {
    setPage(1);
  }, [moodKey]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">{cfg ? cfg.title : 'Mood'}</h2>
          <p className="mt-1 text-sm text-slate-300">Page {page} of {totalPages}</p>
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
        <MovieGrid movies={movies} emptyMessage="No movies found for this mood." />
      )}
    </div>
  );
}
