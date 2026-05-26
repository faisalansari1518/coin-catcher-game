let player = document.getElementById("player");
let coin = document.getElementById("coin");
let scoreText = document.getElementById("score");
let gameOverText = document.getElementById("gameOver");

let playerLeft = 210;
let coinTop = 0;
let coinLeft = Math.floor(Math.random() * 470);
let score = 0;
let gameOver = false;

coin.style.left = coinLeft + "px";

document.addEventListener("keydown", function(event) {
    if (gameOver) return;

    if (event.key === "ArrowLeft" && playerLeft > 0) {
        playerLeft -= 20;
    }

    if (event.key === "ArrowRight" && playerLeft < 420) {
        playerLeft += 20;
    }

    player.style.left = playerLeft + "px";
});

function dropCoin() {
    if (gameOver) return;

    coinTop += 5;
    coin.style.top = coinTop + "px";

    let playerTop = 460;

    if (
        coinTop >= playerTop &&
        coinLeft + 30 >= playerLeft &&
        coinLeft <= playerLeft + 80
    ) {
        score++;
        scoreText.innerText = score;
        resetCoin();
    }

    if (coinTop > 500) {
        gameOver = true;
        gameOverText.innerText = "Game Over! Final Score: " + score;
    }
}

function resetCoin() {
    coinTop = 0;
    coinLeft = Math.floor(Math.random() * 470);
    coin.style.top = coinTop + "px";
    coin.style.left = coinLeft + "px";
}

function restartGame() {
    score = 0;
    coinTop = 0;
    playerLeft = 210;
    gameOver = false;

    scoreText.innerText = score;
    gameOverText.innerText = "";
    player.style.left = playerLeft + "px";
    resetCoin();
}

setInterval(dropCoin, 30);