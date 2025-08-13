let targetNumber = Math.floor(Math.random() * 100) + 1;
let timerStarted = false;
let countdown;
let timeLeft = 30;

function startTimer() {
    timerStarted = true;
    // Show initial time on timer
    document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`; 
    
    countdown = setInterval(() => {
        timeLeft--;
        // Update timer display at top
        document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;
        
        console.log(`Time left: ${timeLeft}s`);
        
        if (timeLeft <= 0) {
            clearInterval(countdown);
            document.getElementById('msg').innerText = "Time's up! You lost.";
            document.getElementById('but').disabled = true;
            playsound2();
        }
    }, 1000);
}

function guessing() {
    const guess = Number(document.getElementById('guessip').value);

    if (!timerStarted) {
        startTimer();
    }

    if (guess === targetNumber) {
        playsound();
        clearInterval(countdown);
        console.log("gamer");
        document.getElementById('msg').innerText = "🎉 You guessed right!";
        document.getElementById('win-popup').classList.remove('hidden'); // if win-popup exists
        document.getElementById('but').disabled = true;

    } else if (guess > targetNumber) {
        document.getElementById('msg').innerText = "Too high!";
    } else if (guess < targetNumber) {
        document.getElementById('msg').innerText = "Too low!";
    }
}

var v = new Audio("victory.mp3");
function playsound() {
    v.currentTime = 0;
    v.play();
}

var o = new Audio("over.mp3");
function playsound2() {
    o.currentTime = 0;
    o.play();
}
