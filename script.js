function getComputerChoice() {
  let random = Math.floor(Math.random() * 3);

  if (random == 0) {
    return "rock";
  } else if (random == 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  let answer = prompt(`Rock, paper, scissors say choose: `);

  if (answer == "rock") {
    return "rock";
  } else if (answer == "paper") {
    return "paper";
  } else {
    return "scissors";
  }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice == computerChoice) {
    return `It's a tie! Both choose ${humanChoice}`;
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    humanScore++;
    return `You win ${humanChoice} beats ${computerChoice}`;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    humanScore++;
    return `You win ${humanChoice} beats ${computerChoice}`;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    humanScore++;
    return `You win ${humanChoice} beats ${computerChoice}`;
  } else {
    computerScore++;
    return `Computer win ${computerChoice} beats ${humanChoice}`;
  }
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();

    console.log(playRound(humanSelection, computerSelection));

    console.log(`You score: ${humanScore} - Computer score: ${computerScore}`);
  }

  if (humanScore === computerScore) {
    return `It's a tie! ${humanScore} to ${computerScore}`;
  } else if (humanScore > computerScore) {
    return `You won! ${humanScore}`;
  } else {
    return `Computer Won! ${computerScore}`;
  }
}

console.log(playGame());
