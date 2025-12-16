let timeLeft = 25 * 60;
let timerInterval = null;
let isWorkMode = true;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");

const updateTimerDisplay = () => {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;

  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  timerDisplay.innerText = `${minutes}:${seconds}`;
};

const startTimer = () => {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft === 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Time's up!");
    }
  }, 1000);
};

startBtn.addEventListener("click", startTimer);

updateTimerDisplay();
