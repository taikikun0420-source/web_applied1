const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");

// 持つもの：TILE、map、STAGE_W、floor、camera、blocksOf、goalOf
// 毎回どう変えるか：updateCamera
// どう描くか：drawStage

const TILE = 40;

// "#" はブロック、"G" はゴール（１１-６）、"." はなにもない。横40列×縦9行
const map = [
  "........................................",
  "........................................",
  "........................................",
  "...........................####.........",
  "..........###...........................",
  "...................###..................",
  "....###.......#..........#....##........",
  "..............#..........#....##......G.",
  "########################################",
];

const STAGE_W = map[0].length * TILE;
const floor = { y: 320 };
const camera = { x: 0 };

// ブロックの場所を四角の配列にして返す
function blocksOf() {
  const blocks = [];
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] === "#") {
        blocks.push({ x: col * TILE, y: row * TILE, w: TILE, h: TILE });
      }
    }
  }
  return blocks;
}

// ゴールの場所を四角にして返す（１１-６）
function goalOf() {
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] === "G") {
        return { x: col * TILE, y: row * TILE, w: TILE, h: TILE };
      }
    }
  }
  return null;
}

// カメラ：プレイヤーを追い、ステージの端で止める
function updateCamera() {
  camera.x = player.x + player.w / 2 - canvas.width / 2;
  if (camera.x < 0) {
    camera.x = 0;
  }
  if (camera.x > STAGE_W - canvas.width) {
    camera.x = STAGE_W - canvas.width;
  }
}

function drawStage() {
  ctx.fillStyle = "#203060";
  for (const b of blocksOf()) {
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }

  const goal = goalOf();
  if (goal) {
    ctx.fillStyle = "#facc15";
    ctx.fillRect(goal.x + 16, goal.y, 8, goal.h);
    ctx.fillRect(goal.x + 24, goal.y, 14, 10);
  }
}
