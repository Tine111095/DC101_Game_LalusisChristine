const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timeDisplay = document.getElementById("time");
const restartBtn = document.getElementById("restart");
const winMessage = document.getElementById("winMessage");

// Emoji pairs
const icons = ["🐶", "🐱", "🐰", "🦊", "🐻", "🐼", "🐸", "🐵"];

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let timer = 0;
let timerInterval = null;
let gameStarted = false;

// Initialize game
function initGame() {
    gameBoard.innerHTML = "";
    winMessage.style.display = "none";

    cards = [...icons, ...icons];
    shuffle(cards);

    moves = 0;
    timer = 0;
    matchedPairs = 0;
    gameStarted = false;
    clearInterval(timerInterval);

    movesDisplay.textContent = moves;
    timeDisplay.textContent = timer;

    cards.forEach(icon => {
        const card = createCard(icon);
        gameBoard.appendChild(card);
    });
}

// Shuffle cards
function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

// Create card
function createCard(icon) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.icon = icon;

    const inner = document.createElement("div");
    inner.classList.add("card-inner");

    const front = document.createElement("div");
    front.classList.add("card-face", "card-front");
    front.textContent = "💗";

    const back = document.createElement("div");
    back.classList.add("card-face", "card-back");
    back.textContent = icon;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    card.addEventListener("click", () => flipCard(card));
    return card;
}

// Flip card
function flipCard(card) {
    if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }

    card.classList.add("flip");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    lockBoard = true;

    moves++;
    movesDisplay.textContent = moves;

    checkMatch();
}

// Check match
function checkMatch() {
    const isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

    isMatch ? lockMatch() : unflipCards();
}

// Lock matched cards
function lockMatch() {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    matchedPairs++;
    resetTurn();

    if (matchedPairs === icons.length) endGame();
}

// Unflip if not match
function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");
        resetTurn();
    }, 800);
}

// Reset turn
function resetTurn() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        timeDisplay.textContent = timer;
    }, 1000);
}

// Win condition
function endGame() {
    clearInterval(timerInterval);
    winMessage.style.display = "block";
}

// Restart
restartBtn.addEventListener("click", initGame);

// Start game
initGame();
