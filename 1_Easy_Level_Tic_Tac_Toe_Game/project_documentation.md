# Project Documentation: Tic-Tac-Toe Game

## 1. Project Overview
The Tic-Tac-Toe Game is an interactive client-side browser game designed for two players. It showcases fundamental front-end skills including DOM manipulation, event-driven programming, grid-based interface styling, and game logic state management.

## 2. Objectives
- **Dynamic Board State**: Create a responsive $3\times3$ grid where players can alternate turns placing 'X' and 'O' marks.
- **Rules Verification**: Check after each turn for winning rows, columns, or diagonals, as well as match draw states.
- **Rich User Experience**: Deliver smooth visuals, highlighting winning combinations with glowing animations, and providing turn markers.

## 3. Structural Design
The project is built as a single-page web application:
- `src/index.html`: Contains semantic HTML structure, styling variables for layout, and the game loop script.
- `README.md`: Basic running instructions.
- `requirements.txt`: Environment checklist.

## 4. Game Logic & State Management
- **Board Map**: A flat array `["", "", "", "", "", "", "", "", ""]` of size 9 tracks empty and occupied states.
- **Winning Combinations Matrix**:
  - Rows: `[0, 1, 2]`, `[3, 4, 5]`, `[6, 7, 8]`
  - Columns: `[0, 3, 6]`, `[1, 4, 7]`, `[2, 5, 8]`
  - Diagonals: `[0, 4, 8]`, `[2, 4, 6]`
- **Win Detection**: On every click, the board state is scanned against the winning combinations matrix. If a match is found:
  - Game loops freeze (`gameActive = false`).
  - Active winning cells receive a specific `.winning-cell` class triggering a green keyframe glow animation.
  - The status banner displays the winning message.

## 5. UI Customization
- **Theme**: Sci-fi dark cyber theme using deep slate values.
- **Highlights**: Cyan (`#38bdf8`) with glow shadows represents Player X, and Magenta/Hot Pink (`#f43f5e`) represents Player O.
