// 敵：作る・入れる・動かす・踏まれたら倒す・描く
const MAX_ENEMIES = 6;

function createEnemy(x, vx, type = "normal") {
  return {
    x: x,
    y: floor.y - 32,
    w: 32,
    h: 32,
    vx: vx,
    vy: 0,           
    alive: true,
    type: type,
    startX: x,
    jumpTimer: 0     
  };
}

let enemies = [];
let spawnTimer = 0;
let nextSpawn = 2;

function resetEnemies() {
  enemies = [];
  enemies.push(createEnemy(200, 80));
  enemies.push(createEnemy(380, -120));
  enemies.push(createEnemy(540, 60));

  // 見回りをする敵
  enemies.push(createEnemy(100, 50, "mihari"));

  
  enemies.push(createEnemy(300, 70, "jump"));

  spawnTimer = 0;
  nextSpawn = 2;
}

function spawnEnemies(dt) {
  spawnTimer = spawnTimer + dt;

  if (spawnTimer >= nextSpawn) {
    if (enemies.length < MAX_ENEMIES) {
      if (Math.random() < 0.5) {
        enemies.push(createEnemy(camera.x, 100));
      } else {
        enemies.push(createEnemy(camera.x + canvas.width - 32, -100));
      }
    }

    spawnTimer = 0;
    nextSpawn = 1 + Math.random() * 2;
  }
}

function updateEnemies(dt) {
  for (const enemy of enemies) {
    enemy.x = enemy.x + enemy.vx * dt;

    // 見回りをする敵
    if (enemy.type === "mihari") {
      if (enemy.x < enemy.startX - 80) {
        enemy.x = enemy.startX - 80;
        enemy.vx = -enemy.vx;
      }

      if (enemy.x > enemy.startX + 80) {
        enemy.x = enemy.startX + 80;
        enemy.vx = -enemy.vx;
      }
    }

    // 通常の敵とジャンプする敵
    else {
      if (enemy.x < 0) {
        enemy.x = 0;
        enemy.vx = -enemy.vx;
      }

      if (enemy.x + enemy.w > STAGE_W) {
        enemy.x = STAGE_W - enemy.w;
        enemy.vx = -enemy.vx;
      }
    }

    
    if (enemy.type === "jump") {

      // タイマーを進める
      enemy.jumpTimer = enemy.jumpTimer + dt;

      // 2秒経過していて、床にいるならジャンプ
      if (enemy.jumpTimer >= 2 &&
          enemy.y + enemy.h >= floor.y) {

        enemy.vy = -400;
        enemy.jumpTimer = 0;
      }

      // 重力
      enemy.vy = enemy.vy + 1000 * dt;

      // 縦方向に移動
      enemy.y = enemy.y + enemy.vy * dt;

      // 床に着地する
      if (enemy.y + enemy.h >= floor.y) {
        enemy.y = floor.y - enemy.h;
        enemy.vy = 0;
      }
    }
  }
}

function collideWithEnemies(prevBottom) {
  const falling = player.vy > 0;
  for (const enemy of enemies) {
    if (aabb(player, enemy) &&
        prevBottom <= enemy.y &&
        falling) {

      enemy.alive = false;
      addExplosion(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);
      player.vy = -JUMP_SPEED / 2;
      score = score + 1;

    } else if (aabb(player, enemy) &&
               player.hitTimer <= 0) {

      player.hp = player.hp - 1;
      player.hitTimer = HIT_TIME;
    }
  }

  enemies = enemies.filter((enemy) => enemy.alive);
}

function drawEnemies() {
  for (const enemy of enemies) {

    if (enemy.type === "mihari") {
      ctx.fillStyle = "#ffa500";

    } else if (enemy.type === "jump") {
      ctx.fillStyle = "#a855f7";

    } else {
      ctx.fillStyle = "#ff6b6b";
    }

    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }

  ctx.fillStyle = "#e8eeff";
  ctx.font = "14px monospace";
  ctx.fillText("敵 = " + enemies.length, 10, 40);
}