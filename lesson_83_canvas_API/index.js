// Canvas API = a means for drawing graphics used for animations, games, data visualization, etc

let canvas = document.getElementById("myCanvas");
let context = canvas.getContext("2d");

// Draw lines
context.strokeStyle = "blue";
context.lineWidth = 10;
context.beginPath();
context.moveTo(0, 0);
context.lineTo(250, 250);
context.lineTo(250, 500);
context.lineTo(500, 500);
context.lineTo(500, 0);
context.lineTo(250, 250);
context.stroke();

//Draw triangle
