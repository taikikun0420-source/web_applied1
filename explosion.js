const EXPLOSION_SIZE = 64;
const EXPLOSION_COUNT = 8;
const EXPLOSION_FRAME_TIME = 0.05;

const explosionImg = new Image();
explosionImg.src = "explosion.png";

let explosions = [];

function resetExplosions() {
  explosions = [];
}

function addExplosion(x, y) {
  explosions.push({
    x: x,
    y: y,
    frameIndex: 0,
    frameTimer: 0
  });
}

function updateExplosions(dt) {
  for (const ex of explosions) {
    ex.frameTimer += dt;

    while (ex.frameTimer >= EXPLOSION_FRAME_TIME) {
      ex.frameIndex++;
      ex.frameTimer -= EXPLOSION_FRAME_TIME;
    }
  }

  explosions = explosions.filter(
    (ex) => ex.frameIndex < EXPLOSION_COUNT
  );
}

function drawExplosions() {
  if (!explosionImg.complete || !explosionImg.naturalWidth) return;

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  for (const ex of explosions) {
    ctx.drawImage(
      explosionImg,
      ex.frameIndex * EXPLOSION_SIZE, 0,
      EXPLOSION_SIZE, EXPLOSION_SIZE,
      ex.x - EXPLOSION_SIZE / 2,
      ex.y - EXPLOSION_SIZE / 2,
      EXPLOSION_SIZE, EXPLOSION_SIZE
    );
  }

  ctx.restore();
}