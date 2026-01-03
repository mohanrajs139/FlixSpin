const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

function getBearerToken(req) {
  const header = req.headers.authorization;
  if (!header) return '';
  const [type, token] = header.split(' ');
  if (type !== 'Bearer' || !token) return '';
  return token;
}

function requireAuth(req, res, next) {
  const token = getBearerToken(req);
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);
    req.auth = payload;
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

module.exports = { requireAuth };
