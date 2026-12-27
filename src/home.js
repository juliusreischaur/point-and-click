import { INK, box, clamp01, ease, fillInk, grad, ink, lerp, line, oval, poly, shaded, shadow, shape } from "./art.js?v=fox-art";
import { drawFox, drawFoxHead } from "./fox.js?v=fox-art";

export const HOME_START_X = 270;

export const WAKE = {
  phone: 220,
  face: 360,
  sit: 490,
  out: 700,
  stand: 840,
  end: 900,
};

export const SHOTS = {
  "shot-room": 100,
  "shot-phone": WAKE.phone + 70,
  "shot-face": WAKE.face + 80,
  "shot-yawn": WAKE.sit + 100,
  "shot-out": WAKE.out + 110,
};

export const HOME_SPOTS = [
  { id: "badge", name: "Dienstausweis", x: 520, y: 438, w: 76, h: 44, approach: 520 },
  { id: "phone", name: "Handy", x: 372, y: 262, w: 50, h: 52, approach: 360 },
  { id: "books", name: "Bücher", x: 462, y: 168, w: 118, h: 92, approach: 480 },
  { id: "mirror", name: "Spiegel", x: 604, y: 128, w: 84, h: 150, approach: 600 },
  { id: "exit", name: "Tür", x: 724, y: 112, w: 112, h: 222, approach: 740 },
  { id: "bed", name: "Bett", x: 40, y: 214, w: 310, h: 170, approach: 260 },
];

const WALL = { l: 150, r: 830, t: 48, b: 318 };

function drawRoom(ctx, W, H, state) {
  const { l, r, t, b } = WALL;
  // Ceiling
  shape(ctx, [[0, 0], [W, 0], [r, t], [l, t]], grad(ctx, 0, 0, 0, t, "#cfc8bb", "#e2dccf"), 0);
  // Side walls
  shape(ctx, [[0, 0], [l, t], [l, b], [0, 430]], grad(ctx, 0, 0, l, 0, "#8e9a98", "#a9b4b0"), 0);
  shape(ctx, [[W, 0], [r, t], [r, b], [W, 430]], grad(ctx, W, 0, r, 0, "#7f8c8b", "#9aa6a3"), 0);
  // Back wall
  ctx.fillStyle = grad(ctx, l, t, r, b, "#c3ccc6", "#aab6b1");
  ctx.fillRect(l, t, r - l, b - t);
  // Accent panel behind the bed
  ctx.fillStyle = grad(ctx, l, t, 430, b, "#6f8a8c", "#5d777a");
  ctx.fillRect(l, t, 280, b - t);
  for (let x = l + 14; x < 430; x += 18) line(ctx, [[x, t], [x, b]], "rgba(30,45,48,0.18)", 3);
  line(ctx, [[430, t], [430, b]], INK, 3);

  // Floor
  shape(ctx, [[0, 430], [l, b], [r, b], [W, 430], [W, H], [0, H]], grad(ctx, 0, b, 0, H, "#9c8468", "#c2a582"), 0);
  ctx.save();
  poly(ctx, [[0, 430], [l, b], [r, b], [W, 430], [W, H], [0, H]]);
  ctx.clip();
  const vx = 490, vy = 180;
  for (let i = -14; i <= 14; i++) {
    const bx = vx + i * 46;
    const k = (H - vy) / (b - vy);
    line(ctx, [[bx, b], [vx + (bx - vx) * k, H]], "rgba(70,48,30,0.28)", 2);
  }
  for (const y of [336, 360, 392, 434, 488]) line(ctx, [[0, y], [W, y]], "rgba(70,48,30,0.16)", 1.5);
  ctx.restore();

  // Skirting
  shape(ctx, [[l, b - 10], [r, b - 10], [r, b], [l, b]], "#ece7dc", 2.5);
  shape(ctx, [[0, 416], [l, b - 10], [l, b], [0, 430]], "#d8d2c6", 2.5);
  shape(ctx, [[W, 416], [r, b - 10], [r, b], [W, 430]], "#cfc9bd", 2.5);

  line(ctx, [[0, 0], [l, t], [l, b]], INK, 3.5);
  line(ctx, [[W, 0], [r, t], [r, b]], INK, 3.5);
  line(ctx, [[l, t], [r, t]], INK, 3.5);

  // LED strip along the ceiling edge
  const glow = state.wake != null && state.wake < WAKE.phone ? 0.25 : 0.8;
  ctx.save();
  ctx.globalAlpha = glow;
  line(ctx, [[l + 8, t + 6], [r - 8, t + 6]], "#ffe2a8", 4);
  ctx.restore();

  // Ceiling light
  oval(ctx, 490, 22, 46, 9, "#f4f1ea", 3);
  oval(ctx, 490, 24, 30, 5, "#fff6dc", 0);

  // Light falling from the window onto the floor
  ctx.save();
  ctx.globalAlpha = 0.16;
  shape(ctx, [[250, 330], [380, 330], [470, 540], [250, 540]], "#fff1c8", 0);
  ctx.restore();

  // Rug
  shape(ctx, [[360, 430], [640, 430], [720, 520], [280, 520]], "#7d8f86", 3.5);
  shape(ctx, [[372, 440], [628, 440], [690, 510], [310, 510]], "#93a59b", 0);
  line(ctx, [[340, 475], [660, 475]], "#6c7e75", 3);
}

