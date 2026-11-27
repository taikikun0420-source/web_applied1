const floor = {
    x: 0,
    y: 400,
    w: canvas.width,
    h: 50
};

function drawStage() {
    ctx.fillStyle = "#222222";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#666666";
    ctx.fillRect(floor.x, floor.y, floor.w, floor.h);
}
