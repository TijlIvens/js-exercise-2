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

  shuffledCards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji; // Store emoji for checking match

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
      checkMatch();
    }
  }
};

const checkMatch = () => {
  console.log("Checking match...");
  // Just logging for now, will implement match logic in next part
  setTimeout(() => {
    flippedCards = [];
  }, 1000);
};

initGame();
