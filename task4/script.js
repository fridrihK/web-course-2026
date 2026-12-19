let secretNumber = [];
let history = [];
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById('guess-input');
const checkBtn = document.getElementById('check-btn');
const newGameBtn = document.getElementById('new-game-btn');
const errorMessage = document.getElementById('error-message');
const attemptsCountEl = document.getElementById('attempts-count');
const historyList = document.getElementById('history-list');

function generateSecretNumber() {
    const digits = [];
    while (digits.length < 6) {
        const digit = Math.floor(Math.random() * 10);
        if (!digits.includes(digit)) {
            digits.push(digit);
        }
    }

    return digits;
}



function addAttempt(guess, bulls, cows) {
    attempts++;
    history.unshift({
        guess: guess,
        bulls: bulls,
        cows: cows,
        win: cows >= 4
    });
    render();
}

function render() {
    
    attemptsCountEl.textContent = attempts;

    
    historyList.innerHTML = '';
    history.forEach(function (item) {
        const li = document.createElement('li');
        li.className = 'history__item';
        if (item.win) {
            li.classList.add('history__item--win');
        }
        li.textContent = item.guess + ' → ' + item.bulls + ' бык(а), ' + item.cows + ' коров(ы)';
        historyList.appendChild(li);
    });
}

function handleCheck() {
    if (gameOver) return;

    const value = guessInput.value.trim();
    const error = validateGuess(value);

    if (error) {
        showError(error);
        return;
    }

    hideError();

    const guess = value.split('');
    const result = countBullsAndCows(guess, secretNumber);

    addAttempt(value, result.bulls, result.cows);

    guessInput.value = '';
    guessInput.focus();

    if (result.cows >= 4) {
        gameOver = true;
        guessInput.disabled = true;
        checkBtn.disabled = true;
        showError('Победа! Угадано за ' + attempts + ' попыток' + secretNumber);
    }
}

function startNewGame() {
    secretNumber = generateSecretNumber();
    history = [];
    attempts = 0;
    gameOver = false;

    guessInput.disabled = false;
    checkBtn.disabled = false;
    guessInput.value = '';
    hideError();
    render();
    guessInput.focus();
}


function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
}

checkBtn.addEventListener('click', handleCheck);

guessInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        handleCheck();
    }
});

newGameBtn.addEventListener('click', startNewGame);

startNewGame();