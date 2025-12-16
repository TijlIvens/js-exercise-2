let timeLeft = 25 * 60;
let timerInterval = null;
let isWorkMode = true;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const workModeBtn = document.getElementById("work-mode-btn");
const breakModeBtn = document.getElementById("break-mode-btn");
const modeDisplay = document.getElementById("mode-display");
const setTimeBtn = document.getElementById("set-time-btn");
const customTimeInput = document.getElementById("custom-time");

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
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      // Play notification sound
      const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
      );
      audio.play();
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

const switchMode = (mode) => {
  if ((mode === "work" && isWorkMode) || (mode === "break" && !isWorkMode))
    return;

  isWorkMode = mode === "work";
  if (isWorkMode) {
    workModeBtn.classList.add("active");
    breakModeBtn.classList.remove("active");
    document.body.classList.remove("break-mode");
    modeDisplay.innerText = "Work Time";
    timeLeft = 25 * 60;
  } else {
    breakModeBtn.classList.add("active");
    workModeBtn.classList.remove("active");
    document.body.classList.add("break-mode");
    modeDisplay.innerText = "Break Time";
    timeLeft = 5 * 60;
  }
  pauseTimer();
  updateTimerDisplay();
};

const setCustomTime = () => {
  const minutes = parseInt(customTimeInput.value);
  if (minutes > 0 && minutes <= 60) {
    pauseTimer();
    timeLeft = minutes * 60;
    updateTimerDisplay();
    customTimeInput.value = "";
  } else {
    alert("Please enter a valid time between 1 and 60 minutes.");
  }
};

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
workModeBtn.addEventListener("click", () => switchMode("work"));
breakModeBtn.addEventListener("click", () => switchMode("break"));
setTimeBtn.addEventListener("click", setCustomTime);

updateTimerDisplay();
