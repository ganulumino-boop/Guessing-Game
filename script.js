let maxguesses = Number(prompt("Enter the number of guesses you want:"));
if (isNaN(maxguesses) || maxguesses <= 0) {
    alert("Invalid input. Defaulting to 5 guesses.");
    maxguesses = 5;
}
let difficulty_prompt = prompt("Enter the difficulty level (easy, medium, hard):").toLowerCase();
let random_number;

if (difficulty_prompt === "easy") {
    alert(`You have ${maxguesses} guesses to find the number between 1 and 10. Good luck!`);
    random_number = Math.floor(Math.random() * 10) + 1;
} else if (difficulty_prompt === "medium") {
    alert(`You have ${maxguesses} guesses to find the number between 1 and 50. Good luck!`);
    random_number = Math.floor(Math.random() * 50) + 1;
} else if (difficulty_prompt === "hard") {
    alert(`You have ${maxguesses} guesses to find the number between 1 and 100. Good luck!`);
    random_number = Math.floor(Math.random() * 100) + 1;
} else {
    alert("Invalid difficulty level. Defaulting to easy.");
    random_number = Math.floor(Math.random() * 10) + 1;
}

let user_guess = null;

while (maxguesses > 0 && user_guess !== random_number) {
    user_guess = (prompt(`Enter your guess. You have ${maxguesses} guesses left:`));
    if (user_guess === "quit" || user_guess === "exit") {
        break;
    }

    user_guess = Number(user_guess);

    if (isNaN(user_guess)) {
        alert("Invalid input. Please enter a number.");
        continue;
    }
    
    maxguesses--;
    if (user_guess === random_number) {
        alert(`Congratulations! You've guessed the number ${random_number} correctly!`);
        break;
    } else if (user_guess < random_number) {
        alert("Too low! Try again.");
    } else if (user_guess > random_number) {
        alert("Too high! Try again.");
    }
}

if (maxguesses === 0) {
        alert(`Game over! You've used all your guesses. The correct number was ${random_number}.`);
}