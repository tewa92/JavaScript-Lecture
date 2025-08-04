// The Date object is used to work with dates & times

let date = new Date();
//let date = new Date(1000000);
//let date = new Date(2023, 0,1,2,3,4,5);
//let date = new Date("january 1, 2023 00:00:00");
/* let year = date.getFullYear();
let dayOfMonth = date.getDate();
let dayOfWeek = date.getDay();
let Month = date.getMonth();
let hour = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();
let ms = date.getMilliseconds(); */

date.setFullYear(2024);
date.setMonth(2);
date.setDate(20);
date.setHours(12);
date.setMinutes(3);
date.setSeconds(6);
date.setMilliseconds(9);




date = date.toLocaleString();
document.getElementById("myLable").innerHTML = date;

function formatDate(date){
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    return `${month}/${day}/${year}`
}
function formatTime(date){
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let amOrPm = hours >= 12 ? "pm" : "am";

    hours = (hours % 12) || 12;

    return `${hours}:${minutes}:${seconds} ${amOrPm}`
}