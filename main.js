// 全体の流れ：状態管理 → 動かす → 当たり判定 → 描く
let gameState = "title";
let score = 0;

function resetGame() {
  resetPlayer();
  resetEnemies();
  score = 0;
  for (const key in keys) {
    keys[key] = false;
  }
}

function startGame() {
  resetGame();
  gameState = "play";
}

document.addEventListener("keydown", (e) => {
  if (e.repeat) return;
  if (e.code === "Enter" && (gameState === "title" || gameState === "gameover")) {
    startGame();
  } else if (e.code === "KeyP" || e.code === "Escape") {
    if (gameState === "play") {
      gameState = "pause";
    } else if (gameState === "pause") {
      gameState = "play";
    }
  } else if (e.code === "KeyR" && gameState !== "title") {
    startGame();
  }
});

window.addEventListener("blur", () => {
  for (const key in keys) keys[key] = false;
});

function update(dt) {
  if (gameState !== "play") return;
  const prevBottom = player.y + player.h;
  updatePlayer(dt);
  spawnEnemies(dt);
  updateEnemies(dt);
  collideWithEnemies(prevBottom);
}

function drawHud() {
  ctx.fillStyle = "#e8eeff";
  ctx.font = "16px monospace";
  ctx.textAlign = "left";
  ctx.fillText("HP = " + player.hp + "   SCORE = " + score + "   敵 = " + enemies.length, 10, 22);
}

function drawMessage(title, subtitle) {
  ctx.save();
  ctx.fillStyle = "rgba(11, 16, 32, 0.75)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = "center";
  ctx.fillStyle = "#e8eeff";
  ctx.font = "bold 40px sans-serif";
  ctx.fillText(title, canvas.width / 2, 150);
  ctx.font = "18px sans-serif";
  ctx.fillText(subtitle, canvas.width / 2, 192);
  if (gameState === "gameover") {
    ctx.fillText("SCORE = " + score, canvas.width / 2, 230);
  }
  ctx.restore();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawStage();
  if (gameState === "title") {
    drawMessage("MY GAME", "Enter またはクリックでスタート");
  } else {
    drawEnemies();
    drawPlayer();
    drawHud();
    if (gameState === "pause") {
      drawMessage("PAUSE", "P または Esc で再開");
    }
    if (gameState === "gameover") {
      drawMessage("GAME OVER", "Enter またはクリックでやり直し");
    }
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

resetGame();
requestAnimationFrame(loop);
