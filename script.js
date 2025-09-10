/**
 * todo
 * add event listener for each btn click
 * take input for corresponding btn click
 * if a player get 5 point it wins
 */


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

function playRound(event) {
  // calc, show & return result

  const playerChoice = getPlayerChoice(event.target);
  const botChoice = getBotChoice();
  let winner;

  if(playerChoice === botChoice) 
    winner = "none";
  else if((playerChoice == "rock" && botChoice == "paper") || (playerChoice == "paper" && botChoice == "scissors") || (playerChoice == "scissors" && botChoice == "rock"))
    winner = "bot";
  else
    winner = "player";

  return winner;
}

const btnContainer = document.querySelector("#btn-container");

btnContainer.addEventListener("click", playRound);
  

// function playGame() {
//   /**
//    * play 5 rounds
//    * show stats
//    * Declare winner
//    */

//   const totalRounds = 5;
//   let round = 0, botScore = 0, playerScore = 0, ties = 0;
//   let winner;

//   for(let i = 0; i < totalRounds; i++) {
//     round++;
//     console.log("Round: " + round);
//     winner = playRound();

//     if(winner == "player")
//       playerScore++;
//     else if(winner == "bot")
//       botScore++;
//     else
//       ties++;

//     console.log("Your score: " + playerScore);
//     console.log("Bot score: " + botScore);
//     console.log("Ties: " + ties);
//     console.log("\n\n");
//   }
  
//   if(playerScore > botScore)
//     console.log("You won!");
//   else if(playerScore < botScore)
//     console.log("You lost!");
//   else
//     console.log("It's a tie!");
// }
