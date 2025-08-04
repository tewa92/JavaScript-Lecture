//Type conversion = change the datatype of a value to another (string, number, booleans)

let age = window.prompt("How old are you");

console.log(typeof age);
age = Number(age);
age += 1;

console.log("Happy Birthday! You are", age, "years old");

let x;
let y;
let z;

x = Number("2.21");
y = String("3.12");
z = Boolean("76");

console.log(x, typeof x);
console.log(y, typeof y);
console.log(z, typeof z);
