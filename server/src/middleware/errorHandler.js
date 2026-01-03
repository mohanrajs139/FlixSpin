function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Server error';

  if (process.env.NODE_ENV !== 'production') {
    return res.status(statusCode).json({ error: message, stack: err.stack });
  }

  return res.status(statusCode).json({ error: message });
}

module.exports = errorHandler;
