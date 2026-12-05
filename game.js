const prompt = require('prompt-sync')();
let choice=['rock','paper','scissors'];
let playerScore=0;
let computerScore=0;
let playAgain='yes';
console.log("Welcome to rock paper scissors game");
while (playAgain.toLowerCase()== 'yes'){
    //Get player choice
    let player = prompt("Enter your choice (rock, paper, scissors):").toLowerCase();
    if(player==null){
        break;
    }
    player=player.trim().toLowerCase();
    //Generate computer random choice
    let randomNumber=Math.floor(Math.random()*3)
    let computer=choice[randomNumber];
    console.log(`You chose ${player}, computer chose ${computer}`);

    //Check the winner
    if(player==computer.toLowerCase()){
        console.log("🤝 It's a tie!");
    }
    else if(
        (player=="rock" && computer==="scissors")||
        (player=="paper" && computer==="rock")||
        (player=="scissors" && computer==="paper")
    ){
        console.log("🎉 You win!")
        playerScore++;
    }
    else if(
        player==="rock" || player==="paper" || player === "scissors"
    ){
        console.log("💻 Computer win")
        computerScore++
    }
    else{
        console.log("Invalid Choice. Try again!")
    }
}