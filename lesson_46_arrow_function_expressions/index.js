// arrow function expression = compact alternative to a traditional function expression

/* const greeting = function(userName){
    console.log(`Hello ${userName}`);
}

greeting("Kalo");
 */

const greeting = (userName) =>{
    console.log(`Hello ${userName}`);
}

greeting("Kalo");


const percent = (x, y) => x / y * 100;
console.log(`${percent(37, 50)}%`);
