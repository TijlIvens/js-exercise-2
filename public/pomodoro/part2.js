let timeLeft = 25 * 60;
let timerInterval = null;
let isWorkMode = true;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const updateTimerDisplay = () => {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  timerDisplay.innerText = `${minutes}:${seconds}`;
};

const startTimer = () => {
  if (timerInterval) return;

  startBtn.classList.add("hidden");
  pauseBtn.classList.remove("hidden");

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft === 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Time's up!");
      resetTimer();
    }
  }, 1000);
};

const pauseTimer = () => {
  clearInterval(timerInterval);
  timerInterval = null;
  startBtn.classList.remove("hidden");
  pauseBtn.classList.add("hidden");
};

const resetTimer = () => {
  pauseTimer();
  timeLeft = isWorkMode ? 25 * 60 : 5 * 60;
  updateTimerDisplay();
};

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateTimerDisplay();
