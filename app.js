let is12Hour = true;

function updateClock() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = '';
    if (is12Hour) {
    ampm = hours >= 12 ? ' PM' : ' AM';
    hours = hours % 12;
    if (hours === 0) hours = 12;
    }
    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;
    let time = hours + ":" + minutes + ":" + seconds;
    if (is12Hour) time += ampm;
    document.getElementById('clock').innerHTML = time;
}

updateClock();
setInterval(updateClock, 1000);

document.getElementById('btn').onclick = function() {
    is12Hour = !is12Hour;
    updateClock();
};