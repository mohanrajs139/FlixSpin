import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, getErrorMessage } from '../api/api.js';

export default function useMovieLists() {
  const [saved, setSaved] = useState([]);
  const [watched, setWatched] = useState([]);
  const [error, setError] = useState('');

  const savedSet = useMemo(() => new Set(saved.map((m) => String(m.tmdbId))), [saved]);
  const watchedSet = useMemo(() => new Set(watched.map((m) => String(m.tmdbId))), [watched]);

  const load = useCallback(async () => {
    setError('');
    try {
      const res = await api.get('/user/lists');
      setSaved(Array.isArray(res.data?.watchLater) ? res.data.watchLater : []);
      setWatched(Array.isArray(res.data?.watched) ? res.data.watched : []);
    } catch (e) {
      setError(getErrorMessage(e));
      setSaved([]);
      setWatched([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleSaved = useCallback(async (movie) => {
    if (!movie || !movie.tmdbId) return;
    setError('');

    try {
      const res = await api.post('/user/watch-later/toggle', { movie });
      setSaved(Array.isArray(res.data?.watchLater) ? res.data.watchLater : []);
      setWatched(Array.isArray(res.data?.watched) ? res.data.watched : []);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, []);

  const toggleWatched = useCallback(async (movie) => {
    if (!movie || !movie.tmdbId) return;
    setError('');

    try {
      const res = await api.post('/user/watched/toggle', { movie });
      setSaved(Array.isArray(res.data?.watchLater) ? res.data.watchLater : []);
      setWatched(Array.isArray(res.data?.watched) ? res.data.watched : []);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, []);

  const removeSaved = useCallback(
    async (tmdbId) => {
      if (!tmdbId) return;
      if (!savedSet.has(String(tmdbId))) return;
      await toggleSaved({ tmdbId });
    },
    [savedSet, toggleSaved]
  );

  const removeWatched = useCallback(
    async (tmdbId) => {
      if (!tmdbId) return;
      if (!watchedSet.has(String(tmdbId))) return;
      await toggleWatched({ tmdbId });
    },
    [toggleWatched, watchedSet]
  );

  return {
    saved,
    watched,
    savedSet,
    watchedSet,
    toggleSaved,
    toggleWatched,
    removeSaved,
    removeWatched,
    error
  };
}
