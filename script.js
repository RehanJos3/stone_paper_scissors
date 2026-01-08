console.log("hello world");

function getComputerChoice(){
    const randomNum = Math.floor(Math.random()*3);
    if (randomNum === 0) return "rock";
    if (randomNum === 1) return "paper";
    return "scissor";
}

function getHumanChoice(){
    const userInput = prompt("enter rock paper or scissor : ");
    return userInput.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        console.log("It's a tie!");
    }else if(
        (humanChoice === "rock" && computerChoice === "scissor") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissor" && computerChoice === "paper")
    ){
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    }else{
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }

    console.log(`Score => You: ${humanScore} | Computer: ${computerScore}`);
}

function playGame(){
    for (let i = 0; i < 5; i++){
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    if (humanScore > computerScore){
        console.log("you won");

    }
    else if (computerScore > humanScore){
        console.log("computer won");

    }
}
    playGame();