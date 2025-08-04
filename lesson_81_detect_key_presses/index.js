const myDiv = document.getElementById("myDiv");
window.addEventListener("keyup", move);
let x = 0;
let y = 0;

/**
 * Moves the div element based on the key pressed.
 *
 * @param {Event} event - The event object containing information about the key press.
 * @return {void} This function does not return a value.
 */
function move(event){
    switch(event.key){
        case "ArrowDown":
            y+=5;
            myDiv.style.top = y + "px";
            break;
        case "ArrowUp":
        y-=5;
        myDiv.style.top = y + "px";
        break;
        case "ArrowRight":
            x+=5;
            myDiv.style.left = x + "px";
            break;
        case "ArrowLeft":
            x-=5;
            myDiv.style.left = x + "px";
            break;
    }
}