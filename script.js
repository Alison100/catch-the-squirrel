// ==== Simple Click Game (minimal JS) ====
// You can safely edit colors/sizes in CSS without touching this file.

const arena = document.getElementById("arena");
const orb = document.getElementById("orb");

const scoreEl = document.getElementById("score");
const timeEl  = document.getElementById("time");
const bestEl  = document.getElementById("best");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

let score = 0;
let timeLeft = 20;
let timerId = null;
let running = false;

// Load best score from browser storage (optional but nice)
const BEST_KEY = "click_orb_best";
let best = Number(localStorage.getItem(BEST_KEY) || 0);
bestEl.textContent = best;

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function placeOrbRandomly() {
  // Arena size
  const rect = arena.getBoundingClientRect();

  // Orb size (from its rendered size)
  const orbRect = orb.getBoundingClientRect();
  const w = orbRect.width;
  const h = orbRect.height;

  // Keep it fully inside the arena
  const x = randomBetween(Math.ceil(w / 2), Math.floor(rect.width - w / 2));
  const y = randomBetween(Math.ceil(h / 2), Math.floor(rect.height - h / 2));

  orb.style.left = x + "px";
  orb.style.top  = y + "px";
}

function updateUI() {
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  bestEl.textContent = best;
}

function tick() {
  timeLeft -= 1;
  updateUI();

  if (timeLeft <= 0) {
    endGame();
  }
}

function startGame() {
  if (running) return;
  running = true;

  // Reset just the timer (score stays unless you hit Reset)
  timeLeft = 20;
  updateUI();
  placeOrbRandomly();

  timerId = setInterval(tick, 1000);
  startBtn.textContent = "Running…";
  startBtn.disabled = true;
}

function endGame() {
  running = false;
  clearInterval(timerId);
  timerId = null;

  // Save best score
  if (score > best) {
    best = score;
    localStorage.setItem(BEST_KEY, String(best));
  }

  startBtn.textContent = "Start";
  startBtn.disabled = false;
  updateUI();
}

function resetGame() {
  score = 0;
  timeLeft = 20;
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  running = false;
  startBtn.textContent = "Start";
  startBtn.disabled = false;
  placeOrbRandomly();
  updateUI();
}

// Click target
orb.addEventListener("click", () => {
  if (!running) return; // no score unless game started
  score += 1;
  updateUI();
  placeOrbRandomly();
});

// Buttons
startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);

// Initial placement
window.addEventListener("load", () => {
  placeOrbRandomly();
  updateUI();
});
window.addEventListener("resize", placeOrbRandomly);
