import { woodGrain, LINE, grain, softShade, weather, BG_INK, INK, box, clamp01, curve, ease, fillInk, flat, ink, lerp, line, oval, poly, seeded, shadow, shape, withInk } from "./art.js?v=live-check";
import { drawFox, drawFoxHead } from "./fox.js?v=elevator-press";
import { CUP_CORNER, DRINK, drawCup, flyingCup } from "./morning.js?v=live-check";
import { DRESS, dressX, dressPose } from "./dressing.js?v=live-check";
import { drawMorningLight, LAMP, LAMP_X, lampLevel } from "./morning-light.js";
import { CUPBOARD_SPOT, MIRROR, drawCupboard, drawMirrorCloseUp, drawMirrorReflection, mirrorCamera, mirrorCloseUp } from "./morning-actions.js?v=elevator-press";
export { MIRROR, drawCupboard, drawMirrorCloseUp, drawPhoneShape } from "./morning-actions.js?v=elevator-press";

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
  "shot-room": 40,
  "shot-phone": WAKE.phone + 40,
  "shot-face": WAKE.face + 40,
  "shot-yawn": WAKE.sit + 40,
  "shot-out": WAKE.out + 40,
};

export const HOME_SPOTS = [
  { id: "badge", name: "Dienstausweis", x: 404, y: 126, w: 46, h: 68, approach: 462 },
  { id: "coffee", name: "Kaffeemaschine", x: 474, y: 240, w: 62, h: 48, approach: 448 },
  { id: "desklamp", name: "Lampe", x: 544, y: 234, w: 34, h: 54, approach: LAMP_X },
  { id: "phone", name: "Handy", x: 372, y: 262, w: 50, h: 52, approach: 360 },
  { id: "books", name: "Bücher", x: 462, y: 138, w: 118, h: 88, approach: 560 },
  { id: "mirror", name: "Spiegel", x: 604, y: 128, w: 84, h: 150, approach: 572 },
  CUPBOARD_SPOT,
  { id: "exit", name: "Tür", x: 724, y: 112, w: 112, h: 222, approach: 740 },
  { id: "bed", name: "Bett", x: 40, y: 214, w: 310, h: 170, approach: 260 },
];

const WALL = { l: 150, r: 830, t: 48, b: 318 };

const WEAR = (() => {
  const rnd = seeded(2030);
  return Array.from({ length: 26 }, () => {
    const y = 330 + rnd() * 210;
    const k = (y - 180) / 360;
    return [rnd() * 960, y, (10 + rnd() * 26) * k, (3 + rnd() * 5) * k];
  });
})();

function drawRoom(ctx, W, H, state) {
  withInk(BG_INK, 0.36, () => drawRoomBody(ctx, W, H, state));
}

function drawRoomBody(ctx, W, H, state) {
  const { l, r, t, b } = WALL;
  // Ceiling
  shape(ctx, [[0, 0], [W, 0], [r, t], [l, t]], "#ece8e0", 0);
  // Side walls
  shape(ctx, [[0, 0], [l, t], [l, b], [0, 430]], "#d9ddd6", 0);
  shape(ctx, [[W, 0], [r, t], [r, b], [W, 430]], "#cfd4cd", 0);
  // Back wall
  ctx.fillStyle = "#e3e2d8";
  ctx.fillRect(l, t, r - l, b - t);
  // Accent panel behind the bed
  ctx.fillStyle = "#8fa6a4";
  ctx.fillRect(l, t, 280, b - t);
  for (let x = l + 14; x < 430; x += 18) line(ctx, [[x, t], [x, b]], "rgba(40,60,60,0.14)", 2);
  line(ctx, [[430, t], [430, b]], null, 3);

  // Floor
  const floor = [[0, 430], [l, b], [r, b], [W, 430], [W, H], [0, H]];
  shape(ctx, floor, "#d2b48c", 0);
  ctx.save();
  poly(ctx, floor);
  ctx.clip();
  const vx = 490, vy = 180;
  const at = (bx, y) => vx + ((bx - vx) * (y - vy)) / (b - vy);
  for (let i = -16; i <= 16; i++) {
    const bx = vx + i * 40;
    line(ctx, [[bx, b], [at(bx, H), H]], "#b3926a", 1.6);
    const jy = 340 + ((i * 37 + 400) % 5) * 38;
    line(ctx, [[at(bx, jy), jy], [at(bx + 40, jy), jy]], "#b3926a", 1.4);
  }
  const rnd = seeded(99);
  for (let i = 0; i < 140; i++) {
    const bx = vx - 700 + rnd() * 1400;
    const y0 = b + rnd() * (H - b);
    const y1 = Math.min(H, y0 + 8 + rnd() * 30);
    line(ctx, [[at(bx, y0), y0], [at(bx + 1, y1), y1]], "rgba(110,80,50,0.18)", 1.1);
  }
  for (const [x, y, rx, ry] of WEAR) oval(ctx, x, y, rx, ry, "rgba(140,100,60,0.16)", 0);
  ctx.restore();

  weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, 1);
  softShade(ctx, () => poly(ctx, [[l, t], [r, t], [r, b], [l, b]]), l, t, l, b, 0.08);
  softShade(ctx, () => poly(ctx, [[0, 0], [l, t], [l, b], [0, 430]]), l, 200, 0, 200, 0.12);
  softShade(ctx, () => poly(ctx, [[W, 0], [r, t], [r, b], [W, 430]]), r, 200, W, 200, 0.12);
  softShade(ctx, () => poly(ctx, floor), 480, H, 480, b, 0.14);
  // Scuffs on the walls
  for (const [x, y, len] of [[452, 120, 18], [600, 96, 12], [700, 290, 14], [110, 250, 16], [880, 220, 20]]) {
    curve(ctx, [x, y], [x + len / 2, y - 3], [x + len, y + 2], "rgba(90,70,50,0.18)", 2);
  }

  // Skirting
  shape(ctx, [[l, b - 10], [r, b - 10], [r, b], [l, b]], "#ece7dc", 2.5);
  shape(ctx, [[0, 416], [l, b - 10], [l, b], [0, 430]], "#d8d2c6", 2.5);
  shape(ctx, [[W, 416], [r, b - 10], [r, b], [W, 430]], "#cfc9bd", 2.5);

  line(ctx, [[0, 0], [l, t], [l, b]], null, 3.5);
  line(ctx, [[W, 0], [r, t], [r, b]], null, 3.5);
  line(ctx, [[l, t], [r, t]], null, 3.5);

  // LED strip along the ceiling edge
  line(ctx, [[l + 8, t + 6], [r - 8, t + 6]], "#cfcac0", 4);

  // Ceiling light
  oval(ctx, 490, 22, 46, 9, "#f4f1ea", 3);
  oval(ctx, 490, 24, 30, 5, "#d6d2c8", 0);

  // Rug
  shape(ctx, [[360, 430], [640, 430], [720, 520], [280, 520]], "#7d8f86", 3.5);
  shape(ctx, [[372, 440], [628, 440], [690, 510], [310, 510]], "#93a59b", 0);
  const rug = () => poly(ctx, [[360, 430], [640, 430], [720, 520], [280, 520]]);
  ctx.save();
  rug();
  ctx.clip();
  for (let row = 0; row < 6; row++) {
    const y = 446 + row * 12;
    const k = 1 + row * 0.08;
    for (let col = -9; col <= 9; col++) {
      const x = 500 + (col + (row % 2) * 0.5) * 24 * k;
      line(ctx, [[x - 3 * k, y], [x, y - 3 * k], [x + 3 * k, y]], "rgba(70,90,80,0.28)", 1.4);
    }
  }
  ctx.restore();
  weather(ctx, rug, 280, 430, 440, 90, 0.8);
}

