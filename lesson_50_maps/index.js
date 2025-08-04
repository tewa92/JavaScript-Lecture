// Map = object that holds key-value pairs of any data type

const store = new Map([
    [20, "t-shirt"],
    [30, "jeans"],
    [10, "socks"],
    [50, "underwear"]
]);

let shoppingCart = 0;

/* shoppingCart += store.get("t-shirt");
shoppingCart += store.get("socks");

console.log(shoppingCart); */

//store.get("underwear");
//store.set("hat", 40);
//store.delete("hat");
//console.log(store.has("underwear"));
console.log(store.size);


store.forEach((key, value) => console.log(`${value}$ ${key}`));
