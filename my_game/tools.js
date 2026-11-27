const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// 矩形同士の当たり判定
function aabb(a, b) {
    return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
    );
}
