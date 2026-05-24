import { startBGM } from "./music.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");

function unlockAudio() {
  startBGM();
}
window.addEventListener("keydown", unlockAudio, { once: true });
canvas.addEventListener("click", unlockAudio, { once: true });

const VIEW_W = canvas.width;
const VIEW_H = canvas.height;
const GRAVITY = 0.6;
const JUMP = -13;
const MOVE_SPEED = 5;
const LEVEL_W = 2400;
const GROUND_Y = 320;
const PLAYER_SIZE = 32;
const SPIN_SPEED = 0.14;
const TRAIL_LENGTH = 12;

const keys = { Space: false };
const trail = [];

const playerSprite = new Image();
playerSprite.src = "src/assets/square.png";

const player = {
  x: 80,
  y: GROUND_Y - PLAYER_SIZE,
  vx: 0,
  vy: 0,
  size: PLAYER_SIZE,
  onGround: false,
  angle: 0,
};

const endZone = { x: LEVEL_W - 120, y: GROUND_Y - 80, w: 80, h: 80 };

const spikes = [
  { x: 420, w: 40 },
  { x: 468, w: 40 },
  { x: 900, w: 40 },
  { x: 948, w: 40 },
  { x: 1400, w: 40 },
  { x: 1448, w: 40 },
  { x: 1900, w: 40 },
];

/** x, y = top-left; y is top edge of platform */
const platforms = [
  { x: 520, y: 268, w: 110, h: 14 },
  { x: 680, y: 228, w: 100, h: 14 },
  { x: 820, y: 252, w: 90, h: 14 },
  { x: 1020, y: 218, w: 120, h: 14 },
  { x: 1180, y: 248, w: 95, h: 14 },
  { x: 1320, y: 210, w: 110, h: 14 },
  { x: 1580, y: 235, w: 105, h: 14 },
  { x: 1720, y: 262, w: 100, h: 14 },
];

/** y = top edge (screen top); spikes hang from platform bottom */
const ceilingPlatforms = [
  { x: 620, y: 0, w: 140, h: 16, spikes: [{ x: 16, w: 36 }, { x: 60, w: 36 }] },
  { x: 980, y: 0, w: 120, h: 16, spikes: [{ x: 12, w: 36 }, { x: 56, w: 36 }] },
  { x: 1280, y: 0, w: 130, h: 16, spikes: [{ x: 14, w: 36 }, { x: 58, w: 36 }] },
  { x: 1680, y: 0, w: 125, h: 16, spikes: [{ x: 10, w: 36 }, { x: 54, w: 36 }] },
];

let cameraX = 0;
let won = false;
let dead = false;

