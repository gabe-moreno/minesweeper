// Size of the board: 9 rows and 9 columns.
const ROWS = 9;
const COLS = 9;

// Find the empty board container in index.html.
const board = document.getElementById("board");

// Create one <div> for every cell and add it to the board.
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    const cell = document.createElement("div");
    cell.className = "cell";

    // Remember where this cell is. We'll need this later for game logic.
    cell.dataset.row = row;
    cell.dataset.col = col;

    board.appendChild(cell);
  }
}
