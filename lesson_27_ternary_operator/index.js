// ternary operator = Shortcut for an 'if/else statement'
//                    Takes 3 operands
 
//                    1. a condition with ?
//                    2. expression if True :
//                    3. expression if False
 
// condition ? exprIfTrue : exprIfFalse

/* let adult = checkAge(122);
console.log(adult);

function checkAge(Age){
    if(Age >= 18){
        return true;
    }
    else{
        return false;
    }
} */

/* let adult = checkAge(12);
console.log(adult);

function checkAge(Age){
    return Age >= 18? true : false;
} */

checkWinner(true);

function checkWinner(win){
    win ? console.log('You Win!') : console.log('You Lose!');
}