// マウスの位置を覚える
const mouse = { x: -100, y: -100 };

canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
});

// 照準を描く
function drawAim() {
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mouse.x - 18, mouse.y);
    ctx.lineTo(mouse.x + 18, mouse.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mouse.x, mouse.y - 18);
    ctx.lineTo(mouse.x, mouse.y + 18);
    ctx.stroke();
}

canvas.addEventListener("pointerdown", (e) => {
    if (gameState !== "playing" || e.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    // クリックした位置に敵がいるか
    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        if (mouse.x >= enemy.x && mouse.x <= enemy.x + enemy.w &&
            mouse.y >= enemy.y && mouse.y <= enemy.y + enemy.h) {
            enemies.splice(i, 1);
            score += 100;
            break;
        }
    }
});

canvas.addEventListener("pointerleave", () => {
    mouse.x = -100;
    mouse.y = -100;
});
