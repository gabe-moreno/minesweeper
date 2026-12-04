// Size of the board: 9 rows and 9 columns.
const ROWS = 9;
const COLS = 9;

// Find the empty board container in index.html.
const board = document.getElementById("board");

// "cells" keeps track of what each square knows about itself.
// cells[row][col] holds one object per square.
// For now each square only remembers whether it has been opened.
// Later we'll add more, such as isMine, isFlagged and how many mines are nearby.
const cells = [];

// Create one <div> for every cell and add it to the board.
for (let row = 0; row < ROWS; row++) {
  cells[row] = [];

  for (let col = 0; col < COLS; col++) {
    const cell = document.createElement("div");
    cell.className = "cell";

    // Remember where this cell is. We'll need this later for game logic.
    cell.dataset.row = row;
    cell.dataset.col = col;

    // When this square is clicked, open it.
    cell.addEventListener("click", function () {
      openCell(row, col);
    });

    board.appendChild(cell);

    // Store this square's state and a link to its <div> on the page.
    cells[row][col] = {
      isOpen: false,
      element: cell,
    };
  }
}

// Opens the square at the given row and column.
function openCell(row, col) {
  const cell = cells[row][col];

  // If it's already open, there's nothing to do.
  if (cell.isOpen) {
    return;
  }

  cell.isOpen = true;
  cell.element.classList.add("open");
}
