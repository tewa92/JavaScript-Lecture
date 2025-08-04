// variable scope = where a variable is accessible

// let = variables are limited to block scope {}
// var = variables are limited to a function(){}

doSomething();

function doSomething(){
    for(var i = 1; i <= 3; i+=1){
        console.log(i);
    }
}

