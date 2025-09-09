const startStopBtn = document.querySelector('#startStopBtn');
const resetBtn = document.querySelector("#resetBtn");

let seconds = 0;
let minutes = 0;
let hours = 0;

let leadingseconds = 0;
let leadingminutes = 0;
let leadinghours = 0;

let timerInterval = null;
let timeStatus = "stopped";

function stopWatch() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
    }

    leadingseconds = seconds < 10 ? "0" + seconds : seconds;
    leadingminutes = minutes < 10 ? "0" + minutes : minutes;
    leadinghours = hours < 10 ? "0" + hours : hours;

    document.getElementById('timer').innerText =
        leadinghours + ':' + leadingminutes + ":" + leadingseconds;
}

// Start / Stop
startStopBtn.addEventListener('click', function () {
    if (timeStatus === "stopped") {
        timerInterval = window.setInterval(stopWatch, 1000); // store interval
        document.getElementById('startStopBtn').innerHTML = '<i class="fa-solid fa-stop"></i>';
        timeStatus = "started";
    } else {
        window.clearInterval(timerInterval); // clears it properly
        document.getElementById('startStopBtn').innerHTML = '<i class="fa-solid fa-play"></i>';
        timeStatus = "stopped";
    }
});

// Reset
resetBtn.addEventListener('click', function () {
    window.clearInterval(timerInterval);
    seconds = 0;
    minutes = 0;
    hours = 0;

    document.getElementById('timer').innerText = "00:00:00";
    document.getElementById('startStopBtn').innerHTML = '<i class="fa-solid fa-play"></i>';
    timeStatus = "stopped";
});
