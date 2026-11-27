// 敵：作る・入れる・動かす・踏まれたら倒す・描く
function createEnemy(x, vx) {
  return { x: x, y: floor.y - 32, w: 32, h: 32, vx: vx, alive: true };
}

let enemies = [];
const MAX_ENEMIES = 6;
let spawnTimer = 0;
let nextSpawn = 2;

function resetEnemies() {
  enemies = [];
  enemies.push(createEnemy(200, 80));
  enemies.push(createEnemy(380, -120));
  enemies.push(createEnemy(540, 60));
  spawnTimer = 0;
  nextSpawn = 2;
}

// 一定時間ごとに敵を出す（最大6体）
function spawnEnemies(dt) {
  spawnTimer += dt;
  if (spawnTimer >= nextSpawn) {
    spawnTimer = 0;
    nextSpawn = 1 + Math.random() * 2;
    if (enemies.length < MAX_ENEMIES) {
      const left = Math.random() < 0.5;
      const x = left ? 0 : canvas.width - 32;
      const vx = (left ? 1 : -1) * (60 + Math.random() * 60);
      enemies.push(createEnemy(x, vx));
    }
  }
}

function updateEnemies(dt) {
  for (const enemy of enemies) {
    enemy.x = enemy.x + enemy.vx * dt;
    if (enemy.x < 0) {
      enemy.x = 0;
      enemy.vx = -enemy.vx;
    }
    if (enemy.x + enemy.w > canvas.width) {
      enemy.x = canvas.width - enemy.w;
      enemy.vx = -enemy.vx;
    }
  }
}

function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (!enemy.alive || !aabb(player, enemy)) continue;
    if (prevBottom <= enemy.y && player.vy > 0) {
      enemy.alive = false;
      player.y = enemy.y - player.h;
      player.vy = -JUMP_SPEED / 2;
      player.isGrounded = false;
      score += 100;
    } else if (player.hitTimer <= 0) {
      player.hp = Math.max(0, player.hp - 1);
      player.hitTimer = HIT_TIME;
      if (player.hp === 0) {
        gameState = "gameover";
        break;
      }
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);
}

function drawEnemies() {
  ctx.fillStyle = "#ff6b6b";
  for (const enemy of enemies) {
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }
}
