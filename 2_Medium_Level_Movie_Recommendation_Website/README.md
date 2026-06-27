# Level 2 (Medium) Project: Movie Recommendation Website

A client-side movie discovery portal built with **React.js**. It enables users to browse movies, filter by genre, search by title or director in real-time, and view expanded details inside an interactive modal.

---

## 📁 Directory Structure
-   [`src/index.html`](./src/index.html): Main React client application.
-   [`project_documentation.md`](./project_documentation.md): React state, components, and rendering guidelines.
-   [`requirements.txt`](./requirements.txt): Environment configuration documenting CDN dependencies.

---

## ✨ Features & Component Design

The application is decomposed into modular React functional components compiling inside the browser using Babel:

### 1. State Management
Relying on React hooks, the app tracks and binds the following:
*   `searchTerm`: Binds to the search input.
*   `selectedGenre`: Active filter badge (e.g. All, Sci-Fi, Action, Drama).
*   `activeModalMovie`: Tracks which movie has been clicked to open the detailed modal.

### 2. Search & Filtering Pipeline
As the user types or clicks badges, the movie list is filtered on-the-fly:
```javascript
const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          movie.director.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
});
```
This is fully reactive and updates the card grid instantly without reloading the page.

### 3. MoviePoster Component
A reusable sub-component that displays movie info. Instead of broken image links, it dynamically renders a unique CSS gradient and a customized SVG movie roll icon based on props.

### 4. Interactive Detail Modal
Clicking any movie card updates the state `activeModalMovie`. If defined, a modal overlay fades in containing:
-   Expanded details: Director name, cast members, runtime duration, and release year.
-   Full plot synopsis.
-   Close button resetting state back to `null` to exit.

---

## 🚀 How to Run
Simply open the [`src/index.html`](./src/index.html) file directly in any modern web browser. No compilation steps, Node environment, or dev servers are required.

---

## 🎙️ ATC Zoom Session Talking Points
-   **React Component Model**: Explain how React splits the UI into reusable components (`App`, `MoviePoster`) using state and props.
-   **Client-Side Compiling**: Mention how loading Babel standalone compiles JSX syntax directly inside the browser, allowing immediate testing without complex web bundling tools.
-   **Conditional Rendering**: Explain how the modal overlay uses conditional rendering `activeModalMovie && <Modal />` to only load markup when a card is selected.
