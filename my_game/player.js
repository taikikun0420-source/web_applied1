const GRAVITY = 1800;
const MOVE_SPEED = 240;
const JUMP_SPEED = 700;
const MAX_JUMPS = 2;
const FALL_GRAVITY_RATE = 2;
const MAX_HP = 3;
const HIT_TIME = 1;

const player = {
    x: 100, y: 300, w: 40, h: 40,
    vx: 0, vy: 0,
    jumps: 0, hp: MAX_HP, hitTimer: 0,
    state: "idle"
};

// ジャンプ
function jumpPlayer() {
    if (player.jumps < MAX_JUMPS) {
        player.vy = -JUMP_SPEED;
        player.jumps++;
    }
}

function updatePlayer(dt) {
    // 無敵時間を減らす
    player.hitTimer = Math.max(0, player.hitTimer - dt);
    // 左右移動
    player.vx = 0;
    if (keys["ArrowLeft"] || keys["KeyA"]) player.vx = -MOVE_SPEED;
    if (keys["ArrowRight"] || keys["KeyD"]) player.vx = MOVE_SPEED;
    player.x += player.vx * dt;
    // 重力
    if (player.vy > 0) {
        player.vy += GRAVITY * FALL_GRAVITY_RATE * dt;
    } else {
        player.vy += GRAVITY * dt;
    }
    player.y += player.vy * dt;
    // 床との当たり判定
    if (player.y + player.h >= floor.y) {
        player.y = floor.y - player.h;
        player.vy = 0;
        player.jumps = 0;
    }
    // 画面外に出ないようにする
    if (player.x < 0) player.x = 0;
    if (player.x + player.w > canvas.width) player.x = canvas.width - player.w;
    // 状態の変更
    if (player.y + player.h < floor.y) {
        player.state = "jump";
    } else if (player.vx !== 0) {
        player.state = "walk";
    } else {
        player.state = "idle";
    }
}

function drawPlayer() {
    // 無敵時間中は点滅する
    if (player.hitTimer > 0 && Math.floor(player.hitTimer * 10) % 2 === 0) return;
    ctx.fillStyle = "#4da6ff";
    ctx.fillRect(player.x, player.y, player.w, player.h);
}

function resetPlayer() {
    player.x = 100;
    player.y = 300;
    player.vx = 0;
    player.vy = 0;
    player.jumps = 0;
    player.hp = MAX_HP;
    player.hitTimer = 0;
    player.state = "idle";
}
