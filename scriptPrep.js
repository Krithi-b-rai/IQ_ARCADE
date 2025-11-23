const questions = [
  { q: "C: What is the size of int on most 32-bit systems?", answer: "4 bytes" },
  { q: "C++: Which feature allows same function name with different implementations?", answer: "function overloading" },
  { q: "Python: Which keyword is used to define a function?", answer: "def" },
  { q: "Java: Which keyword is used for inheritance?", answer: "extends" },
  { q: "JavaScript: What does NaN stand for?", answer: "not a number" },
  { q: "HTML: Which tag is used to insert an image?", answer: "<img>" },
  { q: "CSS: Which property changes the background color?", answer: "background-color" },
  { q: "C: What symbol is used to end a statement?", answer: ";" },
  { q: "Python: What data type is returned by input()?", answer: "string" },
  { q: "Java: What is the default value of int variables?", answer: "0" }
];

let currentIndex = 0;
let score = 0;
let timer = 30;
let questionTimer;

function startGame() {
  document.getElementById("logo-screen").style.display = "none";
  document.getElementById("game-box").style.display = "block";
  score = 0;
  currentIndex = 0;
  updateScore();
  loadQuestion();
}

function loadQuestion() {
  if (currentIndex >= questions.length) {
    endGame();
    return;
  }
  let q = questions[currentIndex];
  document.getElementById("question").textContent = q.q;
  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
  startQuestionTimer();
}

function checkAnswer() {
  clearInterval(questionTimer);
  let userAns = document.getElementById("answer").value.trim().toLowerCase();
  let correctAns = questions[currentIndex].answer.trim().toLowerCase();

  if (userAns === correctAns) {
    document.getElementById("result").style.color = "green";
    document.getElementById("result").textContent = "✅ Correct!";
    score += 1;
    createSparkles("gold");
  } else {
    document.getElementById("result").style.color = "red";
    document.getElementById("result").textContent = "❌ Wrong! Correct: " + questions[currentIndex].answer;
    createSparkles("red");
  }

  updateScore();
  currentIndex++;
  setTimeout(loadQuestion, 1500);
}

function startQuestionTimer() {
  timer = 30;
  document.getElementById("timer").textContent = "⏳ Time Left: " + timer + "s";
  clearInterval(questionTimer);
  questionTimer = setInterval(() => {
    timer--;
    document.getElementById("timer").textContent = "⏳ Time Left: " + timer + "s";
    if (timer <= 0) {
      clearInterval(questionTimer);
      document.getElementById("result").style.color = "red";
      document.getElementById("result").textContent = "⏰ Time up! Correct: " + questions[currentIndex].answer;
      createSparkles("red");
      currentIndex++;
      setTimeout(loadQuestion, 1500);
    }
  }, 1000);
}

function updateScore() {
  document.getElementById("score").textContent = "Score: " + score;
}

function endGame() {
  document.getElementById("game-box").innerHTML = `
    <h2>Game Over 🎉</h2>
    <p>Your Final Score: ${score}/${questions.length}</p>
    <button onclick="location.reload()">Play Again</button>
  `;
}

// Sparkle effect (3 seconds)
function createSparkles(color) {
  const gameBox = document.getElementById("game-box");
  for (let i = 0; i < 20; i++) {
    const sparkle = document.createElement("span");
    sparkle.classList.add("sparkle");
    sparkle.style.background = color;
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";
    sparkle.style.boxShadow = `0 0 15px ${color}, 0 0 30px ${color}`;
    gameBox.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3500); // lasts 3.5s
  }
}