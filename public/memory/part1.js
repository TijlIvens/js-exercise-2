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

  shuffledCards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const content = document.createElement("div");
    content.classList.add("content");
    content.innerText = emoji;

    card.appendChild(content);

    card.addEventListener("click", () => flipCard(card));

    gameBoard.appendChild(card);
  });
};

const flipCard = (card) => {
  console.log("Card clicked");
  card.classList.add("flipped");
};

initGame();
