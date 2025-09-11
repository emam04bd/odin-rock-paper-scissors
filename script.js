/**
 * todo
 * done - add event listener for each btn click
 * done - take input for corresponding btn click
 * done - mechanism to track stats
 * done - ui to show stats
 * done - show choices made and their results
 * done - if a player get 5 point it wins
 * done - show result after game
 * Make workable ui
 */

let round = 1, playerScore = 0, botScore = 0, draw = 0;

const roundDiv = document.querySelector("#round");
const playerDiv = document.querySelector("#player");
const drawDiv = document.querySelector("#draw");
const botDiv = document.querySelector("#bot");
const btnContainer = document.querySelector("#btn-container");
const previous = document.querySelector("#previous");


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
    return "draw";
  else if((playerChoice == "rock" && botChoice == "paper") || (playerChoice == "paper" && botChoice == "scissors") || (playerChoice == "scissors" && botChoice == "rock"))
    return "bot";
  else
    return "player";
}

function addPrevious(round, playerChoice, botChoice, winner) {
  const preChoicesRow = document.createElement("tr");
  previous.appendChild(preChoicesRow);

  const preChoicesData1 = document.createElement("td");
  preChoicesData1.textContent = round;
  preChoicesRow.appendChild(preChoicesData1);

  const preChoicesData2 = document.createElement("td");
  preChoicesData2.textContent = playerChoice;
  preChoicesRow.appendChild(preChoicesData2);

  const preChoicesData3 = document.createElement("td");
  preChoicesData3.textContent = botChoice;
  preChoicesRow.appendChild(preChoicesData3);
  
  const preChoicesData4 = document.createElement("td");
  preChoicesData4.textContent = winner;
  preChoicesRow.appendChild(preChoicesData4);
}

function showResult(playerScore, botScore) {
  roundDiv.style.display = "none";
  btnContainer.style.display = "none";

  const resultEl = document.createElement("h2");
  if(playerScore > botScore)
    resultEl.textContent = "You won!";
  else
    resultEl.textContent = "You Lost!";
  document.querySelector("body").insertBefore(resultEl, previous);

  const btn = document.createElement("button");
  btn.textContent = "Play Again";
  btn.addEventListener("click", () => {
    location.reload();
  })
  document.querySelector("body").insertBefore(btn, previous);
}

function playRound(event) {

  const playerChoice = getPlayerChoice(event.target);
  const botChoice = getBotChoice();

  let winner = calcWinner(playerChoice, botChoice);

  addPrevious(round, playerChoice, botChoice, winner);

  if(winner == "player")
    playerScore++;
  else if(winner == "bot")
    botScore++;
  else
    draw++;

  round++;
  
  showStats();

  if(playerScore == 5 || botScore == 5) {
    showResult(playerScore, botScore);
  }

}

btnContainer.addEventListener("click", playRound);
  
showStats();
