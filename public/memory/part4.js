const emojis = [
  "🍎",
  "🍎",
  "🍌",
  "🍌",
  "🍇",
  "🍇",
  "🍓",
  "🍓",
  "🍒",
  "🍒",
  "🥥",
  "🥥",
  "🥑",
  "🥑",
  "🥕",
  "🥕",
];
let shuffledCards = [];
let flippedCards = [];
let moves = 0;

const movesElement = document.getElementById("moves");
const restartBtn = document.getElementById("restart-btn");

const shuffle = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const initGame = () => {
  shuffledCards = shuffle([...emojis]);
  const gameBoard = document.getElementById("game-board");
  gameBoard.innerHTML = "";
  flippedCards = [];
  moves = 0;
  movesElement.innerText = moves;

  shuffledCards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;

    const content = document.createElement("div");
    content.classList.add("content");
    content.innerText = emoji;

    card.appendChild(content);

    card.addEventListener("click", () => flipCard(card));

    gameBoard.appendChild(card);
  });
};

const flipCard = (card) => {
  if (
    flippedCards.length < 2 &&
    !card.classList.contains("flipped") &&
    !card.classList.contains("matched")
  ) {
    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      movesElement.innerText = moves;
      checkMatch();
    }
  }
};

const checkMatch = () => {
  const [card1, card2] = flippedCards;
  const emoji1 = card1.dataset.emoji;
  const emoji2 = card2.dataset.emoji;

  if (emoji1 === emoji2) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    flippedCards = [];

    if (document.querySelectorAll(".matched").length === emojis.length) {
      setTimeout(() => alert(`You won in ${moves} moves!`), 500);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
    }, 1000);
  }
};

restartBtn.addEventListener("click", initGame);

initGame();
