// 2D array = An array of array

let fruits = ["apples", "orange","bananas"];
let = vegetables = ["carrorts", "onions", "potatoes"];
let meats = ["eggs", "chicken", "fish"];


let groceryList = [fruits, vegetables, meats];

for(let list of groceryList){
    for(let food of list){
        console.log(food);
    }
}