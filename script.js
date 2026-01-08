console.log("hello world");

function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3);
    if (randomNum === 0) return "rock";
    if (randomNum === 1) return "paper";
    return "scissors";
}

// function getHumanChoice() {
//     const choice = prompt("Enter rock, paper, or scissors:");
//     return choice.toLowerCase();
// }

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    
    if(humanScore>=5 || computerScore >= 5) return;

    humanChoice = humanChoice.toLowerCase();

    const resultDiv = document.getElementById("result");
    const scoreDiv = document.getElementById("score");

    if(humanChoice === computerChoice){
        resultDiv.textContent = `its  a tie . you both chose ${humanChoice}`;

    }else if(
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock")||
        (humanchoice == "scissors" && computerChoice === "rock")
    ){
        humanScore++;
        resultDiv.textContent = "human wins"
    }else{
        computerScore++;
        resultDiv.textContent = "computer wins"
    }
    scoreDiv.textContent =`you : ${humanScore} | Computer : ${computerScore}`;

    checkWinner();
}

function checkWinner(){
    const resultDiv = document.getElementById("result");

    if(humanScore === 5 ){
        resultDiv.textContent = "human won the game";
        disableButtons();
    }

    if(computerScore){
        resultDiv.textContent  = "computer won the game  ";
        disableButtons();
    }
}

function disableButtons(){
    const buttons  = document.querySelectorAll("button");
    buttons.forEach(button => button.disabled = true);
}



const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click",()=>{
        const humanChoice = button.dataset.choice;
        const computerChoice = getComputerChoice();
        playRound(humanChoice,computerChoice);
    });
});

// function playGame() {
//     humanScore = 0;
//     computerScore = 0;

//     for (let i = 0; i <= 5; i++) {
//         const humanSelection = getHumanChoice();
//         const computerSelection = getComputerChoice();
//         playRound(humanSelection, computerSelection);
//     }

//     if (humanScore > computerScore) {
//         console.log("🏆 You are the overall winner!");
//     } else if (computerScore > humanScore) {
//         console.log("💻 Computer wins the game!");
//     } else {
//         console.log("🤝 The game is a tie!");
//     }
// }

//playGame();
