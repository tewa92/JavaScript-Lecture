// setTimeout() = invokes a function after a number of milliseconds            

//                            asynchronous function (doesn't pause execution) 

item = "cryptography";
price = 34.5;

let timer1 = setTimeout(firstMessage, 3000, item, price);
let timer2 = setTimeout(secodMessage, 6000);
let timer3 = setTimeout(thirdMessage, 9000);

function firstMessage(item, price){
    alert(`Buy ${item} course for ${price}!`);
}
function secodMessage(){
    alert(`This is not a  scam!`);
}
function thirdMessage(){
    alert(`Do it!`);
}

document.getElementById("myButton").onclick = function(){
    clearTimeout(timer1);
    clearTimeout(timer2);
    clearTimeout(timer3);
}