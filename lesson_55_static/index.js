// static = belongs to the class, not the objects
//               properties: useful for caches, fixed-configuration
//               

class car{
    static numberOfCars = 0;
    constructor(model){
        this.model = model;
        car.numberOfCars += 1;
    }
    static startRace(){
        console.log("3...2...1....Go!")
    }
}

const car1 = new car("Mustang");
const car2 = new car("Corvette");
const car3 = new car("BWM");

console.log(car.numberOfCars);

car.startRace();