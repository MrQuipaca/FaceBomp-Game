/* ===============================
   FaceBomp Game Script
   =============================== */

// Select all necessary elements
const holes = document.querySelectorAll('.hole');
const startBtn = document.getElementById('start-btn');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const finalMessage = document.getElementById('final-message');
const bompSound = document.getElementById('bomp-sound');


// Game state variables
let lastHole;        // Stores the last hole used, to avoid repetition
let timeUp = false;  // Controls when the game ends
let score = 0;       // Player's score
let timeLeft = 30;   // 30-second countdown
let timerInterval;   // Interval reference for countdown timer
let popupTimeout;    // Reference for controlling pop-up timing

/* ===============================
   Utility Functions
   =============================== */

/**
 * Randomly select a hole (avoiding the same one twice in a row)
 */
function randomHole(holes) {
    const index = Math.floor(Math.random() * holes.length);
    const selectedHole = holes[index];
    if (selectedHole === lastHole) {
        // Prevent the same hole from being chosen twice consecutively
        return randomHole(holes);
    }
    lastHole = selectedHole;
    return selectedHole;
}

/**
 * Random time duration between 600ms and 1200ms
 */
function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

/**
 * Function that makes an image appear and disappear
 */
function popupFace() {
    const time = randomTime(600, 1200); // Random display time
    const hole = randomHole(holes);
    hole.classList.add('active'); // Show the face

    // Hide after a random time
    popupTimeout = setTimeout(() => {
        hole.classList.remove('active');
        if (!timeUp) popupFace(); // Keep popping if game is still running
    }, time);
}

/* ===============================
   Main Game Logic
   =============================== */

/**
 * Start the game
 */
function startGame() {
    // Reset everything
    score = 0;
    timeLeft = 30;
    timeUp = false;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    finalMessage.textContent = "";

    // Start popping faces
    popupFace();

    // Start countdown
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        // End game when time runs out
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

/**
 * Handle clicking on a face
 */
function bonk(event) {
    // Only count if the face is visible
    if (
        !event.target.classList.contains('face') ||
        !event.target.closest('.hole').classList.contains('active')
    ) return;

    score++;
    scoreDisplay.textContent = score;

    // Play bomp sound
    bompSound.currentTime = 0; // rewind to start for quick repeat
    bompSound.play();

    // Hide face quickly when clicked
    const hole = event.target.closest('.hole');
    hole.classList.remove('active');
}

/**
 * End the game
 */
function endGame() {
    timeUp = true; // Stops new faces from appearing
    clearTimeout(popupTimeout);

    // Witty message based on score
    let message;
    if (score === 0) {
        message = "😅 Missed them all! Try again, ninja!";
    } else if (score < 5) {
        message = "😎 Nice try! You’ve got quick hands!";
    } else if (score < 10) {
        message = "🔥 Great reflexes! You're getting good!";
    } else {
        message = "👑 FaceBomp Champion! You’re unstoppable!";
    }

    finalMessage.textContent = `Game Over! Final Score: ${score} — ${message}`;
}

/* ===============================
   Event Listeners
   =============================== */

// Start button starts or restarts the game
startBtn.addEventListener('click', startGame);

// Each hole listens for clicks on its image
holes.forEach(hole => {
    hole.addEventListener('click', bonk);
});
