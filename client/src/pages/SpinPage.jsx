import { useCallback, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api, getErrorMessage } from '../api/api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import FilterPanel from '../components/FilterPanel.jsx';
import MovieCard from '../components/MovieCard.jsx';

const DEFAULT_FILTERS = {
  genre: '',
  language: '',
  year: '',
  minRating: '',
  maxRating: ''
};

const MIN_SPIN_MS = 900;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toNumberOrEmpty(value) {
  if (value === '') return '';
  const n = Number(value);
  if (Number.isNaN(n)) return '';
  return n;
}

function buildRandomParams(filters) {
  const params = {};
  if (filters.genre) params.genre = filters.genre;
  if (filters.language) params.language = filters.language;
  if (filters.year !== '') params.year = filters.year;
  if (filters.minRating !== '') params.minRating = filters.minRating;
  if (filters.maxRating !== '') params.maxRating = filters.maxRating;
  return params;
}

export default function SpinPage() {
  const {
    genres,
    languages,
    metaLoading,
    reloadMeta,
    savedSet,
    watchedSet,
    toggleSaved,
    toggleWatched
  } = useOutletContext();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const [movie, setMovie] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [error, setError] = useState('');

  const validatedFilters = useMemo(() => {
    const minRating = toNumberOrEmpty(filters.minRating);
    const maxRating = toNumberOrEmpty(filters.maxRating);
    const year = toNumberOrEmpty(filters.year);

    return {
      genre: filters.genre,
      language: filters.language,
      year,
      minRating,
      maxRating
    };
  }, [filters]);

  const onSpin = useCallback(async () => {
    if (spinning || metaLoading) return;

    const min = validatedFilters.minRating;
    const max = validatedFilters.maxRating;

    if (min !== '' && (min < 0 || min > 10)) {
      setError('Min rating must be between 0 and 10.');
      return;
    }

    if (max !== '' && (max < 0 || max > 10)) {
      setError('Max rating must be between 0 and 10.');
      return;
    }

    if (min !== '' && max !== '' && min > max) {
      setError('Min rating cannot be greater than max rating.');
      return;
    }

    setError('');
    setSpinning(true);

    const start = Date.now();

    try {
      const params = buildRandomParams(validatedFilters);
      const res = await api.get('/movies/random', { params });
      setMovie(res.data?.movie || null);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      const elapsed = Date.now() - start;
      if (elapsed < MIN_SPIN_MS) {
        await sleep(MIN_SPIN_MS - elapsed);
      }
      setSpinning(false);
    }
  }, [metaLoading, spinning, validatedFilters]);

  return (
    <>
      <ErrorBanner message={error} onDismiss={() => setError('')} />

      <main className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
        <FilterPanel
          genres={genres}
          languages={languages}
          filters={filters}
          setFilters={setFilters}
          onSpin={onSpin}
          spinning={spinning}
          metaLoading={metaLoading}
          onReloadMeta={reloadMeta}
        />

        <MovieCard
          movie={movie}
          spinning={spinning}
          savedSet={savedSet}
          watchedSet={watchedSet}
          onToggleSaved={toggleSaved}
          onToggleWatched={toggleWatched}
        />
      </main>
    </>
  );
}
