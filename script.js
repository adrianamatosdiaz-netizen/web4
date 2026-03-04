const ballDisplay = document.getElementById('ball-display');
const drawBtn = document.getElementById('draw-btn');
const resetBtn = document.getElementById('reset-btn');
const historyContainer = document.getElementById('history');
const countRemaining = document.getElementById('count-remaining');

let balls = [];
const TOTAL_BALLS = 75;

// Inicializar el juego
function init() {
    balls = Array.from({length: TOTAL_BALLS}, (_, i) => i + 1);
    historyContainer.innerHTML = '';
    ballDisplay.textContent = '?';
    updateCount();
}

function updateCount() {
    countRemaining.textContent = balls.length;
}

function drawBall() {
    if (balls.length === 0) {
        alert("¡No quedan más pelotas!");
        return;
    }

    // Lógica de Azar
    const randomIndex = Math.floor(Math.random() * balls.length);
    const selectedBall = balls.splice(randomIndex, 1)[0];

    // Animación y visualización
    ballDisplay.style.transform = 'scale(0.8)';
    setTimeout(() => {
        ballDisplay.textContent = selectedBall;
        ballDisplay.style.transform = 'scale(1)';
        addToHistory(selectedBall);
        updateCount();
    }, 150);
}

function addToHistory(num) {
    const ballEl = document.createElement('div');
    ballEl.className = 'ball-small';
    ballEl.textContent = num;
    historyContainer.prepend(ballEl); // Agregar al inicio
}

drawBtn.addEventListener('click', drawBall);
resetBtn.addEventListener('click', init);

init();