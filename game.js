// Size of the board: 9 rows and 9 columns.
const ROWS = 9;
const COLS = 9;

// How many mines to hide on the board. 10 is the classic number for 9 by 9.
const MINES = 10;

// While we're building the game, set this to true to see where the mines are.
// Set it to false to hide them, as in a real game.
const SHOW_MINES = true;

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
      isMine: false,
      adjacentMines: 0, // how many of the 8 neighbours are mines
      element: cell,
    };
  }
}

placeMines();
countAdjacentMines();

// Testing only: print the board to the browser console.
if (SHOW_MINES) {
  printBoard();
}

// Hides MINES mines on random squares.
function placeMines() {
  let minesPlaced = 0;

  // Keep going until we've placed the right number of mines.
  while (minesPlaced < MINES) {
    // Pick a random row and column.
    // Math.random() gives a number from 0 up to (but not including) 1.
    // Multiplying by ROWS and rounding down gives a whole number from 0 to 8.
    const row = Math.floor(Math.random() * ROWS);
    const col = Math.floor(Math.random() * COLS);

    // If this square already has a mine, skip it and pick again.
    // Otherwise we could end up with fewer than 10 mines.
    if (cells[row][col].isMine) {
      continue;
    }

    cells[row][col].isMine = true;
    minesPlaced++;

    // Testing only: mark the square so we can see the mine.
    if (SHOW_MINES) {
      cells[row][col].element.classList.add("debug-mine");
    }
  }
}

// For every square, counts how many of its neighbours are mines.
function countAdjacentMines() {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      let count = 0;

      // Look at the 3 by 3 block around this square.
      // dr and dc ("change in row" and "change in column") go -1, 0, 1,
      // which means above/left, same, below/right.
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          // Skip the square itself (no change in row or column).
          if (dr === 0 && dc === 0) {
            continue;
          }

          const r = row + dr;
          const c = col + dc;

          // Squares on the edge have fewer neighbours.
          // Skip any position that falls off the board.
          if (r < 0 || r >= ROWS || c < 0 || c >= COLS) {
            continue;
          }

          if (cells[r][c].isMine) {
            count++;
          }
        }
      }

      cells[row][col].adjacentMines = count;
    }
  }
}

// Testing only: prints the board as text in the browser console.
// "*" is a mine, "." is a square with no mines nearby, and a number is the count.
function printBoard() {
  let text = "";

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cell = cells[row][col];

      if (cell.isMine) {
        text += "* ";
      } else if (cell.adjacentMines === 0) {
        text += ". ";
      } else {
        text += cell.adjacentMines + " ";
      }
    }
    text += "\n"; // start a new line after each row
  }

  console.log(text);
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
