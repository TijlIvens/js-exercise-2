let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];
let scoreX = 0;
let scoreO = 0;

const statusDisplay = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const scoreXDisplay = document.getElementById("score-x");
const scoreODisplay = document.getElementById("score-o");
const resetScoreBtn = document.getElementById("reset-score-btn");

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

const init = () => {
  scoreX = parseInt(localStorage.getItem("scoreX")) || 0;
  scoreO = parseInt(localStorage.getItem("scoreO")) || 0;
  scoreXDisplay.innerText = scoreX;
  scoreODisplay.innerText = scoreO;
};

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
    statusDisplay.innerText = `Player ${currentPlayer} Wins!`;
    gameActive = false;
    restartBtn.classList.remove("hidden");
    updateScore(currentPlayer);
    return;
  }

  const roundDraw = !gameState.includes("");
  if (roundDraw) {
    statusDisplay.innerText = "Draw!";
    gameActive = false;
    restartBtn.classList.remove("hidden");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusDisplay.innerText = `Player ${currentPlayer}'s Turn`;
};

const updateScore = (winner) => {
  if (winner === "X") {
    scoreX++;
    localStorage.setItem("scoreX", scoreX);
    scoreXDisplay.innerText = scoreX;
  } else {
    scoreO++;
    localStorage.setItem("scoreO", scoreO);
    scoreODisplay.innerText = scoreO;
  }
};

const restartGame = () => {
  gameActive = true;
  currentPlayer = "X";
  gameState = ["", "", "", "", "", "", "", "", ""];
  statusDisplay.innerText = `Player ${currentPlayer}'s Turn`;
  document.querySelectorAll(".cell").forEach((cell) => {
    cell.innerText = "";
    cell.classList.remove("x");
    cell.classList.remove("o");
  });
  restartBtn.classList.add("hidden");
};

const resetScore = () => {
  scoreX = 0;
  scoreO = 0;
  localStorage.removeItem("scoreX");
  localStorage.removeItem("scoreO");
  scoreXDisplay.innerText = scoreX;
  scoreODisplay.innerText = scoreO;
  restartGame();
};

document
  .querySelectorAll(".cell")
  .forEach((cell) => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
resetScoreBtn.addEventListener("click", resetScore);

init();
