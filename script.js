const buttonColours = ["green", "red", "yellow", "blue"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;
let isPlayingSequence = false;

const levelTitle = document.getElementById("level-title");
const levelIndicator = document.getElementById("level-indicator");
const startBtn = document.getElementById("start-btn");
const container = document.querySelector(".container");

// Start Game
startBtn.addEventListener("click", function() {
    if (!started) {
        startGame();
    } else {
        // Allow restart
        startOver();
        startGame();
    }
});

// Keyboard controls
document.addEventListener("keydown", function(event) {
    if (!started) return;
    
    // Don't handle input if sequence is playing
    if (isPlayingSequence) return;

    const key = event.key.toLowerCase();
    let color = null;

    switch(key) {
        case 'q': color = 'green'; break;
        case 'w': color = 'red'; break;
        case 'a': color = 'yellow'; break;
        case 's': color = 'blue'; break;
    }

    if (color) {
        handleUserClick(color);
    }
});

// Click controls
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", function() {
        if (!started || isPlayingSequence) return;
        
        const userChosenColour = this.id;
        handleUserClick(userChosenColour);
    });
});

function startGame() {
    level = 0;
    gamePattern = [];
    started = true;
    startBtn.textContent = "Restart";
    nextSequence();
}

function handleUserClick(userChosenColour) {
    userClickedPattern.push(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length - 1);
}

function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function () {
                nextSequence();
            }, 1000);
        }
    } else {
        gameOver();
    }
}

function nextSequence() {
    userClickedPattern = [];
    level++;
    levelIndicator.textContent = "Level " + level;
    
    const randomNumber = Math.floor(Math.random() * 4);
    const randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    playSequence();
}

function playSequence() {
    isPlayingSequence = true;
    let i = 0;
    
    const intervalId = setInterval(() => {
        if (i >= gamePattern.length) {
            clearInterval(intervalId);
            isPlayingSequence = false;
            return;
        }
        
        const color = gamePattern[i];
        setTimeout(() => {
            animatePress(color, true); // true indicates it's the game playing
        }, 200); // Small delay for better visual separation
        
        i++;
    }, 800); // Time between flashes
}

function animatePress(currentColor, isGame = false) {
    const btn = document.getElementById(currentColor);
    btn.classList.add("pressed");
    
    // If it's the game playing, we might want a slightly longer press or different effect
    // For now, we use the same effect
    
    setTimeout(function() {
        btn.classList.remove("pressed");
    }, 300);
}

function gameOver() {
    levelIndicator.textContent = "Game Over, Press Start to Restart";
    
    document.body.classList.add("game-over");
    container.classList.add("shake");

    setTimeout(function () {
        document.body.classList.remove("game-over");
        container.classList.remove("shake");
    }, 200);

    startOver();
}

function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
    startBtn.textContent = "Start";
}
