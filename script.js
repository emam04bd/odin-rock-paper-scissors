/**
 * todo
 * done - add event listener for each btn click
 * done - take input for corresponding btn click
 * done - mechanism to track stats
 * done - ui to show stats
 * if a player get 5 point it wins
 * Make workable ui
 */

let round = 1, playerScore = 0, botScore = 0, draw = 0;

const roundDiv = document.querySelector("#round");
const playerDiv = document.querySelector("#player");
const drawDiv = document.querySelector("#draw");
const botDiv = document.querySelector("#bot");


function showStats() {
  roundDiv.textContent = "Round: " + round;
  playerDiv.textContent = "Player: " + playerScore;
  drawDiv.textContent = "Draw: " + draw;
  botDiv.textContent = "Bot: " + botScore;
}


function getPlayerChoice(target) {
  // take and returns user input
  const id = target.id;

  if(id == "rock-btn") 
    return "rock";
  else if(id == "paper-btn")
    return "paper";
  else
    return "scissors";
}

function getBotChoice() {
  // return a random choice among rock, paper, scissors

  const random = Math.floor(Math.random() * 3);

  if(random == 0)
    return "rock";
  else if(random == 1)
    return "paper";
  else
    return "scissors";
}

function calcWinner(playerChoice, botChoice) {
  if(playerChoice === botChoice) 
    winner = "none";
  else if((playerChoice == "rock" && botChoice == "paper") || (playerChoice == "paper" && botChoice == "scissors") || (playerChoice == "scissors" && botChoice == "rock"))
    winner = "bot";
  else
    winner = "player";
}

function playRound(event) {
  // calc, show & return result

  const playerChoice = getPlayerChoice(event.target);
  const botChoice = getBotChoice();

  let winner = calcWinner(playerChoice, botChoice);


  if(winner == "player")
    playerScore++;
  else if(winner == "bot")
    botScore++;
  else
    draw++;
  round++;
  showStats();
}

const btnContainer = document.querySelector("#btn-container");

btnContainer.addEventListener("click", playRound);
  
showStats();

// function playGame() {
//   /**
//    * play 5 rounds
//    * show stats
//    * Declare winner
//    */

//   const totalRounds = 5;

//   for(let i = 0; i < totalRounds; i++) {
//     round++;
//     console.log("Round: " + round);
//     winner = playRound();


//     console.log("Your score: " + playerScore);
//     console.log("Bot score: " + botScore);
//     console.log("draw: " + draw);
//     console.log("\n\n");
//   }
  
//   if(playerScore > botScore)
//     console.log("You won!");
//   else if(playerScore < botScore)
//     console.log("You lost!");
//   else
//     console.log("It's a tie!");
// }
