// synchronous code = In an ordered sequence.
//                                      Step-by-step linear instructions
//                                     (start now, finish now)
 
// asynchronous code = Out of sequence.
//                     Ex. Access a database
//                            Fetch a file
//                            Tasks that take time
//                     (start now, finish sometime later)
/* console.log("Start");
console.log("This is where it begin");
console.log("Finish"); */

console.log("Start");
setTimeout(() => console.log("This is where it begin"), 5000);
console.log("Finish");