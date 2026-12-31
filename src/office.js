import { BG_INK, INK, box, curve, fillInk, flat, grain, line, oval, poly, rect, seeded, shadow, shape, softShade, weather, withInk } from "./art.js?v=work-inside";

const W = 960, H = 540;
const FONT = "Trebuchet MS, sans-serif";
const WALL = { l: 150, r: 820, t: 48, b: 318 };

export const OFFICE_START_X = 730;
export const LOT_DOOR_X = 652;

export const OFFICE_SPOTS = [
  { id: "coffee", name: "Kaffee", x: 496, y: 208, w: 52, h: 52, approach: 500 },
  { id: "keypad", name: "Schloss", x: 868, y: 196, w: 28, h: 46, approach: 780 },
  { id: "window", name: "Fenster", x: 196, y: 78, w: 168, h: 118, approach: 280 },
  { id: "cart", name: "Putzwagen", x: 168, y: 248, w: 118, h: 150, approach: 230 },
  { id: "desk", name: "Schreibtisch", x: 392, y: 220, w: 168, h: 114, approach: 460 },
  { id: "overalls", name: "Overall", x: 612, y: 108, w: 52, h: 146, approach: 640 },
  { id: "shoes", name: "Schuhe", x: 598, y: 292, w: 88, h: 38, approach: 640 },
  { id: "door", name: "Tür", x: 742, y: 112, w: 122, h: 214, approach: 790 },
];

const WEAR = (() => {
  const rnd = seeded(2031);
  return Array.from({ length: 22 }, () => {
    const y = 330 + rnd() * 200;
    const k = (y - 180) / 360;
    return [rnd() * 960, y, (10 + rnd() * 24) * k, (3 + rnd() * 5) * k];
  });
})();

