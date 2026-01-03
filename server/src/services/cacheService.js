const CacheEntry = require('../models/CacheEntry');

function isExpired(expiresAt) {
  return Boolean(expiresAt && expiresAt.getTime() <= Date.now());
}

async function getCacheValue(key) {
  const entry = await CacheEntry.findOne({ key }).lean();
  if (!entry) return null;
  if (isExpired(entry.expiresAt)) return null;
  return entry.value;
}

async function setCacheValue(key, value, ttlHours) {
  const expiresAt = new Date(Date.now() + ttlHours * 60 * 60 * 1000);
  await CacheEntry.findOneAndUpdate(
    { key },
    { $set: { key, value, expiresAt } },
    { upsert: true, new: true }
  );
  return value;
}

async function getOrSetCacheValue(key, ttlHours, fetcher) {
  const cached = await getCacheValue(key);
  if (cached !== null) return cached;
  const fresh = await fetcher();
  await setCacheValue(key, fresh, ttlHours);
  return fresh;
}

module.exports = {
  getCacheValue,
  setCacheValue,
  getOrSetCacheValue
};
