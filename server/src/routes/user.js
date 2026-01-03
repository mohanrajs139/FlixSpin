const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

function parseTmdbId(value) {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return n;
}

function toUserMovie(input) {
  const tmdbId = parseTmdbId(input && input.tmdbId);
  if (!tmdbId) return null;

  const genres = Array.isArray(input.genres)
    ? input.genres
        .map((g) => {
          if (!g) return '';
          if (typeof g === 'string') return g;
          if (typeof g === 'object' && typeof g.name === 'string') return g.name;
          return String(g);
        })
        .filter(Boolean)
    : [];

  return {
    tmdbId,
    title: typeof input.title === 'string' ? input.title : '',
    overview: typeof input.overview === 'string' ? input.overview : '',
    releaseDate: typeof input.releaseDate === 'string' ? input.releaseDate : '',
    rating: typeof input.rating === 'number' ? input.rating : Number(input.rating) || 0,
    originalLanguage: typeof input.originalLanguage === 'string' ? input.originalLanguage : '',
    genres,
    posterUrl: typeof input.posterUrl === 'string' ? input.posterUrl : '',
    backdropUrl: typeof input.backdropUrl === 'string' ? input.backdropUrl : ''
  };
}

function toggleByTmdbId(list, movie) {
  const id = String(movie.tmdbId);
  const exists = list.some((m) => String(m.tmdbId) === id);
  if (exists) return list.filter((m) => String(m.tmdbId) !== id);
  return [movie, ...list.filter((m) => String(m.tmdbId) !== id)];
}

router.get(
  '/lists',
  requireAuth,
  asyncHandler(async (req, res) => {
    const userId = req.auth && req.auth.sub;
    const user = await User.findById(userId).lean();
    if (!user) return res.status(404).json({ error: 'User not found' });

    return res.json({
      watchLater: Array.isArray(user.watchLater) ? user.watchLater : [],
      watched: Array.isArray(user.watched) ? user.watched : []
    });
  })
);

router.post(
  '/watch-later/toggle',
  requireAuth,
  asyncHandler(async (req, res) => {
    const movie = toUserMovie(req.body && req.body.movie);
    if (!movie) return res.status(400).json({ error: '`movie.tmdbId` is required' });

    const userId = req.auth && req.auth.sub;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.watchLater = toggleByTmdbId(Array.isArray(user.watchLater) ? user.watchLater : [], movie);
    await user.save();

    return res.json({
      watchLater: user.watchLater,
      watched: user.watched
    });
  })
);

router.post(
  '/watched/toggle',
  requireAuth,
  asyncHandler(async (req, res) => {
    const movie = toUserMovie(req.body && req.body.movie);
    if (!movie) return res.status(400).json({ error: '`movie.tmdbId` is required' });

    const userId = req.auth && req.auth.sub;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.watched = toggleByTmdbId(Array.isArray(user.watched) ? user.watched : [], movie);
    await user.save();

    return res.json({
      watchLater: user.watchLater,
      watched: user.watched
    });
  })
);

module.exports = router;