function text(ctx, str, x, y, size, color, align = "left") {
  ctx.save();
  ctx.font = `bold ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
  ctx.restore();
}

function bg(fn) {
  withInk(BG_INK, 0.38, fn);
}

function prop(fn) {
  withInk(INK, 0.72, fn);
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

function drawRoom(ctx) {
  bg(() => {
    const { l, r, t, b } = WALL;
    shape(ctx, [[0, 0], [W, 0], [r, t], [l, t]], "#e4e0d6", 0);
    shape(ctx, [[0, 0], [l, t], [l, b], [0, 430]], "#d2d0c6", 0);
    shape(ctx, [[W, 0], [r, t], [r, b], [W, 430]], "#c8c6bc", 0);
    ctx.fillStyle = "#ddd9ce";
    ctx.fillRect(l, t, r - l, b - t);
    ctx.fillStyle = "#c5c8c0";
    ctx.fillRect(l, t, r - l, 28);
    const floor = [[0, 430], [l, b], [r, b], [W, 430], [W, H], [0, H]];
    shape(ctx, floor, "#b8b4aa", 0);
    ctx.save();
    poly(ctx, floor);
    ctx.clip();
    for (let i = -14; i <= 14; i++) {
      const bx = 480 + i * 46;
      line(ctx, [[bx, b], [480 + i * 120, H]], "rgba(80,76,70,0.22)", 1.5);
    }
    for (const y of [348, 386, 434, 492]) line(ctx, [[0, y], [W, y]], "rgba(80,76,70,0.18)", 1.4);
    for (const [x, y, rx, ry] of WEAR) oval(ctx, x, y, rx, ry, "rgba(90,80,70,0.16)", 0);
    ctx.restore();
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, 1.05);
    softShade(ctx, () => poly(ctx, [[l, t], [r, t], [r, b], [l, b]]), l, t, l, b, 0.08);
    softShade(ctx, () => poly(ctx, floor), 480, H, 480, b, 0.12);
    shape(ctx, [[l, b - 10], [r, b - 10], [r, b], [l, b]], "#ece7dc", 2.4);
    line(ctx, [[0, 0], [l, t], [l, b]], null, 3.2);
    line(ctx, [[W, 0], [r, t], [r, b]], null, 3.2);
    line(ctx, [[l, t], [r, t]], null, 3.2);
    // Fluorescent tube.
    rect(ctx, 390, 14, 180, 14, "#eef3f4", 2.4);
    rect(ctx, 404, 17, 152, 8, "#f7fbe8", 0);
    // Notice board and a crooked calendar.
    rect(ctx, 392, 86, 78, 58, "#c4b49a", 2.4);
    rect(ctx, 400, 94, 28, 22, "#f4f0e6", 1.4);
    rect(ctx, 434, 100, 26, 28, "#e8d8a8", 1.4);
    rect(ctx, 478, 84, 46, 62, "#efe6d2", 2.2);
    text(ctx, "2030", 501, 98, 9, "#6a6258", "center");
    line(ctx, [[486, 110], [516, 110]], "#c0503e", 2);
    // Scuffs.
    for (const [x, y, len] of [[250, 150, 16], [560, 200, 18], [180, 250, 14], [700, 250, 20]]) {
      curve(ctx, [x, y], [x + len / 2, y - 2], [x + len, y + 2], "rgba(90,70,50,0.2)", 2);
    }
    // Floor clutter that is not clickable.
    oval(ctx, 340, 470, 18, 6, "rgba(70,60,50,0.16)", 0);
    shape(ctx, [[300, 500], [328, 496], [334, 510], [304, 514]], "#efe8d8", 1.8);
    ctx.save();
    ctx.translate(860, 508);
    ctx.rotate(1.1);
    ctx.beginPath();
    ctx.roundRect(-8, -14, 16, 28, 4);
    fillInk(ctx, "#6a9ab0", 2);
    ctx.restore();
  });
}

export function drawWindow(ctx, state) {
  prop(() => {
    const x = 196, y = 78, w = 168, h = 118;
    shape(ctx, [[x - 10, y - 10], [x + w + 10, y - 10], [x + w + 10, y + h + 10], [x - 10, y + h + 10]], "#ece7dc", 3.4);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    const sky = ctx.createLinearGradient(0, y, 0, y + h);
    sky.addColorStop(0, "#6a7498");
    sky.addColorStop(0.55, "#b08a98");
    sky.addColorStop(1, "#e0b09a");
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#9aa0a8";
    ctx.fillRect(x, y + 62, w, h - 62);
    rect(ctx, x + 8, y + 28, 70, 40, "#aeb4bc", 1.6);
    for (let c = 0; c < 4; c++) rect(ctx, x + 12 + c * 16, y + 34, 12, 10, (c + Math.floor(state.t / 40)) % 3 ? "#6c7890" : "#e8cc96", 0);
    oval(ctx, x + 118, y + 86, 22, 8, "#7a8a78", 1.6);
    ctx.restore();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    withInk(BG_INK, 0.5, () => {
      ctx.strokeStyle = BG_INK;
    });
    line(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], null, 3);
    line(ctx, [[x + w / 2, y], [x + w / 2, y + h]], null, 2.4);
    line(ctx, [[x, y + h / 2], [x + w, y + h / 2]], null, 2.4);
    shape(ctx, [[x - 16, y + h + 10], [x + w + 16, y + h + 10], [x + w + 22, y + h + 18], [x - 22, y + h + 18]], "#f2eee6", 2.6);
  });
}

export function drawCart(ctx) {
  prop(() => {
    shadow(ctx, 226, 392, 58, 10, 0.18);
    box(ctx, 176, 268, 86, 70, 12, -10, ["#c8c4b8", "#ddd9ce", "#a8a49a"], 2.8);
    box(ctx, 186, 338, 70, 42, 10, -8, ["#b7c4b0", "#c9d4c2", "#96a490"], 2.6);
    line(ctx, [[176, 250], [176, 338]], "#6a6e74", 4);
    line(ctx, [[274, 250], [274, 338]], "#6a6e74", 4);
    line(ctx, [[176, 250], [274, 250]], "#6a6e74", 4);
    oval(ctx, 196, 384, 8, 8, "#3c4248", 2);
    oval(ctx, 250, 384, 8, 8, "#3c4248", 2);
    // Mop leaning beside the cart, clear of the window.
    line(ctx, [[292, 214], [274, 392]], "#c4a06a", 5);
    shape(ctx, [[250, 372], [296, 368], [304, 400], [248, 404]], "#d8d0b8", 2.2);
    // Spray bottle and a rag.
    rect(ctx, 196, 244, 16, 26, "#7eb0c8", 2);
    rect(ctx, 200, 236, 8, 10, "#3c4248", 1.6);
    shape(ctx, [[220, 250], [252, 246], [248, 266], [218, 268]], "#d8c878", 2);
    oval(ctx, 214, 360, 16, 8, "#8aa0b4", 2);
  });
}

export function drawDesk(ctx) {
  prop(() => {
    shadow(ctx, 478, 338, 96, 12, 0.18);
    box(ctx, 392, 236, 156, 28, 16, -12, ["#b08962", "#c9a57c", "#8a6848"], 2.8);
    shape(ctx, [[404, 264], [418, 264], [414, 330], [400, 330]], "#8e6a4c", 2.4);
    shape(ctx, [[528, 264], [542, 264], [546, 330], [532, 330]], "#8e6a4c", 2.4);
    shape(ctx, [[418, 264], [528, 264], [528, 292], [418, 292]], "#9a7450", 2.2);
    // Papers, a mug ring, and a cheap tablet.
    shape(ctx, [[410, 226], [468, 220], [474, 240], [414, 244]], "#f4f0e6", 1.8);
    shape(ctx, [[430, 222], [492, 226], [488, 244], [426, 240]], "#e6d8b0", 1.8);
    line(ctx, [[438, 232], [478, 234]], "rgba(80,70,60,0.35)", 1.5);
    rect(ctx, 448, 246, 34, 22, "#3c4248", 2);
    rect(ctx, 452, 250, 26, 14, "#7fe0d0", 0);
    oval(ctx, 500, 248, 10, 4, "rgba(90,60,40,0.28)", 0);
  });
}

export function drawCoffee(ctx) {
  prop(() => {
    shadow(ctx, 520, 262, 18, 5, 0.16);
    shape(ctx, [[502, 220], [536, 220], [532, 256], [506, 256]], "#efe8dc", 2.2);
    shape(ctx, [[506, 234], [532, 234], [530, 248], [508, 248]], "#6a4a32", 1.6);
    curve(ctx, [536, 230], [550, 238], [534, 248], INK, 2.2);
    curve(ctx, [514, 212], [508, 200], [518, 190], "rgba(255,255,255,0.55)", 1.6);
  });
}

export function drawOveralls(ctx) {
  prop(() => {
    line(ctx, [[636, 112], [636, 128]], "#6a6e74", 3);
    oval(ctx, 636, 110, 4, 4, "#8a9098", 2);
    shape(ctx, [[616, 132], [628, 124], [636, 132], [644, 124], [656, 132], [652, 176], [620, 176]], "#4d74a8", 2.4);
    shape(ctx, [[620, 176], [652, 176], [658, 250], [640, 250], [636, 206], [632, 250], [614, 250]], "#456c9c", 2.4);
    line(ctx, [[636, 140], [636, 200]], "#8aa6c8", 1.6);
    oval(ctx, 626, 188, 5, 7, "rgba(40,40,40,0.22)", 0);
  });
}

export function drawShoes(ctx) {
  prop(() => {
    shadow(ctx, 640, 328, 40, 7, 0.18);
    shape(ctx, [[604, 300], [638, 296], [646, 318], [640, 324], [602, 322]], "#1f1f22", 2.2);
    shape(ctx, [[638, 302], [674, 298], [682, 320], [676, 326], [636, 324]], "#1a1a1c", 2.2);
    line(ctx, [[614, 308], [630, 307]], "#6a6a70", 1.5);
    line(ctx, [[648, 310], [666, 309]], "#6a6a70", 1.5);
  });
}

export function drawKeypad(ctx, state) {
  prop(() => {
    ctx.beginPath();
    ctx.roundRect(868, 196, 28, 46, 4);
    fillInk(ctx, "#2e3238", 2.2);
    oval(ctx, 882, 208, 3.2, 3.2, state.t % 70 < 35 ? "#7fe0d0" : "#4f8a82", 0);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) oval(ctx, 876 + c * 12, 220 + r * 8, 2, 2, "#8a9098", 0);
    }
  });
}

export function drawDoor(ctx, open = 0) {
  prop(() => {
    const x = 742, y = 112, w = 122, h = 214;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.4);
    if (open > 0.02) {
      ctx.fillStyle = "#2a3038";
      ctx.fillRect(x, y, w, h);
      const swing = open * 48;
      const leaf = () => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + w - swing, y + open * 8);
        ctx.lineTo(x + w - swing * 0.92, y + h - open * 3);
        ctx.lineTo(x, y + h);
        ctx.closePath();
      };
      flat(ctx, leaf, "#8a9098", 3.2, () => {
        softShade(ctx, leaf, x, y, x + w, y + h, 0.16);
        weather(ctx, leaf, x, y, w, h, 0.8);
      });
      line(ctx, [[x + w - 22 - swing, y + 114], [x + w - 40 - swing * 0.4, y + 114]], "#9aa2aa", 3);
    } else {
      const door = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
      flat(ctx, door, "#8a9098", 3.2, () => {
        softShade(ctx, door, x, y, x + w, y + h, 0.16);
        weather(ctx, door, x, y, w, h, 0.8);
        rect(ctx, x + 16, y + 18, w - 32, 46, "#6e7680", 2);
        text(ctx, "FLUR", x + w / 2, y + 42, 11, "#efeae0", "center");
      });
      ctx.beginPath();
      ctx.roundRect(x + w - 28, y + 96, 12, 28, 3);
      fillInk(ctx, "#3c4248", 2.2);
      line(ctx, [[x + w - 22, y + 114], [x + w - 40, y + 114]], "#9aa2aa", 3);
    }
  });
}

export function drawOffice(ctx, state, layer, drawPlayer) {
  drawRoom(ctx);
  layer(ctx, state, "window", (c = ctx) => drawWindow(c, state));
  layer(ctx, state, "door", (c = ctx) => drawDoor(c, state.doorOpen || 0));
  layer(ctx, state, "keypad", (c = ctx) => drawKeypad(c, state));
  layer(ctx, state, "overalls", (c = ctx) => drawOveralls(c));
  layer(ctx, state, "cart", (c = ctx) => drawCart(c));
  layer(ctx, state, "desk", (c = ctx) => drawDesk(c));
  layer(ctx, state, "coffee", (c = ctx) => drawCoffee(c));
  layer(ctx, state, "shoes", (c = ctx) => drawShoes(c));
  drawPlayer();
  film(ctx);
}

export function drawOfficeLeave(ctx, state, t, drawFoxAt) {
  const open = Math.min(1, t / 10) * (1 - Math.min(1, Math.max(0, (t - 28) / 12)));
  const step = Math.min(1, Math.max(0, (t - 10) / 16));
  drawOffice(ctx, { ...state, doorOpen: open }, (c, s, id, fn) => fn(c), () => {
    if (step > 0.78) return;
    drawFoxAt(step);
  });
}

export function drawOfficeProp(ctx, id, state) {
  const draw = {
    window: () => drawWindow(ctx, state),
    cart: () => drawCart(ctx),
    desk: () => drawDesk(ctx),
    coffee: () => drawCoffee(ctx),
    overalls: () => drawOveralls(ctx),
    shoes: () => drawShoes(ctx),
    keypad: () => drawKeypad(ctx, state),
    door: () => drawDoor(ctx, state?.doorOpen || 0),
  }[id];
  if (draw) draw();
}
