const questions = [
  {
    question: "What does DOM stand for?",
    answers: [
      "Document Object Model",
      "Display Object Management",
      "Digital Ordinance Model",
      "Desktop Oriented Mode",
    ],
    correct: 0,
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    answers: ["var", "let", "const", "All of the above"],
    correct: 3,
  },
  {
    question: "What is the output of 2 + '2' in JavaScript?",
    answers: ["4", "22", "NaN", "Error"],
    correct: 1,
  },
  {
    question: "Which method removes the last element from an array?",
    answers: ["push()", "pop()", "shift()", "unshift()"],
    correct: 1,
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    answers: [
      "msg('Hello World')",
      "msgBox('Hello World')",
      "alertBox('Hello World')",
      "alert('Hello World')",
    ],
    correct: 3,
  },
];

let currentQuestionIndex = 0;
let score = 0;

const nextBtn = document.getElementById("next-btn");
const nextBtnContainer = document.getElementById("next-btn-container");
const quizContainer = document.getElementById("quiz-container");
const scoreContainer = document.getElementById("score-container");
const finalScoreElement = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");
const highScoreElement = document.getElementById("high-score");

const loadHighScore = () => {
  const highScore = localStorage.getItem("quizHighScore") || 0;
  highScoreElement.innerText = highScore;
};

const showQuestion = () => {
  const questionElement = document.getElementById("question-text");
  const answersContainer = document.getElementById("answers-container");
  const feedback = document.getElementById("feedback");

  answersContainer.innerHTML = "";
  feedback.classList.add("hidden");
  nextBtnContainer.classList.add("hidden");

  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerText = answer;
    button.addEventListener("click", () => selectAnswer(index, button));
    answersContainer.appendChild(button);
  });
};

const selectAnswer = (index, button) => {
  const currentQuestion = questions[currentQuestionIndex];
  const feedback = document.getElementById("feedback");

  const buttons = document.querySelectorAll("#answers-container button");
  buttons.forEach((btn) => (btn.disabled = true));

  if (index === currentQuestion.correct) {
    button.classList.add("correct");
    score++;
    feedback.innerText = "Correct!";
    feedback.style.color = "green";
  } else {
    button.classList.add("incorrect");
    buttons[currentQuestion.correct].classList.add("correct");
    feedback.innerText = "Incorrect!";
    feedback.style.color = "red";
  }
  feedback.classList.remove("hidden");
  nextBtnContainer.classList.remove("hidden");
};

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

const showScore = () => {
  quizContainer.classList.add("hidden");
  nextBtnContainer.classList.add("hidden");
  document.getElementById("feedback").classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  finalScoreElement.innerText = `${score} / ${questions.length}`;

  const currentHighScore = localStorage.getItem("quizHighScore") || 0;
  if (score > currentHighScore) {
    localStorage.setItem("quizHighScore", score);
    loadHighScore();
  }
};

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  showQuestion();
});

loadHighScore();
showQuestion();
