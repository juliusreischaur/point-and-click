import { BG_INK, INK, box, clamp01, curve, ease, fillInk, flat, lerp, line, noodle, oval, poly, rect, shadow, shape, softShade, withInk } from "./art.js?v=live-check";
import { drawFox } from "./fox.js?v=live-check";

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

function eyes(ctx, blink) {
  if (blink) {
    line(ctx, [[-8, -6], [-2, -6]], INK, 2);
    line(ctx, [[4, -6], [10, -6]], INK, 2);
    return;
  }
  oval(ctx, -5, -6, 3.2, 3.6, "#f4f0e8", 1.4);
  oval(ctx, 7, -6, 3.2, 3.6, "#f4f0e8", 1.4);
  oval(ctx, -4.2, -5.4, 1.5, 1.7, INK, 0);
  oval(ctx, 7.8, -5.4, 1.5, 1.7, INK, 0);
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

function drawCat(ctx, state) {
  const blink = state.t % 155 < 7;
  ctx.save();
  ctx.translate(468, 268);
  ctx.scale(1.2, 1.2);
  prop(() => {
    // Chair back, then the seated body. The counter covers the lap.
    shape(ctx, [[-24, -86], [24, -86], [22, -20], [-22, -20]], "#6a7380", 2.4);
    shape(ctx, [[-30, -40], [32, -40], [28, 28], [-26, 28]], "#4f6f96", 2.6);
    shape(ctx, [[-18, -36], [18, -36], [16, -10], [-16, -10]], "#e8eef4", 0);
    oval(ctx, 0, -52, 24, 22, "#d49255", 2.6);
    shape(ctx, [[-20, -72], [-8, -50], [-22, -46]], "#d49255", 2.2);
    shape(ctx, [[20, -72], [8, -50], [22, -46]], "#d49255", 2.2);
    shape(ctx, [[-16, -68], [-10, -54], [-18, -50]], "#f0c2a8", 0);
    shape(ctx, [[16, -68], [10, -54], [18, -50]], "#f0c2a8", 0);
    ctx.save();
    ctx.translate(0, -52);
    eyes(ctx, blink);
    line(ctx, [[-6, 8], [8, 7]], INK, 1.6);
    line(ctx, [[-16, 5], [-28, 2]], INK, 1.1);
    line(ctx, [[-16, 9], [-28, 10]], INK, 1.1);
    line(ctx, [[16, 5], [28, 3]], INK, 1.1);
    line(ctx, [[16, 9], [28, 11]], INK, 1.1);
    ctx.restore();
  });
  ctx.restore();
}

function drawCatArms(ctx) {
  ctx.save();
  ctx.translate(468, 268);
  ctx.scale(1.2, 1.2);
  prop(() => {
    shape(ctx, [[-28, -28], [-18, -30], [-22, 2], [-34, 4]], "#d49255", 2.2);
    shape(ctx, [[18, -30], [28, -28], [34, 4], [22, 2]], "#d49255", 2.2);
    oval(ctx, -28, 4, 10, 6, "#d49255", 2);
    oval(ctx, 28, 4, 10, 6, "#d49255", 2);
  });
  ctx.restore();
}

export function drawReception(ctx, state, layer, drawPlayer) {
  const wall = () => poly(ctx, [[150, 48], [820, 48], [820, 318], [150, 318]]);
  ctx.fillStyle = "#d8d4ca";
  ctx.fillRect(0, 0, W, H);
  shape(ctx, [[0, 0], [W, 0], [820, 48], [150, 48]], "#e4e0d6", 0);
  shape(ctx, [[0, 0], [150, 48], [150, 318], [0, 430]], "#cfcbc2", 0);
  shape(ctx, [[W, 0], [820, 48], [820, 318], [W, 430]], "#c4c0b6", 0);
  ctx.fillStyle = "#ddd9ce";
  ctx.fillRect(150, 48, 670, 270);
  const floor = [[0, 430], [150, 318], [820, 318], [960, 430], [960, 540], [0, 540]];
  shape(ctx, floor, "#b7b3a8", 0);
  ctx.save();
  poly(ctx, floor);
  ctx.clip();
  for (let i = -10; i <= 10; i++) line(ctx, [[480 + i * 48, 318], [480 + i * 110, 540]], "rgba(80,76,70,0.2)", 1.5);
  ctx.restore();
  line(ctx, [[150, 48], [150, 318]], INK, 2.4);
  line(ctx, [[820, 48], [820, 318]], INK, 2.4);
  line(ctx, [[150, 48], [820, 48]], INK, 2.4);
  rect(ctx, 390, 16, 180, 12, "#f4f7f2", 2);
  // Glass doors back to the parking lot.
  prop(() => {
    rect(ctx, 748, 118, 168, 200, "#6d7784", 3);
    const open = state.doorOpen || 0;
    rect(ctx, 762, 132, 140, 186, "#243040", 0);
    const shift = open * 52;
    rect(ctx, 766 - shift * 0.15, 136, 64 - shift * 0.2, 178, "#8aa0b4", 2.2);
    rect(ctx, 834 + shift, 136, 64 - shift * 0.2, 178, "#8aa0b4", 2.2);
    text(ctx, "AUSGANG", 832, 124, 11, "#eef2f4", "center");
  });
  // Wing corridor on the left.
  prop(() => {
    rect(ctx, 168, 118, 128, 200, "#8d939c", 3);
    rect(ctx, 182, 132, 100, 186, "#2c333c", 0);
    text(ctx, "FLUR", 232, 148, 12, "#eef2f4", "center");
  });
  // Plant and a wall note keep the lobby in the same drawn style as the office.
  prop(() => {
    rect(ctx, 318, 248, 22, 28, "#8a6a4e", 2);
    oval(ctx, 329, 236, 16, 12, "#6f8a62", 2);
    oval(ctx, 318, 228, 10, 8, "#7d9a6e", 1.8);
    rect(ctx, 400, 78, 70, 46, "#efe6d2", 2);
    text(ctx, "2030", 435, 92, 9, "#6a6258", "center");
    line(ctx, [[412, 104], [456, 104]], "#c0503e", 2);
  });
  // Receptionist sits behind the counter, head and shoulders visible.
  drawCat(ctx, state);
  prop(() => {
    shape(ctx, [[340, 268], [590, 268], [620, 348], [318, 348]], "#8a6a4e", 3);
    shape(ctx, [[340, 268], [590, 268], [578, 250], [352, 250]], "#c4a07a", 2.4);
    rect(ctx, 548, 228, 34, 22, "#2c333c", 1.8);
    rect(ctx, 552, 232, 26, 14, "#8aa0b4", 0);
    rect(ctx, 412, 300, 108, 26, "#e7e2d6", 2);
    text(ctx, "EMPFANG", 466, 313, 12, "#3a3e48", "center");
  });
  drawCatArms(ctx);
  drawPlayer();
}

export function drawCorridor(ctx, state, layer, drawPlayer) {
  ctx.fillStyle = "#cfd5dc";
  ctx.fillRect(0, 0, W, 330);
  shape(ctx, [[0, 330], [180, 250], [780, 250], [960, 330], [960, 540], [0, 540]], "#b3aea4", 0);
  shape(ctx, [[180, 70], [780, 70], [780, 250], [180, 250]], "#dfe4ea", 2.5);
  for (const x of [250, 430, 610]) {
    prop(() => {
      rect(ctx, x, 108, 78, 142, "#8b9098", 2.4);
      oval(ctx, x + 66, 180, 3, 3, "#d8dce0", 0);
    });
  }
  prop(() => {
    rect(ctx, 48, 120, 100, 200, "#7d858e", 3);
    text(ctx, "EMPFANG", 98, 148, 11, "#eef2f4", "center");
  });
  const open = state.doorOpen || 0;
  prop(() => {
    rect(ctx, 700, 108, 132, 214, "#5c6570", 3);
    if (open > 0.02) {
      rect(ctx, 714, 122, 104, 200, "#1c2228", 0);
      const swing = open * 58;
      shape(ctx, [[714, 122], [818 - swing, 128], [818 - swing, 316], [714, 322]], "#6e7680", 2.4);
    } else {
      rect(ctx, 714, 122, 104, 200, "#6e7680", 2.4);
      text(ctx, "HAUSMEISTER", 766, 156, 11, "#eef2f4", "center");
      line(ctx, [[800, 220], [800, 246]], "#d8dce0", 3);
    }
  });
  rect(ctx, 300, 28, 360, 12, "#f4f7f2", 2);
  drawPlayer();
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
