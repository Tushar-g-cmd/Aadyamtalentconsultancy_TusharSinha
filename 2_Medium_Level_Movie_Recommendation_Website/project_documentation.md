# Project Documentation: Movie Recommendation Website

## 1. Project Overview
The Movie Recommendation Website is a client-side web application built using **React.js**. It enables users to browse a catalogue of movies, filter by genre, search by title or director in real-time, and view details inside an overlay modal.

## 2. Objectives
- **Component Decomposition**: Design a modular React structure with reusable UI blocks.
- **State Management**: Use React Hooks (`useState`) to handle search parameters, active category filters, and modal overlay visibility.
- **Seamless Responsiveness**: Create a dynamic movie grid that scales across devices using CSS Grid and flex layouts.

## 3. Structural Design
The project is built as a single-page React application loaded via CDN:
- `src/index.html`: Contains React, ReactDOM, and Babel compilers loading state controllers, rendering the UI cards, and applying variables.
- `README.md`: Basic instructions.
- `requirements.txt`: Standard environment configuration.

## 4. UI Architecture & Components
- **App**: Main layout state holder. Manages:
  - `searchTerm`: Text string for searches.
  - `selectedGenre`: Filters active catalog views.
  - `activeModalMovie`: Object mapping the clicked movie details.
- **MoviePoster**: Helper component generating customized CSS gradients and lock-up SVGs to act as minimalist poster images.
- **MovieModal**: Detailed modal overlay rendered conditionally when `activeModalMovie` is defined.

## 5. Filtering and Logic
The filter pipeline runs on render:
1. Filters array by title/director checking matching strings (`toLowerCase().includes()`).
2. Filters by genre comparing target metadata.
3. Renders the remaining movies or handles empty results gracefully.
