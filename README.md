# FlixSpin

FlixSpin is a resume-ready MERN stack app that randomly picks a movie ("Spin") using TMDB data. You can filter by genre, language, and rating, then spin again to get a different recommendation.

## Features

- Random movie selector (Spin)
- Filters
  - Genre
  - Original language
  - Minimum rating
- Movie details
  - Poster
  - Title
  - Overview
  - Release date
  - Rating
- Production-oriented backend
  - Express REST API
  - MongoDB caching with TTL (Mongoose)
  - TMDB integration
  - Centralized error handling

## Tech Stack

- Frontend: React (Vite) + Axios
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Movie API: TMDB (The Movie Database)

## Project Structure

- `client/` React frontend
- `server/` Express + MongoDB backend

## Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- A TMDB API key

## Environment Variables

### Server (`server/.env`)

Create `server/.env` (see `server/.env.example`):

- `PORT` (default: 5000)
- `MONGODB_URI` (example: `mongodb://localhost:27017/flixspin`)
- `TMDB_API_KEY` (required)
- `CLIENT_ORIGIN` (default: `http://localhost:5173`)
- `CACHE_TTL_HOURS` (default: 168)
- `META_CACHE_TTL_HOURS` (default: 720)

### Client (`client/.env`)

Create `client/.env` (see `client/.env.example`):

- `VITE_API_BASE_URL` (default recommended: `/api`)

## Setup (Local Development)

1. Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

2. Configure environment variables

- Copy `server/.env.example` to `server/.env` and fill it
- Copy `client/.env.example` to `client/.env` and fill it

3. Run the app

```bash
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:5000

## Production Build

1. Build the client

```bash
npm run build
```

2. Start the server

```bash
npm start
```

In production mode (`NODE_ENV=production`), the Express server can serve the built client from `client/dist`.

## API Endpoints

- `GET /api/health`
- `GET /api/meta/genres`
- `GET /api/meta/languages`
- `GET /api/movies/random?genre=<id>&language=<iso>&minRating=<0-10>&maxRating=<0-10>`

## Notes

- TMDB limits discover pagination to 500 pages. The random selector respects this limit.
- Cached documents use MongoDB TTL indexes for automatic expiry.