export function drawWindow(ctx, state) {
  withInk(BG_INK, 0.38, () => drawWindowBody(ctx, state));
}

function blindFor(state) {
  return state.wake != null ? lerp(0.55, 0.12, ease((state.wake - WAKE.sit) / 120)) : 0.12;
}

function drawWindowBody(ctx, state) {
  const x = 196, y = 78, w = 176, h = 112;
  shape(ctx, [[x - 10, y - 10], [x + w + 10, y - 10], [x + w + 10, y + h + 10], [x - 10, y + h + 10]], "#e9e5dc", 4);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  // Early dawn: the sun is still below the roofs.
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#3a4468");
  sky.addColorStop(0.55, "#5a5c84");
  sky.addColorStop(1, "#a07a84");
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(230, 232, 250, 0.55)";
  for (const [sx, sy] of [[14, 22], [58, 16], [92, 30], [118, 20], [156, 28], [76, 40]]) ctx.fillRect(x + sx, y + sy, 1.4, 1.4);
  const towers = [[0, 62, 30], [34, 34, 26], [64, 52, 34], [102, 70, 24], [140, 40, 36]];
  for (const [tx, ty, tw] of towers) {
    ctx.fillStyle = "#2c3248";
    ctx.fillRect(x + tx, y + ty, tw, h - ty);
    ctx.fillStyle = "#22273a";
    ctx.fillRect(x + tx + tw - 8, y + ty, 8, h - ty);
    for (let wy = y + ty + 8, i = 0; wy < y + h - 4; wy += 10, i++) {
      const lit = (tx + i * 7) % 3 === 0;
      ctx.fillStyle = lit ? "rgba(255, 214, 140, 0.75)" : "rgba(120, 130, 170, 0.25)";
      ctx.fillRect(x + tx + 5, wy, tw - 18, 3);
    }
  }
  line(ctx, [[x + 47, y + 34], [x + 47, y + 18]], "#22273a", 3);
  oval(ctx, x + 47, y + 17, 1.6, 1.6, state.t % 80 < 40 ? "#ff6a5a" : "#7a3a40", 0);
  // Small drone outside
  const dx = x + ((state.t * 0.3) % (w + 40)) - 20;
  oval(ctx, dx, y + 30, 7, 3, "#1c2030", 0);
  line(ctx, [[dx - 10, y + 26], [dx + 10, y + 26]], "#1c2030", 1.5);
  oval(ctx, dx + 4, y + 31, 1.3, 1.3, "#8fe0ff", 0);
  // Motorised blind
  const blind = blindFor(state);
  ctx.fillStyle = "#d9d4c8";
  ctx.fillRect(x, y, w, h * blind);
  for (let by = y + 6; by < y + h * blind; by += 7) line(ctx, [[x, by], [x + w, by]], "#bdb7aa", 1.5);
  line(ctx, [[x, y + h * blind], [x + w, y + h * blind]], null, 2.5);
  ctx.restore();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ink(ctx, 3);
  line(ctx, [[x + w / 2, y], [x + w / 2, y + h]], null, 3);
  shape(ctx, [[x - 16, y + h + 10], [x + w + 16, y + h + 10], [x + w + 22, y + h + 18], [x - 22, y + h + 18]], "#f2eee6", 3);
}