export function drawWindow(ctx, state) {
  const x = 196, y = 78, w = 176, h = 112;
  shape(ctx, [[x - 10, y - 10], [x + w + 10, y - 10], [x + w + 10, y + h + 10], [x - 10, y + h + 10]], "#e9e5dc", 4);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = grad(ctx, 0, y, 0, y + h, "#f3b98a", "#fbe2b4");
  ctx.fillRect(x, y, w, h);
  oval(ctx, x + 130, y + 78, 20, 20, "#fff0c0", 0);
  const towers = [[0, 62, 30], [34, 34, 26], [64, 52, 34], [102, 70, 24], [140, 40, 36]];
  for (const [tx, ty, tw] of towers) {
    ctx.fillStyle = "#8a93a8";
    ctx.fillRect(x + tx, y + ty, tw, h - ty);
    ctx.fillStyle = "#6f7890";
    ctx.fillRect(x + tx + tw - 8, y + ty, 8, h - ty);
    ctx.fillStyle = "rgba(255,240,200,0.6)";
    for (let wy = y + ty + 8; wy < y + h - 4; wy += 10) ctx.fillRect(x + tx + 5, wy, tw - 18, 3);
  }
  line(ctx, [[x + 47, y + 34], [x + 47, y + 18]], "#6f7890", 3);
  // Small drone outside
  const dx = x + ((state.t * 0.3) % (w + 40)) - 20;
  oval(ctx, dx, y + 30, 7, 3, "#4a5060", 0);
  line(ctx, [[dx - 10, y + 26], [dx + 10, y + 26]], "#4a5060", 1.5);
  // Motorised blind
  const blind = state.wake != null ? lerp(0.55, 0.12, ease((state.wake - WAKE.sit) / 120)) : 0.12;
  ctx.fillStyle = "#d9d4c8";
  ctx.fillRect(x, y, w, h * blind);
  for (let by = y + 6; by < y + h * blind; by += 7) line(ctx, [[x, by], [x + w, by]], "#bdb7aa", 1.5);
  line(ctx, [[x, y + h * blind], [x + w, y + h * blind]], INK, 2.5);
  ctx.restore();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ink(ctx, 3);
  line(ctx, [[x + w / 2, y], [x + w / 2, y + h]], INK, 3);
  shape(ctx, [[x - 16, y + h + 10], [x + w + 16, y + h + 10], [x + w + 22, y + h + 18], [x - 22, y + h + 18]], "#f2eee6", 3);
}

