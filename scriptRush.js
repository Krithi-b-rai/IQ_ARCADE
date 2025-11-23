const questions = [
  { code: `console.log(5 + 3);`, answer: "8" },
  { code: `console.log("Hello".toUpperCase());`, answer: "HELLO" },
  { code: `let x = 4; let y = 2; console.log(x * y);`, answer: "8" },
  { code: `console.log(typeof []);`, answer: "object" },
  { code: `console.log(10 % 3);`, answer: "1" },
  { code: `console.log("2" + 2);`, answer: "22" },
  { code: `let a = [1,2,3]; console.log(a.length);`, answer: "3" },
  { code: `console.log(true && false);`, answer: "false" },
  { code: `console.log(2 ** 3);`, answer: "8" },
  { code: `console.log("A" === "a");`, answer: "false" }
];

let currentIndex = 0;
let score = 0;
let timer = 30;
let timerInterval;

function startGame() {
  document.getElementById("logo-screen").style.display = "none";
  document.getElementById("game-box").style.display = "block";
  score = 0;
  currentIndex = 0;
  timer = 30;
  updateScore();
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  if (currentIndex >= questions.length) {
    endGame();
    return;
  }
  let q = questions[currentIndex];
  document.getElementById("code-snippet").textContent = q.code;
  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
}

function checkAnswer() {
  let userAns = document.getElementById("answer").value.trim();
  let correctAns = questions[currentIndex].answer.trim();

  if (userAns === correctAns) {
    document.getElementById("result").style.color = "green";
    document.getElementById("result").textContent = "✅ Correct!";
    score += 1;
    createSparkles("gold");
  } else {
    document.getElementById("result").style.color = "red";
    document.getElementById("result").textContent = "❌ Wrong! Correct: " + correctAns;
    createSparkles("red");
  }

  updateScore();
  currentIndex++;
  setTimeout(loadQuestion, 1000);
}

function updateScore() {
  document.getElementById("score").textContent = "Score: " + score;
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer--;
    document.getElementById("timer").textContent = "⏳ Time Left: " + timer + "s";
    if (timer <= 0) {
      clearInterval(timerInterval);
      createSparkles("red");
      endGame();
    }
  }, 1000);
}

function endGame() {
  document.getElementById("game-box").innerHTML = `
    <h2>Game Over 🎉</h2>
    <p>Your Final Score: ${score}</p>
    <button onclick="location.reload()">Play Again</button>
  `;
}

// Sparkle effect (3 seconds visual; removed after 3.5s)
function createSparkles(color) {
  const gameBox = document.getElementById("game-box");
  for (let i = 0; i < 20; i++) {
    const sparkle = document.createElement("span");
    sparkle.classList.add("sparkle");
    sparkle.style.background = color;
    sparkle.style.left = (30 + Math.random() * 40) + "%";
    sparkle.style.top = (30 + Math.random() * 40) + "%";
    sparkle.style.boxShadow = `0 0 15px ${color}, 0 0 30px ${color}`;
    sparkle.style.animationDelay = (Math.random() * 0.5) + "s";
    gameBox.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3500);
  }
}