function bedPose(state) {
  const w = state.wake;
  if (w == null || w >= WAKE.out + 40) return null;
  return w;
}

export function drawBed(ctx, state) {
  withInk(BG_INK, 0.5, () => drawBedBody(ctx, state));
}

function drawBedBody(ctx, state) {
  const w = bedPose(state);
  shadow(ctx, 200, 378, 170, 16, 0.16);

  // Headboard
  const hb = () => poly(ctx, [[78, 214], [122, 192], [122, 300], [78, 330]]);
  flat(ctx, hb, "#6d7a80", 4, () => {
    softShade(ctx, hb, 120, 200, 80, 320, 0.18);
    weather(ctx, hb, 78, 190, 50, 140, 0.8);
  });
  shape(ctx, [[60, 214], [78, 214], [78, 376], [60, 376]], "#56636a", 4);
  shape(ctx, [[60, 214], [104, 192], [122, 192], [78, 214]], "#87949a", 3.5);
  shape(ctx, [[78, 330], [80, 330], [80, 370], [78, 370]], "#56636a", 0);
  for (const k of [0.33, 0.66]) line(ctx, [[78 + 44 * k, 214 - 22 * k + 12], [78 + 44 * k, 214 - 22 * k + 70]], "#56636a", 2.5);

  // Mattress top and front
  shape(ctx, [[80, 312], [124, 282], [340, 282], [322, 312]], "#f1ede4", 4);
  shape(ctx, [[322, 312], [340, 282], [340, 318], [322, 350]], "#c9c3b6", 4);
  const mt = () => poly(ctx, [[80, 312], [322, 312], [322, 346], [80, 346]]);
  flat(ctx, mt, "#e2ddd2", 4, () => {
    softShade(ctx, mt, 80, 312, 80, 346, 0.14);
    weather(ctx, mt, 80, 312, 242, 34, 0.8);
  });
  // Frame
  const bf = () => poly(ctx, [[76, 344], [326, 344], [326, 364], [76, 364]]);
  flat(ctx, bf, "#b9a184", 4, () => {
    woodGrain(ctx, bf, 76, 344, 250, 20, 5);
    softShade(ctx, bf, 76, 344, 76, 364, 0.14);
  });
  shape(ctx, [[326, 344], [344, 314], [344, 334], [326, 364]], "#9a8368", 4);
  shape(ctx, [[86, 364], [94, 364], [94, 378], [86, 378]], "#9a8368", 3);
  shape(ctx, [[308, 364], [316, 364], [316, 378], [308, 378]], "#9a8368", 3);

  // Pillow
  const pillow = () => {
    ctx.beginPath();
    ctx.moveTo(92, 300);
    ctx.quadraticCurveTo(110, 272, 150, 276);
    ctx.quadraticCurveTo(176, 280, 170, 296);
    ctx.quadraticCurveTo(140, 312, 96, 308);
    ctx.closePath();
  };
  flat(ctx, pillow, "#fbf8f1", 3.5, () => { ctx.fillStyle = "#e6e0d4"; ctx.fillRect(80, 299, 100, 20); });

  if (w != null) withInk(INK, 1, () => drawFoxInBed(ctx, state, w));
  drawDuvet(ctx, w);
  if (w != null && w < WAKE.phone) drawSnore(ctx, w);
}

export function drawCoffee(ctx, state) {
  ctx.save();
  ctx.translate(476, 286);
  ctx.scale(1.35, 1.35);
  ctx.translate(-476, -286);
  withInk(BG_INK, 0.42, () => drawCoffeeBody(ctx, state));
  ctx.restore();
}

function drawCoffeeBody(ctx, state) {
  const x = 476, y = 256;
  box(ctx, x, y, 26, 30, 5, -4, ["#4a5058", "#5e656e", "#3a3f46"], 3);
  shape(ctx, [[x + 4, y + 12], [x + 22, y + 12], [x + 22, y + 27], [x + 4, y + 27]], "#2e3238", 2.2);
  oval(ctx, x + 7, y + 6, 2, 2, state.coffeeDrunk ? "#7fe0a0" : "#ff9a5a", 0);
  shape(ctx, [[x + 12, y + 4], [x + 22, y + 4], [x + 22, y + 8], [x + 12, y + 8]], "#9ab8d8", 0);
  // Cup
  const cupHere = !state.coffeeDrunk && !(state.drink != null && state.drink >= DRINK.grab);
  if (cupHere) {
    drawCup(ctx, x + 13, y + 21.5, 0, 1, 0, 0.62);
    const k = (state.t / 40) % 1;
    ctx.save();
    ctx.globalAlpha = 0.5 * (1 - k);
    curve(ctx, [x + 14, y - 6 - k * 6], [x + 10, y - 12 - k * 6], [x + 15, y - 18 - k * 6], "#ffffff", 2.4);
    ctx.restore();
  }
}

