# Level 3 (Hard) Project: Full-Stack Movie Recommendation Website

A Full-Stack movie catalog search engine and rating application built using **React.js, Node.js, Express.js, and MongoDB**. Users can browse movies, search the catalog, view detail logs, submit star reviews, and toggle a synced favorites list.

---

## 📁 Directory Structure
-   [`backend/server.js`](./backend/server.js): Node.js + Express API server.
-   [`backend/package.json`](./backend/package.json): Server package dependencies.
-   [`backend/database.json`](./backend/database.json): Pre-loaded database backup file.
-   [`frontend/index.html`](./frontend/index.html): Full-Stack React client interface.
-   [`project_documentation.md`](./project_documentation.md): API routing configurations and database schemas.
-   [`requirements.txt`](./requirements.txt): Environment configuration.

---

## 🛠️ Full-Stack API & Database Architecture

This project extends the Medium project by implementing a robust Node.js backend API:

### 1. REST API Endpoints (backend/server.js)
*   `GET /api/movies`: Fetches the entire catalogue of movies (same schema as frontend).
*   `GET /api/favorites`: Returns an array of favorited movie IDs.
*   `POST /api/favorites`: Toggles favorite state (adds to or removes from database).
*   `GET /api/reviews`: Returns user reviews sorted chronologically.
*   `POST /api/reviews`: Adds a new user review (movieId, reviewer name, rating 1-5, comment text).

### 2. Fail-safe Database Fallback
To ensure the MERN application runs immediately during evaluation without database configuration headaches:
1.  The backend server attempts to establish a connection to local MongoDB at `mongodb://127.0.0.1:27017/flixquest_db` via `mongoose`.
2.  If connection times out (2 seconds limit) or fails:
    *   It prints: `[!] MongoDB connection failed. Activating JSON file database fallback.`
    *   It redirects all CRUD actions to `database.json`.
3.  This fail-safe is completely transparent to the React client, ensuring 100% features functionality out-of-the-box.

### 3. Full-Stack React Client (frontend/index.html)
The React client runs in the browser and connects to the backend at `http://localhost:5000`:
*   **API Health Indicator**: Displays a glowing status badge ("API ONLINE" in green, "API OFFLINE" in red).
*   **Favorites Tab**: Filters cards to display only movie IDs present in `favorites` state.
*   **Review Submission Form**: Allows users to input name, select rating stars (1-5), type comments, and submit. The client POSTs data to backend and instantly updates the modal reviews state.

---

## 🚀 How to Run

### Step 1: Start the Backend Server
1.  Open your terminal.
2.  Navigate to the backend directory:
    ```bash
    cd 3_Hard_Level_Movie_Recommendation_Website/backend
    ```
3.  Install dependencies and start:
    ```bash
    npm install
    node server.js
    ```

### Step 2: Open the Frontend Client
Simply open the [`frontend/index.html`](./frontend/index.html) file directly in any web browser.

---

## 🎙️ ATC Zoom Session Talking Points
-   **RESTful APIs**: Explain how the React client utilizes `fetch()` to execute HTTP GET and POST requests to the Express server.
-   **Fail-safe Systems design**: Discuss the importance of fail-safes. Show how the server gracefully catches database connection timeouts and swaps to local JSON files, maintaining zero downtime.
-   **Mongoose Modeling**: Discuss how schema validation protects data integrity (e.g. enforcing rating limits).
