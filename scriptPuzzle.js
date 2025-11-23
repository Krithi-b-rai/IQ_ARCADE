// --- Puzzles remain exactly as you had them ---
// Puzzles by category (12 per category)
const puzzles = {
  Riddles: [
    { question: "What has keys but can’t open locks?", answer: "piano" },
    { question: "I speak without a mouth and hear without ears. What am I?", answer: "echo" },
    { question: "What goes up but never comes down?", answer: "age" },
    { question: "I’m tall when I’m young, and short when I’m old. What am I?", answer: "candle" },
    { question: "The more you take, the more you leave behind. What am I?", answer: "footsteps" },
    { question: "What has to be broken before you can use it?", answer: "egg" },
    { question: "I’m not alive, but I can grow. What am I?", answer: "fire" },
    { question: "What runs but never walks?", answer: "water" },
    { question: "What comes down but never goes up?", answer: "rain" },
    { question: "What has hands but can’t clap?", answer: "clock" },
    { question: "What begins with T, ends with T, and has T in it?", answer: "teapot" },
    { question: "What gets wetter the more it dries?", answer: "towel" }
  ],
  Math: [
    { question: "What is 15 + 27?", answer: "42" },
    { question: "What is the square root of 81?", answer: "9" },
    { question: "Solve: 12 * 6", answer: "72" },
    { question: "If you have 3 apples and eat 1, how many left?", answer: "2" },
    { question: "What is 7 × 8?", answer: "56" },
    { question: "What is 100 divided by 4?", answer: "25" },
    { question: "What is 9 squared?", answer: "81" },
    { question: "What is 50% of 200?", answer: "100" },
    { question: "What is 3³?", answer: "27" },
    { question: "What is 45 - 17?", answer: "28" },
    { question: "What is 6 × 9?", answer: "54" },
    { question: "What is 12 + 23?", answer: "35" }
  ],
  History: [
    { question: "Who was the first President of the USA?", answer: "george washington" },
    { question: "In which year did World War II end?", answer: "1945" },
    { question: "Who was known as the Father of India?", answer: "mahatma gandhi" },
    { question: "Which civilization built the pyramids?", answer: "egyptians" },
    { question: "Who discovered America?", answer: "christopher columbus" },
    { question: "Who wrote the Declaration of Independence?", answer: "thomas jefferson" },
    { question: "Who was the first woman to win a Nobel Prize?", answer: "marie curie" },
    { question: "Which empire was ruled by Julius Caesar?", answer: "roman empire" },
    { question: "Who was the first man on the moon?", answer: "neil armstrong" },
    { question: "Where was the Industrial Revolution first started?", answer: "england" },
    { question: "Who painted the Mona Lisa?", answer: "leonardo da vinci" },
    { question: "When did India gain independence?", answer: "1947" }
  ],
  Science: [
    { question: "What planet is known as the Red Planet?", answer: "mars" },
    { question: "What gas do plants release during photosynthesis?", answer: "oxygen" },
    { question: "What is the hardest natural substance on Earth?", answer: "diamond" },
    { question: "How many bones are in the adult human body?", answer: "206" },
    { question: "What is H2O commonly known as?", answer: "water" },
    { question: "What force pulls objects toward Earth?", answer: "gravity" },
    { question: "What is the center of an atom called?", answer: "nucleus" },
    { question: "Which planet has the most moons?", answer: "saturn" },
    { question: "What vitamin is produced when a person is exposed to sunlight?", answer: "vitamin d" },
    { question: "What is the chemical symbol for gold?", answer: "au" },
    { question: "What is the nearest star to Earth?", answer: "sun" },
    { question: "Which gas do humans exhale?", answer: "carbon dioxide" }
  ],
  Sports: [
    { question: "How many players are there in a soccer team?", answer: "11" },
    { question: "Which country hosted the 2016 Summer Olympics?", answer: "brazil" },
    { question: "What sport uses a shuttlecock?", answer: "badminton" },
    { question: "In tennis, what is the term for 0 points?", answer: "love" },
    { question: "What sport does Roger Federer play?", answer: "tennis" },
    { question: "How many holes are there in a full game of golf?", answer: "18" },
    { question: "What is the national sport of Japan?", answer: "sumo wrestling" },
    { question: "In which sport would you perform a slam dunk?", answer: "basketball" },
    { question: "What is the length of an Olympic swimming pool?", answer: "50" },
    { question: "How many innings in a baseball game?", answer: "9" },
    { question: "Which sport uses the term ‘checkmate’?", answer: "chess" },
    { question: "What sport does Lionel Messi play?", answer: "football" }
  ]
};

