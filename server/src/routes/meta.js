const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { env } = require('../config/env');
const { getOrSetCacheValue } = require('../services/cacheService');
const { fetchGenres, fetchLanguages } = require('../services/tmdbService');

const router = express.Router();

router.get(
  '/genres',
  asyncHandler(async (req, res) => {
    const genres = await getOrSetCacheValue(
      'tmdb:genres:en-US',
      env.META_CACHE_TTL_HOURS,
      async () => {
        const payload = await fetchGenres();
        return Array.isArray(payload.genres) ? payload.genres : [];
      }
    );

    res.json({ genres });
  })
);

router.get(
  '/languages',
  asyncHandler(async (req, res) => {
    const languages = await getOrSetCacheValue(
      'tmdb:languages',
      env.META_CACHE_TTL_HOURS,
      async () => {
        const payload = await fetchLanguages();
        const list = Array.isArray(payload) ? payload : [];
        return list
          .filter((l) => l && l.iso_639_1)
          .map((l) => ({
            iso_639_1: l.iso_639_1,
            english_name: l.english_name || '',
            name: l.name || ''
          }))
          .sort((a, b) => a.english_name.localeCompare(b.english_name));
      }
    );

    res.json({ languages });
  })
);

module.exports = router;
