// nested functions = Functions inside other functions.
//                                   Outer functions have access to inner functions.
//                                   Inner functions are "hidden" from outside.
//                                   used in closures (future video topic)

let userName = "Braso";
let userInbox = 0;

login();

function login() {
    displayUserName();
    displayUserIndex();

    function displayUserName() {
        console.log(`Welcome ${userName}`);
    }

    function displayUserIndex() {
        console.log(`You have  ${userInbox} new messages`);
    }
}