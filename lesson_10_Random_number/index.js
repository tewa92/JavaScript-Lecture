let x ;
let y ;
let z ;


document.getElementById("rollButton").onclick = function(){
    x = Math.round(Math.random() * 6);
    y = Math.round(Math.random() * 6);
    z = Math.round(Math.random() * 6);

    document.getElementById("xLabel").innerHTML = x;
    document.getElementById("yLabel").innerHTML = y;
    document.getElementById("zLabel").innerHTML = z;
    
}