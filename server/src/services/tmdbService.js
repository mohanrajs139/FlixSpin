const axios = require('axios');
const { env } = require('../config/env');

const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  timeout: 15000,
  params: { api_key: env.TMDB_API_KEY }
});

function toHttpError(err, fallbackMessage) {
  if (err.response) {
    const statusCode = err.response.status;
    const message =
      (err.response.data && (err.response.data.status_message || err.response.data.message)) ||
      fallbackMessage;
    const e = new Error(message);
    e.statusCode = statusCode;
    return e;
  }

  const e = new Error(fallbackMessage);
  e.statusCode = 502;
  return e;
}

async function fetchGenres() {
  try {
    const res = await tmdb.get('/genre/movie/list', { params: { language: 'en-US' } });
    return res.data;
  } catch (err) {
    throw toHttpError(err, 'Failed to fetch genres from TMDB');
  }
}

async function searchMovies({ query, page }) {
  const params = {
    include_adult: false,
    query: query || '',
    page: page || 1
  };

  try {
    const res = await tmdb.get('/search/movie', { params });
    return res.data;
  } catch (err) {
    throw toHttpError(err, 'Failed to search movies from TMDB');
  }
}

async function fetchLanguages() {
  try {
    const res = await tmdb.get('/configuration/languages');
    return res.data;
  } catch (err) {
    throw toHttpError(err, 'Failed to fetch languages from TMDB');
  }
}

async function discoverMovies({ genre, language, year, minRating, maxRating, page }) {
  const params = {
    include_adult: false,
    include_video: false,
    sort_by: 'popularity.desc',
    page: page || 1
  };

  if (genre) params.with_genres = genre;
  if (language) params.with_original_language = language;
  if (year) params.primary_release_year = year;
  if (minRating !== undefined) params['vote_average.gte'] = minRating;
  if (maxRating !== undefined) params['vote_average.lte'] = maxRating;

  try {
    const res = await tmdb.get('/discover/movie', { params });
    return res.data;
  } catch (err) {
    throw toHttpError(err, 'Failed to discover movies from TMDB');
  }
}

async function fetchMovieDetails(tmdbId) {
  try {
    const res = await tmdb.get(`/movie/${tmdbId}`, { params: { language: 'en-US' } });
    return res.data;
  } catch (err) {
    throw toHttpError(err, 'Failed to fetch movie details from TMDB');
  }
}

module.exports = {
  fetchGenres,
  fetchLanguages,
  discoverMovies,
  searchMovies,
  fetchMovieDetails
};
