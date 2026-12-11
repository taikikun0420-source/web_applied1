// 全体の流れ：動かす → 当たり判定 → 描く
let gameState = "title";
let score = 0;

function resetGame() {
  resetPlayer();
  resetEnemies();
  resetBars();               // ９-５
  resetBullets();            // １０-５
  resetChasers();            // １０-６
  score = 0;
}

function startGame() {
  resetGame();
  gameState = "play";
}

document.addEventListener("keydown", (e) => {
  if (e.repeat) {
    return;
  }
  if (e.code === "Enter" && (gameState === "title" || gameState === "gameover")) {
    startGame();
  }
  if (e.code === "KeyP") {
    if (gameState === "play") {
      gameState = "pause";
    } else if (gameState === "pause") {
      gameState = "play";
    }
  }
});

canvas.addEventListener("pointerdown", () => {
  if (gameState === "title" || gameState === "gameover") {
    startGame();
  }
});

function update(dt) {
  if (gameState !== "play") {
    return;
  }
  const prevBottom = player.y + player.h;
  updatePlayer(dt);
  spawnEnemies(dt);
  updateEnemies(dt);
  collideWithEnemies(prevBottom);
  updateBars(dt);
  collideWithBars();         // ９-５
  updateBullets(dt);         // １０-５
  collideBullets();          // １０-５
  updateChasers(dt);         // １０-６
  collideWithChasers();      // １０-６
  if (player.hp <= 0) {
    gameState = "gameover";
  }
}

function drawMessage(text, sub) {
  ctx.fillStyle = "#e8eeff";
  ctx.textAlign = "center";
  ctx.font = "32px sans-serif";
  ctx.fillText(text, canvas.width / 2, 150);
  ctx.font = "16px sans-serif";
  ctx.fillText(sub, canvas.width / 2, 190);
  ctx.textAlign = "left";
  ctx.font = "14px monospace";
}

function drawHud() {
  ctx.fillStyle = "#e8eeff";
  ctx.fillText("SCORE " + score, 500, 20);
  ctx.strokeStyle = "#e8eeff";
  ctx.strokeRect(500, 30, 120, 12);
  ctx.fillStyle = "#7ef5e1";
  ctx.fillRect(500, 30, 120 * player.hp / MAX_HP, 12);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawStage();
  if (gameState === "title") {
    drawMessage("", "Enter かクリックで始める");
    drawAim();
    return;
  }
  drawEnemies();
  drawBars();                // ９-５
  drawChasers();             // １０-６
  drawPlayer();
  drawCannon();              // ９-６
  drawBullets();             // １０-５
  drawHud();
  if (gameState === "pause") {
    drawMessage("PAUSE", "P でつづける");
  }
  if (gameState === "gameover") {
    drawMessage("GAME OVER", "SCORE " + score + "　Enter かクリックでもう一度");
  }
  drawAim();
}

let last = performance.now();

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.033);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
