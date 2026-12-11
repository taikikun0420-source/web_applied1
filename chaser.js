// 近づくと追いかけてくる敵：作る・入れる・動かす・描く（１０-６）
const CHASE_SPEED = 90;
const SIGHT = 160;
const CHASER_SIZE = 28;

// ① 作る：はじめにいる所（中心）
function createChaser(cx, cy) {
  return { x: cx - CHASER_SIZE / 2, y: cy - CHASER_SIZE / 2, w: CHASER_SIZE, h: CHASER_SIZE, found: false };
}

// ② 入れる
let chasers = [];

// 最初の値（main.js の resetGame から呼ばれる）
function resetChasers() {
  chasers = [];
  chasers.push(createChaser(560, 200));
}

// ③ 動かす：見える範囲より近ければ、プレイヤーの方へ進む
function updateChasers(dt) {
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  for (const c of chasers) {
    // 敵の中心からプレイヤーの中心への差
    const dx = pcx - (c.x + c.w / 2);
    const dy = pcy - (c.y + c.h / 2);
    // 差の長さ（距離）を出す
    const dist = Math.hypot(dx, dy);
    // 気づいたか
    c.found = dist < SIGHT;
    // 気づいていて、距離が0より大きければ
    if (c.found && dist > 0) {
      c.x = c.x + dx / dist * CHASE_SPEED * dt;
      c.y = c.y + dy / dist * CHASE_SPEED * dt;
    }
  }
}

// 当たったら HP を減らす（８-１と同じ）
function collideWithChasers() {
  if (player.hitTimer > 0) {
    return;
  }
  for (const c of chasers) {
    if (aabb(player, c)) {
      player.hp = player.hp - 1;
      player.hitTimer = HIT_TIME;
      return;
    }
  }
}

// ④ 描く：見える範囲の円と、敵
function drawChasers() {
  for (const c of chasers) {
    const cx = c.x + c.w / 2;
    const cy = c.y + c.h / 2;
    ctx.strokeStyle = "#334155";
    ctx.beginPath();
    ctx.arc(cx, cy, SIGHT, 0, Math.PI * 2);
    ctx.stroke();
    if (c.found) {
      ctx.fillStyle = "#c084fc";
    } else {
      ctx.fillStyle = "#64748b";
    }
    ctx.fillRect(c.x, c.y, c.w, c.h);
  }
}
