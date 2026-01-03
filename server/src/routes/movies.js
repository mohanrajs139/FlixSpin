const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { discoverMovies, searchMovies } = require('../services/tmdbService');
const { getMovieDetailsCached } = require('../services/movieService');

const router = express.Router();

const TMDB_IMAGE_BASE_W500 = 'https://image.tmdb.org/t/p/w500';

function randomInt(minInclusive, maxInclusive) {
  return Math.floor(Math.random() * (maxInclusive - minInclusive + 1)) + minInclusive;
}

function parseOptionalNumber(value) {
  if (value === undefined || value === null || value === '') return undefined;
  const n = Number(value);
  if (Number.isNaN(n)) return undefined;
  return n;
}

function clampRating(n) {
  if (n === undefined) return undefined;
  if (n < 0) return 0;
  if (n > 10) return 10;
  return n;
}

function clampNumber(n, min, max) {
  if (n === undefined) return undefined;
  if (n < min) return min;
  if (n > max) return max;
  return n;
}

function toApiMovieFromListItem(item) {
  const rating = typeof item.vote_average === 'number' ? item.vote_average : 0;
  const posterPath = item.poster_path || '';
  const backdropPath = item.backdrop_path || '';

  return {
    tmdbId: item.id,
    title: item.title || '',
    overview: item.overview || '',
    releaseDate: item.release_date || '',
    rating: clampNumber(rating, 0, 10),
    originalLanguage: item.original_language || '',
    genres: [],
    posterUrl: posterPath ? `${TMDB_IMAGE_BASE_W500}${posterPath}` : '',
    backdropUrl: backdropPath ? `${TMDB_IMAGE_BASE_W500}${backdropPath}` : ''
  };
}

async function pickRandomMovieId(filters) {
  const firstPage = await discoverMovies({ ...filters, page: 1 });
  const totalPagesRaw = typeof firstPage.total_pages === 'number' ? firstPage.total_pages : 0;
  const totalPages = Math.min(Math.max(totalPagesRaw, 0), 500);

  const firstResults = Array.isArray(firstPage.results) ? firstPage.results : [];
  if (totalPages === 0 || firstResults.length === 0) return null;

  const attempts = 4;

  for (let i = 0; i < attempts; i += 1) {
    const page = randomInt(1, totalPages);
    const data = page === 1 ? firstPage : await discoverMovies({ ...filters, page });
    const results = Array.isArray(data.results) ? data.results : [];
    if (results.length === 0) continue;

    const picked = results[randomInt(0, results.length - 1)];
    if (picked && picked.id) return picked.id;
  }

  return null;
}

router.get(
  '/random',
  asyncHandler(async (req, res) => {
    const genre = req.query.genre ? String(req.query.genre) : undefined;
    const language = req.query.language ? String(req.query.language) : undefined;
    const year = parseOptionalNumber(req.query.year);

    const minRating = clampRating(parseOptionalNumber(req.query.minRating));
    const maxRating = clampRating(parseOptionalNumber(req.query.maxRating));

    if (minRating !== undefined && maxRating !== undefined && minRating > maxRating) {
      return res.status(400).json({ error: '`minRating` cannot be greater than `maxRating`' });
    }

    const tmdbId = await pickRandomMovieId({
      genre,
      language,
      year,
      minRating,
      maxRating
    });

    if (!tmdbId) {
      return res.status(404).json({ error: 'No movies found for the selected filters' });
    }

    const movie = await getMovieDetailsCached(tmdbId);
    return res.json({ movie });
  })
);

router.get(
  '/discover',
  asyncHandler(async (req, res) => {
    const genre = req.query.genre ? String(req.query.genre) : undefined;
    const language = req.query.language ? String(req.query.language) : undefined;
    const year = parseOptionalNumber(req.query.year);

    const minRating = clampRating(parseOptionalNumber(req.query.minRating));
    const maxRating = clampRating(parseOptionalNumber(req.query.maxRating));

    if (minRating !== undefined && maxRating !== undefined && minRating > maxRating) {
      return res.status(400).json({ error: '`minRating` cannot be greater than `maxRating`' });
    }

    const page = Math.max(1, parseOptionalNumber(req.query.page) || 1);
    const limit = Math.max(1, Math.min(20, parseOptionalNumber(req.query.limit) || 12));

    const payload = await discoverMovies({ genre, language, year, minRating, maxRating, page });
    const totalPagesRaw = typeof payload.total_pages === 'number' ? payload.total_pages : 0;
    const totalPages = Math.min(Math.max(totalPagesRaw, 1), 500);

    const results = Array.isArray(payload.results) ? payload.results : [];
    const movies = results.slice(0, limit).map(toApiMovieFromListItem);

    return res.json({ movies, page, totalPages });
  })
);

router.get(
  '/search',
  asyncHandler(async (req, res) => {
    const query = req.query.query ? String(req.query.query).trim() : '';
    if (!query) {
      return res.status(400).json({ error: '`query` is required' });
    }

    const page = Math.max(1, parseOptionalNumber(req.query.page) || 1);
    const limit = Math.max(1, Math.min(20, parseOptionalNumber(req.query.limit) || 12));

    const payload = await searchMovies({ query, page });
    const totalPagesRaw = typeof payload.total_pages === 'number' ? payload.total_pages : 0;
    const totalPages = Math.min(Math.max(totalPagesRaw, 1), 500);

    const results = Array.isArray(payload.results) ? payload.results : [];
    const movies = results.slice(0, limit).map(toApiMovieFromListItem);

    return res.json({ movies, page, totalPages });
  })
);

module.exports = router;