function foxMood(w) {
  if (w < WAKE.face + 40) return "asleep";
  if (w < WAKE.sit) return "awake";
  if (w < WAKE.sit + 70) return "groggy";
  if (w < WAKE.sit + 140) return "yawn";
  return "groggy";
}

function drawFoxInBed(ctx, state, w) {
  const mood = foxMood(w);
  const sit = ease((w - WAKE.sit) / 50);
  const leave = ease((w - WAKE.out) / 40);
  const breathe = sit === 0 ? Math.sin(w / 16) * 1.4 : 0;
  if (sit < 0.05) {
    ctx.save();
    ctx.translate(122, 278 + breathe);
    ctx.scale(1.1, 1.1);
    drawFoxHead(ctx, { mood, glasses: false, tilt: -0.35, t: w });
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(60, 80, 300, 240);
  ctx.clip();
  const fx = lerp(160, 196, sit) + leave * 30;
  const fy = lerp(420, 366, sit) - leave * 8;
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
    glasses: false,
    sleepwear: true,
    armsUp: mood === "yawn",
    headTilt: mood === "yawn" ? -0.08 : 0.06,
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
  flat(ctx, duvet, "#cf8466", 4, () => {
    ctx.fillStyle = "#b97054";
    ctx.fillRect(start - 10, 314, 220, 50);
    line(ctx, [[start, 314], [326, 314], [342, 284]], "#9a5a42", 1.5);
    softShade(ctx, duvet, 200, 280, 320, 345, 0.16);
    weather(ctx, duvet, start - 10, 250, 220, 100, 0.8);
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
    ctx.lineWidth = 3 * LINE;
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
  withInk(BG_INK, 0.5, () => drawNightstandBody(ctx, state));
}

function drawNightstandBody(ctx, state) {
  shadow(ctx, 400, 372, 52, 9, 0.16);
  box(ctx, 360, 318, 76, 52, 10, -12, ["#e8e2d6", "#f6f2ea", "#c8c0b2"], 4);
  ctx.beginPath();
  ctx.rect(368, 328, 60, 16);
  fillInk(ctx, "#ddd6c8", 2.5);
  line(ctx, [[390, 336], [406, 336]], null, 3);
  // Charging cable to the wall socket
  ctx.beginPath();
  ctx.moveTo(446, 320);
  ctx.bezierCurveTo(456, 330, 452, 300, 452, 296);
  ink(ctx, 2.4);
  shape(ctx, [[446, 284], [458, 284], [458, 298], [446, 298]], "#f6f4ee", 2.4);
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
  withInk(BG_INK, 0.5, () => drawPhoneBody(ctx, state));
}

function drawPhoneBody(ctx, state) {
  const ringing = phoneRinging(state);
  const t = state.wake ?? state.t;
  const buzz = ringing ? Math.sin(t * 2.3) * 1.8 : 0;
  ctx.save();
  ctx.translate(394, 310);
  // Charging stand
  shape(ctx, [[-16, 0], [16, 0], [12, -6], [-12, -6]], "#3c4248", 2.5);
  if (state.phoneTaken) {
    ctx.restore();
    return;
  }
  ctx.translate(buzz, -6);
  ctx.rotate(ringing ? Math.sin(t * 1.9) * 0.05 : -0.04);
  ctx.beginPath();
  ctx.roundRect(-12, -44, 26, 44, 5);
  fillInk(ctx, "#2a2e34", 3);
  ctx.beginPath();
  ctx.roundRect(-9, -41, 20, 38, 3);
  ctx.fillStyle = ringing ? "#f39a4e" : "#3e5a78";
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
    ctx.lineWidth = 1.4 * LINE;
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
  withInk(BG_INK, 0.5, () => drawBooksBody(ctx));
}

function drawBooksBody(ctx) {
  ctx.save();
  ctx.translate(0, -30);
  drawShelf(ctx);
  ctx.restore();
}

function drawShelf(ctx) {
  // Floating shelf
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
  withInk(BG_INK, 0.5, () => drawMirrorBody(ctx, state));
}

function drawMirrorBody(ctx, state) {
  const frame = () => { ctx.beginPath(); ctx.roundRect(606, 130, 80, 146, 18); };
  flat(ctx, frame, "#3c4248", 4, () => weather(ctx, frame, 606, 130, 80, 146, 1));
  const glass = () => {
    ctx.beginPath();
    ctx.roundRect(614, 138, 64, 130, 12);
  };
  flat(ctx, glass, "#c4d8de", 2.5, () => {
    ctx.fillStyle = "#b0c6cd";
    poly(ctx, [[640, 270], [680, 180], [680, 270]]);
    ctx.fill();
    line(ctx, [[624, 176], [644, 152]], "#eef6f8", 4);
    line(ctx, [[628, 196], [656, 162]], "#eef6f8", 2.5);
  });
  // Small smart display in the corner of the mirror
  ctx.save();
  ctx.shadowColor = "transparent";
  ctx.fillStyle = state.mirrorUsed ? "#c0602a" : "#3e5a78";
  ctx.font = "bold 9px Trebuchet MS, sans-serif";
  ctx.fillText(state.mirrorUsed ? "IQ ?" : "6:31", 622, 258);
  ctx.restore();
}

export function drawBadgeShape(ctx, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.roundRect(-15, -11, 30, 22, 3);
  fillInk(ctx, "#f2f5f6", 1.8);
  ctx.fillStyle = "#3a6ea8";
  ctx.fillRect(-13.5, -9.5, 27, 6);
  ctx.fillStyle = "#e07b2e";
  ctx.fillRect(-11, -1, 8, 9);
  ctx.fillStyle = "#d8b84a";
  ctx.fillRect(1, -1, 5, 4);
  line(ctx, [[1, 7], [11, 7]], null, 1.6);
  ctx.restore();
}

export function drawBadgeHook(ctx) {
  withInk(BG_INK, 0.5, () => {
    oval(ctx, 427, 128, 5, 5, "#8a7a64", 2.5);
    oval(ctx, 427, 127, 2, 2, "#c8b89c", 0);
  });
}

export function drawBadge(ctx, state) {
  if (state.badgeTaken) return;
  ctx.save();
  ctx.translate(427, 128);
  ctx.rotate(0.06);
  ctx.lineJoin = "round";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5 * LINE;
  ctx.beginPath();
  ctx.moveTo(-8, 34);
  ctx.lineTo(0, 0);
  ctx.lineTo(8, 34);
  ctx.stroke();
  ctx.strokeStyle = "#3a6ea8";
  ctx.lineWidth = 2.2 * LINE;
  ctx.stroke();
  ctx.translate(0, 48);
  ctx.fillStyle = "rgba(60,45,30,0.16)";
  ctx.beginPath();
  ctx.roundRect(-17, -12, 40, 30, 4);
  ctx.fill();
  drawBadgeShape(ctx, 1.35);
  ctx.fillStyle = "#8a9098";
  ctx.fillRect(-3, -18, 6, 6);
  ctx.restore();
}

export function drawExit(ctx, state) {
  withInk(BG_INK, 0.5, () => drawExitBody(ctx, state));
}

function exitAmount(state) {
  if (state.exitOpen === true) return 1;
  if (!state.exitOpen) return 0;
  const n = Number(state.exitOpen);
  return Number.isFinite(n) ? clamp01(n) : 1;
}

function drawExitBody(ctx, state) {
  const x = 728, y = 116, w = 100, h = 202;
  const open = exitAmount(state);
  shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#ece7dc", 4);
  if (open >= 0.999) {
    ctx.fillStyle = "#e8dcc4";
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
  if (open > 0.001) {
    ctx.fillStyle = "#e8dcc4";
    ctx.fillRect(x, y, w, h);
    shape(ctx, [[x, y + h - 40], [x + w, y + h - 40], [x + w, y + h], [x, y + h]], "#a8957a", 0);
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ink(ctx, 3.5);
    const swing = open * 52;
    shape(ctx, [[x, y], [x + w - swing, y + 12 * open], [x + w - swing, y + h + 8 * open], [x, y + h]], "#e4ded2", 4);
    return;
  }
  const door = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
  flat(ctx, door, "#e4ded2", 4, () => {
    softShade(ctx, door, x, y, x + w, y + h, 0.14);
    weather(ctx, door, x, y, w, h, 0.7);
  });
  line(ctx, [[x + 14, y + 16], [x + 14, y + h - 14]], "rgba(0,0,0,0.12)", 3);
  // Handle and smart lock
  ctx.beginPath();
  ctx.roundRect(x + w - 22, y + 84, 12, 30, 3);
  fillInk(ctx, "#3c4248", 2.5);
  oval(ctx, x + w - 16, y + 92, 2.4, 2.4, state.badgeTaken ? "#7fe0a0" : "#ff8a6a", 0);
  line(ctx, [[x + w - 16, y + 106], [x + w - 34, y + 106]], BG_INK, 5);
  line(ctx, [[x + w - 16, y + 106], [x + w - 34, y + 106]], "#9aa2aa", 3);
}

export function drawDeskLamp(ctx, state) {
  withInk(BG_INK, 0.5, () => drawDeskLampBody(ctx, state));
}

function drawDeskLampBody(ctx, state) {
  const { x, y } = LAMP;
  const on = Boolean(state.lampOn);
  shadow(ctx, x + 2, 286, 14, 3, 0.16);
  // Base and stem
  oval(ctx, x, 284, 12, 4, "#3c4248", 2.6);
  oval(ctx, x, 282.5, 9, 2.4, "#5a626a", 0);
  shape(ctx, [[x - 2, y + 8], [x + 2, y + 8], [x + 2, 282], [x - 2, 282]], "#4a525a", 2.2);
  // Small smart touch button on the base
  oval(ctx, x + 5, 283, 1.8, 1.2, on ? "#ffd27a" : "#7fe0d0", 0);
  // Bulb peeking out under the shade
  oval(ctx, x, y + 11, 7, 3.4, on ? "#fff6d0" : "#bdb6a8", 2);
  const shade = () => {
    ctx.beginPath();
    ctx.moveTo(x - 9, y - 12);
    ctx.lineTo(x + 9, y - 12);
    ctx.quadraticCurveTo(x + 13, y - 1, x + 17, y + 10);
    ctx.quadraticCurveTo(x, y + 14, x - 17, y + 10);
    ctx.quadraticCurveTo(x - 13, y - 1, x - 9, y - 12);
    ctx.closePath();
  };
  flat(ctx, shade, on ? "#ffd98a" : "#c9a46a", 3, () => {
    ctx.fillStyle = on ? "#f2b860" : "#a98450";
    ctx.fillRect(x + 5, y - 14, 16, 30);
    if (on) {
      const g = ctx.createRadialGradient(x - 2, y + 4, 1, x - 2, y + 4, 16);
      g.addColorStop(0, "rgba(255, 252, 230, 0.95)");
      g.addColorStop(1, "rgba(255, 252, 230, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(x - 20, y - 14, 40, 30);
    }
    for (const dx of [-8, 0, 8]) line(ctx, [[x + dx * 0.6, y - 12], [x + dx, y + 12]], "rgba(110, 70, 30, 0.18)", 1.4);
    weather(ctx, shade, x - 18, y - 13, 36, 28, 0.6);
  });
  oval(ctx, x, y - 12, 9, 2.2, on ? "#fff0c0" : "#8e7048", 2.2);
}

function drawDecor(ctx, state) {
  withInk(BG_INK, 0.5, () => drawDecorBody(ctx, state));
}

function drawDecorBody(ctx, state) {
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
  shadow(ctx, 520, 350, 70, 9, 0.16);
  box(ctx, 462, 292, 112, 54, 8, -12, ["#d9cbb4", "#ece2d0", "#b8a88e"], 4);
  woodGrain(ctx, () => poly(ctx, [[462, 292], [574, 292], [574, 346], [462, 346]]), 462, 292, 112, 54, 8);
  for (const y of [300, 322]) {
    ctx.beginPath();
    ctx.rect(470, y, 96, 18);
    fillInk(ctx, "#cdbfa6", 2.5);
    line(ctx, [[508, y + 9], [528, y + 9]], null, 3);
  }

  // Framed print on the left wall
  ctx.save();
  ctx.translate(0, -24);
  shape(ctx, [[22, 110], [92, 122], [92, 196], [22, 196]], "#3c4248", 3);
  shape(ctx, [[30, 120], [84, 129], [84, 188], [30, 188]], "#e8dcc4", 0);
  oval(ctx, 56, 152, 14, 16, "#c9785a", 0);
  shape(ctx, [[36, 182], [56, 160], [78, 182]], "#5d777a", 0);
  ctx.restore();

  // Robot vacuum parked by the right wall
  shadow(ctx, 840, 450, 30, 8, 0.16);
  oval(ctx, 840, 444, 26, 10, "#3c4248", 3);
  oval(ctx, 840, 439, 24, 9, "#5a626a", 2.5);
  oval(ctx, 840, 438, 4, 2, state.t % 90 < 45 ? "#7fe0d0" : "#4a8a80", 0);

  // Plant in a simple pot near the door
  shadow(ctx, 700, 340, 16, 4, 0.16);
  shape(ctx, [[688, 316], [712, 316], [708, 340], [692, 340]], "#e8e2d6", 3);
  for (const [a, len] of [[-0.6, 30], [0, 38], [0.6, 28], [-0.25, 34]]) {
    ctx.save();
    ctx.translate(700, 316);
    ctx.rotate(a);
    oval(ctx, 0, -len / 2, 6, len / 2, "#5f8a5a", 2.5);
    ctx.restore();
  }
}

function drawClutter(ctx) {
  withInk(BG_INK, 0.55, () => drawClutterBody(ctx));
}

function drawClutterBody(ctx) {
  // Laundry pile by the bed
  shadow(ctx, 150, 430, 46, 9, 0.14);
  ctx.beginPath();
  ctx.moveTo(108, 428);
  ctx.quadraticCurveTo(112, 404, 136, 406);
  ctx.quadraticCurveTo(150, 394, 168, 406);
  ctx.quadraticCurveTo(192, 408, 192, 428);
  ctx.quadraticCurveTo(150, 438, 108, 428);
  ctx.closePath();
  fillInk(ctx, "#7d8fa8", 3);
  shape(ctx, [[124, 414], [150, 408], [160, 424], [132, 428]], "#c9b48a", 2.5);
  curve(ctx, [160, 412], [172, 416], [176, 428], null, 2);
  // Sock
  shape(ctx, [[214, 452], [230, 448], [232, 456], [244, 458], [242, 466], [216, 462]], "#e8e4dc", 2.5);
  // Takeaway box and a can
  shadow(ctx, 760, 470, 22, 6, 0.14);
  box(ctx, 744, 452, 28, 16, 6, -6, ["#f1ece2", "#faf7f0", "#d8d0c2"], 2.5);
  shape(ctx, [[744, 452], [750, 446], [760, 440], [752, 446]], "#f1ece2", 2);
  ctx.save();
  ctx.translate(800, 500);
  ctx.rotate(1.3);
  ctx.beginPath();
  ctx.roundRect(-6, -12, 12, 24, 3);
  fillInk(ctx, "#6aa0c8", 2.5);
  ctx.fillStyle = "#e8eef2";
  ctx.fillRect(-6, -4, 12, 6);
  ctx.restore();
  // Slippers
  oval(ctx, 360, 404, 11, 5, "#8a6a8a", 2.5, -0.2);
  oval(ctx, 384, 410, 11, 5, "#8a6a8a", 2.5, 0.1);
  // Paper on the floor
  shape(ctx, [[640, 410], [664, 406], [670, 418], [644, 422]], "#fbfaf6", 2);
}

function drawForeground(ctx) {
  withInk(INK, 0.7, () => {
    // Laundry basket in the near left foreground.
    const basket = () => poly(ctx, [[-16, 478], [92, 486], [82, 560], [-16, 560]]);
    flat(ctx, basket, "#c2a27c", 2.4, () => {
      for (let x = -10; x < 96; x += 10) line(ctx, [[x, 478], [x - 6, 560]], "rgba(90,60,35,0.25)", 1.4);
      for (let y = 492; y < 560; y += 10) line(ctx, [[-16, y], [96, y + 6]], "rgba(90,60,35,0.2)", 1.2);
      softShade(ctx, basket, 0, 480, 90, 540, 0.2);
    });
    const rim = () => { ctx.beginPath(); ctx.ellipse(38, 482, 56, 10, 0.07, 0, Math.PI * 2); };
    flat(ctx, rim, "#d4b892", 2.4);
    ctx.beginPath();
    ctx.moveTo(4, 482);
    ctx.quadraticCurveTo(20, 462, 44, 470);
    ctx.quadraticCurveTo(66, 466, 74, 484);
    ctx.quadraticCurveTo(40, 492, 4, 482);
    ctx.closePath();
    fillInk(ctx, "#8c9cb0", 2.2);
    // Corner of a low wooden table in the near right foreground.
    const top = () => poly(ctx, [[872, 506], [980, 498], [980, 524], [862, 534]]);
    const side = () => poly(ctx, [[862, 534], [980, 524], [980, 560], [862, 560]]);
    flat(ctx, side, "#8e6a4c", 2.4, () => softShade(ctx, side, 860, 525, 860, 545, 0.2));
    flat(ctx, top, "#b48c66", 2.4, () => woodGrain(ctx, top, 860, 496, 120, 40, 21, "rgba(80,50,30,0.25)"));
  });
}

function cameraFor(w) {
  if (w == null || w >= WAKE.end) return { x: 480, y: 270, z: 1, r: 0 };
  // One held shot per beat. Cut only when the scene moves to the next shot.
  // The opening may ease in once; later shots stay put.
  if (w < WAKE.phone) {
    const k = ease(w / WAKE.phone);
    return { x: lerp(480, 340, k), y: lerp(286, 302, k), z: lerp(1, 1.22, k), r: 0 };
  }
  if (w < WAKE.face) {
    const shake = Math.sin(w * 1.7) * 0.7;
    return { x: 394 + shake, y: 284, z: 4.6, r: -0.03 };
  }
  if (w < WAKE.sit) return { x: 136, y: 264, z: 3.55, r: 0.03 };
  if (w < WAKE.stand) return { x: 250, y: 292, z: 1.58, r: 0 };
  return { x: 480, y: 270, z: 1, r: 0 };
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

const PALE = "rgba(246, 243, 236, 0.45)";
const PALE_FURNITURE = "rgba(246, 240, 230, 0.3)";
const layers = new Map();

function cached(key, x, y, w, h, draw, pale = null) {
  let c = layers.get(key);
  if (!c) {
    c = document.createElement("canvas");
    c.width = w * 2;
    c.height = h * 2;
    const g = c.getContext("2d");
    g.setTransform(2, 0, 0, 2, -x * 2, -y * 2);
    draw(g);
    if (pale) {
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = pale;
      g.fillRect(x, y, w, h);
    }
    layers.set(key, c);
  }
  return (ctx) => ctx.drawImage(c, x, y, w, h);
}

function backdrop(lit) {
  return cached(`room-${lit}`, 0, 0, 960, 540, (g) => {
    cached(`wall-${lit}`, 0, 0, 960, 540, (w) => drawRoom(w, 960, 540, { wake: lit ? null : 0, t: 0 }), PALE)(g);
    cached("decor", 0, 0, 960, 540, (d) => {
      drawDecor(d, { t: 0 });
      drawClutter(d);
    }, PALE_FURNITURE)(g);
  });
}

function stand(on) {
  return cached(`stand-${on}`, 330, 270, 150, 120, (g) => drawNightstand(g, { wake: on ? null : 0 }), PALE_FURNITURE);
}

let windowLayer = null;

export function drawPaleWindow(ctx, state) {
  if (!windowLayer) {
    windowLayer = document.createElement("canvas");
    windowLayer.width = 480;
    windowLayer.height = 320;
  }
  const g = windowLayer.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "source-over";
  g.clearRect(0, 0, 480, 320);
  g.setTransform(2, 0, 0, 2, -164 * 2, -60 * 2);
  drawWindow(g, state);
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = PALE;
  // Pale the frame and blind, but keep the view outside dark.
  const blindBottom = 78 + 112 * blindFor(state);
  g.beginPath();
  g.rect(164, 60, 240, 160);
  g.rect(196, blindBottom, 176, 190 - blindBottom);
  g.fill("evenodd");
  g.fillStyle = "rgba(150, 156, 190, 0.12)";
  g.fillRect(196, blindBottom, 176, 190 - blindBottom);
  ctx.drawImage(windowLayer, 164, 60, 240, 160);
}

let filmLayer = null;
function film(ctx, W, H) {
  if (!filmLayer) {
    filmLayer = document.createElement("canvas");
    filmLayer.width = W * 2;
    filmLayer.height = H * 2;
    const g = filmLayer.getContext("2d");
    g.scale(2, 2);
    const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62);
    v.addColorStop(0, "rgba(40, 30, 20, 0)");
    v.addColorStop(1, "rgba(40, 30, 20, 0.16)");
    g.fillStyle = v;
    g.fillRect(0, 0, W, H);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 0.04;
    g.fillStyle = grain(g);
    g.fillRect(0, 0, W * 2, H * 2);
  }
  ctx.drawImage(filmLayer, 0, 0, W, H);
}

export function drawCornerCup(ctx) {
  shadow(ctx, CUP_CORNER.x, CUP_CORNER.y + 8, 13, 3.5, 0.22);
  drawCup(ctx, CUP_CORNER.x, CUP_CORNER.y, CUP_CORNER.a, 0, 0, 1.15);
}

function drawFlyingCup(ctx, state) {
  const c = flyingCup(state, state.drink);
  if (state.drink >= DRINK.land) shadow(ctx, c.x, CUP_CORNER.y + 8, 13, 3.5, 0.22);
  drawCup(ctx, c.x, c.y, c.a, 0, 0, lerp(1, 1.15, clamp01((state.drink - DRINK.release) / (DRINK.land - DRINK.release))));
}

export function drawHome(ctx, W, H, state, layer, drawPlayer, drawItem) {
  const w = state.wake;
  const m = state.mirrorLook;
  if (mirrorCloseUp(m)) {
    drawMirrorCloseUp(ctx, W, H, state, drawItem);
    const lit = lampLevel(state);
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = `rgb(${lerp(104, 255, lit)}, ${lerp(112, 232, lit)}, ${lerp(150, 204, lit)})`;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    film(ctx, W, H);
    return;
  }
  const d = state.dress;
  let cam = m != null ? mirrorCamera(m) : cameraFor(w);
  if (d != null) {
    const k = ease(d / 24) * (1 - ease((d - (DRESS.end - 24)) / 24));
    cam = { x: lerp(480, 800, k), y: lerp(270, 290, k), z: lerp(1, 1.7, k), r: 0 };
  }
  ctx.save();
  applyCamera(ctx, W, H, cam);
  backdrop(!(w != null && w < WAKE.phone))(ctx);
  oval(ctx, 840, 438, 4, 2, state.t % 90 < 45 ? "#bfeee6" : "#9cc4be", 0);
  drawPaleWindow(ctx, state);
  const exitAmt = state.exitOpen === true ? 1 : !state.exitOpen ? 0 : clamp01(Number(state.exitOpen) || 0);
  const exitKey = `exit-${exitAmt >= 1}-${Boolean(state.badgeTaken)}`;
  layer(ctx, state, "exit", (c = ctx) => {
    if (exitAmt > 0 && exitAmt < 1) drawExit(c, state);
    else cached(exitKey, 710, 100, 140, 250, (g) => drawExit(g, state))(c);
  });
  layer(ctx, state, "cupboard", (c = ctx) => (d != null ? drawCupboard(c, state) : cached(`cupboard-${Boolean(state.dressed)}`, 790, 90, 170, 370, (g) => drawCupboard(g, state))(c)));
  layer(ctx, state, "books", (c = ctx) => cached("books", 455, 133, 140, 100, drawBooks)(c));
  layer(ctx, state, "coffee", (c = ctx) => drawCoffee(c, state));
  layer(ctx, state, "desklamp", (c = ctx) => cached(`desklamp-${Boolean(state.lampOn)}`, 536, 232, 48, 64, (g) => drawDeskLamp(g, state))(c));
  layer(ctx, state, "mirror", (c = ctx) => cached(`mirror-${Boolean(state.mirrorUsed)}`, 600, 124, 92, 158, (g) => drawMirror(g, state))(c));
  if (m != null) drawMirrorReflection(ctx, state);
  layer(ctx, state, "bed", (c = ctx) => (w != null ? drawBed(c, state) : cached("bed", 0, 180, 400, 230, (g) => drawBed(g, state))(c)));
  stand(w == null || w > WAKE.phone)(ctx);
  layer(ctx, state, "phone", (c = ctx) => drawPhone(c, state));
  drawBadgeHook(ctx);
  layer(ctx, state, "badge", (c = ctx) => drawBadge(c, state));
  if (state.coffeeDrunk) drawCornerCup(ctx);

  if (d != null) {
    drawPlayer({ playerX: dressX(d, state.playerX), facing: 1, walking: dressPose(d).walking, scratch: null, nixFacesPlayer: false, nixTurnAt: null });
  } else if (m != null) {
    drawPlayer({ headTilt: -0.14 });
  } else if (w == null) {
    drawPlayer();
    if (state.drink != null && state.drink >= DRINK.release) drawFlyingCup(ctx, state);
  } else if (w >= WAKE.out + 40) {
    const k = ease((w - WAKE.out - 40) / (WAKE.stand - WAKE.out - 40));
    const hop = Math.sin(clamp01((w - WAKE.out - 40) / 24) * Math.PI) * 3;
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

  cached("foreground", 0, 450, 960, 90, drawForeground)(ctx);

  drawMorningLight(ctx, state, phoneRinging(state));
  ctx.restore();
  film(ctx, W, H);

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

export function drawPaleNightstand(ctx, state) {
  stand(state.wake == null || state.wake > WAKE.phone)(ctx);
}
