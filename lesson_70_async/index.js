// async = makes a function return a Promise
// await = makes a function wait for a Promise

async function loadFile(){
    let fileLoeded = true;

    if(fileLoeded){
        return ("File loaded");
    }
    else{
        return ("File Not loaded");
    }
}
/* 
loadFile().then(value => console.log(value)).catch(error => console.log(error));

 function loadFile(){
    let fileLoeded = true;

    if(fileLoeded){
        return Promise.resolve ("File loaded");
    }
    else{
        return Promise.resolve ("File Not loaded");
    }
}

loadFile().then(value => console.log(value)).catch(error => console.log(error)); */