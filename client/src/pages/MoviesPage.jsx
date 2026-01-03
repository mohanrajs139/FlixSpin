import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api, getErrorMessage } from '../api/api.js';
import ErrorBanner from '../components/ErrorBanner.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import Spinner from '../components/Spinner.jsx';

const PAGE_SIZE = 12;

function currentYear() {
  return new Date().getFullYear();
}

export default function MoviesPage() {
  const { genres, languages, savedSet, watchedSet, toggleSaved, toggleWatched } = useOutletContext();

  const [genre, setGenre] = useState('');
  const [language, setLanguage] = useState('');
  const [year, setYear] = useState('');
  const [minRating, setMinRating] = useState('');
  const [maxRating, setMaxRating] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const minRatingNumber = useMemo(() => {
    if (minRating === '') return '';
    const n = Number(minRating);
    if (!Number.isFinite(n)) return '';
    return n;
  }, [minRating]);

  const maxRatingNumber = useMemo(() => {
    if (maxRating === '') return '';
    const n = Number(maxRating);
    if (!Number.isFinite(n)) return '';
    return n;
  }, [maxRating]);

  const yearNumber = useMemo(() => {
    if (year === '') return '';
    const n = Number(year);
    if (!Number.isFinite(n)) return '';
    return Math.trunc(n);
  }, [year]);

  const yearError = useMemo(() => {
    if (yearNumber === '') return '';
    if (yearNumber < 1900 || yearNumber > currentYear() + 1) return 'Year looks invalid.';
    return '';
  }, [yearNumber]);

  const ratingError = useMemo(() => {
    const min = minRatingNumber;
    const max = maxRatingNumber;

    if (min === '' && max === '') return '';
    if (min !== '' && (min < 0 || min > 10)) return 'Min rating must be between 0 and 10.';
    if (max !== '' && (max < 0 || max > 10)) return 'Max rating must be between 0 and 10.';
    if (min !== '' && max !== '' && min > max) return 'Min rating cannot be greater than max rating.';
    return '';
  }, [maxRatingNumber, minRatingNumber]);

  const load = useCallback(async () => {
    if (yearError || ratingError) return;

    setLoading(true);
    setError('');

    try {
      const res = await api.get('/movies/discover', {
        params: {
          genre: genre || undefined,
          language: language || undefined,
          year: yearNumber === '' ? undefined : yearNumber,
          minRating: minRatingNumber === '' ? undefined : minRatingNumber,
          maxRating: maxRatingNumber === '' ? undefined : maxRatingNumber,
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
  }, [genre, language, maxRatingNumber, minRatingNumber, page, ratingError, yearError, yearNumber]);

  useEffect(() => {
    setPage(1);
  }, [genre, language, maxRatingNumber, minRatingNumber, yearNumber]);

  useEffect(() => {
    load();
  }, [load]);

  const sortedLanguages = useMemo(() => {
    const list = Array.isArray(languages) ? languages.slice() : [];
    return list.sort((a, b) =>
      String(a.english_name || a.name || '').localeCompare(String(b.english_name || b.name || ''))
    );
  }, [languages]);

  const sortedGenres = useMemo(() => {
    const list = Array.isArray(genres) ? genres.slice() : [];
    return list.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
  }, [genres]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">Movies</h2>
          <p className="mt-1 text-sm text-slate-300">Browse movies with your preferred filters.</p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Genre</span>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none ring-0 focus:border-slate-600"
            >
              <option value="">Any</option>
              {sortedGenres.map((g) => (
                <option key={g.id} value={String(g.id)}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="h-10 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none ring-0 focus:border-slate-600"
            >
              <option value="">Any</option>
              {sortedLanguages.map((l) => (
                <option key={l.iso_639_1} value={l.iso_639_1}>
                  {l.english_name || l.name || l.iso_639_1}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Year</span>
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              type="number"
              min={1900}
              max={currentYear() + 1}
              placeholder="Any"
              className="h-10 w-32 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Min rating</span>
            <input
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              type="number"
              min={0}
              max={10}
              step={0.5}
              inputMode="decimal"
              placeholder="0"
              className="h-10 w-28 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-medium text-slate-300">Max rating</span>
            <input
              value={maxRating}
              onChange={(e) => setMaxRating(e.target.value)}
              type="number"
              min={0}
              max={10}
              step={0.5}
              inputMode="decimal"
              placeholder="10"
              className="h-10 w-28 rounded-xl border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus:border-slate-600"
            />
          </label>
        </div>
      </div>

      <ErrorBanner message={yearError} />
      <ErrorBanner message={ratingError} />
      <ErrorBanner message={error} onDismiss={() => setError('')} />

      <div className="flex items-center justify-end gap-2">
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

      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur">
          <Spinner label="Loading movies..." />
        </div>
      ) : (
        <MovieGrid
          movies={movies}
          emptyMessage="No movies found for the selected filters."
          savedSet={savedSet}
          watchedSet={watchedSet}
          onToggleSaved={toggleSaved}
          onToggleWatched={toggleWatched}
          variant="compact"
        />
      )}

      <p className="text-sm text-slate-300">Page {page} of {totalPages}</p>
    </div>
  );
}
