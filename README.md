# NestFind Take-Home Implementation

## Product Rationale
NestFind is a property discovery experience for short-term apartment, studio, and home rentals. This implementation turns the static design into a working full-stack website with:

- login/signup/logout flows
- search by city, district, landmark, or property type
- saved homes for authenticated users
- a PostgreSQL-backed backend with Express
- a Next.js frontend for search and exploration

This solution focuses on a smooth search experience and persistent user favorites while being easy to run locally.

## Architecture

- `frontend/`: Next.js app providing pages for search, login, signup, and saved homes.
- `backend/`: Express API with routes for auth, listings search, and saved listing management.
- PostgreSQL: stores users, listings, and saved favorites.

The frontend calls the backend API using JSON web tokens stored in `localStorage`. The backend verifies tokens and returns personalized saved-home data.

## Features Implemented

- User signup, login, and logout
- Search listings by query, city, district, or type
- Browse featured listings and search results
- Save homes and review saved favorites
- PostgreSQL schema initialization and seed data

## Setup Instructions

1. Install dependencies from the repository root:

   ```bash
   npm install
   npm install --workspace backend
   npm install --workspace frontend
   ```

2. Start PostgreSQL with Docker:

   ```bash
   docker-compose up -d
   ```

3. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

4. Seed the database (after Postgres is ready):

   ```bash
   npm run seed --workspace backend
   ```

5. Run development servers:

   ```bash
   npm run dev
   ```

6. Open the app at `http://localhost:3000`.

## Backend Notes

- Express server runs on port `4000`
- Auth routes: `/api/auth/signup`, `/api/auth/login`
- Search route: `/api/listings`
- Save routes: `/api/saves`

## Frontend Notes

- Main page provides search inputs and listing cards
- Saved homes page shows favorites for the current user
- Auth state is managed in `localStorage`

## Future Roadmap

- Add server-side protected routes and refresh tokens
- Add user profile management and booking flows
- Support filters for price range, rating, and amenities
- Add production-ready deployment and monitoring