let selectedCategory = [];
let currentPuzzle = {};
let correctAnswers = 0;
let totalAnswered = 0;
let timeLeft = 90;
let timer;

// 🎵 Sound effects
const correctSound = new Audio("win.wav");
const wrongSound = new Audio("wrong.wav");
const winSound = new Audio("vic.mp3");

// ===================== //
// 🎮 Core Game Logic //
// ===================== //
function selectCategory(cat) {
  selectedCategory = [...puzzles[cat]];
  document.getElementById("categorySelect").style.display = "none";
  document.getElementById("gameArea").style.display = "block";
  correctAnswers = 0;
  totalAnswered = 0;
  timeLeft = 90;
  document.body.className = ""; // reset effects
  document.getElementById("score").innerText = "Solved: 0 / 7";
  startTimer();
  nextPuzzle();
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";
    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame();
    }
  }, 1000);
}

function newPuzzle() {
  if (selectedCategory.length === 0) {
    endGame();
    return;
  }
  const randomIndex = Math.floor(Math.random() * selectedCategory.length);
  currentPuzzle = selectedCategory[randomIndex];
  selectedCategory.splice(randomIndex, 1);

  document.getElementById("puzzle").innerText = currentPuzzle.question;
  document.getElementById("answerInput").value = "";
  document.getElementById("message").innerText = "";
  document.getElementById("answerInput").disabled = false;
}

function checkAnswer() {
  const guess = document.getElementById("answerInput").value.toLowerCase().trim();
  if (!currentPuzzle.question) return;

  totalAnswered++;
  if (guess === currentPuzzle.answer.toLowerCase()) {
    document.getElementById("message").innerText = "✅ Correct!";
    document.getElementById("message").style.color = "#27ae60";
    correctAnswers++;
    correctSound.play();
  } else {
    document.getElementById("message").innerText = "❌ Wrong!";
    document.getElementById("message").style.color = "#e74c3c";
    wrongSound.play();
  }

  document.getElementById("score").innerText = `Solved: ${correctAnswers} / 7`;
}

function nextPuzzle() {
  if (selectedCategory.length === 0) {
    endGame();
  } else {
    newPuzzle();
  }
}

function endGame() {
  clearInterval(timer);
  document.getElementById("answerInput").disabled = true;

  if (correctAnswers >= 7) {
    document.getElementById("puzzle").innerText = "🎉 Congratulations! You escaped!";
    winSound.play();
    triggerVictoryEffects();
  } else {
    document.getElementById("puzzle").innerText = "🚪 You are Trapped!";
    wrongSound.play();
    triggerTrappedEffects();
  }

  document.getElementById("message").innerText = "";
}

function restartGame() {
  clearInterval(timer);
  document.getElementById("gameArea").style.display = "none";
  document.getElementById("categorySelect").style.display = "block";
  document.body.className = "";
}

// ===================== //
// ✨ Visual Effects //
// ===================== //
function triggerVictoryEffects() {
  document.body.classList.add("victory");
  confettiEffect();
}

function triggerTrappedEffects() {
  document.body.classList.add("trapped", "shake");
  setTimeout(() => document.body.classList.remove("shake"), 800);
}

/* 🎊 Confetti animation */
function confettiEffect() {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 70,
      startVelocity: 50,
      origin: { x: Math.random(), y: Math.random() - 0.2 }
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}