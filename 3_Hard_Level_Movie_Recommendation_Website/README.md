# Level 3 (Hard) Project: Full-Stack Movie Recommendation Website

A Full-Stack movie catalog search engine and rating application built using React.js, Node.js, Express.js, and MongoDB.

---

## 📁 Directory Structure
-   [`backend/server.js`](./backend/server.js): Node.js + Express API server.
-   [`backend/package.json`](./backend/package.json): Server dependencies.
-   [`frontend/index.html`](./frontend/index.html): Full-Stack React client interface.
-   [`project_documentation.md`](./project_documentation.md): API endpoint diagrams and database schema details.
-   [`requirements.txt`](./requirements.txt): Environment configuration.

---

## 🚀 How to Run

### Step 1: Run the Backend API Server
1.  Open your command prompt or terminal.
2.  Navigate to the backend directory:
    ```bash
    cd 3_Hard_Level_Movie_Recommendation_Website/backend
    ```
3.  Install standard packages:
    ```bash
    npm install
    ```
4.  Launch the Node server:
    ```bash
    node server.js
    ```
*Note: The server will attempt to connect to MongoDB. If MongoDB is not running on your machine, it will automatically fall back to using a local file database (`database.json`) so the app continues working perfectly.*

### Step 2: Open the Frontend Client
Simply open the [`frontend/index.html`](./frontend/index.html) file in any web browser. 

---

## 🎙️ ATC Zoom Session Talking Points
-   **Full-Stack Data Flow**: Discuss the API lifecycle. Explain how React executes `fetch()` to call the Node backend, which reads/writes data to MongoDB (or the JSON fallback file).
-   **Fail-safe Systems**: Highlight the database fallback mode. Explain how it detects database outages and switches dynamically to file storage, ensuring zero downtime during a client demonstration.
-   **State Management**: Show how updating a review or toggling a favorite triggers state re-fetches in React, keeping the UI synchronized.
