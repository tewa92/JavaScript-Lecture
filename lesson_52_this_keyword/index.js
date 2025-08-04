// object = A group of properties and methods
//                properties = what an object has
//                methods = what an object can do
//                use . to access properties/methods

const car1 = {
    model:"Mustang",
    color:"red",
    year:2023,

    drive : function(){
        console.log(`You drive ${car1.model}.`);
    },
    brake : function(){
        console.log("You step on the brakes.");
    }
}

const car2 = {
    model:"Corvette",
    color:"blue",
    year:2024,

    drive : function(){
        console.log(`You drive ${this.model}.`);
    },
    brake : function(){
        console.log("You step on the brakes.");
    }
}

car1.drive();
car2.drive();