// constructor = a special method of a class,
//                          accepts arguments and assigns properties

class Student{
    constructor(name, age, GPA){
        this.name = name;
        this.age = age,
        this.GPA = GPA;
    }
    study(){
        console.log(`${this.name} is studying`);
    }
}

const Student1 = new Student("Sponge", 30, 3.2);
const Student2 = new Student("Patrick", 30, 3.2);
const Student3 = new Student("Sandy", 30, 3.2);

console.log(Student1.name);
console.log(Student1.age);
console.log(Student1.GPA);
Student1.study();

console.log(Student3.name);
console.log(Student3.age);
console.log(Student3.GPA);
Student3.study();

console.log(Student2.name);
console.log(Student2.age);
console.log(Student2.GPA);
Student2.study();