function bedPose(state) {
  const w = state.wake;
  if (w == null || w >= WAKE.out + 40) return null;
  return w;
}

export function drawBed(ctx, state) {
  const w = bedPose(state);
  shadow(ctx, 200, 378, 170, 16, 0.3);

  // Headboard
  shape(ctx, [[78, 214], [122, 192], [122, 300], [78, 330]], "#6d7a80", 4);
  shape(ctx, [[60, 214], [78, 214], [78, 376], [60, 376]], "#56636a", 4);
  shape(ctx, [[60, 214], [104, 192], [122, 192], [78, 214]], "#87949a", 3.5);
  shape(ctx, [[78, 330], [80, 330], [80, 370], [78, 370]], "#56636a", 0);
  for (const k of [0.33, 0.66]) line(ctx, [[78 + 44 * k, 214 - 22 * k + 12], [78 + 44 * k, 214 - 22 * k + 70]], "#56636a", 2.5);

  // Mattress top and front
  shape(ctx, [[80, 312], [124, 282], [340, 282], [322, 312]], "#f1ede4", 4);
  shape(ctx, [[322, 312], [340, 282], [340, 318], [322, 350]], "#c9c3b6", 4);
  shape(ctx, [[80, 312], [322, 312], [322, 346], [80, 346]], "#e2ddd2", 4);
  // Frame
  shape(ctx, [[76, 344], [326, 344], [326, 364], [76, 364]], "#b9a184", 4);
  shape(ctx, [[326, 344], [344, 314], [344, 334], [326, 364]], "#9a8368", 4);
  line(ctx, [[90, 364], [90, 378]], INK, 6);
  line(ctx, [[312, 364], [312, 378]], INK, 6);

  // Pillow
  const pillow = () => {
    ctx.beginPath();
    ctx.moveTo(92, 300);
    ctx.quadraticCurveTo(110, 272, 150, 276);
    ctx.quadraticCurveTo(176, 280, 170, 296);
    ctx.quadraticCurveTo(140, 312, 96, 308);
    ctx.closePath();
  };
  shaded(ctx, pillow, "#fbf8f1", "#dcd6ca", () => ctx.fillRect(80, 298, 100, 20), 3.5);

  if (w != null) drawFoxInBed(ctx, state, w);
  drawDuvet(ctx, w);
  if (w != null && w < WAKE.phone) drawSnore(ctx, w);
}

function foxMood(w) {
  if (w < WAKE.face + 40) return "asleep";
  if (w < WAKE.sit) return "startled";
  if (w < WAKE.sit + 70) return "groggy";
  if (w < WAKE.sit + 140) return "yawn";
  return "groggy";
}

