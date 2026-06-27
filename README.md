# Aadyam Talent Consultancy - FullStack Development Internship Projects

Welcome to the FullStack Development Quest portfolio submission for **Tushar Sinha**, FullStack Development Intern at **Aadyam Talent Consultancy (ATC)**.

This repository (`Aadyamtalentconsultancy_TusharSinha`) contains three distinct full-stack projects, organized according to difficulty level, to demonstrate front-end, back-end, database integration, and software design skills.

---

## 🚀 Projects Overview

| Level | Project Name | Tech Stack | Core Concept / Description |
|:---|:---|:---|:---|
| **Level 1 (Easy)** | [Tic-Tac-Toe Game](./1_Easy_Level_Tic_Tac_Toe_Game/) | HTML5, CSS3, JavaScript | Neon-themed interactive 2-player grid game. |
| **Level 2 (Medium)** | [Movie Recommendation Website](./2_Medium_Level_Movie_Recommendation_Website/) | React.js (CDN), CSS3 | Client-side React web page with search, filter, and detail modals. |
| **Level 3 (Hard)** | [Movie Recommendation Website (continued)](./3_Hard_Level_Movie_Recommendation_Website/) | React.js, Node.js, Express.js, MongoDB | Full-stack application supporting catalog browsing, reviews, and a favorites list. |

---

## 🛠️ Project Details & How to Run

### 1. Level 1: Tic-Tac-Toe Game (Easy)
A premium, highly interactive browser game designed with a dark neon sci-fi theme.

*   **Location**: [`1_Easy_Level_Tic_Tac_Toe_Game/`](./1_Easy_Level_Tic_Tac_Toe_Game/)
*   **Key Features**:
    *   2-player gameplay with dynamic status indicators.
    *   Win detection (draws a glowing line across the winning combination).
    *   Draw/tie detection.
    *   Smooth micro-animations (neon pulses, scale transitions) and visual reset button.
*   **How to Run**:
    Simply open the [`src/index.html`](./1_Easy_Level_Tic_Tac_Toe_Game/src/index.html) file in any web browser.

---

### 2. Level 2: Movie Recommendation Website (Medium)
A client-side movie discovery portal built with modular React.js components, loaded via Babel and CDN.

*   **Location**: [`2_Medium_Level_Movie_Recommendation_Website/`](./2_Medium_Level_Movie_Recommendation_Website/)
*   **Key Features**:
    *   Responsive movie grid showcasing titles, genres, and ratings.
    *   Dynamic search filtering as you type.
    *   Interactive detail modal overlay for each movie showing cast, year, and description.
*   **How to Run**:
    Open the [`src/index.html`](./2_Medium_Level_Movie_Recommendation_Website/src/index.html) file in any web browser.

---

### 3. Level 3: Full-Stack Movie Recommendation Website (Hard)
The completion of the movie platform, adding a Node.js + Express.js backend API and database integration.

*   **Location**: [`3_Hard_Level_Movie_Recommendation_Website/`](./3_Hard_Level_Movie_Recommendation_Website/)
*   **Key Features**:
    *   **Backend API**: Express server performing CRUD operations for favorites and reviews.
    *   **Database Integration**: Connects to MongoDB via Mongoose.
    *   **Fail-safe Mode**: Automatically falls back to a JSON file database if MongoDB is not running locally, making it run immediately on any evaluator system.
    *   **Client App**: React app reading from the API, enabling saving favorites and adding reviews.
*   **How to Run**:
    1.  Navigate to the backend: `cd 3_Hard_Level_Movie_Recommendation_Website/backend`
    2.  Install dependencies: `npm install` (or run out-of-the-box as packages are mapped)
    3.  Start server: `node server.js`
    4.  Open the client app at [`3_Hard_Level_Movie_Recommendation_Website/frontend/index.html`](./3_Hard_Level_Movie_Recommendation_Website/frontend/index.html) in your browser.

---

## 🎙️ ATC Zoom Evaluation Guide

For the upcoming ATC evaluation Zoom session, the easiest project to present and define is the **Level 1: Tic-Tac-Toe Game**:
1.  **Visual Interaction**: Share your screen, and demonstrate playing a quick game. The visual neon lights change dynamically as players place marks, and the winning line glows once won, providing immediate visual feedback.
2.  **Code Walkthrough**:
    *   *Grid State Map*: Explain how the $3\times3$ grid is mapped to a simple JavaScript array of size 9.
    *   *Winning Combos*: Show the array of winning combinations (`[0,1,2]`, `[3,4,5]`, etc.) and how the algorithm checks them on every turn.
    *   *DOM Event Listeners*: Discuss how event delegation or standard listeners capture clicks on the grid cells to trigger state changes.

---

## 📄 Submission Verification
All projects are fully completed, tested, and ready for submission via the ATC Task Submission Form.

**Tushar Sinha**
*FullStack Development Intern*
*Aadyam Talent Consultancy*