function reset() {
  player.x = 80;
  player.y = GROUND_Y - PLAYER_SIZE;
  player.vx = 0;
  player.vy = 0;
  player.onGround = false;
  player.angle = 0;
  cameraX = 0;
  won = false;
  dead = false;
  statusEl.textContent = "";
  trail.length = 0;
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function playerRect() {
  return { x: player.x, y: player.y, w: player.size, h: player.size };
}

function spikeHitboxes() {
  const boxes = [];
  for (const spike of spikes) {
    boxes.push({
      x: spike.x,
      y: GROUND_Y - 24,
      w: spike.w,
      h: 24,
    });
  }
  for (const cp of ceilingPlatforms) {
    const baseY = cp.y + cp.h;
    for (const s of cp.spikes) {
      boxes.push({
        x: cp.x + s.x,
        y: baseY,
        w: s.w,
        h: 28,
      });
    }
  }
  return boxes;
}

function resolveCeilingBonk(prevY) {
  if (player.vy >= 0) return;

  const pr = playerRect();
  const head = player.y;
  const prevHead = prevY;

  for (const cp of ceilingPlatforms) {
    const bottom = cp.y + cp.h;
    const overlapsX = pr.x + pr.w > cp.x && pr.x < cp.x + cp.w;
    if (overlapsX && head <= bottom && prevHead >= bottom) {
      player.y = bottom;
      player.vy = 0;
    }
  }
}

function resolveLanding(prevY) {
  if (player.vy < 0) {
    player.onGround = false;
    return;
  }

  const feet = player.y + player.size;
  const prevBottom = prevY + player.size;
  const pr = playerRect();
  let landY = null;

  if (prevBottom <= GROUND_Y && feet >= GROUND_Y) {
    landY = GROUND_Y;
  }

  for (const p of platforms) {
    const onTop =
      pr.x + pr.w > p.x &&
      pr.x < p.x + p.w &&
      prevBottom <= p.y &&
      feet >= p.y;
    if (onTop && (landY === null || p.y < landY)) {
      landY = p.y;
    }
  }

  if (landY !== null) {
    player.y = landY - player.size;
    player.vy = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }
}

function update() {
  if (won || dead) return;

  const wasOnGround = player.onGround;
  const prevY = player.y;

  player.vx = MOVE_SPEED;

  player.vy += GRAVITY;
  player.x += player.vx;
  player.y += player.vy;

  if (player.x < 0) player.x = 0;
  if (player.x + player.size > LEVEL_W) player.x = LEVEL_W - player.size;

  resolveLanding(prevY);
  resolveCeilingBonk(prevY);

  if (keys.Space && player.onGround) {
    player.vy = JUMP;
    player.onGround = false;
  }

  if (!player.onGround) {
    player.angle += SPIN_SPEED;
  } else if (!wasOnGround) {
    const quarter = Math.PI / 2;
    player.angle = Math.round(player.angle / quarter) * quarter;
  }

  for (const box of spikeHitboxes()) {
    if (rectsOverlap(playerRect(), box)) {
      dead = true;
      statusEl.textContent = "실패! R 키로 재시작";
      return;
    }
  }

  if (rectsOverlap(playerRect(), endZone)) {
    won = true;
    statusEl.textContent = "클리어! 레벨 끝에 도달했습니다.";
  }

  cameraX = player.x - VIEW_W * 0.35;
  if (cameraX < 0) cameraX = 0;
  if (cameraX > LEVEL_W - VIEW_W) cameraX = LEVEL_W - VIEW_W;

  trail.push({ x: player.x, y: player.y, angle: player.angle });
  if (trail.length > TRAIL_LENGTH) trail.shift();
}

function drawGround() {
  ctx.fillStyle = "#2d2d44";
  ctx.fillRect(0, GROUND_Y, LEVEL_W, VIEW_H - GROUND_Y);
  ctx.strokeStyle = "#00ffcc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  ctx.lineTo(LEVEL_W, GROUND_Y);
  ctx.stroke();
}

function drawPlatforms() {
  for (const p of platforms) {
    ctx.fillStyle = "#3a3a5c";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = "#00ffcc";
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
  }
}

function drawCeilingPlatforms() {
  for (const cp of ceilingPlatforms) {
    ctx.fillStyle = "#3a3a5c";
    ctx.fillRect(cp.x, cp.y, cp.w, cp.h);
    ctx.strokeStyle = "#00ffcc";
    ctx.lineWidth = 2;
    ctx.strokeRect(cp.x, cp.y, cp.w, cp.h);

    const baseY = cp.y + cp.h;
    ctx.fillStyle = "#ff4466";
    for (const s of cp.spikes) {
      const baseX = cp.x + s.x;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(baseX + s.w / 2, baseY + 28);
      ctx.lineTo(baseX + s.w, baseY);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawSpikes() {
  ctx.fillStyle = "#ff4466";
  for (const spike of spikes) {
    const baseX = spike.x;
    const baseY = GROUND_Y;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(baseX + spike.w / 2, baseY - 28);
    ctx.lineTo(baseX + spike.w, baseY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawEndZone() {
  ctx.fillStyle = "rgba(0, 255, 136, 0.25)";
  ctx.fillRect(endZone.x, endZone.y, endZone.w, endZone.h);
  ctx.strokeStyle = "#00ff88";
  ctx.lineWidth = 3;
  ctx.strokeRect(endZone.x, endZone.y, endZone.w, endZone.h);
  ctx.fillStyle = "#00ff88";
  ctx.font = "14px system-ui";
  ctx.fillText("GOAL", endZone.x + 18, endZone.y + 45);
}

function drawTrail() {
  const half = player.size / 2;
  for (let i = 0; i < trail.length; i++) {
    const t = trail[i];
    const alpha = ((i + 1) / (trail.length + 1)) * 0.55;
    const cx = t.x + half;
    const cy = t.y + half;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t.angle);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(-half, -half, player.size, player.size);
    ctx.restore();
  }
}

function drawPlayerSprite(cx, cy, angle, alpha = 1) {
  if (!playerSprite.complete || playerSprite.naturalWidth === 0) return;

  const half = player.size / 2;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.drawImage(playerSprite, -half, -half, player.size, player.size);
  ctx.restore();
}

function drawPlayer() {
  const half = player.size / 2;
  const cx = player.x + half;
  const cy = player.y + half;
  const alpha = won ? 1 : dead ? 0.45 : 1;

  if (playerSprite.complete && playerSprite.naturalWidth > 0) {
    drawPlayerSprite(cx, cy, player.angle, alpha);
    return;
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(player.angle);
  ctx.fillStyle = "#ffcc00";
  ctx.fillRect(-half, -half, player.size, player.size);
  ctx.restore();
}

function render() {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);

  ctx.save();
  ctx.translate(-cameraX, 0);

  drawGround();
  drawPlatforms();
  drawCeilingPlatforms();
  drawSpikes();
  drawEndZone();
  drawTrail();
  drawPlayer();

  ctx.restore();
}

function loop() {
  update();
  render();
  requestAnimationFrame(loop);
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    keys.Space = true;
    e.preventDefault();
  }
  if (e.code === "KeyR") reset();
});

window.addEventListener("keyup", (e) => {
  if (e.code === "Space") keys.Space = false;
});

reset();
loop();
