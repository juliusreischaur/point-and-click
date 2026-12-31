import { BG_INK, INK, box, clamp01, curve, ease, fillInk, flat, grain, lerp, line, noodle, oval, poly, rect, seeded, shadow, shape, softShade, weather, woodGrain, withInk } from "./art.js?v=live-check";
import { drawFox } from "./fox.js?v=coffee-awake";

const W = 960, H = 540;
const FONT = "Trebuchet MS, sans-serif";

export const RECEPTION_START_X = 700;
export const CORRIDOR_START_X = 180;
export const CORRIDOR_OFFICE_X = 760;
export const LOT_EXIT_X = 760;

// Left of the parked car. The rear bumper sits near x 100, so she and the cigarette stay left of that.
export const SMOKER_X = 36;
export const SMOKER_Y = 392;

export const LOT_FOLK = [
  { id: "labor", name: "Laborantin", x: 2, y: 196, w: 78, h: 204, approach: 108 },
];

export const RECEPTION_SPOTS = [
  { id: "empfang", name: "Empfang", x: 330, y: 118, w: 280, h: 230, approach: 470 },
  { id: "flur", name: "Flur", x: 168, y: 118, w: 128, h: 200, approach: 250 },
  { id: "ausgang", name: "Ausgang", x: 748, y: 118, w: 168, h: 200, approach: 800 },
];

export const CORRIDOR_SPOTS = [
  { id: "empfang", name: "Empfang", x: 40, y: 130, w: 110, h: 200, approach: 120 },
  { id: "buero", name: "Hausmeisterbüro", x: 700, y: 118, w: 130, h: 210, approach: CORRIDOR_OFFICE_X },
];

