// マウス：canvas の上の位置を覚えておく
const mouse = { x: -100, y: -100 };   // 最初は画面の外

canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();   // canvas が、ページのどこにあるか
  mouse.x = e.clientX - rect.left;               // canvas の左上からの位置に直す
  mouse.y = e.clientY - rect.top;
});

canvas.addEventListener("pointerleave", () => {
  mouse.x = -100;
  mouse.y = -100;
});

// 照準を描く（main.js の draw から呼ばれる）
function drawAim() {
  ctx.strokeStyle = "#ffd166";
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 2, 0, Math.PI * 2);
  ctx.fill();
}

canvas.addEventListener("pointerdown", (e) => {
  if (e.button === 0 && (gameState === "title" || gameState === "gameover")) {
    startGame();
  }
});
