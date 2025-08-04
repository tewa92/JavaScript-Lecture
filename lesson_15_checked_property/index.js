document.getElementById("myButton").onclick = function(){
    const myCheckedBox = document.getElementById("myCheckedBox");
    const visaBtn = document.getElementById("visaBtn");
    const mastercardBtn = document.getElementById("mastercardBtn");
    const paypalBtn = document.getElementById("paypalBtn");
    

    if(myCheckedBox.checked){
        console.log("You are subscribed!");
    }
    else{
        console.log("You aren`t subscribed!");
    }

    if(visaBtn.checked){
        console.log("You are paying with a visa!");
    }
    else if(mastercardBtn.checked){
        console.log("You are paying with a master card!");
    }
    else if(paypalBtn.checked){
        console.log("You are paying with a paypal!");
    }
    else{
        console.log("You must select a payment type!");
    }
}