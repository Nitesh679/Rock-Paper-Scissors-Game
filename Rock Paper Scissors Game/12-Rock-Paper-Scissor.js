let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  loses: 0,
  ties: 0
};

updateScoreElement();

/* alternative of the above default operator used

if(!score){
score = {
  wins: 0,
  loses: 0,
  ties: 0
};
}
*/

document.querySelector('.js-auto-play').
  addEventListener('click', () =>{
    autoPlay();
  });

let isAutoPlaying = true;
let intervalId;

function autoPlay(){
  if(isAutoPlaying){
    intervalId = setInterval(() =>{   // setINterval returns an id which can be used further to stop the set interval function
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = false;
  } else{
    clearInterval(intervalId);
    isAutoPlaying = true;
  }
}

document.querySelector('.js-rock-button')
  .addEventListener('click', () =>{          // if we directly call the playGame() instead of making a function and then calling it, then it will return undefined because we are not returning something from the playGame().
    playGame('Rock');
});

document.querySelector('.js-paper-button')
  .addEventListener('click', () =>{
    playGame('Paper');
});

document.querySelector('.js-scissor-button')
  .addEventListener('click', () =>{
    playGame('Scissors');
});

document.body.addEventListener('keydown', (param)=>{
  console.log(param.key);
  if(param.key==='r'){
    playGame('Rock');
  }
  else if(param.key==='p'){
    playGame('Paper');
  }
  else if(param.key==='s'){
    playGame('Scissors');
  }
});

function playGame(playerMove){
let result = '';
const computerMove = pickComputerMove();

if(playerMove === 'Rock'){
  if(computerMove === 'Rock'){
    result = 'Tie';
  }
  else if(computerMove === 'Paper'){
    result = 'You Lose';
  }
  else if(computerMove === 'Scissors'){
    result = 'You Win';
  }
}

else if(playerMove === 'Paper'){ 
  if(computerMove === 'Rock'){
    result = 'You Win';
  }
  else if(computerMove === 'Paper'){
    result = 'Tie';
  }
  else if(computerMove === 'Scissors'){
    result = 'You Lose';
  }
}

else{
  if(computerMove === 'Rock'){
    result = 'You Lose';
  }
  else if(computerMove === 'Paper'){
    result = 'You Win';
  }
  else if(computerMove === 'Scissors'){
    result = 'Tie';
  }
}

if(result === 'You Win'){
  score.wins += 1;
}
else if(result === 'You Lose'){
  score.loses += 1;
}
else if(result === 'Tie'){
  score.ties += 1;
}

document.querySelector('.js-reset-score').
  addEventListener('click', ()=>{
    score.wins = 0;
    score.loses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement();
  })
  
localStorage.setItem('score', JSON.stringify(score));

document.querySelector('.js-result')
  .innerHTML = result;

document.querySelector('.js-moves')
  .innerHTML = ` Your Move :- 
    <img src="Images/${playerMove}-emoji.png" class="game-image">
    &  Computer Move :-
    <img src="Images/${computerMove}-emoji.png" class="game-image">`;

updateScoreElement();

}

function updateScoreElement(){
document.querySelector('.js-score')
  .innerHTML = `Wins: ${score.wins} , Loses: ${score.loses} , Ties: ${score.ties}`;
}

// This function will randomly pick a move for the computer
function pickComputerMove(){
const randomNum = Math.random();

let computerMove = '';

if(randomNum >= 0 && randomNum < 1/3){
  computerMove = 'Rock';
}
if(randomNum >= 1/3 && randomNum < 2/3){
  computerMove = 'Paper';
}
if(randomNum >= 2/3 && randomNum){
  computerMove = 'Scissors';
}
 
return computerMove;
}