let attempt = 0;
let compChoice = Math.floor(Math.random() * 100) + 1;
// console.log("Computer's Number:", compChoice);

function check() {
    const userInput = document.querySelector(".answer");
    const userChoice = Number(userInput.value);
    const feedback = document.querySelector(".feedback");
    const attemptsDisplay = document.querySelector(".attempts");

    attempt++;

    // Reset feedback classes
    feedback.className = "feedback";

    if (userChoice === compChoice) {
        feedback.innerText = "🎉 Correct! You guessed it!";
        feedback.classList.add("show", "correct");
        attemptsDisplay.innerText = `Attempts: ${attempt}`;
        showWinMessage();
        disableInput();
    } else if (userChoice > compChoice) {
        feedback.innerText = "📈 Too High! Try a lower number.";
        feedback.classList.add("show", "high");
    } else if (userChoice < compChoice) {
        feedback.innerText = "📉 Too Low! Try a higher number.";
        feedback.classList.add("show", "low");
    }
}


function showWinMessage() {
    const msgBox = document.querySelector(".msg-container");
    const msg = document.querySelector("#msg");
    const attemptMsg = document.querySelector("#attempt-msg");

    msg.innerText = "🎉 Congratulations! You guessed it!";
    attemptMsg.innerText = `You took ${attempt} attempt(s).`;
    msgBox.classList.remove("hide");

    confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 },
    });
}

function newGame() {
    attempt = 0;
    compChoice = Math.floor(Math.random() * 100) + 1;
    console.log("New Number:", compChoice);
    document.querySelector(".feedback").innerText = "";
    document.querySelector(".attempts").innerText = "";
    document.querySelector(".answer").value = "";
    document.querySelector(".msg-container").classList.add("hide");
    enableInput();
}

function disableInput() {
    document.querySelector(".answer").disabled = true;
    document.querySelector(".btn").disabled = true;
}

function enableInput() {
    document.querySelector(".answer").disabled = false;
    document.querySelector(".btn").disabled = false;
}

document.querySelector("#new-btn").addEventListener("click", newGame);
