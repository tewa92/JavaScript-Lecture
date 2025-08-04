//array.map()  = executes a provided callback function
//                         once for each array element
//                         AND creates a new array

let = Numbers = [1, 2, 3, 4, 5];
let squares =Numbers.map(square);
let cubes = Numbers.map(cube);

cubes.forEach(print);

function square(element){
    return Math.pow(element, 2);
}

function cube(element){
    return Math.pow(element, 3);
}

function print(element){
    console.log(element);
}