function text(ctx, str, x, y, size, color, align = "left") {
  ctx.save();
  ctx.font = `bold ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
  ctx.restore();
}

function prop(fn) {
  withInk(INK, 0.72, fn);
}

function bg(fn) {
  withInk(BG_INK, 0.38, fn);
}

let filmLayer = null;
function film(ctx) {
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
    g.globalAlpha = 0.045;
    g.fillStyle = grain(g);
    g.fillRect(0, 0, W * 2, H * 2);
  }
  ctx.drawImage(filmLayer, 0, 0, W, H);
}

function fox(ctx, state, x, y, extra = {}) {
  drawFox(ctx, {
    t: state.t,
    scene: "lot",
    dressed: true,
    coffeeDrunk: Boolean(state.coffeeDrunk),
    playerX: x,
    playerY: y,
    facing: 1,
    walking: false,
    talking: false,
    ...extra,
  }, null, () => {});
}

const MOUSE = "#c4b6aa";
const MOUSE_DARK = "#a8988c";
const MOUSE_CREAM = "#efe4d6";
const COAT = "#e7eef2";
const COAT_DARK = "#c5d0d8";
const PANTS = "#4a5564";
const PANTS_DARK = "#3b4552";
const SMOKE_CYCLE = 780;

function mix(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

function smokeBeat(t) {
  const u = ((t % SMOKE_CYCLE) + SMOKE_CYCLE) % SMOKE_CYCLE;
  const pocket = [6, -84];
  const chest = [16, -104];
  const mouth = [26, -136];
  const hold = [20, -102];
  const lighterDown = [2, -86];
  const lighterUp = [36, -128];
  let cigHand = pocket;
  let lightHand = lighterDown;
  let cigOut = 0;
  let lit = 0;
  let flame = 0;
  let drag = 0;
  let puff = 0;
  let pack = 1;
  if (u < 40) {
    cigHand = pocket;
    lightHand = lighterDown;
  } else if (u < 92) {
    const k = ease((u - 40) / 52);
    cigHand = mix(pocket, chest, k);
    cigOut = k;
    pack = 1 - k * 0.35;
  } else if (u < 128) {
    const k = ease((u - 92) / 36);
    cigHand = mix(chest, mouth, k);
    cigOut = 1;
    pack = 0.4;
  } else if (u < 230) {
    cigHand = mouth;
    cigOut = 1;
    pack = 0;
    const up = ease((u - 128) / 26);
    const down = ease((u - 206) / 22);
    lightHand = mix(lighterDown, lighterUp, up * (1 - down));
    flame = u >= 148 && u < 196 ? 1 : 0;
    lit = u >= 172 ? 1 : 0;
  } else {
    cigOut = 1;
    lit = 1;
    pack = 0;
    const idle = u - 230;
    const slot = idle % 176;
    if (slot < 50) {
      drag = ease(slot / 16) * (1 - ease((slot - 34) / 16));
      puff = slot > 34 ? clamp01((slot - 34) / 18) : 0;
    } else if (slot < 76) {
      puff = clamp01(1 - (slot - 50) / 26);
    }
    cigHand = mix(hold, mouth, drag);
    lightHand = lighterDown;
  }
  return { cigHand, lightHand, cigOut, lit, flame, drag, puff, pack, u };
}

function mouseHand(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3.2, -3.2);
  ctx.quadraticCurveTo(6.2, -5.4, 8.4, -0.2);
  ctx.lineTo(11.4, 0.8);
  ctx.lineTo(7.6, 2.1);
  ctx.lineTo(9.6, 5.2);
  ctx.lineTo(4.4, 4.2);
  ctx.quadraticCurveTo(-2.2, 5.2, -3.4, 2.8);
  ctx.closePath();
  fillInk(ctx, MOUSE_DARK, 1.8);
  ctx.restore();
}

function mouseArm(ctx, sx, sy, hx, hy, back) {
  const bend = back ? -6 : 7;
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2 + 1;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back ? MOUSE_DARK : MOUSE, 4.1, 2.1);
  const sleeveEnd = 0.72;
  const qx = sx + (cx - sx) * sleeveEnd;
  const qy = sy + (cy - sy) * sleeveEnd;
  const ex = (1 - sleeveEnd) * (1 - sleeveEnd) * sx + 2 * (1 - sleeveEnd) * sleeveEnd * cx + sleeveEnd * sleeveEnd * hx;
  const ey = (1 - sleeveEnd) * (1 - sleeveEnd) * sy + 2 * (1 - sleeveEnd) * sleeveEnd * cy + sleeveEnd * sleeveEnd * hy;
  noodle(ctx, [sx, sy], [qx, qy], [ex, ey], back ? COAT_DARK : COAT, 7.1, 2.1);
  oval(ctx, ex, ey, 3.4, 3.2, back ? COAT_DARK : COAT, 1.4);
  mouseHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
}

function mouseBoot(ctx, footX, back) {
  ctx.save();
  ctx.translate(footX, -3);
  const boot = () => {
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(5, -11);
    ctx.lineTo(6, -4);
    ctx.quadraticCurveTo(16, -3, 18, 2);
    ctx.lineTo(18, 6);
    ctx.lineTo(-7, 6);
    ctx.closePath();
  };
  flat(ctx, boot, back ? "#161618" : "#1f1f22", 2.2, () => {
    ctx.fillStyle = "#3a3a3e";
    ctx.fillRect(-8, 3.2, 28, 4);
    line(ctx, [[-8, 3.2], [20, 3.2]], "#55555a", 1);
    curve(ctx, [11, -2.5], [9.5, 0.5], [11, 3], "#4a4a50", 1.2);
    for (const y of [-8.5, -6, -3.5]) line(ctx, [[1.5, y], [5.5, y + 0.6]], "#6a6a70", 1.1);
    line(ctx, [[-4, -8], [-3, -1]], "rgba(255,255,255,0.12)", 1.6);
  });
  ctx.restore();
}

function mouseLeg(ctx, hipX, footX, back) {
  const kx = (hipX + footX) / 2 + 3;
  noodle(ctx, [hipX, -72], [kx, -38], [footX, -10], back ? PANTS_DARK : PANTS, 7.4, 2.2);
  if (!back) {
    oval(ctx, kx, -40, 3.2, 4.2, PANTS_DARK, 0);
    line(ctx, [[footX - 3.8, -16], [footX + 3.8, -16]], "#2d3644", 1.3);
  }
  mouseBoot(ctx, footX, back);
}

function drawMouseHead(ctx, blink, drag, flame) {
  ctx.save();
  ctx.translate(6, -152);
  ctx.rotate(drag * 0.05);
  oval(ctx, -9, -19, 13, 14.5, MOUSE, 2.3);
  oval(ctx, 13, -21, 14, 15.5, MOUSE, 2.3);
  oval(ctx, -9, -19, 7.4, 8.6, "#e2b8b0", 0);
  oval(ctx, 13, -21, 8, 9.2, "#e2b8b0", 0);
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-19, 7);
    ctx.bezierCurveTo(-23, -12, -11, -25, 4, -24);
    ctx.bezierCurveTo(17, -23, 23, -13, 23, -2);
    ctx.bezierCurveTo(32, 0, 41, 4, 43, 9);
    ctx.bezierCurveTo(41, 16, 30, 19, 17, 20);
    ctx.bezierCurveTo(4, 22, -11, 19, -17, 13);
    ctx.closePath();
  };
  flat(ctx, skull, MOUSE, 2.4, () => {
    ctx.fillStyle = MOUSE_CREAM;
    ctx.beginPath();
    ctx.moveTo(-15, 8);
    ctx.quadraticCurveTo(6, 17, 19, 9);
    ctx.quadraticCurveTo(32, 8, 45, 11);
    ctx.lineTo(45, 28);
    ctx.lineTo(-17, 28);
    ctx.fill();
    softShade(ctx, skull, 18, -20, -14, 18, 0.16);
  });
  oval(ctx, 42, 9, 3.6, 2.9, "#3a2a28", 1.6);
  const squint = flame || drag > 0.45;
  if (blink || squint) {
    line(ctx, [[0.5, -5], [9.5, -5]], INK, 1.8);
    line(ctx, [[13, -6], [21, -6]], INK, 1.8);
  } else {
    oval(ctx, 5, -5.6, 5.2, 5.8, "#f4f0e8", 1.5);
    oval(ctx, 17.2, -6.6, 4.7, 5.3, "#f4f0e8", 1.5);
    oval(ctx, 6.3, -4.6, 1.9, 2.1, INK, 0);
    oval(ctx, 18.2, -5.6, 1.8, 2, INK, 0);
    curve(ctx, [0.2, -12.2], [5.4, -14.6], [10.8, -12.4], INK, 1.35);
    curve(ctx, [12.4, -13.2], [16.8, -14.8], [21.2, -12.8], INK, 1.35);
  }
  curve(ctx, [20, 14], [28, drag > 0.4 ? 16.6 : 12.4], [35, 13.2], INK, 1.8);
  line(ctx, [[37, 9.2], [50, 4.6]], INK, 1.15);
  line(ctx, [[37, 11.2], [51, 12.2]], INK, 1.15);
  line(ctx, [[36, 14], [48, 18]], INK, 1.15);
  ctx.restore();
}

function drawCigarette(ctx, x, y, lit, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  rect(ctx, 0, -2.1, 24, 4.2, "#f4efe4", 1.25);
  rect(ctx, 0, -2.1, 5.6, 4.2, "#d8b07a", 0);
  line(ctx, [[5.6, -2.1], [5.6, 2.1]], "#b08958", 0.9);
  if (lit) {
    oval(ctx, 24.6, 0, 2.7, 2.7, "#e07040", 0);
    oval(ctx, 25.2, 0, 1.2, 1.2, "#f0c14a", 0);
  }
  ctx.restore();
}

function drawLighter(ctx, x, y, flame) {
  ctx.save();
  ctx.translate(x, y);
  rect(ctx, -5, -10, 10, 14, "#c45a3a", 1.5);
  rect(ctx, -3.4, -13.6, 6.8, 4.6, "#d8dce0", 1.2);
  oval(ctx, 0, -12.4, 1.3, 1.3, "#8a9096", 0);
  if (flame) {
    oval(ctx, 0, -19.2, 3.3, 5.6, "#f0c14a", 0);
    oval(ctx, 0, -17.6, 1.6, 3, "#fff4c8", 0);
  }
  ctx.restore();
}

function drawPack(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  rect(ctx, -5.4, -7.2, 10.8, 13.4, "#c45a3a", 1.2);
  rect(ctx, -4.2, -6, 8.4, 3.2, "#f4efe4", 0);
  line(ctx, [[-3.4, -1.4], [3.4, -1.4]], "#f0d2c4", 1);
  ctx.restore();
}

function drawMouse(ctx, state) {
  const blink = state.t % 156 < 7;
  const beat = smokeBeat(state.t);
  const bob = Math.sin(state.t / 36) * 0.8;
  ctx.save();
  ctx.translate(SMOKER_X, SMOKER_Y + bob);
  ctx.scale(1.06, 1.06);
  shadow(ctx, 2, 4, 28, 5.2, 0.2);
  prop(() => {
    const tail = () => {
      ctx.beginPath();
      ctx.moveTo(-8, -74);
      ctx.bezierCurveTo(-18, -78, -30, -72, -34, -58);
      ctx.bezierCurveTo(-30, -50, -20, -56, -12, -64);
      ctx.closePath();
    };
    flat(ctx, tail, MOUSE_DARK, 2, () => {
      softShade(ctx, tail, -12, -74, -42, -52, 0.16);
    });
    mouseLeg(ctx, -6, -10, true);
    mouseLeg(ctx, 7, 12, false);
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-12, -128);
      ctx.quadraticCurveTo(2, -133, 14, -127);
      ctx.bezierCurveTo(20, -108, 20, -84, 16, -58);
      ctx.quadraticCurveTo(2, -52, -14, -58);
      ctx.bezierCurveTo(-19, -86, -18, -108, -12, -128);
      ctx.closePath();
    };
    flat(ctx, body, COAT, 2.4, () => {
      ctx.fillStyle = "#d5dee6";
      ctx.fillRect(-18, -78, 38, 7);
      line(ctx, [[4, -126], [5, -58]], INK, 1.25);
      ctx.beginPath();
      ctx.rect(-9, -108, 10, 9);
      fillInk(ctx, COAT_DARK, 1.15);
      ctx.beginPath();
      ctx.rect(8, -116, 8, 6.5);
      fillInk(ctx, "#f4f7fa", 1.05);
      line(ctx, [[9.4, -112.8], [14.2, -112.8]], "#8a3030", 1.15);
      ctx.beginPath();
      ctx.rect(-11, -96, 9, 8);
      fillInk(ctx, "#dfe7ee", 1.05);
      if (beat.pack > 0.2) drawPack(ctx, -6.4, -91);
      softShade(ctx, body, 14, -122, -16, -60, 0.18);
    });
    shape(ctx, [[-8, -129], [3, -126], [0, -119], [-10, -125]], COAT_DARK, 1.55);
    shape(ctx, [[13, -128], [5, -126], [10, -119], [14, -125]], COAT_DARK, 1.55);
    oval(ctx, 4, -132, 6.2, 5.2, MOUSE, 1.8);
    mouseArm(ctx, -9, -118, beat.lightHand[0], beat.lightHand[1], true);
    drawMouseHead(ctx, blink, beat.drag, beat.flame);
    mouseArm(ctx, 13, -118, beat.cigHand[0], beat.cigHand[1], false);
    if (beat.cigOut > 0.12) {
      const ang = beat.drag > 0.35 || (beat.u >= 92 && beat.u < 230) ? -0.12 : 0.62;
      drawCigarette(ctx, beat.cigHand[0] + 5, beat.cigHand[1] - 1, beat.lit, ang);
    }
    if (beat.flame || (beat.u >= 128 && beat.u < 230)) {
      drawLighter(ctx, beat.lightHand[0] + 1, beat.lightHand[1] - 1, beat.flame);
    }
    if (beat.lit && beat.puff > 0) {
      ctx.globalAlpha = 0.42 * (1 - beat.puff * 0.35);
      oval(ctx, 36 + beat.puff * 10, -142 - beat.puff * 18, 5 + beat.puff * 5, 4 + beat.puff * 3.4, "#d8dde2", 0);
      oval(ctx, 44 + beat.puff * 14, -154 - beat.puff * 12, 3.4 + beat.puff * 3, 3 + beat.puff * 2, "#e4e8ec", 0);
      ctx.globalAlpha = 1;
    } else if (beat.lit) {
      const drift = (state.t % 80) / 80;
      ctx.globalAlpha = 0.28 * (1 - drift);
      oval(ctx, 42 + drift * 6, -118 - drift * 16, 4 + drift * 3, 3 + drift * 2, "#d8dde2", 0);
      ctx.globalAlpha = 1;
    }
  });
  ctx.restore();
}

export function drawLotFolk(ctx, state) {
  drawMouse(ctx, state);
}

const WALL = { l: 150, r: 820, t: 48, b: 318 };
const CAT = { fur: "#b7b1a8", dark: "#8d8780", cream: "#efe8dc", shirt: "#4f6f8c", shirtDark: "#3f5c76", paw: "#6a645c" };
const RECEPTION_WEAR = (() => {
  const rnd = seeded(2041);
  return Array.from({ length: 24 }, () => {
    const y = 330 + rnd() * 200;
    const k = (y - 180) / 360;
    return [rnd() * 960, y, (10 + rnd() * 24) * k, (3 + rnd() * 5) * k];
  });
})();
const CORRIDOR_WEAR = (() => {
  const rnd = seeded(2042);
  return Array.from({ length: 22 }, () => {
    const y = 332 + rnd() * 198;
    const k = (y - 180) / 360;
    return [rnd() * 960, y, (9 + rnd() * 22) * k, (3 + rnd() * 5) * k];
  });
})();

function catBeat(t) {
  const cycle = 780;
  const u = ((t % cycle) + cycle) % cycle;
  const blink = t % 148 < 7;
  let mode = "idle";
  let type = 0;
  let nod = 0;
  let mouth = 0;
  let phone = 0;
  let ring = 0;
  let words = "";
  let look = 0.12;
  let screen = 0;
  let read = 0;
  if (u < 156) {
    mode = "type";
    type = 1;
    screen = u;
    look = 0.28;
  } else if (u < 248) {
    mode = "idle";
    look = 0.16 + 0.06 * Math.sin(t / 34);
  } else if (u < 478) {
    const p = u - 248;
    if (p < 34) {
      mode = "ring";
      ring = 1;
      look = -0.2;
    } else if (p < 62) {
      mode = "pickup";
      phone = ease((p - 34) / 28);
      look = -0.28;
    } else if (p < 90) {
      mode = "nod";
      phone = 1;
      nod = Math.sin(((p - 62) / 28) * Math.PI);
      look = -0.22;
    } else if (p < 176) {
      mode = "talk";
      phone = 1;
      mouth = Math.floor(t / 5) % 2;
      nod = 0.28 * Math.sin(t / 11);
      look = -0.18;
      const w = p - 90;
      words = w < 42 ? "Ja, Empfang." : w < 86 ? "Einen Moment." : "";
    } else if (p < 208) {
      mode = "hang";
      phone = 1 - ease((p - 176) / 32);
      look = -0.12;
    } else {
      mode = "idle";
    }
  } else if (u < 628) {
    mode = "read";
    read = 1;
    screen = u;
    look = 0.34;
  } else {
    mode = "idle";
    look = 0.1 + 0.07 * Math.sin(t / 38);
  }
  return { mode, type, nod, mouth, phone, ring, words, look, screen, read, blink, u };
}

function catHand(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3, -3);
  ctx.quadraticCurveTo(6, -5, 8, 0);
  ctx.lineTo(11, 1);
  ctx.lineTo(7.4, 2.1);
  ctx.lineTo(9.4, 5);
  ctx.lineTo(4.2, 4.1);
  ctx.quadraticCurveTo(-2.2, 5, -3.2, 2.8);
  ctx.closePath();
  fillInk(ctx, CAT.paw, 1.7);
  ctx.restore();
}

function catArm(ctx, sx, sy, hx, hy, back) {
  const bend = back ? -5 : 6;
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2 + 1;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back ? CAT.dark : CAT.fur, 4, 2.1);
  const sleeveEnd = 0.7;
  const qx = sx + (cx - sx) * sleeveEnd;
  const qy = sy + (cy - sy) * sleeveEnd;
  const ex = (1 - sleeveEnd) * (1 - sleeveEnd) * sx + 2 * (1 - sleeveEnd) * sleeveEnd * cx + sleeveEnd * sleeveEnd * hx;
  const ey = (1 - sleeveEnd) * (1 - sleeveEnd) * sy + 2 * (1 - sleeveEnd) * sleeveEnd * cy + sleeveEnd * sleeveEnd * hy;
  noodle(ctx, [sx, sy], [qx, qy], [ex, ey], back ? CAT.shirtDark : CAT.shirt, 6.8, 2.1);
  oval(ctx, ex, ey, 3.2, 3, back ? CAT.shirtDark : CAT.shirt, 1.3);
  catHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
}

function drawCatHead(ctx, beat) {
  ctx.save();
  ctx.translate(2, -108);
  ctx.rotate(beat.look * 0.2 + beat.nod * 0.38);
  const ear = (x, tilt) => {
    ctx.save();
    ctx.translate(x, -14);
    ctx.rotate(tilt);
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(-9, 5);
      ctx.quadraticCurveTo(-7, -14, 1, -26);
      ctx.quadraticCurveTo(9, -12, 8, 5);
      ctx.closePath();
    };
    flat(ctx, path, CAT.fur, 2.2, () => {
      ctx.fillStyle = "#e8c4b4";
      ctx.beginPath();
      ctx.moveTo(-3.4, 3);
      ctx.quadraticCurveTo(-2, -8, 1, -16);
      ctx.quadraticCurveTo(4.2, -7, 4, 3);
      ctx.fill();
    });
    ctx.restore();
  };
  ear(-13, -0.22);
  ear(11, 0.28);
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-20, 8);
    ctx.bezierCurveTo(-24, -10, -12, -24, 2, -24);
    ctx.bezierCurveTo(16, -24, 24, -14, 24, -2);
    ctx.bezierCurveTo(30, 1, 36, 5, 36, 10);
    ctx.bezierCurveTo(34, 17, 22, 20, 10, 20);
    ctx.bezierCurveTo(-2, 22, -14, 18, -20, 12);
    ctx.closePath();
  };
  flat(ctx, skull, CAT.fur, 2.4, () => {
    ctx.fillStyle = CAT.cream;
    ctx.beginPath();
    ctx.moveTo(-16, 9);
    ctx.quadraticCurveTo(4, 17, 16, 10);
    ctx.quadraticCurveTo(26, 9, 36, 12);
    ctx.lineTo(36, 26);
    ctx.lineTo(-18, 26);
    ctx.fill();
    curve(ctx, [-10, -10], [-6, -4], [-10, 2], CAT.dark, 1.35);
    curve(ctx, [-16, -6], [-12, 0], [-16, 6], CAT.dark, 1.25);
    curve(ctx, [2, -18], [6, -12], [2, -6], CAT.dark, 1.2);
    curve(ctx, [10, -16], [14, -10], [10, -4], CAT.dark, 1.15);
    softShade(ctx, skull, 16, -18, -14, 16, 0.16);
  });
  oval(ctx, 35, 10, 3.2, 2.5, "#3a2a28", 1.5);
  if (beat.blink) {
    line(ctx, [[0, -5], [8, -5]], INK, 1.7);
    line(ctx, [[12, -6], [20, -6]], INK, 1.7);
  } else {
    oval(ctx, 4.4, -5.2, 5.2, 5.8, "#f4f0e8", 1.45);
    oval(ctx, 16.2, -6, 4.8, 5.4, "#f4f0e8", 1.45);
    oval(ctx, 5.6, -4.3, 1.8, 2.1, INK, 0);
    oval(ctx, 17.2, -5.1, 1.7, 2, INK, 0);
    curve(ctx, [-0.4, -12], [4.6, -14.4], [9.8, -12.2], INK, 1.3);
    curve(ctx, [11.6, -13], [15.8, -14.8], [20.2, -12.6], INK, 1.3);
  }
  if (beat.mouth) oval(ctx, 24, 14.2, 4.2, 2.3, "#6a2e34", 1.5);
  else curve(ctx, [16, 13.8], [23, 12.4], [30, 13.6], INK, 1.7);
  line(ctx, [[30, 9.2], [46, 5.4]], INK, 1.1);
  line(ctx, [[30, 11.6], [47, 12.2]], INK, 1.1);
  line(ctx, [[29, 14.4], [44, 18.2]], INK, 1.1);
  line(ctx, [[28, 9], [12, 4.6]], INK, 1.05);
  line(ctx, [[28, 11.4], [11, 12]], INK, 1.05);
  curve(ctx, [-6, -22], [8, -30], [20, -20], "#2e3238", 2.1);
  oval(ctx, -8, -16, 4.2, 5.2, "#3c4248", 1.5);
  oval(ctx, 18, -18, 4, 5, "#3c4248", 1.5);
  curve(ctx, [18, -14], [24, -6], [26, 8], "#2e3238", 1.5);
  oval(ctx, 26, 9, 2.2, 1.8, "#3c4248", 1.2);
  ctx.restore();
}

function drawReceiver(ctx, x, y, held) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(held ? -0.7 : -0.2);
  shape(ctx, [[-8, -3], [8, -3], [10, 3], [-10, 3]], "#2e3238", 1.5);
  oval(ctx, -8, 0, 3.4, 4.2, "#3c4248", 1.3);
  oval(ctx, 8, 0, 3.4, 4.2, "#3c4248", 1.3);
  ctx.restore();
}

function catHands(state, beat) {
  const restL = [-16, -40];
  const restR = [20, -38];
  const keyL = [36, -42];
  const keyR = [50, -40];
  const mouse = [64, -40];
  const phoneHold = [-10, -112];
  const phoneRest = [-58, -50];
  let left = restL;
  let right = restR;
  if (beat.type) {
    const tap = Math.sin(state.t / 2.4);
    left = [keyL[0] + tap * 2.2, keyL[1] + Math.abs(tap) * 1.6];
    right = [keyR[0] - tap * 2.2, keyR[1] + Math.abs(Math.cos(state.t / 2.6)) * 1.6];
  } else if (beat.read) {
    right = [mouse[0] + Math.sin(state.t / 16) * 3.2, mouse[1]];
    left = restL;
  }
  if (beat.phone > 0.05) left = mix(phoneRest, phoneHold, beat.phone);
  return { left, right };
}

function withCat(ctx, state, fn) {
  const bob = Math.sin(state.t / 38) * 0.6;
  ctx.save();
  ctx.translate(468, 318 + bob);
  ctx.scale(1.14, 1.14);
  prop(fn);
  ctx.restore();
}

function drawCatBody(ctx, state, beat) {
  withCat(ctx, state, () => {
    shape(ctx, [[-24, -86], [26, -86], [24, -6], [-22, -6]], "#8a9098", 2.3);
    shape(ctx, [[-18, -78], [20, -78], [18, -16], [-16, -16]], "#6e7680", 0);
    const tail = () => {
      ctx.beginPath();
      ctx.moveTo(-16, -22);
      ctx.bezierCurveTo(-36, -30, -46, -12, -38, 2);
      ctx.bezierCurveTo(-28, -4, -22, -12, -14, -16);
      ctx.closePath();
    };
    flat(ctx, tail, CAT.dark, 1.9, () => {
      ctx.fillStyle = CAT.cream;
      ctx.beginPath();
      ctx.moveTo(-36, -12);
      ctx.quadraticCurveTo(-32, -4, -36, 2);
      ctx.lineTo(-42, 2);
      ctx.lineTo(-42, -12);
      ctx.fill();
    });
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-13, -78);
      ctx.quadraticCurveTo(2, -82, 15, -77);
      ctx.bezierCurveTo(21, -60, 21, -40, 16, -18);
      ctx.quadraticCurveTo(2, -12, -15, -18);
      ctx.bezierCurveTo(-19, -42, -18, -62, -13, -78);
      ctx.closePath();
    };
    flat(ctx, body, CAT.shirt, 2.3, () => {
      ctx.fillStyle = "#e8eef4";
      ctx.fillRect(-8, -76, 18, 10);
      line(ctx, [[4, -76], [5, -20]], INK, 1.15);
      ctx.beginPath();
      ctx.rect(6, -64, 8, 6);
      fillInk(ctx, CAT.shirtDark, 1.05);
      ctx.beginPath();
      ctx.rect(-10, -62, 8, 5);
      fillInk(ctx, "#f4f0e6", 1);
      line(ctx, [[-8.4, -59.6], [-4, -59.6]], "#8a3030", 1.05);
      softShade(ctx, body, 14, -74, -14, -20, 0.16);
    });
    shape(ctx, [[-8, -79], [3, -76], [0, -70], [-10, -74]], CAT.shirtDark, 1.4);
    shape(ctx, [[13, -78], [5, -76], [10, -70], [14, -75]], CAT.shirtDark, 1.4);
    oval(ctx, 3, -82, 5.6, 4.6, CAT.fur, 1.6);
    drawCatHead(ctx, beat);
  });
}

function drawCatArms(ctx, state, beat) {
  const hands = catHands(state, beat);
  withCat(ctx, state, () => {
    catArm(ctx, -10, -66, hands.left[0], hands.left[1], true);
    catArm(ctx, 13, -66, hands.right[0], hands.right[1], false);
    if (beat.phone > 0.2) drawReceiver(ctx, hands.left[0] + 2, hands.left[1] - 2, true);
  });
}

function drawCallWords(ctx, words) {
  if (!words) return;
  ctx.save();
  ctx.font = `bold 15px ${FONT}`;
  const w = Math.max(92, ctx.measureText(words).width + 22);
  const x = 468 - w / 2;
  const y = 96;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 28, 8);
  fillInk(ctx, "#f4efe4", 2);
  ctx.beginPath();
  ctx.moveTo(460, y + 28);
  ctx.lineTo(468, y + 38);
  ctx.lineTo(476, y + 28);
  ctx.closePath();
  fillInk(ctx, "#f4efe4", 1.6);
  text(ctx, words, 468, y + 14, 14, "#2a2420", "center");
  ctx.restore();
}

function drawReceptionRoom(ctx) {
  bg(() => {
    const { l, r, t, b } = WALL;
    shape(ctx, [[0, 0], [W, 0], [r, t], [l, t]], "#e6e2d8", 0);
    shape(ctx, [[0, 0], [l, t], [l, b], [0, 430]], "#d4d2c8", 0);
    shape(ctx, [[W, 0], [r, t], [r, b], [W, 430]], "#cac8be", 0);
    ctx.fillStyle = "#dfdbd0";
    ctx.fillRect(l, t, r - l, b - t);
    ctx.fillStyle = "#c8cbc4";
    ctx.fillRect(l, t, r - l, 26);
    const floor = [[0, 430], [l, b], [r, b], [W, 430], [W, H], [0, H]];
    shape(ctx, floor, "#b9b5ab", 0);
    ctx.save();
    poly(ctx, floor);
    ctx.clip();
    for (let i = -14; i <= 14; i++) {
      const bx = 480 + i * 46;
      line(ctx, [[bx, b], [480 + i * 120, H]], "rgba(80,76,70,0.22)", 1.5);
    }
    for (const y of [348, 388, 436, 494]) line(ctx, [[0, y], [W, y]], "rgba(80,76,70,0.18)", 1.4);
    for (const [x, y, rx, ry] of RECEPTION_WEAR) oval(ctx, x, y, rx, ry, "rgba(90,80,70,0.16)", 0);
    ctx.restore();
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, 1.05);
    softShade(ctx, () => poly(ctx, [[l, t], [r, t], [r, b], [l, b]]), l, t, l, b, 0.08);
    softShade(ctx, () => poly(ctx, floor), 480, H, 480, b, 0.12);
    shape(ctx, [[l, b - 10], [r, b - 10], [r, b], [l, b]], "#ece7dc", 2.4);
    line(ctx, [[0, 0], [l, t], [l, b]], null, 3.2);
    line(ctx, [[W, 0], [r, t], [r, b]], null, 3.2);
    line(ctx, [[l, t], [r, t]], null, 3.2);
    rect(ctx, 390, 14, 180, 14, "#eef3f4", 2.4);
    rect(ctx, 404, 17, 152, 8, "#f7fbe8", 0);
    line(ctx, [[l + 10, t + 7], [r - 10, t + 7]], "#cfcac0", 3);
    rect(ctx, 392, 84, 74, 54, "#c4b49a", 2.3);
    rect(ctx, 400, 92, 26, 20, "#f4f0e6", 1.3);
    rect(ctx, 432, 98, 24, 26, "#e8d8a8", 1.3);
    rect(ctx, 478, 82, 46, 60, "#efe6d2", 2.2);
    text(ctx, "2030", 501, 96, 9, "#6a6258", "center");
    line(ctx, [[486, 108], [516, 108]], "#c0503e", 2);
    ctx.beginPath();
    ctx.roundRect(628, 92, 54, 36, 4);
    fillInk(ctx, "#d8d4ca", 2);
    rect(ctx, 634, 98, 42, 22, "#8fd0c8", 0);
    line(ctx, [[640, 106], [668, 106]], "#3a6a64", 1.2);
    for (const [x, y, len] of [[250, 150, 16], [560, 200, 18], [180, 250, 14], [700, 248, 20]]) {
      curve(ctx, [x, y], [x + len / 2, y - 2], [x + len, y + 2], "rgba(90,70,50,0.2)", 2);
    }
    oval(ctx, 340, 468, 18, 6, "rgba(70,60,50,0.16)", 0);
    shape(ctx, [[292, 498], [320, 494], [326, 508], [296, 512]], "#efe8d8", 1.8);
    ctx.save();
    ctx.translate(868, 506);
    ctx.rotate(1.05);
    ctx.beginPath();
    ctx.roundRect(-8, -13, 16, 26, 4);
    fillInk(ctx, "#6a9ab0", 1.8);
    ctx.restore();
  });
}

function drawFlurDoor(ctx) {
  prop(() => {
    const x = 168, y = 118, w = 128, h = 200;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.2);
    const door = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
    flat(ctx, door, "#8a9098", 3, () => {
      softShade(ctx, door, x, y, x + w, y + h, 0.16);
      weather(ctx, door, x, y, w, h, 0.75);
      rect(ctx, x + 16, y + 16, w - 32, 40, "#6e7680", 1.8);
      text(ctx, "FLUR", x + w / 2, y + 36, 12, "#efeae0", "center");
    });
    ctx.beginPath();
    ctx.roundRect(x + w - 26, y + 92, 11, 26, 3);
    fillInk(ctx, "#3c4248", 2);
    line(ctx, [[x + w - 20, y + 108], [x + w - 36, y + 108]], "#9aa2aa", 2.6);
  });
}

function drawExitDoors(ctx, state) {
  prop(() => {
    const x = 748, y = 118, w = 168, h = 200;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d4d0c6", 3.2);
    rect(ctx, x, y, w, h, "#5e6874", 2.6);
    const open = state.doorOpen || 0;
    rect(ctx, x + 12, y + 14, w - 24, h - 14, "#2a333c", 0);
    const shift = open * 52;
    const pane = (px, pw) => {
      const glass = () => { ctx.beginPath(); ctx.rect(px, y + 18, pw, h - 22); };
      flat(ctx, glass, "#8aa4b6", 2.1, () => {
        weather(ctx, glass, px, y + 18, pw, h - 22, 0.45);
        line(ctx, [[px + 8, y + 28], [px + pw - 10, y + h - 28]], "rgba(255,255,255,0.28)", 2);
      });
    };
    pane(x + 16 - shift * 0.15, 62 - shift * 0.2);
    pane(x + 86 + shift, 62 - shift * 0.2);
    text(ctx, "AUSGANG", x + w / 2, y + 8, 11, "#eef2f4", "center");
    ctx.beginPath();
    ctx.roundRect(x + w + 10, y + 86, 16, 28, 3);
    fillInk(ctx, "#2e3238", 2);
    oval(ctx, x + w + 18, y + 98, 3, 3, state.t % 70 < 35 ? "#7fe0d0" : "#4f8a82", 0);
  });
}

function drawReceptionProps(ctx) {
  prop(() => {
    shadow(ctx, 328, 292, 22, 5, 0.16);
    rect(ctx, 316, 250, 24, 30, "#8a6a4e", 2);
    woodGrain(ctx, () => poly(ctx, [[316, 250], [340, 250], [340, 280], [316, 280]]), 316, 250, 24, 30, 7);
    oval(ctx, 328, 236, 16, 12, "#6f8a62", 2);
    oval(ctx, 316, 228, 11, 8, "#7d9a6e", 1.8);
    oval(ctx, 338, 226, 10, 8, "#86a274", 1.7);
    shadow(ctx, 214, 360, 48, 8, 0.16);
    box(ctx, 176, 292, 78, 18, 10, -8, ["#b7b0a4", "#cdc6ba", "#9a948a"], 2.4);
    shape(ctx, [[186, 310], [198, 310], [196, 348], [184, 348]], "#8e8a80", 2);
    shape(ctx, [[236, 310], [248, 310], [250, 348], [238, 348]], "#8e8a80", 2);
    shadow(ctx, 708, 356, 16, 4, 0.16);
    ctx.beginPath();
    ctx.roundRect(696, 304, 24, 42, 4);
    fillInk(ctx, "#8a9098", 2.1);
    rect(ctx, 700, 310, 16, 8, "#6e7680", 0);
    shape(ctx, [[742, 348], [820, 348], [836, 372], [728, 372]], "#7a6a58", 2);
  });
}

function drawDesk(ctx, state, beat) {
  prop(() => {
    shadow(ctx, 468, 356, 130, 12, 0.2);
    const top = () => poly(ctx, [[332, 268], [604, 268], [628, 292], [308, 292]]);
    shape(ctx, [[332, 268], [604, 268], [628, 292], [308, 292]], "#c4a07a", 2.6);
    woodGrain(ctx, top, 308, 268, 320, 24, 11, "rgba(90,60,35,0.18)");
    weather(ctx, top, 308, 268, 320, 24, 0.55);
    shape(ctx, [[318, 292], [620, 292], [636, 348], [304, 348]], "#8a6a4e", 2.8);
    woodGrain(ctx, () => poly(ctx, [[318, 292], [620, 292], [636, 348], [304, 348]]), 304, 292, 332, 56, 12);
    weather(ctx, () => poly(ctx, [[318, 292], [620, 292], [636, 348], [304, 348]]), 304, 292, 332, 56, 0.7);
    rect(ctx, 408, 308, 112, 26, "#e7e2d6", 2);
    text(ctx, "EMPFANG", 464, 321, 12, "#3a3e48", "center");
    const glow = beat.mode === "type" || beat.mode === "read" ? "#9fe0d4" : "#7eb8b0";
    rect(ctx, 508, 214, 52, 40, "#2c333c", 2);
    rect(ctx, 512, 218, 44, 30, glow, 0);
    const scroll = Math.floor((beat.screen || state.t) / 10) % 4;
    for (let i = 0; i < 4; i++) {
      line(ctx, [[518, 224 + i * 6], [518 + 18 + ((i + scroll) % 3) * 6, 224 + i * 6]], "#2a4a48", 1.3);
    }
    rect(ctx, 528, 254, 12, 12, "#3c4248", 1.6);
    rect(ctx, 500, 266, 64, 8, "#3c4248", 1.6);
    for (let i = 0; i < 8; i++) rect(ctx, 504 + i * 7, 267.5, 5, 5, beat.type && Math.floor(state.t / 3 + i) % 2 ? "#d8dce0" : "#8a9098", 0);
    oval(ctx, 570, 272, 6, 4, "#3c4248", 1.4);
    rect(ctx, 368, 246, 36, 22, "#2e3238", 1.8);
    if (beat.phone < 0.25) drawReceiver(ctx, 386, 244, false);
    if (beat.ring) {
      const shake = Math.sin(state.t / 1.6) * 2.2;
      ctx.save();
      ctx.translate(shake, 0);
      oval(ctx, 386, 236, 10, 4, "rgba(224, 180, 80, 0.55)", 0);
      ctx.restore();
    }
    shape(ctx, [[418, 252], [468, 248], [472, 264], [422, 268]], "#f4f0e6", 1.6);
    shape(ctx, [[436, 250], [486, 254], [482, 268], [432, 264]], "#e6d8b0", 1.5);
    oval(ctx, 500, 260, 9, 3.4, "rgba(90,60,40,0.28)", 0);
  });
}

export function drawReception(ctx, state, layer, drawPlayer) {
  const beat = catBeat(state.t);
  drawReceptionRoom(ctx);
  layer(ctx, state, "flur", (c = ctx) => drawFlurDoor(c));
  layer(ctx, state, "ausgang", (c = ctx) => drawExitDoors(c, state));
  drawReceptionProps(ctx);
  layer(ctx, state, "empfang", (c = ctx) => {
    drawCatBody(c, state, beat);
    drawDesk(c, state, beat);
    drawCatArms(c, state, beat);
  });
  drawPlayer();
  drawCallWords(ctx, beat.words);
  film(ctx);
}

const SIDE_DOORS = [
  { x: 250, y: 112, w: 78, h: 196 },
  { x: 430, y: 112, w: 78, h: 196 },
  { x: 610, y: 112, w: 78, h: 196 },
];

const CAST = {
  hare: { fur: "#cfc0a8", dark: "#b3a48c", cream: "#f0e6d4", shirt: "#6a8aaa", shirtDark: "#587898", pants: "#4a5560", shoe: "#2a2a2e", kind: "hare" },
  dog: { fur: "#a07a52", dark: "#86643f", cream: "#e8d2b0", shirt: "#b85a42", shirtDark: "#9a4a36", pants: "#3f4a58", shoe: "#1f1f22", kind: "dog" },
  bird: { fur: "#8aa0b4", dark: "#6e8498", cream: "#e8eef2", shirt: "#c8b46a", shirtDark: "#b09a52", pants: "#4a5564", shoe: "#2c3034", kind: "bird" },
  pig: { fur: "#d4a8a0", dark: "#b88880", cream: "#f0d4cc", shirt: "#5a7a62", shirtDark: "#4a6852", pants: "#3d4550", shoe: "#222226", kind: "pig" },
};

function walkerHand(ctx, x, y, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3, -3);
  ctx.quadraticCurveTo(6, -5, 8, 0);
  ctx.lineTo(11, 1);
  ctx.lineTo(7.2, 2);
  ctx.lineTo(9.2, 5);
  ctx.lineTo(4, 4);
  ctx.quadraticCurveTo(-2, 5, -3.2, 2.6);
  ctx.closePath();
  fillInk(ctx, color, 1.7);
  ctx.restore();
}

function walkerArm(ctx, look, sx, sy, hx, hy, back) {
  const bend = back ? -5 : 6;
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back ? look.dark : look.fur, 3.8, 2);
  const t = 0.74;
  const qx = sx + (cx - sx) * t;
  const qy = sy + (cy - sy) * t;
  const ex = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * hx;
  const ey = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * hy;
  noodle(ctx, [sx, sy], [qx, qy], [ex, ey], back ? look.shirtDark : look.shirt, 6.4, 2);
  walkerHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx), look.dark);
}

function walkerLeg(ctx, look, hipX, footX, lift, back) {
  const fy = -4 - lift;
  const kx = (hipX + footX) / 2 + 3;
  noodle(ctx, [hipX, -70], [kx, -36 - lift / 2], [footX, fy - 8], back ? look.pants : look.pants, 6.6, 2.1);
  ctx.save();
  ctx.translate(footX, fy);
  ctx.beginPath();
  ctx.moveTo(-5, -10);
  ctx.lineTo(4, -10);
  ctx.lineTo(5, -4);
  ctx.quadraticCurveTo(14, -3, 16, 2);
  ctx.lineTo(16, 5);
  ctx.lineTo(-6, 5);
  ctx.closePath();
  fillInk(ctx, back ? "#161618" : look.shoe, 2);
  ctx.restore();
}

function drawWalkerHead(ctx, look, blink) {
  ctx.save();
  ctx.translate(4, -148);
  if (look.kind === "hare") {
    oval(ctx, -8, -28, 6, 22, look.fur, 2);
    oval(ctx, 8, -30, 6.4, 24, look.fur, 2);
    oval(ctx, -8, -28, 2.6, 14, "#e8c8c0", 0);
    oval(ctx, 8, -30, 2.8, 15, "#e8c8c0", 0);
  } else if (look.kind === "dog") {
    ctx.save();
    ctx.translate(-8, -10);
    ctx.rotate(-0.5);
    oval(ctx, 0, 8, 7, 14, look.dark, 2);
    ctx.restore();
    ctx.save();
    ctx.translate(8, -12);
    ctx.rotate(0.35);
    oval(ctx, 0, 8, 6.4, 13, look.fur, 2);
    ctx.restore();
  } else if (look.kind === "bird") {
    shape(ctx, [[-4, -22], [2, -34], [8, -20]], look.dark, 1.8);
  } else {
    oval(ctx, -10, -16, 8, 9, look.fur, 2);
    oval(ctx, 10, -17, 8.4, 9.4, look.fur, 2);
  }
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-18, 6);
    ctx.bezierCurveTo(-22, -12, -10, -24, 4, -23);
    ctx.bezierCurveTo(16, -22, 22, -12, 22, -2);
    if (look.kind === "bird") {
      ctx.lineTo(30, 2);
      ctx.lineTo(48, 8);
      ctx.lineTo(30, 14);
    } else if (look.kind === "pig") {
      ctx.bezierCurveTo(34, 2, 42, 6, 40, 12);
      ctx.bezierCurveTo(36, 18, 24, 18, 16, 18);
    } else {
      ctx.bezierCurveTo(32, 0, 44, 4, 46, 9);
      ctx.bezierCurveTo(44, 16, 30, 19, 16, 20);
    }
    ctx.bezierCurveTo(2, 22, -12, 18, -18, 12);
    ctx.closePath();
  };
  flat(ctx, skull, look.fur, 2.3, () => {
    ctx.fillStyle = look.cream;
    ctx.beginPath();
    ctx.moveTo(-14, 8);
    ctx.quadraticCurveTo(8, 16, 20, 9);
    ctx.lineTo(40, 12);
    ctx.lineTo(40, 26);
    ctx.lineTo(-16, 26);
    ctx.fill();
    softShade(ctx, skull, 16, -18, -12, 16, 0.16);
  });
  if (look.kind === "bird") {
    shape(ctx, [[28, 4], [48, 8], [28, 12]], "#d8a24a", 1.5);
  } else if (look.kind === "pig") {
    oval(ctx, 38, 10, 7, 5.4, look.dark, 1.6);
    oval(ctx, 36, 9, 1.2, 1.4, INK, 0);
    oval(ctx, 41, 9.4, 1.2, 1.4, INK, 0);
  } else {
    oval(ctx, look.kind === "hare" ? 42 : 45, 9, 3.4, 2.7, "#3a2a28", 1.5);
  }
  if (blink) {
    line(ctx, [[1, -5], [9, -5]], INK, 1.7);
    line(ctx, [[13, -6], [21, -6]], INK, 1.7);
  } else {
    oval(ctx, 5, -5.4, 4.8, 5.4, "#f4f0e8", 1.4);
    oval(ctx, 16.6, -6.2, 4.4, 5, "#f4f0e8", 1.4);
    oval(ctx, 6.2, -4.5, 1.7, 1.9, INK, 0);
    oval(ctx, 17.6, -5.3, 1.6, 1.8, INK, 0);
    curve(ctx, [0.4, -11.8], [5.2, -14], [10.4, -12], INK, 1.25);
    curve(ctx, [12.2, -12.8], [16.4, -14.4], [20.8, -12.4], INK, 1.25);
  }
  if (look.kind === "hare") {
    line(ctx, [[34, 14], [34, 18]], INK, 1.2);
    line(ctx, [[38, 14], [38, 18]], INK, 1.2);
  } else if (look.kind !== "bird") {
    curve(ctx, [20, 13.8], [28, 12.4], [36, 13.4], INK, 1.6);
  }
  ctx.restore();
}

function drawWalker(ctx, actor) {
  const look = CAST[actor.kind];
  const phase = actor.t / 3.8;
  const walk = actor.walking ? Math.sin(phase) : 0;
  const bob = actor.walking ? -Math.abs(Math.cos(phase)) * 2 : Math.sin(actor.t / 36) * 0.6;
  const stride = 10;
  ctx.save();
  ctx.globalAlpha = actor.alpha;
  ctx.translate(actor.x, actor.y + bob);
  ctx.scale(actor.facing * actor.scale, actor.scale);
  shadow(ctx, 2, 4, 24, 5, 0.18 * actor.alpha);
  prop(() => {
    walkerLeg(ctx, look, -5, -8 - walk * stride, Math.max(0, -walk) * 3.4, true);
    walkerLeg(ctx, look, 6, 9 + walk * stride, Math.max(0, walk) * 3.4, false);
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-11, -126);
      ctx.quadraticCurveTo(2, -130, 13, -125);
      ctx.bezierCurveTo(18, -106, 18, -84, 14, -62);
      ctx.quadraticCurveTo(1, -56, -13, -62);
      ctx.bezierCurveTo(-17, -86, -16, -108, -11, -126);
      ctx.closePath();
    };
    flat(ctx, body, look.shirt, 2.3, () => {
      line(ctx, [[4, -124], [5, -62]], INK, 1.15);
      ctx.beginPath();
      ctx.rect(6, -112, 8, 6);
      fillInk(ctx, look.shirtDark, 1.05);
      ctx.beginPath();
      ctx.rect(-9, -110, 8, 5);
      fillInk(ctx, "#f4f0e6", 1);
      line(ctx, [[-7.4, -107.6], [-3, -107.6]], "#8a3030", 1.05);
      softShade(ctx, body, 13, -120, -13, -64, 0.16);
    });
    shape(ctx, [[-8, -127], [3, -124], [0, -118], [-10, -122]], look.shirtDark, 1.4);
    shape(ctx, [[12, -126], [4, -124], [9, -118], [13, -123]], look.shirtDark, 1.4);
    oval(ctx, 3, -130, 5.8, 4.8, look.fur, 1.6);
    const swing = actor.walking ? walk * 10 : 0;
    walkerArm(ctx, look, -9, -116, -8 - swing, -78, true);
    drawWalkerHead(ctx, look, actor.t % 150 < 7);
    walkerArm(ctx, look, 12, -116, 16 + swing, -76, false);
  });
  ctx.restore();
}

function addPass(list, t, start, dur, kind, from, to, y, facing) {
  if (t < start || t > start + dur) return;
  const k = (t - start) / dur;
  list.push({
    kind,
    x: lerp(from, to, k),
    y,
    facing,
    walking: true,
    scale: 1,
    alpha: 1,
    t,
    door: -1,
    doorOpen: 0,
  });
}

function addDoorTrip(list, t, start, kind, door, fromX, y, goingIn) {
  const walk = 90;
  const slip = 36;
  const doorX = SIDE_DOORS[door].x + SIDE_DOORS[door].w / 2;
  const end = start + walk + slip;
  if (t < start || t > end) return;
  const facing = goingIn ? (doorX >= fromX ? 1 : -1) : (fromX >= doorX ? 1 : -1);
  let x = doorX;
  let scale = 1;
  let alpha = 1;
  let ay = y;
  let doorOpen = 0;
  let walking = true;
  if (goingIn) {
    if (t < start + walk) {
      const k = (t - start) / walk;
      x = lerp(fromX, doorX, k);
    } else {
      const k = (t - start - walk) / slip;
      x = doorX;
      scale = lerp(1, 0.62, k);
      alpha = k < 0.62 ? 1 : 1 - (k - 0.62) / 0.38;
      ay = lerp(y, y - 34, k);
      doorOpen = k < 0.72 ? 1 : 1 - (k - 0.72) / 0.28;
      walking = k < 0.85;
    }
  } else if (t < start + slip) {
    const k = (t - start) / slip;
    x = doorX;
    scale = lerp(0.62, 1, k);
    alpha = k < 0.28 ? k / 0.28 : 1;
    ay = lerp(y - 34, y, k);
    doorOpen = k < 0.35 ? k / 0.35 : 1;
    walking = k > 0.2;
  } else {
    const k = (t - start - slip) / walk;
    x = lerp(doorX, fromX, k);
    doorOpen = k < 0.2 ? 1 - k / 0.2 : 0;
  }
  list.push({ kind, x, y: ay, facing, walking, scale, alpha, t, door, doorOpen });
}

function corridorActors(t) {
  const period = 1080;
  const u = ((t % period) + period) % period;
  const list = [];
  addPass(list, u, 0, 250, "hare", -60, 1020, 386, 1);
  addPass(list, u, 36, 250, "dog", 1020, -60, 402, -1);
  addDoorTrip(list, u, 280, "bird", 1, 900, 390, true);
  addDoorTrip(list, u, 470, "pig", 0, 80, 394, false);
  addPass(list, u, 620, 230, "hare", 1020, -60, 400, -1);
  addPass(list, u, 660, 240, "dog", -60, 1020, 386, 1);
  addDoorTrip(list, u, 860, "bird", 2, 200, 392, true);
  return list;
}

function drawCorridorRoom(ctx) {
  bg(() => {
    ctx.fillStyle = "#d5dbe2";
    ctx.fillRect(0, 0, W, 330);
    shape(ctx, [[0, 0], [W, 0], [840, 56], [120, 56]], "#e4e8ec", 0);
    shape(ctx, [[0, 0], [120, 56], [120, 318], [0, 430]], "#c8ced6", 0);
    shape(ctx, [[W, 0], [840, 56], [840, 318], [W, 430]], "#bec4cc", 0);
    shape(ctx, [[120, 56], [840, 56], [840, 318], [120, 318]], "#dfe4ea", 2.4);
    const floor = [[0, 430], [120, 318], [840, 318], [960, 430], [960, 540], [0, 540]];
    shape(ctx, floor, "#b6b2a8", 0);
    ctx.save();
    poly(ctx, floor);
    ctx.clip();
    for (let i = -14; i <= 14; i++) line(ctx, [[480 + i * 48, 318], [480 + i * 124, 540]], "rgba(80,76,70,0.22)", 1.5);
    for (const y of [348, 388, 436, 494]) line(ctx, [[0, y], [W, y]], "rgba(80,76,70,0.18)", 1.4);
    for (const [x, y, rx, ry] of CORRIDOR_WEAR) oval(ctx, x, y, rx, ry, "rgba(90,80,70,0.16)", 0);
    ctx.restore();
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, 1.02);
    softShade(ctx, () => poly(ctx, [[120, 56], [840, 56], [840, 318], [120, 318]]), 120, 56, 120, 318, 0.08);
    softShade(ctx, () => poly(ctx, floor), 480, H, 480, 318, 0.12);
    shape(ctx, [[120, 308], [840, 308], [840, 318], [120, 318]], "#ece7dc", 2.3);
    line(ctx, [[0, 0], [120, 56], [120, 318]], null, 3.1);
    line(ctx, [[W, 0], [840, 56], [840, 318]], null, 3.1);
    line(ctx, [[120, 56], [840, 56]], null, 3.1);
    rect(ctx, 300, 18, 360, 12, "#eef3f4", 2.3);
    rect(ctx, 314, 21, 332, 6, "#f7fbe8", 0);
    rect(ctx, 360, 78, 70, 52, "#c4b49a", 2.2);
    rect(ctx, 368, 86, 24, 20, "#f4f0e6", 1.3);
    rect(ctx, 398, 92, 22, 24, "#e8d8a8", 1.3);
    for (const [x, y, len] of [[200, 150, 16], [540, 190, 18], [760, 250, 14]]) {
      curve(ctx, [x, y], [x + len / 2, y - 2], [x + len, y + 2], "rgba(90,70,50,0.2)", 2);
    }
    ctx.beginPath();
    ctx.roundRect(668, 214, 16, 40, 5);
    fillInk(ctx, "#c0503e", 2);
    rect(ctx, 672, 206, 8, 8, "#3c4248", 1.5);
    oval(ctx, 300, 470, 16, 5, "rgba(70,60,50,0.16)", 0);
    shape(ctx, [[860, 500], [888, 496], [894, 510], [864, 514]], "#efe8d8", 1.7);
  });
}

function drawPaleDoor(ctx, door, open) {
  withInk(BG_INK, 0.5, () => {
    const { x, y, w, h } = door;
    shape(ctx, [[x - 6, y - 6], [x + w + 6, y - 6], [x + w + 6, y + h], [x - 6, y + h]], "#d8d4cc", 2.6);
    if (open > 0.02) {
      ctx.fillStyle = "#2a3038";
      ctx.fillRect(x, y, w, h);
      const swing = open * 36;
      shape(ctx, [[x, y], [x + w - swing, y + open * 6], [x + w - swing * 0.92, y + h - open * 2], [x, y + h]], "#b0b4ba", 2.2);
    } else {
      const leaf = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
      flat(ctx, leaf, "#b4b8be", 2.3, () => {
        weather(ctx, leaf, x, y, w, h, 0.55);
      });
      oval(ctx, x + w - 12, y + h * 0.52, 2.6, 2.6, "#d8dce0", 0);
    }
  });
}

function drawCorridorExit(ctx) {
  prop(() => {
    const x = 40, y = 130, w = 110, h = 200;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.1);
    const door = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
    flat(ctx, door, "#7d858e", 2.8, () => {
      softShade(ctx, door, x, y, x + w, y + h, 0.16);
      weather(ctx, door, x, y, w, h, 0.75);
      text(ctx, "EMPFANG", x + w / 2, y + 28, 11, "#eef2f4", "center");
    });
  });
}

function drawOfficeDoor(ctx, open) {
  prop(() => {
    const x = 700, y = 108, w = 132, h = 214;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.2);
    if (open > 0.02) {
      rect(ctx, x + 14, y + 14, w - 28, h - 14, "#1c2228", 0);
      const swing = open * 58;
      const leaf = () => poly(ctx, [[x + 14, y + 14], [x + w - 14 - swing, y + 20 + open * 6], [x + w - 14 - swing, y + h - 6], [x + 14, y + h]]);
      flat(ctx, leaf, "#6e7680", 2.5, () => {
        weather(ctx, leaf, x, y, w, h, 0.75);
      });
    } else {
      const door = () => { ctx.beginPath(); ctx.rect(x + 14, y + 14, w - 28, h - 14); };
      flat(ctx, door, "#6e7680", 2.6, () => {
        softShade(ctx, door, x, y, x + w, y + h, 0.16);
        weather(ctx, door, x, y, w, h, 0.75);
        text(ctx, "HAUSMEISTER", x + w / 2, y + 48, 11, "#eef2f4", "center");
      });
      line(ctx, [[x + w - 32, y + 112], [x + w - 32, y + 138]], "#d8dce0", 3);
    }
    ctx.beginPath();
    ctx.roundRect(x + w + 8, y + 92, 16, 30, 3);
    fillInk(ctx, "#2e3238", 2);
    oval(ctx, x + w + 16, y + 104, 3, 3, "#7fe0d0", 0);
  });
}

export function drawCorridor(ctx, state, layer, drawPlayer) {
  const actors = corridorActors(state.t);
  const opens = [0, 0, 0];
  for (const actor of actors) {
    if (actor.door >= 0) opens[actor.door] = Math.max(opens[actor.door], actor.doorOpen);
  }
  drawCorridorRoom(ctx);
  layer(ctx, state, "empfang", (c = ctx) => drawCorridorExit(c));
  SIDE_DOORS.forEach((door, i) => drawPaleDoor(ctx, door, opens[i]));
  layer(ctx, state, "buero", (c = ctx) => drawOfficeDoor(c, state.doorOpen || 0));
  const ordered = [...actors].sort((a, b) => a.y - b.y);
  for (const actor of ordered) drawWalker(ctx, actor);
  drawPlayer();
  film(ctx);
}

export function drawBuildingPass(ctx, state, t, outward, drawPlayer) {
  const open = Math.min(1, t / 10) * (1 - Math.min(1, Math.max(0, (t - 28) / 12)));
  const step = Math.min(1, Math.max(0, (t - 10) / 16));
  if (!outward) {
    // Drawn by the lot caller. This helper only exposes the timing.
  }
  return { open, step };
}

export function drawReceptionPass(ctx, state, t, drawPlayer) {
  const open = Math.min(1, t / 10) * (1 - Math.min(1, Math.max(0, (t - 28) / 12)));
  const step = Math.min(1, Math.max(0, (t - 10) / 16));
  drawReception(ctx, { ...state, doorOpen: open }, (c, s, id, fn) => fn(c), () => {
    if (step > 0.8) return;
    fox(ctx, state, state.playerX + (830 - state.playerX) * step, 392 - 16 * step, { facing: 1, walking: step < 1 });
  });
}
