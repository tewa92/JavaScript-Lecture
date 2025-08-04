// class = a blueprint for creating objects
//              define what properties and methods they have
//              use a constructor for unique properties

class Player{

    score = 0;

    pause(){
        console.log("You paused the game");
    }
    exit(){
        console.log("You exited the game");
    }
}

const Player1 = new Player();
const Player2 = new Player();

Player1.score += 1;
Player2.score += 2;

console.log(Player1.score);
console.log(Player2.score);

Player1.pause();
Player2.exit();

