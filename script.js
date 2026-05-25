let display = document.getElementById("time");

let startbtn = document.getElementById("start");
let stopbtn = document.getElementById("stop");
let resetbtn = document.getElementById("reset");

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer;


function showTime() {

    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    let s = seconds;
    let m = minutes;
    let h = hours;

    if (s < 10) {
        s = "0" + s;
    }

    if (m < 10) {
        m = "0" + m;
    }

    if (h < 10) {
        h = "0" + h;
    }

    display.innerHTML = h + ":" + m + ":" + s;
}



startbtn.addEventListener("click", function () {

    clearInterval(timer);

    timer = setInterval(showTime, 1000);

});



stopbtn.addEventListener("click", function () {

    clearInterval(timer);

});



resetbtn.addEventListener("click", function () {

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    display.innerHTML = "00:00:00";

});