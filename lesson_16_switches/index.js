// switch = statement that examines a value for a a match against many case clause. more efficient that many "else if " statements

let grade = 65;

switch (true){
    case grade >= 90:
        console.log("You did grate!");
        break;
    case grade >= 80:
        console.log("You did good!");
        break;
    case grade >= 70:
        console.log("You did okay!");
        break;
    case grade >= 60:
        console.log("You passed ... barely!");
        break;
    default:
        console.log(grade, "is not a grade!")    
}