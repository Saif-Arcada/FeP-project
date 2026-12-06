console.log('init main');

const sections = document.querySelectorAll('section');
const nav = document.getElementById('nav');

function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    const activeSection = document.getElementById(sectionId);
    activeSection.classList.remove('hidden');
}

function buildMenu() {
    nav.innerHTML = `
        <button id="btn-profile">Profile</button>
        <button id="btn-game">Play Game</button>
        <button id="btn-highscore">High Scores</button>
    `;

    document.getElementById('btn-profile').addEventListener('click', () => showSection('profile'));
    document.getElementById('btn-game').addEventListener('click', () => showSection('game'));
    document.getElementById('btn-highscore').addEventListener('click', () => showSection('high-score'));
}

// Start the app
buildMenu();
showSection('profile');



const holes = document.querySelectorAll('.hole');
const startBtn = document.getElementById('start-btn');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');

let lastHole;
let timeUp = false;
let score = 0;
let timeLeft = 15;
let countdownTimer; 

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) {
        return randomHole(holes); 
    }
    lastHole = hole;
    return hole;
}

function peep() {
    const time = Math.random() * 1000 + 500; 
    const hole = randomHole(holes);
    

    hole.src = "src/media/mole-up.png";

    setTimeout(() => {
        hole.src = "src/media/mole-down.png";
        if (!timeUp) {
            peep();
        }
    }, time);
}

function startGame() {
    score = 0;
    timeLeft = 15;
    timeUp = false;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    startBtn.disabled = true; 

    peep();

    countdownTimer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000); 
}

function endGame() {
    timeUp = true; 
    clearInterval(countdownTimer);
    startBtn.disabled = false;
    startBtn.textContent = "Play Again";
    
    holes.forEach(hole => hole.src = "src/media/mole-down.png");
    
    alert(`Game Over! Your score is ${score}.`);
}

holes.forEach(hole => {
    hole.addEventListener('click', () => {
        if (hole.src.includes("mole-up.png")) {
            score++;
            scoreDisplay.textContent = score;
            hole.src = "src/media/mole-down.png"; 
        }
    });
});

startBtn.addEventListener('click', startGame);