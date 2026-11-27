const keys = {};
let gameState = "playing";
let score = 0;
let lastTime = 0;

window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    if (e.code === "Space" || e.code === "ArrowLeft" || e.code === "ArrowRight") {
        e.preventDefault();
    }
    if (e.repeat) return;
    if (e.code === "Space" && gameState === "playing") jumpPlayer();
    if (e.code === "KeyP") {
        if (gameState === "playing") gameState = "paused";
        else if (gameState === "paused") gameState = "playing";
    }
    if (e.code === "KeyR") resetGame();
});

window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
});

function resetGame() {
    resetPlayer();
    resetEnemies();
    score = 0;
    gameState = "playing";
}

function update(dt) {
    if (gameState !== "playing") return;
    updatePlayer(dt);
    updateEnemies(dt);
    collideWithEnemies();
}

function drawUI() {
    ctx.fillStyle = "white";
    ctx.font = "20px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("HP : " + player.hp, 20, 30);
    ctx.fillText("SCORE : " + score, 20, 60);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStage();
    drawPlayer();
    drawEnemies();
    drawUI();
    drawAim();
    if (gameState === "paused" || gameState === "gameover") {
        ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        ctx.font = "40px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(gameState === "paused" ? "PAUSE" : "GAME OVER", canvas.width / 2, canvas.height / 2);
        if (gameState === "gameover") {
            ctx.font = "20px sans-serif";
            ctx.fillText("Press R to Restart", canvas.width / 2, canvas.height / 2 + 40);
        }
    }
}

function loop(now) {
    if (lastTime === 0) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

resetGame();
requestAnimationFrame(loop);