function drawFoxInBed(ctx, state, w) {
  const mood = foxMood(w);
  const sit = ease((w - WAKE.sit) / 50);
  const leave = ease((w - WAKE.out) / 40);
  const breathe = sit === 0 ? Math.sin(w / 16) * 1.4 : 0;
  const jolt = mood === "startled" ? Math.max(0, 1 - (w - WAKE.face - 40) / 14) * 8 : 0;
  if (sit < 0.05) {
    oval(ctx, 160, 298 + breathe, 22, 12, "#b8862e", 3.5);
    ctx.save();
    ctx.translate(122, 276 + breathe - jolt);
    drawFoxHead(ctx, { mood, glasses: false, tilt: -0.35 + (mood === "startled" ? 0.18 : 0), t: w });
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(60, 80, 300, 240);
  ctx.clip();
  const fx = lerp(160, 196, sit) + leave * 30;
  const fy = lerp(400, 352, sit) - leave * 8;
  ctx.translate(fx, fy);
  ctx.rotate(lerp(-0.7, 0, sit));
  drawFox(ctx, {
    ...state,
    playerX: 0,
    playerY: 0,
    facing: 1,
    walking: false,
    talking: false,
    noShadow: true,
    noTail: true,
    mood,
    glasses: w > WAKE.sit + 150,
    armsUp: mood === "yawn",
    headTilt: mood === "yawn" ? -0.18 : 0.06,
  }, null, () => {});
  ctx.restore();
}

function drawDuvet(ctx, w) {
  const occupied = w != null;
  const sit = occupied ? ease((w - WAKE.sit) / 50) : 0;
  const breathe = occupied ? Math.sin(w / 16) * 1.5 : 0;
  const lift = occupied ? lerp(16, 4, sit) + breathe : 0;
  const start = occupied ? lerp(160, 150, sit) : 150;
  const duvet = () => {
    ctx.beginPath();
    ctx.moveTo(start, 312);
    ctx.quadraticCurveTo(start + 20, 280 - lift, start + 50, 282 - lift * 0.6);
    ctx.quadraticCurveTo(260, 270 - lift, 342, 280);
    ctx.lineTo(342, 316);
    ctx.lineTo(326, 340);
    ctx.quadraticCurveTo(240, 346, start - 4, 338);
    ctx.closePath();
  };
  shaded(ctx, duvet, "#c9785a", "#a65c42", () => {
    ctx.beginPath();
    ctx.moveTo(start - 10, 314);
    ctx.lineTo(350, 314);
    ctx.lineTo(350, 360);
    ctx.lineTo(start - 10, 360);
    ctx.fill();
  }, 4, () => {
    ctx.fillStyle = "#dd9374";
    ctx.beginPath();
    ctx.ellipse(250, 290 - lift * 0.5, 60, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  // Folded sheet edge
  shape(ctx, [[start, 312], [start + 30, 286 - lift * 0.5], [start + 44, 288 - lift * 0.5], [start + 16, 314], [start + 14, 338], [start - 2, 338]], "#f1ede4", 3);
  line(ctx, [[230, 318], [236, 336]], "#8a4a34", 2);
  line(ctx, [[280, 318], [276, 338]], "#8a4a34", 2);
}

function drawSnore(ctx, w) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const phase = ((w + i * 30) % 90) / 90;
    ctx.globalAlpha = 1 - phase * 0.8;
    ctx.font = `bold ${13 + i * 4}px Trebuchet MS, sans-serif`;
    ctx.lineWidth = 3;
    ctx.strokeStyle = INK;
    ctx.fillStyle = "#fbf6ea";
    const x = 176 + i * 12 + phase * 18;
    const y = 250 - phase * 46;
    ctx.strokeText("Z", x, y);
    ctx.fillText("Z", x, y);
  }
  ctx.restore();
}

export function drawNightstand(ctx, state) {
  shadow(ctx, 400, 372, 52, 9, 0.3);
  box(ctx, 360, 318, 76, 52, 10, -12, ["#e8e2d6", "#f6f2ea", "#c8c0b2"], 4);
  ctx.beginPath();
  ctx.rect(368, 328, 60, 16);
  fillInk(ctx, "#ddd6c8", 2.5);
  line(ctx, [[390, 336], [406, 336]], INK, 3);
  // Smart speaker
  const on = state.wake == null || state.wake > WAKE.phone;
  oval(ctx, 428, 304, 9, 4, "#3c4248", 2.5);
  ctx.beginPath();
  ctx.rect(419, 292, 18, 12);
  fillInk(ctx, "#4a525a", 2.5);
  oval(ctx, 428, 292, 9, 3.5, on ? "#7fe0d0" : "#5a626a", 2);
}

export function phoneRinging(state) {
  const w = state.wake;
  return w != null && w >= WAKE.phone && w < WAKE.sit + 20;
}

export function drawPhone(ctx, state) {
  const ringing = phoneRinging(state);
  const t = state.wake ?? state.t;
  const buzz = ringing ? Math.sin(t * 2.3) * 1.8 : 0;
  ctx.save();
  ctx.translate(394, 310);
  // Charging stand
  shape(ctx, [[-16, 0], [16, 0], [12, -6], [-12, -6]], "#3c4248", 2.5);
  ctx.translate(buzz, -6);
  ctx.rotate(ringing ? Math.sin(t * 1.9) * 0.05 : -0.04);
  if (ringing) {
    ctx.save();
    ctx.shadowColor = "transparent";
    const g = ctx.createRadialGradient(0, -22, 4, 0, -22, 46);
    g.addColorStop(0, "rgba(255, 200, 110, 0.55)");
    g.addColorStop(1, "rgba(255, 200, 110, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(-50, -70, 100, 100);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.roundRect(-12, -44, 26, 44, 5);
  fillInk(ctx, "#2a2e34", 3);
  ctx.beginPath();
  ctx.roundRect(-9, -41, 20, 38, 3);
  ctx.fillStyle = ringing ? grad(ctx, 0, -41, 0, -3, "#ffb35a", "#e8664a") : grad(ctx, 0, -41, 0, -3, "#3e5a78", "#24344a");
  ctx.fill();
  ctx.fillStyle = "#fff8ec";
  ctx.textAlign = "center";
  ctx.font = "bold 6.5px Trebuchet MS, sans-serif";
  ctx.fillText("6:30", 1, -28);
  if (ringing) {
    ctx.font = "bold 3.6px Trebuchet MS, sans-serif";
    ctx.fillText("WECKER", 1, -22);
    oval(ctx, 1, -11, 4, 4, "#fff8ec", 0);
    oval(ctx, 1, -11, 1.8, 1.8, "#e8664a", 0);
  } else {
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillRect(-5, -18, 12, 2);
    ctx.fillRect(-5, -13, 8, 2);
  }
  ctx.textAlign = "left";
  if (ringing) {
    const pulse = (t % 20) / 20;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const r = 18 + i * 7 + pulse * 3;
        ctx.beginPath();
        ctx.arc(1, -22, r, side < 0 ? Math.PI - 0.5 : -0.5, side < 0 ? Math.PI + 0.5 : 0.5);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export function drawBooks(ctx) {
  // Floating shelf
  shadow(ctx, 522, 262, 60, 5, 0.18);
  box(ctx, 464, 244, 114, 10, 6, -8, ["#e8e2d6", "#f6f2ea", "#c8c0b2"], 3.5);
  const books = [
    [474, 190, 16, 50, "#8e3b34"],
    [492, 178, 20, 62, "#3f6a5c"],
    [514, 196, 14, 44, "#c79a3c"],
    [530, 184, 18, 56, "#4b4f80"],
  ];
  for (const [x, y, w, h, c] of books) {
    box(ctx, x, y, w, h, 4, -5, [c, "#efe6d2", "rgba(0,0,0,0.35)"], 2.6);
    ctx.fillStyle = "#e8d49a";
    ctx.fillRect(x + 3, y + 9, w - 6, 3);
    ctx.fillRect(x + 3, y + h - 12, w - 6, 2);
  }
  // E-reader leaning
  ctx.save();
  ctx.translate(556, 240);
  ctx.rotate(0.22);
  ctx.beginPath();
  ctx.roundRect(0, -34, 14, 34, 2);
  fillInk(ctx, "#2e3238", 2.4);
  ctx.fillStyle = "#dfe6e8";
  ctx.fillRect(3, -30, 8, 24);
  ctx.restore();
}

export function drawMirror(ctx, state) {
  shadow(ctx, 650, 286, 40, 5, 0.15);
  ctx.beginPath();
  ctx.roundRect(606, 130, 80, 146, 18);
  fillInk(ctx, "#3c4248", 4);
  const glass = () => {
    ctx.beginPath();
    ctx.roundRect(614, 138, 64, 130, 12);
  };
  shaded(ctx, glass, grad(ctx, 614, 138, 678, 268, "#d6e6ea", "#9fb8c0"), "rgba(80,110,120,0.25)", () => {
    poly(ctx, [[640, 270], [680, 180], [680, 270]]);
    ctx.fill();
  }, 2.5, () => {
    line(ctx, [[624, 176], [644, 152]], "rgba(255,255,255,0.8)", 4);
    line(ctx, [[628, 196], [656, 162]], "rgba(255,255,255,0.6)", 2.5);
  });
  // Small smart display in the corner of the mirror
  ctx.save();
  ctx.shadowColor = "transparent";
  ctx.fillStyle = state.mirrorUsed ? "#ffe08a" : "#e8fbff";
  ctx.font = "bold 9px Trebuchet MS, sans-serif";
  ctx.fillText(state.mirrorUsed ? "IQ ?" : "6:31", 622, 258);
  ctx.restore();
}

export function drawBadgeShape(ctx, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.roundRect(-14, -10, 30, 22, 3);
  fillInk(ctx, "#b8c0c6", 2.5);
  ctx.beginPath();
  ctx.roundRect(-15, -11, 30, 22, 3);
  fillInk(ctx, "#f2f5f6", 2.8);
  ctx.fillStyle = "#3a6ea8";
  ctx.fillRect(-13.5, -9.5, 27, 6);
  ctx.fillStyle = "#e07b2e";
  ctx.fillRect(-11, -1, 8, 9);
  ctx.fillStyle = "#d8b84a";
  ctx.fillRect(1, -1, 5, 4);
  line(ctx, [[1, 7], [11, 7]], INK, 1.6);
  ctx.restore();
}

export function drawBadge(ctx, state) {
  if (state.badgeTaken) return;
  shadow(ctx, 562, 470, 30, 7, 0.3);
  ctx.save();
  ctx.translate(562, 460);
  ctx.scale(1, 0.72);
  ctx.rotate(-0.25);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-20, -6);
  ctx.bezierCurveTo(-50, -24, -52, 18, -20, 6);
  ctx.stroke();
  ctx.strokeStyle = "#3a6ea8";
  ctx.lineWidth = 3;
  ctx.stroke();
  drawBadgeShape(ctx, 1.6);
  ctx.restore();
}

export function drawExit(ctx, state) {
  const x = 728, y = 116, w = 100, h = 202;
  shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#ece7dc", 4);
  if (state.exitOpen) {
    ctx.fillStyle = grad(ctx, 0, y, 0, y + h, "#e8dcc4", "#cbb894");
    ctx.fillRect(x, y, w, h);
    shape(ctx, [[x, y + h - 40], [x + w, y + h - 40], [x + w, y + h], [x, y + h]], "#a8957a", 0);
    line(ctx, [[x + 20, y + 30], [x + w - 20, y + 30]], "#fff2cc", 4);
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ink(ctx, 3.5);
    shape(ctx, [[x, y], [x + 34, y + 18], [x + 34, y + h + 22], [x, y + h]], "#d8d2c6", 4);
    shape(ctx, [[x + 34, y + 18], [x + 40, y + 16], [x + 40, y + h + 18], [x + 34, y + h + 22]], "#b8b0a2", 3);
    return;
  }
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  fillInk(ctx, grad(ctx, x, 0, x + w, 0, "#e4ded2", "#cfc8ba"), 4);
  line(ctx, [[x + 14, y + 16], [x + 14, y + h - 14]], "rgba(0,0,0,0.12)", 3);
  // Handle and smart lock
  ctx.beginPath();
  ctx.roundRect(x + w - 22, y + 84, 12, 30, 3);
  fillInk(ctx, "#3c4248", 2.5);
  oval(ctx, x + w - 16, y + 92, 2.4, 2.4, state.badgeTaken ? "#7fe0a0" : "#ff8a6a", 0);
  line(ctx, [[x + w - 16, y + 106], [x + w - 34, y + 106]], INK, 6);
  line(ctx, [[x + w - 16, y + 106], [x + w - 34, y + 106]], "#9aa2aa", 3);
}

function drawDecor(ctx, state) {
  // Smart home panel on the wall
  ctx.beginPath();
  ctx.roundRect(690, 196, 24, 32, 4);
  fillInk(ctx, "#2e3238", 2.5);
  ctx.fillStyle = "#7fe0d0";
  ctx.fillRect(695, 202, 14, 3);
  ctx.fillStyle = "#ffd27a";
  ctx.fillRect(695, 210, 9, 3);
  ctx.fillStyle = "#9ab8ff";
  ctx.fillRect(695, 218, 12, 3);

  // Low dresser under the shelf
  shadow(ctx, 520, 350, 70, 9, 0.28);
  box(ctx, 462, 292, 112, 54, 8, -12, ["#d9cbb4", "#ece2d0", "#b8a88e"], 4);
  for (const y of [300, 322]) {
    ctx.beginPath();
    ctx.rect(470, y, 96, 18);
    fillInk(ctx, "#cdbfa6", 2.5);
    line(ctx, [[508, y + 9], [528, y + 9]], INK, 3);
  }
  // Mug and a small desk lamp on the dresser
  ctx.beginPath();
  ctx.rect(478, 270, 14, 16);
  fillInk(ctx, "#e8e2d6", 2.5);
  ctx.beginPath();
  ctx.arc(493, 278, 4, -1.4, 1.4);
  ink(ctx, 2.2);
  oval(ctx, 556, 284, 10, 3.5, "#3c4248", 2.5);
  line(ctx, [[556, 282], [556, 266]], INK, 4);
  oval(ctx, 556, 262, 11, 7, "#f6e6c0", 2.8);

  // Framed print on the left wall
  ctx.save();
  ctx.translate(0, -24);
  shape(ctx, [[22, 110], [92, 122], [92, 196], [22, 196]], "#3c4248", 3);
  shape(ctx, [[30, 120], [84, 129], [84, 188], [30, 188]], "#e8dcc4", 0);
  oval(ctx, 56, 152, 14, 16, "#c9785a", 0);
  shape(ctx, [[36, 182], [56, 160], [78, 182]], "#5d777a", 0);
  ctx.restore();

  // Robot vacuum parked by the right wall
  shadow(ctx, 840, 450, 30, 8, 0.3);
  oval(ctx, 840, 444, 26, 10, "#3c4248", 3);
  oval(ctx, 840, 439, 24, 9, "#5a626a", 2.5);
  oval(ctx, 840, 438, 4, 2, state.t % 90 < 45 ? "#7fe0d0" : "#4a8a80", 0);

  // Plant in a simple pot near the door
  shadow(ctx, 700, 340, 16, 4, 0.25);
  shape(ctx, [[688, 316], [712, 316], [708, 340], [692, 340]], "#e8e2d6", 3);
  for (const [a, len] of [[-0.6, 30], [0, 38], [0.6, 28], [-0.25, 34]]) {
    ctx.save();
    ctx.translate(700, 316);
    ctx.rotate(a);
    oval(ctx, 0, -len / 2, 6, len / 2, "#5f8a5a", 2.5);
    ctx.restore();
  }
}

function cameraFor(w) {
  if (w == null || w >= WAKE.end) return { x: 480, y: 270, z: 1, r: 0 };
  if (w < WAKE.phone) {
    const k = ease(w / WAKE.phone);
    return { x: lerp(480, 330, k), y: lerp(270, 290, k), z: lerp(1, 1.35, k), r: 0 };
  }
  if (w < WAKE.face) {
    const k = (w - WAKE.phone) / (WAKE.face - WAKE.phone);
    const shake = Math.sin(w * 1.7) * 0.8;
    return { x: 394 + shake, y: 284, z: lerp(4.2, 5, ease(k)), r: lerp(-0.05, 0.03, k) };
  }
  if (w < WAKE.sit) {
    const k = (w - WAKE.face) / (WAKE.sit - WAKE.face);
    const snap = ease((w - WAKE.face - 40) / 8);
    return { x: 136, y: 262, z: lerp(3.2, 3.4, k) + snap * 0.7, r: 0.04 * (1 - snap) };
  }
  if (w < WAKE.out) {
    const k = ease((w - WAKE.sit) / (WAKE.out - WAKE.sit));
    return { x: lerp(210, 250, k), y: lerp(256, 256, k), z: lerp(2.2, 1.85, k), r: 0 };
  }
  const k = ease((w - WAKE.out) / (WAKE.end - WAKE.out));
  return { x: lerp(260, 480, k), y: lerp(290, 270, k), z: lerp(1.6, 1, k), r: 0 };
}

function applyCamera(ctx, W, H, cam) {
  const halfW = W / 2 / cam.z;
  const halfH = H / 2 / cam.z;
  const margin = cam.r ? 12 : 0;
  const cx = Math.max(halfW + margin, Math.min(W - halfW - margin, cam.x));
  const cy = Math.max(halfH + margin, Math.min(H - halfH - margin, cam.y));
  ctx.translate(W / 2, H / 2);
  ctx.rotate(cam.r);
  ctx.scale(cam.z, cam.z);
  ctx.translate(-cx, -cy);
}

export function drawHome(ctx, W, H, state, layer, drawPlayer) {
  const w = state.wake;
  const cam = cameraFor(w);
  ctx.save();
  applyCamera(ctx, W, H, cam);
  drawRoom(ctx, W, H, state);
  drawWindow(ctx, state);
  layer(ctx, state, "exit", () => drawExit(ctx, state));
  layer(ctx, state, "books", () => drawBooks(ctx));
  layer(ctx, state, "mirror", () => drawMirror(ctx, state));
  drawDecor(ctx, state);
  layer(ctx, state, "bed", () => drawBed(ctx, state));
  drawNightstand(ctx, state);
  layer(ctx, state, "phone", () => drawPhone(ctx, state));
  layer(ctx, state, "badge", () => drawBadge(ctx, state));

  if (w == null) {
    drawPlayer();
  } else if (w >= WAKE.out + 40) {
    const k = ease((w - WAKE.out - 40) / (WAKE.stand - WAKE.out - 40));
    const hop = Math.sin(clamp01((w - WAKE.out - 40) / 24) * Math.PI) * 10;
    drawFox(ctx, {
      ...state,
      playerX: lerp(226, HOME_START_X, k),
      playerY: lerp(368, 392, k) - hop,
      walking: k < 1,
      facing: 1,
      talking: false,
      mood: k < 1 ? "groggy" : "neutral",
      t: w,
    }, null, () => {});
  }

  // Morning dimness that lifts as Fox wakes.
  if (w != null) {
    const dim = lerp(0.32, 0, ease((w - WAKE.phone) / (WAKE.out - WAKE.phone)));
    if (dim > 0) {
      ctx.fillStyle = `rgba(30, 36, 70, ${dim})`;
      ctx.fillRect(-50, -50, W + 100, H + 100);
    }
  }
  ctx.restore();

  if (w != null) {
    const bars = w > WAKE.stand ? 1 - ease((w - WAKE.stand) / (WAKE.end - WAKE.stand)) : ease(w / 30);
    const bar = 34 * bars;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, bar);
    ctx.fillRect(0, H - bar, W, bar);
    const fadeIn = 1 - clamp01(w / 30);
    if (fadeIn > 0) {
      ctx.fillStyle = `rgba(0,0,0,${fadeIn})`;
      ctx.fillRect(0, 0, W, H);
    }
  }
}
