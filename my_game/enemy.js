let enemies = [];
const SPAWN_TIME = 3;
let spawnTimer = 0;

function createEnemy(x, speed, type) {
    return {
        x: x, y: floor.y - 30, w: 30, h: 30,
        vx: speed, type: type
    };
}

function resetEnemies() {
    enemies = [
        createEnemy(350, 80, "normal"),
        createEnemy(500, -100, "normal"),
        createEnemy(650, 60, "faster")
    ];
    spawnTimer = 0;
}

function spawnEnemy() {
    const x = Math.random() < 0.5 ? 0 : canvas.width - 30;
    const speed = x === 0 ? 100 : -100;
    enemies.push(createEnemy(x, speed, "normal"));
}

function updateEnemies(dt) {
    // 一定時間ごとに敵を生成
    spawnTimer += dt;
    if (spawnTimer >= SPAWN_TIME) {
        spawnTimer = 0;
        spawnEnemy();
    }
    for (const enemy of enemies) {
        // だんだん速くなる敵
        if (enemy.type === "faster") {
            if (enemy.vx > 0) enemy.vx += 20 * dt;
            else enemy.vx -= 20 * dt;
        }
        enemy.x += enemy.vx * dt;
        if (enemy.x < 0) {
            enemy.x = 0;
            enemy.vx = Math.abs(enemy.vx);
        }
        if (enemy.x + enemy.w > canvas.width) {
            enemy.x = canvas.width - enemy.w;
            enemy.vx = -Math.abs(enemy.vx);
        }
    }
}

function collideWithEnemies() {
    if (player.hitTimer > 0) return;
    for (const enemy of enemies) {
        if (aabb(player, enemy)) {
            player.hp--;
            player.hitTimer = HIT_TIME;
            if (player.hp <= 0) {
                player.hp = 0;
                gameState = "gameover";
            }
            break;
        }
    }
}

function drawEnemies() {
    for (const enemy of enemies) {
        ctx.fillStyle = enemy.type === "faster" ? "#ff9900" : "#ff4444";
        ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
    }
}
