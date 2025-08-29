const cells = document.querySelectorAll("[data-cell]");
const statusMessage = document.getElementById("statusMessage");
const restartButton = document.getElementById("restartButton");

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function handleClick(e) {
  const cell = e.target;
  if (cell.textContent !== "" || !gameActive) return;

  cell.textContent = currentPlayer;
  cell.style.color = currentPlayer === "X" ? "#6a11cb" : "#2575fc";

  if (checkWin(currentPlayer)) {
    statusMessage.textContent = `${currentPlayer} Wins! 🎉`;
    highlightWinningCells(currentPlayer);
    gameActive = false;
  } else if (isDraw()) {
    statusMessage.textContent = "It's a Draw! 🤝";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusMessage.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function checkWin(player) {
  return winningCombinations.some(combination => {
    return combination.every(index => cells[index].textContent === player);
  });
}

function highlightWinningCells(player) {
  winningCombinations.forEach(combination => {
    if (combination.every(index => cells[index].textContent === player)) {
      combination.forEach(index => cells[index].classList.add("winner"));
    }
  });
}

function isDraw() {
  return [...cells].every(cell => cell.textContent !== "");
}

function restartGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
  currentPlayer = "X";
  gameActive = true;
  statusMessage.textContent = `Player ${currentPlayer}'s Turn`;
}

// Event Listeners
cells.forEach(cell => cell.addEventListener("click", handleClick));
restartButton.addEventListener("click", restartGame);

// Initialize game
statusMessage.textContent = `Player ${currentPlayer}'s Turn`;
