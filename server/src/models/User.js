const mongoose = require('mongoose');

const userMovieSchema = new mongoose.Schema(
  {
    tmdbId: { type: Number, required: true },
    title: { type: String, default: '' },
    overview: { type: String, default: '' },
    releaseDate: { type: String, default: '' },
    rating: { type: Number, default: 0 },
    originalLanguage: { type: String, default: '' },
    genres: { type: [String], default: [] },
    posterUrl: { type: String, default: '' },
    backdropUrl: { type: String, default: '' }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, default: '' },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    watchLater: { type: [userMovieSchema], default: [] },
    watched: { type: [userMovieSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
