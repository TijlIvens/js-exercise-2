let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const handleCellClick = (clickedCellEvent) => {
  const clickedCell = clickedCellEvent.target;
  const clickedCellIndex = parseInt(clickedCell.getAttribute("data-index"));

  if (gameState[clickedCellIndex] !== "" || !gameActive) {
    return;
  }

  gameState[clickedCellIndex] = currentPlayer;
  clickedCell.innerText = currentPlayer;
  clickedCell.classList.add(currentPlayer.toLowerCase());

  checkResult();
};

const checkResult = () => {
  const roundWon = winningConditions.reduce((roundWon, condition) => {
    const a = gameState[condition[0]];
    const b = gameState[condition[1]];
    const c = gameState[condition[2]];
    if (a === "" || b === "" || c === "") {
      return roundWon;
    }
    if (a === b && b === c) {
      return true;
    }
  }, false);

  if (roundWon) {
    document.getElementById(
      "status"
    ).innerText = `Player ${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  document.getElementById(
    "status"
  ).innerText = `Player ${currentPlayer}'s Turn`;
};

document
  .querySelectorAll(".cell")
  .forEach((cell) => cell.addEventListener("click", handleCellClick));
