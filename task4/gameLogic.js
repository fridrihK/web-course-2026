function validateGuess(value) {
    if (value.length !== 6) {
        return 'Нужно ввести ровно 6 цифры';
    }

    if (!/^\d{6}$/.test(value)) {
        return 'Можно вводить только цифры';
    }

    const digits = value.split('');
    const unique = new Set(digits);

    if (unique.size !== 6) {
        return 'Все цифры должны быть разными';
    }

    return null;
}

function countBullsAndCows(guess, secret) {
    let bulls = 0;
    let cows = 0;

    const guessNums = guess.map(function (d) {
        return Number(d);
    });

    for (let i = 0; i < 6; i++) {
        if (guessNums[i] === secret[i]) {
            bulls++;
        } else if (secret.includes(guessNums[i])) {
            cows++;
        }
    }

    return { bulls, cows };
}

if (typeof module !== 'undefined') {
    module.exports = { validateGuess, countBullsAndCows };
}