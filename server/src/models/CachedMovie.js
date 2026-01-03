const mongoose = require('mongoose');

const cachedMovieSchema = new mongoose.Schema(
  {
    tmdbId: { type: Number, required: true, unique: true, index: true },
    title: { type: String, default: '' },
    overview: { type: String, default: '' },
    releaseDate: { type: String, default: '' },
    rating: { type: Number, default: 0 },
    originalLanguage: { type: String, default: '' },
    genres: {
      type: [
        {
          id: { type: Number, required: true },
          name: { type: String, default: '' }
        }
      ],
      default: []
    },
    posterPath: { type: String, default: '' },
    backdropPath: { type: String, default: '' },
    expiresAt: { type: Date, required: true }
  },
  { timestamps: true }
);

cachedMovieSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('CachedMovie', cachedMovieSchema);
