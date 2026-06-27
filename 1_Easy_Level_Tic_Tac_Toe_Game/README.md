# Level 1 (Easy) Project: Tic-Tac-Toe Game

An interactive, responsive single-page browser game built with HTML5, CSS3, and ES6 JavaScript. It features a modern neon cyber grid design, dynamic turn indicators, win/draw detection, and board reset utilities.

---

## 📁 Directory Structure
-   [`src/index.html`](./src/index.html): Main HTML/CSS/JS application code.
-   [`project_documentation.md`](./project_documentation.md): Detailed algorithm explanations, winning combinations matrix, and UI design systems.
-   [`requirements.txt`](./requirements.txt): Environment configuration.

---

## ✨ Features & Implementation Details

### 1. Board Layout and State Mapping
The $3\times3$ grid is mapped to a single-dimensional JavaScript array of size 9:
```
[ 0, 1, 2,
  3, 4, 5,
  6, 7, 8 ]
```
Each cell in `src/index.html` has a `data-index` attribute representing its position in the array. Clicking on a cell captures this index to update the game state.

### 2. Turn-Swapping and Click Handlers
-   Tracks `currentPlayer` state (defaults to `X`).
-   When a cell is clicked, the script validates if the cell is empty and the game is active.
-   Appends the correct symbol ('X' or 'O') to the cell's inner content.
-   Appends specific CSS classes (`.x` or `.o`) to apply Player-specific neon color highlights.
-   Swaps turn: `currentPlayer = currentPlayer === "X" ? "O" : "X"`.

### 3. Win/Tie Detection Algorithm
On every turn, the script scans the grid array against a set of **8 winning conditions**:
*   Rows: `[0,1,2]`, `[3,4,5]`, `[6,7,8]`
*   Columns: `[0,3,6]`, `[1,4,7]`, `[2,5,8]`
*   Diagonals: `[0,4,8]`, `[2,4,6]`

If a match is found:
-   The winning row/column/diagonal cells are highlighted with a glowing green pulse animation.
-   The status banner displays the winning message and turn indicator is hidden.
-   If the board has no empty spots and no winner has been declared, a **Draw** status is triggered.

### 4. Styled Reset Utility
A reset button clears the board array, resets the starting player back to `X`, and removes all CSS classes from cells, resetting all visuals instantly.

---

## 🚀 How to Run
Open the [`src/index.html`](./src/index.html) file directly in any modern web browser.
1.  **Double-click** the file in Windows Explorer.
2.  Or **drag-and-drop** the file directly into Chrome, Edge, Safari, or Firefox.

---

## 🎙️ ATC Zoom Session Talking Points
-   **DOM Optimization**: Show how we use lightweight event listeners attached to each grid cell for clean event handling.
-   **CSS Variables**: Point out the use of CSS variables (e.g. `--x-color`, `--o-color`) to maintain consistent neon sizing and glow properties.
-   **Algorithmic Lookups**: Explain that checking 8 array patterns is highly efficient ($O(1)$ complexity) compared to nested search loops.
