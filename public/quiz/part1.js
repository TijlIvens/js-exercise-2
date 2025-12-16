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

const showQuestion = () => {
  const questionElement = document.getElementById("question-text");
  const answersContainer = document.getElementById("answers-container");

  answersContainer.innerHTML = "";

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
  console.log("Selected answer:", index);
};

showQuestion();
