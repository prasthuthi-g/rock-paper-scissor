let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreElement = document.querySelector("#user-score");
const compScoreElement = document.querySelector("#comp-score");

function genComputerChoice() {
    const options = ["rock", "paper", "scissor"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

function drawGame() {
    msg.innerHTML = "Game was a draw!";
    msg.style.backgroundColor = "#fbdc8d";
    msg.style.color = "#520101";
}

function showWinner(userWin, compChoice, userChoice) {
    if (userWin) {
        userScore++;
        userScoreElement.innerHTML = userScore;

        msg.innerHTML = `You win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
    } else {
        compScore++;
        compScoreElement.innerHTML = compScore;

        msg.innerHTML = `You lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "white";
    }
}

function playGame(userChoice) {
    console.log("User Choice:", userChoice);

    const compChoice = genComputerChoice();
    console.log("Computer Choice:", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, compChoice, userChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});