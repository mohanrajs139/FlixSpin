const CachedMovie = require('../models/CachedMovie');
const { env } = require('../config/env');
const { fetchMovieDetails } = require('./tmdbService');

const TMDB_IMAGE_BASE_W500 = 'https://image.tmdb.org/t/p/w500';

function clampNumber(n, min, max) {
  if (n < min) return min;
  if (n > max) return max;
  return n;
}

function normalizeMovieDetails(details) {
  const rating = typeof details.vote_average === 'number' ? details.vote_average : 0;
  const posterPath = details.poster_path || '';
  const backdropPath = details.backdrop_path || '';

  return {
    tmdbId: details.id,
    title: details.title || '',
    overview: details.overview || '',
    releaseDate: details.release_date || '',
    rating: clampNumber(rating, 0, 10),
    originalLanguage: details.original_language || '',
    genres: Array.isArray(details.genres)
      ? details.genres.map((g) => ({ id: g.id, name: g.name }))
      : [],
    posterPath,
    backdropPath
  };
}

function toApiMovie(doc) {
  return {
    tmdbId: doc.tmdbId,
    title: doc.title,
    overview: doc.overview,
    releaseDate: doc.releaseDate,
    rating: doc.rating,
    originalLanguage: doc.originalLanguage,
    genres: doc.genres,
    posterUrl: doc.posterPath ? `${TMDB_IMAGE_BASE_W500}${doc.posterPath}` : '',
    backdropUrl: doc.backdropPath ? `${TMDB_IMAGE_BASE_W500}${doc.backdropPath}` : ''
  };
}

async function getMovieDetailsCached(tmdbId) {
  const now = new Date();
  const cached = await CachedMovie.findOne({ tmdbId, expiresAt: { $gt: now } }).lean();
  if (cached) return toApiMovie(cached);

  const details = await fetchMovieDetails(tmdbId);
  const normalized = normalizeMovieDetails(details);
  const expiresAt = new Date(Date.now() + env.CACHE_TTL_HOURS * 60 * 60 * 1000);

  await CachedMovie.findOneAndUpdate(
    { tmdbId: normalized.tmdbId },
    { $set: { ...normalized, expiresAt } },
    { upsert: true, new: true }
  );

  return toApiMovie({ ...normalized, expiresAt });
}

module.exports = { getMovieDetailsCached };
