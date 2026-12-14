const sections = document.querySelectorAll('section');
const nav = document.getElementById('nav');
const holes = document.querySelectorAll('.hole');
const startBtn = document.getElementById('start-btn');
const scoreDisplay = document.getElementById('score');
const missDisplay = document.getElementById('misses');
const timeDisplay = document.getElementById('time');
const profileForm = document.getElementById('profile-form');
const playerNameInput = document.getElementById('player-name-input');
const savedNameDisplay = document.getElementById('saved-name-display');
const highScoreList = document.getElementById('high-score-list');

const IMG_MOLE_UP = "src/media/mole-up.png";
const IMG_MOLE_DOWN = "src/media/mole-down.png";
const GAME_DURATION = 15;

const MENU_ITEMS = [
    { label: 'Profile', section: 'profile' },
    { label: 'Play Game', section: 'game' },
    { label: 'High Scores', section: 'high-score' }
];
function showSection(sectionId) {
    sections.forEach(section => section.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

function goTo(sectionId) {
    if (sectionId === 'game' && !playerName) {
        sectionId = 'profile';
    }
    if (sectionId === 'high-score') {
        listHighScores();
    }
    if (sectionId === 'game') {
        document.getElementById('game-player-name').textContent = playerName || '';
    }
    showSection(sectionId);
}

function buildMenu() {
    MENU_ITEMS.forEach(item => {
        const button = document.createElement('button');
        button.textContent = item.label;
        button.addEventListener('click', () => goTo(item.section));
        nav.appendChild(button);
    });
}
let lastHole;
let timeUp = false;
let score = 0;
let timeLeft = GAME_DURATION;
let countdownTimer; 
let playerName = localStorage.getItem('molePlayerName'); 
let misses = 0;
 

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
    

    hole.src = IMG_MOLE_UP;

        setTimeout(() => {
        
        if (hole.src.includes("mole-up.png")) {
            misses++;
            missDisplay.textContent = misses;
        }

    hole.src = IMG_MOLE_DOWN;
        
        if (!timeUp) {
            peep();
        }
    }, time);
}

function startGame() {
    score = 0;
    misses = 0; 
    timeLeft = GAME_DURATION;
    timeUp = false;
    
    scoreDisplay.textContent = score;
    missDisplay.textContent = misses; 
    timeDisplay.textContent = timeLeft;
    document.getElementById('feedback').textContent = "";
    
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
    
     holes.forEach(hole => hole.src = IMG_MOLE_DOWN);
    
    saveHighScore(score); 
    listHighScores();
   
    const totalMoles = score + misses;
    const percentage = totalMoles === 0 ? 0 : Math.round((score / totalMoles) * 100);
    
    alert(`Game Over, ${playerName}!\nHits: ${score}\nMisses: ${misses}\nAccuracy: ${percentage}%`);
}

holes.forEach(hole => {
    hole.addEventListener('click', () => {
        if (hole.src.includes("mole-up.png")) {
            score++;
            scoreDisplay.textContent = score;
            hole.src = IMG_MOLE_DOWN;
            document.getElementById('feedback').textContent = "Hit!";
        }
    });
});

startBtn.addEventListener('click', startGame);

profileForm.addEventListener('submit', (event) => {
    event.preventDefault();

    playerName = playerNameInput.value.trim();
    if (!playerName) return;

    localStorage.setItem('molePlayerName', playerName);
    savedNameDisplay.textContent = `Name saved: ${playerName}`;

    goTo('game');
});


function saveHighScore(finalScore) {
    
    let scores = JSON.parse(localStorage.getItem('moleHighScores')) || [];
    
   
    const newScore = {
        name: playerName || "Unknown", 
        score: finalScore,
        date: new Date().toLocaleDateString() 
    };
    
    scores.push(newScore);
    
    localStorage.setItem('moleHighScores', JSON.stringify(scores));
}

function listHighScores() {

    let scores = JSON.parse(localStorage.getItem('moleHighScores')) || [];
   
    scores.sort((a, b) => b.score - a.score);  
   
    highScoreList.innerHTML = '';
    
    scores.slice(0, 5).forEach(entry => {
        const li = document.createElement('li');
        li.textContent = `${entry.name} - ${entry.score} pts (${entry.date})`;
        highScoreList.appendChild(li);
    });
}

buildMenu();

if (playerName) {
    savedNameDisplay.textContent = `Welcome back, ${playerName}!`;
    goTo('game');
} else {
    goTo('profile');
}