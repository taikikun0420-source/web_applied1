// プレイヤー：7-2の四角と状態ごとの色を使用（7-3・7-4の画像アニメは省略）
const GRAVITY = 2000;
const JUMP_SPEED = 700;
const MOVE_SPEED = 240;
const MAX_JUMPS = 2;
const FALL_GRAVITY_RATE = 2;

const MAX_HP = 3;
const HIT_TIME = 1;

const player = { x: 80, y: 20, w: 32, h: 32, vx: 0, vy: 0, isGrounded: false, jumpsLeft: MAX_JUMPS, state: "idle", hp: MAX_HP, hitTimer: 0 };

const STATE_COLORS = {
  idle: "#7ef5e1",
  run: "#6dd3ff",
  jump: "#ffd166",
  fall: "#ff9999"
};

const keys = {};
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowLeft" || e.code === "ArrowRight") {
    e.preventDefault();
  }
  keys[e.code] = true;
  if (gameState === "play" && !e.repeat && e.code === "Space" && player.jumpsLeft > 0) {
    player.vy = -JUMP_SPEED;
    player.jumpsLeft = player.jumpsLeft - 1;
  }
});
document.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});

function collideWithFloor() {
  if (player.y + player.h > floor.y) {
    player.y = floor.y - player.h;
    player.vy = 0;
    player.isGrounded = true;
    player.jumpsLeft = MAX_JUMPS;
  } else {
    player.isGrounded = false;
  }
}

function decideState() {
  if (!player.isGrounded) {
    if (player.vy < 0) {
      return "jump";
    }
    return "fall";
  }
  if (player.vx !== 0) {
    return "run";
  }
  return "idle";
}

function updatePlayer(dt) {
  // 無敵時間を減らす
  player.hitTimer = Math.max(0, player.hitTimer - dt);
  player.vx = 0;
  if (keys["ArrowRight"]) {
    player.vx = MOVE_SPEED;
  }
  if (keys["ArrowLeft"]) {
    player.vx = -MOVE_SPEED;
  }
  player.x = player.x + player.vx * dt;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  const g = player.vy > 0 ? GRAVITY * FALL_GRAVITY_RATE : GRAVITY;
  player.vy = player.vy + g * dt;
  player.y = player.y + player.vy * dt;
  collideWithFloor();
  player.state = decideState();
}

function drawPlayer() {
  ctx.save();
  // 無敵時間中は半透明にする
  if (player.hitTimer > 0) {
    ctx.globalAlpha = 0.5;
  }
  ctx.fillStyle = STATE_COLORS[player.state];
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.restore();
}

function resetPlayer() {
  player.x = 80;
  player.y = 20;
  player.vx = 0;
  player.vy = 0;
  player.isGrounded = false;
  player.jumpsLeft = MAX_JUMPS;
  player.state = "idle";
  player.hp = MAX_HP;
  player.hitTimer = 0;
}
