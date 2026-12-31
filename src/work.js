import { BG_INK, INK, box, curve, fillInk, flat, line, oval, poly, rect, shadow, shape, withInk } from "./art.js?v=work-inside";
import { drawFox } from "./fox.js?v=work-inside";

const W = 960, H = 540;
const FONT = "Trebuchet MS, sans-serif";

export const RECEPTION_START_X = 700;
export const CORRIDOR_START_X = 180;
export const CORRIDOR_OFFICE_X = 760;
export const LOT_EXIT_X = 760;

export const LOT_FOLK = [
  { id: "labor", name: "Laborantin", x: 620, y: 230, w: 72, h: 168, approach: 600 },
  { id: "taube", name: "Taube", x: 300, y: 250, w: 68, h: 148, approach: 350 },
  { id: "dachs", name: "Dachs", x: 150, y: 246, w: 74, h: 152, approach: 230 },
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

function drawMouse(ctx, state) {
  const blink = state.t % 160 < 7;
  const puff = (state.t % 90) / 90;
  ctx.save();
  ctx.translate(648, 392);
  ctx.scale(1.18, 1.18);
  shadow(ctx, 2, 4, 22, 4, 0.18);
  prop(() => {
    line(ctx, [[-8, -8], [-10, 0]], "#6a625c", 5);
    line(ctx, [[8, -8], [10, 0]], "#6a625c", 5);
    shape(ctx, [[-18, -78], [16, -80], [20, -28], [-20, -26]], "#e8eef2", 2.6);
    shape(ctx, [[-16, -70], [14, -72], [12, -48], [-14, -46]], "#f7fafc", 0);
    oval(ctx, 0, -100, 22, 20, "#b7b1a8", 2.6);
    oval(ctx, -16, -112, 8, 10, "#cfc8be", 2.2);
    oval(ctx, 14, -112, 8, 10, "#cfc8be", 2.2);
    oval(ctx, 16, -96, 8, 6, "#d8b0a8", 2);
    ctx.save();
    ctx.translate(0, -98);
    eyes(ctx, blink);
    line(ctx, [[-4, 6], [8, 7]], INK, 1.6);
    ctx.restore();
    // Cigarette and a small puff. No caption until someone clicks.
    line(ctx, [[16, -90], [36, -84]], "#f4f0e6", 2.6);
    oval(ctx, 38, -83, 2.6, 2.6, "#e07040", 0);
    ctx.globalAlpha = 0.45 * (1 - puff);
    oval(ctx, 36 + puff * 8, -96 - puff * 16, 5 + puff * 4, 4 + puff * 3, "#d8dde2", 0);
    ctx.globalAlpha = 1;
  });
  ctx.restore();
}

function drawPigeon(ctx, state) {
  const blink = state.t % 150 < 7;
  ctx.save();
  ctx.translate(332, 392);
  ctx.scale(1.16, 1.16);
  shadow(ctx, 0, 4, 20, 4, 0.18);
  prop(() => {
    line(ctx, [[-6, -6], [-7, 0]], "#c4a06a", 4);
    line(ctx, [[7, -6], [8, 0]], "#c4a06a", 4);
    shape(ctx, [[-16, -72], [18, -74], [16, -22], [-18, -20]], "#6d7f96", 2.6);
    oval(ctx, 2, -92, 16, 15, "#8ea0b4", 2.5);
    shape(ctx, [[14, -94], [28, -90], [14, -86]], "#e0a24a", 1.8);
    ctx.save();
    ctx.translate(0, -92);
    eyes(ctx, blink);
    ctx.restore();
    rect(ctx, 16, -58, 12, 16, "#efe6d2", 1.6);
    oval(ctx, 22, -60, 6, 3, "#6a4a32", 1.2);
  });
  ctx.restore();
}

function drawBadger(ctx, state) {
  const blink = state.t % 170 < 7;
  ctx.save();
  ctx.translate(188, 392);
  ctx.scale(-1.16, 1.16);
  shadow(ctx, 0, 4, 24, 4, 0.18);
  prop(() => {
    line(ctx, [[-8, -8], [-10, 0]], "#2c2a28", 5);
    line(ctx, [[8, -8], [10, 0]], "#2c2a28", 5);
    shape(ctx, [[-20, -80], [18, -82], [20, -24], [-22, -22]], "#3d4654", 2.6);
    oval(ctx, 0, -100, 20, 18, "#d8d2c8", 2.6);
    shape(ctx, [[-6, -116], [2, -116], [4, -86], [-8, -86]], "#2a2826", 0);
    oval(ctx, -16, -112, 7, 8, "#cfc8be", 2);
    oval(ctx, 14, -112, 7, 8, "#cfc8be", 2);
    ctx.save();
    ctx.translate(0, -100);
    eyes(ctx, blink);
    line(ctx, [[-6, 7], [8, 6]], INK, 1.6);
    ctx.restore();
  });
  ctx.restore();
}

export function drawLotFolk(ctx, state) {
  drawBadger(ctx, state);
  drawPigeon(ctx, state);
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
