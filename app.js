const display = document.getElementById("display");
let timer = null;
let start_time = 0;
let elapsed_time = 0;
let isRuning = false;

function start() {
    if (!isRuning) {
        start_time = Date.now() - elapsed_time;
        timer = setInterval(update, 10);
        isRuning = true;
    }
}
function stop() {
    if (isRuning) {
        clearInterval(timer);
        ElementInternals = Date.now() - start_time;
        isRuning = false;
    }
}
function reset() {
    clearInterval(timer);
    start_time = 0;
    elapsed_time = 0;
    isRuning = false;
    display.textContent = "00:00:00:00";
}

function update() {
    const current_time = Date.now();
    elapsed_time = current_time - start_time;
    let hours = Math.floor(elapsed_time / (1000 * 60 * 60));
    let minutes = Math.floor(elapsed_time / (1000 * 60) % 60);
    let seconds = Math.floor(elapsed_time / 1000 % 60);
    let miliisecond = Math.floor(elapsed_time % 1000 / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    miliisecond = String(miliisecond).padStart(2, "0");

    display.textContent = `${hours}:${minutes}:${seconds}:${miliisecond}`;
}