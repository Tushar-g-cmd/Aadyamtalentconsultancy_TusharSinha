# Project Documentation: Full-Stack Movie Recommendation Website

## 1. Project Overview
The Full-Stack Movie Recommendation Website is a complete MERN-like application comprising:
- **Frontend**: A React.js SPA querying the backend API, rendering catalog elements, updating favorite markings, and hosting review forms.
- **Backend**: A Node.js and Express.js REST API server handling request Routing and DB connections.
- **Database**: MongoDB integration utilizing Mongoose for schema modeling, with an automatic local JSON file fail-safe.

## 2. Architecture & REST API Design

### Endpoints Map
- `GET /api/movies`: Returns the default catalogue of movies.
- `GET /api/favorites`: Returns the array of favorited movie IDs.
- `POST /api/favorites`: Toggles favorite state (creates or deletes record) for a given `movieId`.
- `GET /api/reviews`: Returns reviews sorted chronologically.
- `POST /api/reviews`: Inserts a new review record (movieId, reviewer, rating, comment).

## 3. Database Schemas (Mongoose)

### Favorite Schema
- `movieId`: Number (references catalog movie id).

### Review Schema
- `movieId`: Number.
- `reviewer`: String (default: "Anonymous").
- `rating`: Number (1 to 5).
- `comment`: String.
- `date`: Date (default: `Date.now`).

## 4. Fail-safe Database Mechanism (JSON Fallback)
MERN stack deployment during Zoom presentations can fail if local MongoDB servers are offline. To solve this, the server integrates a backup database handler:
1. When launched, `server.js` attempts to bind to MongoDB via `mongoose.connect()`.
2. A `serverSelectionTimeoutMS` is set to 2.0 seconds.
3. If MongoDB is not found, the script catches the connection error and flags `useMongo = false`.
4. It sets up file storage fallback inside `database.json`.
5. API endpoints execute read/write commands seamlessly on the JSON file, enabling 100% functionality out-of-the-box.
