// question-ai-logo
// managemanage
// managemanage
// useruser
// fullfull
// closeclose
// Chat AI
// Hello! Is there any question I can help you with?
// What is the national bird of the United States?
// What can you do?
// Ask AI
// logo
// more
const gridContainer = document.querySelector(".grid-container");
const menu = document.getElementById("menu");
const gameArea = document.getElementById("gameArea");

let cards = [];
let firstCard, secondCard;
let lockBoard = false;
let score = 0;
let timer = 0;
let timerInterval;
let bestTime = localStorage.getItem("bestTime") ? parseInt(localStorage.getItem("bestTime")) : null;

const flipSound = new Audio("assets/pop.mp3");
const winSound = new Audio("assets/vic.mp3");

document.querySelector(".score").textContent = score;
document.querySelector(".timer").textContent = timer;
document.querySelector(".best-time").textContent = bestTime ? bestTime : "--";

// Helper function to capitalize the first letter of a string
function capitalizeFirstLetter(string) {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Start game for chosen category
function startGame(category) {
  menu.style.display = "none";
  gameArea.style.display = "block";
  loadCategory(category);
  shuffleCards();
  generateCards();
  startTimer();
}

// Back to menu
function backToMenu() {
  clearInterval(timerInterval);
  gameArea.style.display = "none";
  menu.style.display = "block";
  resetBoard();
  document.querySelector(".score").textContent = 0;
}

// Load card data by category
function loadCategory(category) {
  switch(category) {
    case "fruits":
      cards = [
        { name: "apple", image: "images/fruits/apple.png" },
        { name: "banana", image: "images/fruits/bananas.png" },
        { name: "cherry", image: "images/fruits/cherries.png" },        
        { name: "grapes", image: "images/fruits/grapes.png" },
        { name: "kiwi", image: "images/fruits/kiwi.png" },
        { name: "lemon", image: "images/fruits/lemon.png" },
        { name: "mango", image: "images/fruits/mango.png" },
        { name: "orange", image: "images/fruits/orange.png" },
        { name: "pineapple", image: "images/fruits/pineapple.png" },
        { name: "strawberry", image: "images/fruits/strawberry.png" },
        { name: "watermelon", image: "images/fruits/watermelon.png" },
        { name: "tomato", image: "images/fruits/tomato.png" }
      ];
      break;
    case "flags":
      cards = [
        { name: "US", image: "images/flags/us.png" },
        { name: "Spain", image: "images/flags/spain.png" },
        { name: "South Korea", image: "images/flags/sk.png" },
        { name: "japan", image: "images/flags/japan.png" },
        { name: "india", image: "images/flags/india.png" }, 
        { name: "germany", image: "images/flags/germany.png" },
        { name: "france", image: "images/flags/france.png" },
        { name: "china", image: "images/flags/china.png" },   
        { name: "canada", image: "images/flags/canada.png" },
        { name: "brazil", image: "images/flags/brazil.png" },
        { name: "australia", image: "images/flags/aus.png" },
        { name: "argentina", image: "images/flags/argen.png" } 
       
        
      ];
      break;
    case "science":
      cards = [
        { name: "Atom", image: "images/science/atom.png" },
        { name: "Brain Science", image: "images/science/brain.png" },
        { name: "C2H6", image: "images/science/ch.png" },
        { name: "DNA", image: "images/science/dna.png" },
        { name: "DNA extractor", image: "images/science/ex.png" },
        { name: "flask", image: "images/science/flask.png" },
        { name: "lab", image: "images/science/lab.png" },
        { name: "Microscope", image: "images/science/log.png" },
        { name: "math", image: "images/science/mah.png" },
        { name: "molecules", image: "images/science/molecule.png" },
        { name: "Radioactive Symbol", image: "images/science/nuclear.png" },
        { name: "Test tubes", image: "images/science/tube.png" }
      ];
      break;
    case "programming":
      cards = [
        { name: "Java", image: "images/programming/java.png" },
        { name: "Python", image: "images/programming/python.png" },
        { name: "Html5", image: "images/programming/html.png" },
        { name: "CSS3", image: "images/programming/css.png" },
        { name: "Github", image: "images/programming/gi.png" },
        { name: "my sql", image: "images/programming/ms.png" },
        { name: "Javascript", image: "images/programming/js.png" },
        { name: "typescript", image: "images/programming/ts.png" },
        { name: "php", image: "images/programming/php.png" },
        { name: "C++", image: "images/programming/c++.png" },
        { name: "Swift", image: "images/programming/swi.png" },
        { name: "Ruby", image: "images/programming/ruby.png" },
      ];
      break;
  }
  cards = [...cards, ...cards]; // duplicate for pairs
}

// Shuffle cards
function shuffleCards() {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
}

// Generate cards
function generateCards() {
  gridContainer.innerHTML = "";
  for (let card of cards) {
    const cardElement = document.createElement("div");
    cardElement.classList.add("card");
    cardElement.setAttribute("data-name", card.name);
    cardElement.innerHTML = `
      <div class="front">
        <img class="front-image" src="${card.image}" alt="${card.name}" />
        <h3 class="card-name">${capitalizeFirstLetter(card.name)}</h3>
      </div>
      <div class="back"></div>
    `;
    gridContainer.appendChild(cardElement);
    cardElement.addEventListener("click", flipCard);
  }
}

// Flip logic
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flipped");
  flipSound.currentTime = 0;
  flipSound.play();

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;
  checkForMatch();
}

// Check for match
function checkForMatch() {
  const isMatch = firstCard.dataset.name === secondCard.dataset.name;
  isMatch ? disableCards() : unflipCards();
}

// If matched
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  score++;
  document.querySelector(".score").textContent = score;

  if (score === cards.length / 2) {
    clearInterval(timerInterval);
    winSound.play();
    if (!bestTime || timer < bestTime) {
      bestTime = timer;
      localStorage.setItem("bestTime", bestTime);
      alert(`🎉 New Best Time: ${bestTime}s!`);
    } else {
      alert(`🎉 You Win! Time: ${timer}s`);
    }
  }
  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

function restart() {
  shuffleCards();
  score = 0;
  document.querySelector(".score").textContent = score;
  generateCards();
  resetBoard();
  resetTimer();
}

function startTimer() {
  timer = 0;
  timerInterval = setInterval(() => {
    timer++;
    document.querySelector(".timer").textContent = timer;
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  startTimer();
}