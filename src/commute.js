import { BG_INK, INK, box, clamp01, curve, ease, fillInk, flat, grain, ink, lerp, line, noodle, oval, poly, rect, seeded, shadow, shape, softShade, weather, withInk } from "./art.js?v=live-check";
import { drawFox, OVERALL, OVERALL_DARK } from "./fox.js?v=live-check";
import { drawLotFolk } from "./work.js?v=live-check";
import { FOX_CAR, drawCar, drawCarDoor, drawCarRear } from "./car.js";

const W = 960, H = 540;
const FONT = "Trebuchet MS, sans-serif";

export const LEAVE = {
  hall: 50,
  hallOpen: 120,
  hallIn: 150,
  hallShut: 190,
  lift: 230,
  liftDown: 250,
  liftStop: 380,
  garage: 410,
  garageOpen: 425,
  garageOut: 455,
  carOpen: 560,
  carIn: 590,
  carShut: 630,
  end: 680,
};

export const DRIVE = {
  ramp: 150,
  traffic: 300,
  lot: 620,
  parked: 760,
  doorOpen: 775,
  stepOut: 800,
  doorShut: 850,
  end: 900,
};

export const LEAVE_SOUNDS = [
  ...[10, 36, 64, 92, 120, 470, 498, 526, 554].map((at) => [at, "footstep"]),
  [LEAVE.hallOpen, "elevator"],
  [LEAVE.hallShut, "door"],
  [LEAVE.liftDown, "motor"],
  [LEAVE.liftStop, "elevator"],
  [LEAVE.garageOpen, "door"],
  [LEAVE.carOpen - 20, "chime"],
  [LEAVE.carOpen, "door"],
  [LEAVE.carShut + 20, "door"],
];

export const DRIVE_SOUNDS = [
  [20, "motor"],
  [DRIVE.ramp, "motor"],
  [DRIVE.traffic, "motor"],
  [DRIVE.traffic + 110, "motor"],
  [DRIVE.traffic + 220, "motor"],
  [DRIVE.lot, "motor"],
  [DRIVE.parked, "chime"],
  [DRIVE.doorOpen, "door"],
  [DRIVE.stepOut + 30, "footstep"],
  [DRIVE.stepOut + 55, "footstep"],
  [DRIVE.doorShut + 20, "door"],
];

export const LOT_START_X = 470;
export const LOT_DOOR_X = 652;
export const GARAGE_START_X = 470;
export const HALL_START_X = 620;
// Where Fox stands after walking out of the apartment, by the hall door.
export const HALL_DOOR_X = 376;

// Leaving the bedroom only walks Fox out into the hall. The elevator ride is a separate press.
export const OUT = { end: 50 };
export const OUT_SOUNDS = [
  [10, "footstep"],
  [32, "footstep"],
];

export const RETURN = {
  leaveLot: 0,
  traffic: 150,
  ramp: 400,
  garage: 520,
  parked: 660,
  doorOpen: 680,
  stepOut: 710,
  doorShut: 760,
  end: 800,
};

export const RIDE = {
  hall: 40,
  hallOpen: 70,
  hallIn: 100,
  hallShut: 140,
  lift: 170,
  liftMove: 190,
  liftStop: 320,
  garage: 350,
  garageOpen: 370,
  garageOut: 400,
  garageShut: 432,
  end: 470,
};

export const RETURN_SOUNDS = [
  [10, "motor"],
  [RETURN.traffic, "motor"],
  [RETURN.traffic + 120, "motor"],
  [RETURN.ramp, "motor"],
  [RETURN.garage, "motor"],
  [RETURN.parked, "chime"],
  [RETURN.doorOpen, "door"],
  [RETURN.stepOut + 24, "footstep"],
  [RETURN.stepOut + 48, "footstep"],
  [RETURN.doorShut + 16, "door"],
];

export const RIDE_SOUNDS = [
  [RIDE.hallOpen, "elevator"],
  [RIDE.hallShut, "door"],
  [RIDE.liftMove, "motor"],
  [RIDE.liftStop, "elevator"],
  [RIDE.garageOpen, "door"],
  [RIDE.garageShut, "door"],
];

// Garage to floor 4. Fox walks in, the cabin climbs, and he steps out in the hall.
export const UP = {
  walk: 6,
  call: 52,
  open: 74,
  enter: 108,
  shut: 148,
  lift: 178,
  move: 198,
  stop: 328,
  hall: 356,
  hallOpen: 376,
  hallOut: 408,
  hallShut: 456,
  end: 500,
};

export const UP_SOUNDS = [
  [UP.call, "elevator"],
  [UP.shut, "door"],
  [UP.move, "motor"],
  [UP.stop, "elevator"],
  [UP.hallOpen, "door"],
  [UP.hallOut + 8, "footstep"],
  [UP.hallOut + 28, "footstep"],
  [UP.hallShut, "door"],
];

// After the handle pull, Fox steps out and the last frame matches the walkable scene.
export const EXIT = { step: 6, shut: 48, end: 72 };
export const EXIT_SOUNDS = [
  [EXIT.shut, "door"],
];

// Short door beats on the work parking lot and in the janitor office.
export const BOARD = { open: 0, walk: 12, shut: 40, end: 58 };
export const DOOR_PASS = { open: 0, through: 10, shut: 28, end: 42 };
export const BOARD_SOUNDS = [
  [BOARD.shut, "door"],
];
export const DOOR_PASS_SOUNDS = [
  [DOOR_PASS.shut, "door"],
];

// Hand travel stays readable. The button itself snaps on at the contact frame.
export const PRESS = { reach: 14, down: 14, hold: 22, end: 34 };
// Left hand reaches the handle, pulls, and the door swings open.
export const PULL = { reach: 14, hold: 26, open: 46, end: 60 };

// Tablet standing on the shallow dash. The near edge is wider and lower.
const SCREEN_QUAD = [[508, 168], [708, 156], [724, 312], [494, 328]];
const SCREEN_BUTTON = [[512, 286], [708, 274], [714, 310], [506, 324]];
export const ROUTE_BUTTON = { id: "route", name: "Arbeit", x: 506, y: 274, w: 208, h: 50 };
export const HOME_BUTTON = { id: "route", name: "Zuhause", x: 506, y: 274, w: 208, h: 50 };
export const START_BUTTON = { id: "start", name: "Fahrt starten", x: 506, y: 274, w: 208, h: 50 };
export const DOOR_HANDLE = { id: "exit", name: "Türgriff", x: 14, y: 352, w: 156, h: 112 };
// Glowing door control sits on the receding armrest and shares the door's angle.
const DOOR_BUTTON = [[28, 412], [138, 358], [148, 398], [36, 454]];

// Driver-seat POV from the reference photo: side glass, thick A-pillar, windscreen to the right edge.
const WINDSCREEN = [[292, 6], [960, 2], [960, 228], [368, 242]];
const SIDE_GLASS = [[0, 4], [148, 0], [268, 198], [0, 292]];
const CABIN_VP = { x: 640, y: 112 };

function quadPoint(q, u, v) {
  const topX = lerp(q[0][0], q[1][0], u), topY = lerp(q[0][1], q[1][1], u);
  const botX = lerp(q[3][0], q[2][0], u), botY = lerp(q[3][1], q[2][1], u);
  return [lerp(topX, botX, v), lerp(topY, botY, v)];
}

export function carButton(state) {
  if (state.routeChosen) return START_BUTTON;
  return state.carDest === "home" ? HOME_BUTTON : ROUTE_BUTTON;
}

const LOT_CAR = { x: 250, y: 362, scale: 0.95 };

export const LOT_SPOTS = [
  { id: "car", name: "Auto", x: 86, y: 196, w: 330, h: 166, approach: LOT_START_X },
  { id: "charger", name: "Ladesäule", x: 560, y: 222, w: 56, h: 128, approach: 520 },
  { id: "entrance", name: "Eingang", x: 700, y: 120, w: 170, h: 180, approach: 760 },
];

export const GARAGE_SPOTS = [
  { id: "elevator", name: "Aufzug", x: 78, y: 98, w: 174, h: 230, approach: 180 },
  { id: "car", name: "Auto", x: 360, y: 250, w: 360, h: 160, approach: GARAGE_START_X },
  { id: "ramp", name: "Ausfahrt", x: 800, y: 110, w: 150, h: 210, approach: 760 },
];

export const HALL_SPOTS = [
  { id: "door", name: "Wohnungstür", x: 324, y: 114, w: 104, h: 220, approach: 376 },
  { id: "board", name: "Schwarzes Brett", x: 448, y: 146, w: 78, h: 64, approach: 500 },
  { id: "elevator", name: "Aufzug", x: 588, y: 108, w: 174, h: 230, approach: 660 },
];

const OTHER_CARS = [
  { body: "#9aa3ad", light: "#b4bcc4", dark: "#7f8892" },
  { body: "#b8a48c", light: "#cdbba4", dark: "#9c8a74" },
  { body: "#8c7f9a", light: "#a397b0", dark: "#736780" },
  { body: "#a9847c", light: "#bf9c94", dark: "#8e6c66" },
  { body: "#c4c6c8", light: "#d8dadc", dark: "#a6a8aa" },
  { body: "#7f8ea6", light: "#97a5bb", dark: "#68768c" },
];

// ---------- helpers ----------

const layers = new Map();
function cached(key, draw, w = W, h = H, pale = null) {
  let c = layers.get(key);
  if (!c) {
    c = document.createElement("canvas");
    c.width = w * 2;
    c.height = h * 2;
    const g = c.getContext("2d");
    g.scale(2, 2);
    draw(g);
    if (pale) {
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = pale;
      g.fillRect(0, 0, w, h);
    }
    layers.set(key, c);
  }
  return (ctx, x = 0, y = 0) => ctx.drawImage(c, x, y, w, h);
}

function bg(fn) {
  withInk(BG_INK, 0.38, fn);
}
function prop(fn) {
  withInk(BG_INK, 0.52, fn);
}

function rr(ctx, x, y, w, h, r, fill, width = 3) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  fillInk(ctx, fill, width);
}

function text(ctx, str, x, y, size, color, align = "left", weight = "bold") {
  ctx.save();
  ctx.shadowColor = "transparent";
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
  ctx.restore();
}

function glow(ctx, x, y, r, color, alpha = 0.5, sy = 1) {
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.translate(x, y);
  ctx.scale(1, sy);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, `rgba(${color},${alpha})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.restore();
}

function vgrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}

function grime(ctx, amount = 1) {
  weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, amount);
}

const lightMaps = new Map();
function light(ctx, key, base, spots = [], nearby = null) {
  let c = lightMaps.get(key);
  if (!c) {
    c = document.createElement("canvas");
    c.width = W / 2;
    c.height = H / 2;
    const g = c.getContext("2d");
    g.scale(0.5, 0.5);
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);
    for (const [x, y, r, color, sy = 1] of spots) {
      g.save();
      g.translate(x, y);
      g.scale(1, sy);
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
      gr.addColorStop(0, color);
      gr.addColorStop(1, color.replace(/[\d.]+\)$/, "0)"));
      g.fillStyle = gr;
      g.fillRect(-r, -r, r * 2, r * 2);
      g.restore();
    }
    lightMaps.set(key, c);
  }
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  if (nearby && Object.keys(nearby).length) {
    const m = (lightMaps.get("__lift") || document.createElement("canvas"));
    lightMaps.set("__lift", m);
    m.width = W / 2;
    m.height = H / 2;
    const g = m.getContext("2d");
    g.drawImage(c, 0, 0);
    g.scale(0.5, 0.5);
    g.globalCompositeOperation = "lighten";
    for (const n of Object.values(nearby)) {
      if (!n.glow) continue;
      g.globalAlpha = 0.45 + 0.35 * n.k;
      g.drawImage(n.glow.canvas, n.glow.x0, n.glow.y0);
    }
    c = m;
  }
  ctx.drawImage(c, 0, 0, W, H);
  ctx.restore();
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
    v.addColorStop(0, "rgba(30, 26, 40, 0)");
    v.addColorStop(1, "rgba(30, 26, 40, 0.22)");
    g.fillStyle = v;
    g.fillRect(0, 0, W, H);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 0.04;
    g.fillStyle = grain(g);
    g.fillRect(0, 0, W * 2, H * 2);
  }
  ctx.drawImage(filmLayer, 0, 0, W, H);
}

function fox(ctx, state, x, y, extra = {}) {
  const { scale = 1, ...rest } = extra;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  withInk(INK, 1, () =>
    drawFox(ctx, {
      t: state.t,
      scene: "home",
      dressed: true,
      coffeeDrunk: Boolean(state.coffeeDrunk),
      playerX: 0,
      playerY: 0,
      facing: 1,
      walking: false,
      talking: false,
      nixFacesPlayer: false,
      nixTurnAt: null,
      ...rest,
    }, null, () => {}),
  );
  ctx.restore();
}

function camera(ctx, x, y, z) {
  const hw = W / 2 / z, hh = H / 2 / z;
  const cx = Math.max(hw, Math.min(W - hw, x));
  const cy = Math.max(hh, Math.min(H - hh, y));
  ctx.translate(W / 2, H / 2);
  ctx.scale(z, z);
  ctx.translate(-cx, -cy);
}

// Open on the same framing as the walkable scene, then ease into the ride shot.
function rideCamera(ctx, t, x, y, z) {
  const k = ease(clamp01(t / 18));
  camera(ctx, lerp(W / 2, x, k), lerp(H / 2, y, k), lerp(1, z, k));
}

function rideFrom(state, fallbackX) {
  const c = state.commute;
  return {
    x: Number.isFinite(c?.fromX) ? c.fromX : fallbackX,
    y: Number.isFinite(c?.fromY) ? c.fromY : 392,
    facing: c?.facing === -1 ? -1 : 1,
  };
}

function bars(ctx, k = 1) {
  const bar = 30 * k;
  if (bar <= 0) return;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, bar);
  ctx.fillRect(0, H - bar, W, bar);
}

// Ease the ride shot back to the walkable framing before controls return.
function settleCamera(ctx, t, end, x, y, z, span = 20) {
  const k = 1 - ease(clamp01((t - (end - span)) / span));
  camera(ctx, lerp(W / 2, x, k), lerp(H / 2, y, k), lerp(1, z, k));
}

function dawnSky(ctx, y1, warmth = 0) {
  ctx.fillStyle = vgrad(ctx, 0, y1, [
    [0, "#3e4a70"],
    [0.5, lerpColor("#66709a", "#7d86ac", warmth)],
    [0.82, lerpColor("#b08a98", "#d4a29a", warmth)],
    [1, lerpColor("#e0b09a", "#f2c8a4", warmth)],
  ]);
  ctx.fillRect(0, 0, W, y1);
}

function lerpColor(a, b, k) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, k));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

function skyline(ctx, base, seed, color, lit, w = W, hMax = 150) {
  const rnd = seeded(seed);
  let x = -10;
  while (x < w) {
    const tw = 30 + rnd() * 50;
    const th = 40 + rnd() * hMax;
    ctx.fillStyle = color;
    ctx.fillRect(x, base - th, tw, th);
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.fillRect(x + tw - 8, base - th, 8, th);
    for (let wy = base - th + 8; wy < base - 6; wy += 10) {
      for (let wx = x + 5; wx < x + tw - 12; wx += 9) {
        if (rnd() < lit) {
          ctx.fillStyle = "rgba(255,214,150,0.7)";
          ctx.fillRect(wx, wy, 5, 3);
        }
      }
    }
    if (rnd() < 0.25) {
      ctx.fillStyle = color;
      ctx.fillRect(x + tw / 2, base - th - 14, 2, 14);
    }
    x += tw + rnd() * 6;
  }
}

// ---------- elevator ----------

export function drawElevator(ctx, x, y, w, h, open, floorLabel, inside = null) {
  prop(() => {
    rect(ctx, x - 12, y - 12, w + 24, h + 12, "#9aa0a6", 3.5);
    rect(ctx, x - 6, y - 6, w + 12, h + 6, "#7d838a", 2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = "#c9c2b4";
    ctx.fillRect(x, y, w, h);
    shape(ctx, [[x + w * 0.15, y + h * 0.08], [x + w * 0.85, y + h * 0.08], [x + w * 0.85, y + h * 0.88], [x + w * 0.15, y + h * 0.88]], "#b5ad9e", 2);
    shape(ctx, [[x, y + h], [x + w * 0.15, y + h * 0.88], [x + w * 0.85, y + h * 0.88], [x + w, y + h]], "#6e6a66", 2);
    line(ctx, [[x + w * 0.2, y + h * 0.55], [x + w * 0.8, y + h * 0.55]], "#e0e0dc", 4);
    ctx.fillStyle = "#fff4d8";
    ctx.fillRect(x + w * 0.25, y + 4, w * 0.5, 5);
    if (inside) inside();
    const half = w / 2;
    const shift = half * open;
    for (const side of [0, 1]) {
      const dx = side ? x + half + shift : x - shift;
      const door = () => poly(ctx, [[dx, y], [dx + half, y], [dx + half, y + h], [dx, y + h]]);
      flat(ctx, door, "#b4b9be", 2.5, () => {
        for (let i = 6; i < half; i += 7) line(ctx, [[dx + i, y], [dx + i, y + h]], "rgba(255,255,255,0.12)", 1.5);
        softShade(ctx, door, dx, y, dx + half, y + h, 0.14);
        weather(ctx, door, dx, y, half, h, 0.8);
      });
    }
    ctx.restore();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ink(ctx, 3);
    rr(ctx, x + w / 2 - 24, y - 40, 48, 22, 4, "#2e3238", 2.5);
    text(ctx, floorLabel, x + w / 2, y - 29, 13, "#ffb85a", "center");
    rr(ctx, x + w + 22, y + h * 0.42, 18, 34, 4, "#3c4248", 2.5);
    oval(ctx, x + w + 31, y + h * 0.42 + 17, 4, 4, open > 0 ? "#7fe0d0" : "#ffb85a", 0);
  });
}

// ---------- hallway ----------

function drawHallBg(ctx) {
  bg(() => {
    ctx.fillStyle = "#d8d2c4";
    ctx.fillRect(0, 0, W, H);
    shape(ctx, [[0, 0], [W, 0], [860, 50], [100, 50]], "#e6e1d6", 0);
    shape(ctx, [[0, 0], [100, 50], [100, 330], [0, 420]], "#c8c2b4", 0);
    shape(ctx, [[W, 0], [860, 50], [860, 330], [W, 420]], "#c0baac", 0);
    const floor = [[0, 420], [100, 330], [860, 330], [W, 420], [W, H], [0, H]];
    shape(ctx, floor, "#a8a296", 0);
    ctx.save();
    poly(ctx, floor);
    ctx.clip();
    for (let i = -12; i <= 12; i++) line(ctx, [[480 + i * 50, 330], [480 + i * 130, H]], "rgba(80,74,66,0.25)", 1.6);
    for (const y of [350, 376, 410, 454, 510]) line(ctx, [[0, y], [W, y]], "rgba(80,74,66,0.25)", 1.6);
    ctx.restore();
    grime(ctx);
    line(ctx, [[0, 0], [100, 50], [860, 50], [W, 0]], null, 3);
    line(ctx, [[100, 50], [100, 330], [860, 330], [860, 50]], null, 3);
    rect(ctx, 100, 320, 760, 10, "#8e887c", 2);
    // Neighbour's door and Fox's own door.
    for (const [dx, c] of [[150, "#c9bfae"], [330, "#c4bbaa"]]) {
      rect(ctx, dx - 6, 114, 104, 216, "#e2dccf", 3);
      rect(ctx, dx, 120, 92, 210, c, 3);
      rr(ctx, dx + 74, 210, 10, 24, 3, "#3c4248", 2);
      oval(ctx, dx + 79, 216, 2, 2, "#ff8a6a", 0);
      line(ctx, [[dx + 79, 228], [dx + 64, 228]], "#9aa2aa", 4);
      rect(ctx, dx + 34, 140, 24, 12, "#efe9dc", 2);
    }
    // Notice board.
    rect(ctx, 452, 150, 70, 56, "#b89a74", 3);
    rect(ctx, 460, 158, 24, 30, "#f2eee4", 1.6);
    rect(ctx, 490, 164, 24, 26, "#e8dcb8", 1.6);
    line(ctx, [[464, 166], [480, 166]], "#9a9488", 2);
    line(ctx, [[464, 174], [476, 174]], "#9a9488", 2);
    // Ceiling lights.
    for (const lx of [280, 680]) {
      oval(ctx, lx, 26, 40, 8, "#f4f1ea", 3);
      oval(ctx, lx, 28, 26, 4, "#fff2cc", 0);
    }
    // A parcel left by the neighbour's door.
    shadow(ctx, 290, 356, 22, 5, 0.16);
    box(ctx, 272, 332, 34, 22, 6, -6, ["#c4a07a", "#d6b48e", "#a8865e"], 2.5);
    // Doormats and a potted plant.
    shape(ctx, [[150, 334], [242, 334], [236, 346], [138, 346]], "#7a6a58", 2);
    shape(ctx, [[330, 334], [422, 334], [420, 346], [324, 346]], "#6a7a70", 2);
    shadow(ctx, 520, 346, 16, 4, 0.16);
    shape(ctx, [[508, 322], [532, 322], [528, 346], [512, 346]], "#c8b8a0", 2.5);
    for (const [a, len] of [[-0.6, 28], [0, 36], [0.6, 26], [-0.25, 32]]) {
      ctx.save();
      ctx.translate(520, 322);
      ctx.rotate(a);
      oval(ctx, 0, -len / 2, 6, len / 2, "#6f8a66", 2.2);
      ctx.restore();
    }
    // Smart intercom by the elevator.
    rr(ctx, 548, 170, 22, 32, 4, "#2e3238", 2.5);
    ctx.fillStyle = "#7fe0d0";
    ctx.fillRect(553, 177, 12, 3);
    ctx.fillStyle = "#9ab8ff";
    ctx.fillRect(553, 185, 8, 3);
    // Fire extinguisher.
    rr(ctx, 810, 230, 18, 44, 6, "#c0503e", 2.5);
    rect(ctx, 815, 222, 8, 8, "#3c4248", 2);
  });
}

const HALL_LIFT = { x: 600, y: 120, w: 150, h: 210 };

function drawHall(ctx, state, t) {
  const L = LEAVE;
  ctx.save();
  // Hold the hall. The cut comes when the lift scene starts.
  camera(ctx, 520, 300, 1.04);
  cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
  const open = ease((t - L.hallOpen) / 26) * (1 - ease((t - L.hallShut) / 28));
  const walk = clamp01((t - L.hall) / (L.hallOpen + 20 - L.hall));
  const step = ease((t - L.hallIn) / 36);
  const fx = lerp(lerp(200, 600, walk), 675, step);
  const fy = lerp(400, 322, step);
  const sc = lerp(1, 0.86, step);
  const inside = fy <= HALL_LIFT.y + HALL_LIFT.h;
  const drawF = () => fox(ctx, state, fx, fy, { scale: sc, walking: walk < 1 || (step > 0 && step < 1), nixFacesPlayer: step >= 1 });
  const { x, y, w, h } = HALL_LIFT;
  drawElevator(ctx, x, y, w, h, open, "4", inside ? drawF : null);
  if (!inside) drawF();
  light(ctx, "hall", "#8a8aa4", [
    [280, 60, 320, "rgba(255,236,200,0.9)"],
    [680, 60, 340, "rgba(255,236,200,0.95)"],
    [480, 420, 400, "rgba(220,210,200,0.4)", 0.4],
  ]);
  ctx.restore();
}

// ---------- inside the elevator ----------

function drawLiftBg(ctx) {
  bg(() => {
    ctx.fillStyle = "#b9b2a4";
    ctx.fillRect(0, 0, W, H);
    shape(ctx, [[0, 0], [W, 0], [760, 70], [200, 70]], "#cfc8ba", 0);
    shape(ctx, [[0, 0], [200, 70], [200, 400], [0, H]], "#a9a294", 0);
    shape(ctx, [[W, 0], [760, 70], [760, 400], [W, H]], "#a39c8e", 0);
    rect(ctx, 200, 70, 560, 330, "#c4bdb0", 0);
    shape(ctx, [[0, H], [200, 400], [760, 400], [W, H]], "#6e6a66", 0);
    for (let i = 1; i < 4; i++) line(ctx, [[200 + i * 140, 70], [200 + i * 140, 400]], "rgba(80,74,66,0.3)", 2);
    grime(ctx, 1.2);
    line(ctx, [[0, 0], [200, 70], [760, 70], [W, 0]], null, 3);
    line(ctx, [[200, 70], [200, 400], [760, 400], [760, 70]], null, 3);
    // Handrail.
    line(ctx, [[220, 290], [740, 290]], null, 9);
    line(ctx, [[220, 290], [740, 290]], "#d8d8d4", 6);
    // Mirror strip.
    rect(ctx, 360, 100, 240, 150, "#aebcc2", 2.5);
    line(ctx, [[390, 230], [450, 120]], "rgba(255,255,255,0.35)", 10);
    // Ceiling light.
    shape(ctx, [[330, 20], [630, 20], [600, 52], [360, 52]], "#fff4d8", 3);
    // Scratches.
    curve(ctx, [250, 330], [270, 320], [290, 334], "rgba(60,50,40,0.3)", 2);
    curve(ctx, [640, 360], [660, 350], [690, 362], "rgba(60,50,40,0.3)", 2);
    // Button panel on the right wall.
    shape(ctx, [[800, 150], [880, 120], [880, 330], [800, 320]], "#3c4248", 3);
    for (let i = 0; i < 6; i++) {
      const by = 170 + i * 24;
      oval(ctx, 840, by, 7, 8, i === 5 ? "#7fe0d0" : "#6a7078", 1.5);
    }
  });
}

const FLOORS = ["4", "3", "2", "1", "EG", "-1"];

function drawLift(ctx, state, t) {
  const L = LEAVE;
  const k = clamp01((t - L.liftDown) / (L.liftStop - L.liftDown));
  const moving = k > 0 && k < 1;
  const shake = moving ? Math.sin(t * 1.3) * 0.8 : 0;
  const jolt = t > L.liftStop ? Math.sin(clamp01((t - L.liftStop) / 12) * Math.PI) * 3 : 0;
  ctx.save();
  ctx.translate(shake, jolt);
  // One lift shot: Fox and the floor display stay in frame.
  camera(ctx, 530, 286, 1.28);
  cached("lift", drawLiftBg, W, H, "rgba(240,236,230,0.2)")(ctx);
  const idx = Math.min(FLOORS.length - 1, Math.floor(k * (FLOORS.length - 1) + 0.0001));
  prop(() => {
    rr(ctx, 620, 96, 110, 64, 8, "#2e3238", 3);
    text(ctx, FLOORS[idx], 690, 128, 28, "#ffb85a", "center");
    const bob = moving ? Math.sin(t / 6) * 2 : 0;
    shape(ctx, [[636, 118 + bob], [654, 118 + bob], [645, 136 + bob]], moving ? "#ffb85a" : "#6a5a44", 0);
  });
  // Light passing over the cabin as it descends.
  if (moving) {
    const ly = ((t * 9) % 700) - 80;
    ctx.fillStyle = vgrad(ctx, H - ly - 40, H - ly + 40, [[0, "rgba(255,240,210,0)"], [0.5, "rgba(255,240,210,0.12)"], [1, "rgba(255,240,210,0)"]]);
    ctx.fillRect(0, H - ly - 40, W, 80);
  }
  fox(ctx, state, 470, 470, { scale: 1.45, nixFacesPlayer: true, mood: state.coffeeDrunk ? "alert" : "groggy" });
  light(ctx, "lift", "#9a98aa", [[480, 40, 520, "rgba(255,240,214,1)"]]);
  ctx.restore();
}

// ---------- underground garage ----------

function drawGarageBg(ctx) {
  bg(() => {
    ctx.fillStyle = "#a7a8a6";
    ctx.fillRect(0, 0, W, H);
    shape(ctx, [[0, 0], [W, 0], [W, 70], [0, 70]], "#8e908f", 0);
    // Ceiling beams and pipes.
    for (let x = 0; x < W; x += 160) shape(ctx, [[x, 0], [x + 30, 0], [x + 60, 70], [x + 36, 70]], "#7c7e7e", 2);
    line(ctx, [[0, 40], [W, 40]], "#b06a5a", 8);
    line(ctx, [[0, 54], [W, 54]], "#8a96a2", 6);
    rect(ctx, 0, 70, W, 250, "#b2b3ae", 0);
    rect(ctx, 0, 250, W, 70, "#8f9a96", 0);
    line(ctx, [[0, 250], [W, 250]], "#c9b46a", 5);
    for (let x = 120; x < W; x += 180) line(ctx, [[x, 70], [x, 320]], "rgba(60,60,60,0.2)", 2);
    const floor = [[0, 320], [W, 320], [W, H], [0, H]];
    shape(ctx, floor, "#8d8f8e", 0);
    grime(ctx, 1.4);
    line(ctx, [[0, 70], [W, 70]], null, 3);
    line(ctx, [[0, 320], [W, 320]], null, 3);
    // Parking lines.
    for (const lx of [330, 760]) shape(ctx, [[lx, 320], [lx + 8, 320], [lx + (lx - 480) * 0.5 + 14, H], [lx + (lx - 480) * 0.5, H]], "#d8d2b8", 0);
    // Oil stains.
    oval(ctx, 520, 470, 50, 10, "rgba(40,40,40,0.18)", 0);
    oval(ctx, 200, 500, 30, 7, "rgba(40,40,40,0.14)", 0);
    // Ramp sign and exit on the right.
    shape(ctx, [[800, 110], [W, 110], [W, 320], [800, 320]], "#5c6066", 3);
    shape(ctx, [[800, 320], [W, 250], [W, 320]], "#7a7c7c", 2);
    rr(ctx, 820, 82, 110, 22, 4, "#3f7a5a", 2.5);
    text(ctx, "AUSFAHRT →", 875, 93, 12, "#f2f2ea", "center");
    // Ceiling lamps.
    for (const lx of [250, 560]) {
      rect(ctx, lx - 50, 64, 100, 8, "#e8f0f0", 2);
    }
    // Pillars.
    for (const px of [300, 760]) {
      box(ctx, px, 70, 34, 270, 10, -6, ["#a2a4a0", "#b4b6b2", "#8a8c88"], 3);
      rect(ctx, px, 280, 34, 40, "#c9b46a", 2);
      for (let i = 0; i < 3; i++) shape(ctx, [[px, 284 + i * 12], [px + 34, 276 + i * 12], [px + 34, 282 + i * 12], [px, 290 + i * 12]], "#3c3e40", 0);
    }
    text(ctx, "-1", 400, 150, 40, "rgba(60,70,80,0.45)", "center");
    // Charging point on the wall.
    rr(ctx, 640, 170, 26, 40, 5, "#e4e6e4", 2.5);
    oval(ctx, 653, 182, 3, 3, "#7fe0a0", 0);
    curve(ctx, [653, 210], [660, 260], [640, 290], "#2e3238", 4);
  });
}

const GARAGE_LIFT = { x: 90, y: 110, w: 150, h: 210 };
const GARAGE_CAR = { x: 560, y: 384, scale: 1.15 };

function garageLight(ctx) {
  light(ctx, "garage", "#6c7288", [
    [250, 80, 300, "rgba(230,240,255,0.95)"],
    [560, 80, 340, "rgba(230,240,255,1)"],
    [560, 380, 300, "rgba(220,230,240,0.5)", 0.4],
    [160, 220, 160, "rgba(255,236,200,0.6)"],
  ]);
}

function drawGarage(ctx, state, t) {
  const L = LEAVE;
  const C = GARAGE_CAR;
  ctx.save();
  // Hold the garage from the elevator to the car door.
  camera(ctx, 500, 318, 1.08);
  cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
  const open = ease((t - L.garageOpen) / 26);
  const out = ease((t - L.garageOut) / 30);
  const walk = clamp01((t - L.garageOut - 30) / (L.carOpen - L.garageOut - 30));
  const doorX = C.x - 10 * C.scale;
  const getIn = ease((t - L.carIn) / 36);
  const door = ease((t - L.carOpen) / 24) * (1 - ease((t - L.carShut) / 22));
  const seated = t >= L.carIn + 34;
  const fx = lerp(lerp(165, 200, out), doorX, walk) + getIn * 30;
  const fy = lerp(lerp(314, 410, out), C.y - 10, getIn);
  const sc = lerp(lerp(0.86, 1, out), 0.78, getIn);
  const drawF = () => fox(ctx, state, fx, fy, { scale: sc, walking: (out > 0 && walk < 1) || (getIn > 0 && getIn < 1), nixFacesPlayer: out <= 0, headTilt: getIn * 0.25 });
  const { x, y, w, h } = GARAGE_LIFT;
  const inLift = fy <= y + h;
  drawElevator(ctx, x, y, w, h, open, "-1", inLift ? drawF : null);
  const awake = t > L.carOpen - 20;
  const car = { scale: C.scale, door, driver: seated, lights: awake, t: state.t, deferDoor: getIn > 0 };
  drawCar(ctx, C.x, C.y, car);
  if (!inLift && !seated) {
    ctx.save();
    if (getIn > 0) {
      ctx.beginPath();
      ctx.rect(0, 0, W, lerp(H, C.y - 36 * C.scale, getIn));
      ctx.clip();
    }
    drawF();
    ctx.restore();
  }
  if (car.deferDoor) drawCarDoor(ctx, C.x, C.y, car);
  garageLight(ctx);
  if (awake) glow(ctx, C.x + 160 * C.scale, C.y - 76 * C.scale, 40, "255,240,200", 0.5);
  ctx.restore();
}

// ---------- car interior (Fox's view) ----------

function drawLotWindscreen(ctx) {
  bg(() => {
    const vx = CABIN_VP.x, vy = 102;
    const near = 236;
    dawnSky(ctx, 168, 0.7);
    skyline(ctx, 150, 31, "#6a7294", 0.08, W, 48);
    // Building faces and the lot road converge inside the glass, not below the dash.
    shape(ctx, [[0, 48], [vx - 54, vy + 8], [vx - 54, vy + 62], [0, 196]], "#a8aeb6", 2.2);
    shape(ctx, [[W, 42], [vx + 62, vy + 8], [vx + 62, vy + 62], [W, 190]], "#9aa2ac", 2.2);
    rect(ctx, vx - 54, vy + 8, 116, 54, "#b4bac2", 2);
    for (let r = 0; r < 3; r++) {
      const y = vy + 16 + r * 14;
      line(ctx, [[vx - 42, y], [vx + 50, y]], "#6c7890", 1.6);
    }
    shape(ctx, [[0, near], [vx - 28, vy + 62], [vx + 34, vy + 62], [W, near]], "#80848c", 0);
    for (const k of [0.22, 0.46, 0.7, 0.9]) {
      const y = lerp(vy + 64, near, k);
      const half = lerp(14, 250, k);
      line(ctx, [[vx - half, y], [vx + half, y]], "#d8d2b8", lerp(1.4, 3.6, k));
    }
    line(ctx, [[vx - 6, vy + 64], [vx - 168, near]], "#ece6d2", 3);
    line(ctx, [[vx + 8, vy + 64], [vx + 190, near]], "#ece6d2", 3);
    drawCar(ctx, 214, 214, { scale: 0.28, pale: true });
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, 280], [0, 280]]), 0, 0, W, 280, 1);
  });
}

function drawWindscreenView(ctx) {
  bg(() => {
    ctx.fillStyle = "#767a7e";
    ctx.fillRect(0, 0, W, 280);
    const vx = CABIN_VP.x, vy = CABIN_VP.y;
    const near = 236;
    const far = 72;
    // Garage box: ceiling, walls, and road all meet at a small far exit.
    shape(ctx, [[0, 0], [W, 0], [vx + far, vy - 46], [vx - far, vy - 46]], "#5c6064", 0);
    shape(ctx, [[0, 0], [vx - far, vy - 46], [vx - far, vy + 38], [0, near]], "#8a8e92", 0);
    shape(ctx, [[W, 0], [vx + far, vy - 46], [vx + far, vy + 38], [W, near]], "#7e8286", 0);
    rect(ctx, vx - far, vy - 46, far * 2, 84, "#949694", 0);
    shape(ctx, [[0, near], [vx - far, vy + 38], [vx + far, vy + 38], [W, near]], "#686c70", 0);
    // Exit ramp and sign stay small because they sit on the far wall.
    rect(ctx, vx - 34, vy - 10, 68, 46, "#3e444c", 1.8);
    shape(ctx, [[vx - 22, vy], [vx + 22, vy], [vx + 22, vy + 14], [vx - 22, vy + 14]], "#8a90b4", 0);
    shape(ctx, [[vx - 34, vy + 36], [vx + 34, vy + 36], [vx + 22, vy + 14], [vx - 22, vy + 14]], "#5c6268", 0);
    rr(ctx, vx - 28, vy - 24, 56, 11, 3, "#3f7a5a", 1.6);
    text(ctx, "AUSFAHRT", vx, vy - 18, 7, "#f2f2ea", "center");
    for (const k of [0.18, 0.4, 0.62, 0.84]) {
      const lx = lerp(vx - far, 0, k), rx = lerp(vx + far, W, k);
      const ty = lerp(vy - 46, 0, k), by = lerp(vy + 38, near, k);
      const pw = lerp(5, 42, k);
      rect(ctx, lx, ty, pw, by - ty, "#a2a4a2", 1.8);
      rect(ctx, rx - pw, ty, pw, by - ty, "#989a98", 1.8);
      rect(ctx, lx, by - (by - ty) * 0.22, pw, (by - ty) * 0.1, "#c9b46a", 0);
      rect(ctx, rx - pw, by - (by - ty) * 0.22, pw, (by - ty) * 0.1, "#c9b46a", 0);
      const lw = lerp(14, 168, k);
      rect(ctx, vx - lw / 2, ty + 2, lw, lerp(2, 6, k), "#eef6f6", 0);
      // Floor seams run across the road and shrink toward the exit.
      line(ctx, [[lx + pw, by], [rx - pw, by]], "rgba(40,42,46,0.28)", lerp(1, 2.4, k));
    }
    // Lane lines spread as they come toward the car.
    line(ctx, [[vx - 4, vy + 40], [vx - 128, near]], "#d8d2b8", 4);
    line(ctx, [[vx + 4, vy + 40], [vx + 146, near]], "#d8d2b8", 4);
    line(ctx, [[vx - 46, vy + 42], [36, near]], "rgba(216,210,184,0.55)", 2.2);
    line(ctx, [[vx + 52, vy + 42], [910, near]], "rgba(216,210,184,0.55)", 2.2);
    drawCarRear(ctx, 318, 206, 0.3, OTHER_CARS[0], { pale: true });
    drawCarRear(ctx, 812, 210, 0.34, OTHER_CARS[1], { pale: true });
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, 280], [0, 280]]), 0, 0, W, 280, 1);
  });
}

function clipPoly(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
}

function drawDashboard(ctx) {
  prop(() => {
    // Pale roof header, thinner on the far right.
    shape(ctx, [[0, 0], [W, 0], [W, 10], [250, 16], [0, 22]], "#cfc8ba", 2.4);
    // Thick A-pillar between the side window and the windscreen.
    shape(ctx, [[132, 0], [236, 0], [372, 228], [328, 258], [286, 188], [156, 16]], "#ddd6c8", 2.6);
    shape(ctx, [[178, 4], [222, 2], [352, 218], [322, 240], [296, 176], [198, 20]], "#efe9dc", 0);
    shape(ctx, [[132, 0], [158, 0], [176, 26], [156, 16]], "#c4bbaa", 0);
    // Rearview mirror hangs from the header, slightly right of center.
    line(ctx, [[628, 8], [628, 22]], "#3a342c", 4);
    shape(ctx, [[548, 20], [712, 16], [716, 48], [544, 52]], "#3a342c", 2.4);
    shape(ctx, [[556, 25], [704, 22], [706, 42], [552, 46]], "#8aa0ae", 0);
    line(ctx, [[572, 40], [640, 28]], "rgba(255,255,255,0.35)", 5);

    // Shallow dash top: Fox looks down onto a short plane under the glass.
    const top = [[352, 240], [W, 228], [W, 262], [340, 274]];
    shape(ctx, top, "#5e6268", 2.4);
    shape(ctx, [[364, 244], [W, 232], [W, 246], [356, 256]], "#747880", 0);
    // Thin near lip, not a tall front wall.
    shape(ctx, [[340, 274], [W, 262], [W, 276], [336, 290]], "#3e4248", 2);
    line(ctx, [[360, 282], [W, 268]], "rgba(127,224,208,0.22)", 1.6);

    // Small driver display where a steering wheel is not drawn.
    shape(ctx, [[362, 250], [456, 244], [460, 262], [360, 268]], "#2a2d32", 1.8);
    text(ctx, "0 km/h", 400, 256, 10, "#cfe8e4", "center");
    text(ctx, "P", 440, 255, 11, "#7fe0d0", "center");

    // Passenger vents sit farther along the shallow dash.
    shape(ctx, [[800, 248], [858, 244], [860, 256], [798, 260]], "#2e3034", 1.6);
    line(ctx, [[806, 252], [852, 249]], "#55585e", 1.3);
    shape(ctx, [[876, 244], [936, 240], [938, 252], [874, 256]], "#2e3034", 1.6);
    line(ctx, [[882, 248], [930, 245]], "#55585e", 1.3);

    // Footwell is a dark opening under the lip, not a dashboard face.
    shape(ctx, [[336, 290], [500, 282], [448, H], [300, H]], "#2e3034", 0);
    shape(ctx, [[760, 272], [W, 276], [W, H], [800, H]], "#2a2c30", 0);

    // Center console recedes from under the tablet toward the bottom of the view.
    shape(ctx, [[500, 322], [724, 310], [786, H], [430, H]], "#4a4e54", 2.4);
    shape(ctx, [[516, 334], [708, 322], [736, 412], [492, 428]], "#3e4248", 2);
    shape(ctx, [[528, 346], [694, 336], [706, 378], [518, 390]], "#26282c", 0);
    oval(ctx, 568, 366, 14, 7, "#1c1e22", 1.4);
    oval(ctx, 640, 360, 14, 7, "#1c1e22", 1.4);
    // Near console lid, wider because it is closer.
    shape(ctx, [[478, 428], [744, 410], [776, 500], [452, 520]], "#565a60", 2.2);
    line(ctx, [[520, 476], [700, 460]], "#3a3d42", 2);

    // Near seat edges recede toward the bottom, left of the console and on the passenger side.
    shape(ctx, [[292, 468], [430, 448], [452, H], [268, H]], "#ddd6c8", 2.4);
    shape(ctx, [[312, 486], [424, 470], [436, 508], [300, 524]], "#cfc6b6", 0);
    shape(ctx, [[776, 430], [960, 412], [960, H], [786, H]], "#ddd6c8", 2.4);
    shape(ctx, [[800, 452], [948, 438], [960, 478], [788, 494]], "#cfc6b6", 0);
    for (let i = 0; i < 6; i++) line(ctx, [[808 + i * 24, 468], [792 + i * 28, H]], "rgba(90,80,70,0.18)", 1.3);

    // Glove area on the far right, jammed with paper.
    shape(ctx, [[812, 286], [948, 278], [952, 330], [808, 340]], "#5a5e64", 2);
    shape(ctx, [[822, 294], [938, 288], [936, 302], [820, 308]], "#2a2c30", 0);
    shape(ctx, [[830, 290], [872, 286], [876, 306], [826, 310]], "#e8e2d2", 1.5);
    shape(ctx, [[872, 286], [922, 290], [918, 308], [868, 306]], "#d8c8a0", 1.5);

    drawCockpitMess(ctx);
  });
}

function stain(ctx, x, y, rx, ry, color = "rgba(92,62,40,0.45)") {
  oval(ctx, x, y, rx, ry, color, 0);
  oval(ctx, x + rx * 0.6, y + ry * 0.3, rx * 0.5, ry * 0.6, color, 0);
  oval(ctx, x - rx * 0.7, y + ry * 0.5, rx * 0.3, ry * 0.4, color, 0);
  oval(ctx, x + rx * 1.2, y - ry * 0.4, rx * 0.12, ry * 0.25, color, 0);
}

function coffeeCup(ctx, x, y, s = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  shape(ctx, [[-17, -48], [17, -48], [12, 0], [-12, 0]], "#ebe5d8", 2.6);
  shape(ctx, [[-15.5, -34], [15.5, -34], [14, -16], [-14, -16]], "#a8805c", 2);
  oval(ctx, 4, -8, 5, 3, "rgba(110,70,40,0.45)", 0);
  rr(ctx, -20, -56, 40, 9, 3, "#f4f0e8", 2.4);
  rr(ctx, -14, -60, 28, 5, 2, "#e2dcd0", 2);
  ctx.restore();
}

function paperBall(ctx, x, y, r, color = "#e6e0d0") {
  const pts = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const k = r * (0.78 + ((i * 7) % 4) * 0.09);
    pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k * 0.85]);
  }
  shape(ctx, pts, color, 2.2);
  line(ctx, [[x - r * 0.5, y - r * 0.2], [x - r * 0.1, y + r * 0.1], [x + r * 0.3, y - r * 0.3]], "rgba(70,60,50,0.4)", 1.8);
  line(ctx, [[x - r * 0.1, y + r * 0.1], [x + r * 0.1, y + r * 0.5]], "rgba(70,60,50,0.4)", 1.8);
}

function wrapper(ctx, x, y, w, h, color, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  shape(ctx, [[-w / 2, -h / 2], [-w / 4, -h / 2 + 2], [0, -h / 2 - 1], [w / 4, -h / 2 + 2], [w / 2, -h / 2], [w / 2 - 3, 0], [w / 2, h / 2], [0, h / 2 - 2], [-w / 2, h / 2], [-w / 2 + 3, 0]], color, 2);
  line(ctx, [[-w / 4, 0], [w / 4, -1]], "rgba(255,240,210,0.6)", 3);
  ctx.restore();
}

function drawCockpitMess(ctx) {
  stain(ctx, 520, 258, 18, 4);
  stain(ctx, 860, 248, 20, 4);
  stain(ctx, 620, 490, 24, 7, "rgba(92,62,40,0.32)");
  curve(ctx, [760, 250], [768, 262], [758, 270], "rgba(92,62,40,0.35)", 2.4);
  for (const [x, y] of [[470, 244], [700, 236], [900, 252], [560, 470]]) oval(ctx, x, y, 2.2, 1.4, "#c8a070", 0);
  // Litter stays small on the shallow dash and larger on the nearer console.
  shape(ctx, [[470, 238], [508, 234], [512, 248], [472, 252]], "#efece4", 1.6);
  wrapper(ctx, 790, 240, 26, 8, "#e0b040", 0.08);
  paperBall(ctx, 748, 242, 6);
    coffeeCup(ctx, 478, 258, 0.38, -0.04);
    coffeeCup(ctx, 900, 262, 0.4, 0.2);
    coffeeCup(ctx, 868, 332, 0.52, 1.1);
    paperBall(ctx, 930, 252, 6, "#9ab0c0");
    // Console tray holds the nearer cups and wrappers.
    coffeeCup(ctx, 548, 418, 0.68, 0.1);
    wrapper(ctx, 650, 396, 32, 10, "#4a8ab8", -0.2);
    paperBall(ctx, 700, 406, 9, "#e6e0d0");
    shape(ctx, [[572, 452], [620, 446], [626, 480], [566, 486]], "#e8e2d2", 1.8);
    line(ctx, [[582, 464], [612, 460]], "rgba(80,70,60,0.35)", 1.4);
    crumpledDoor(ctx, 500, 496, 8, "#d8c8a0");
}

function doorOpenAmount(state) {
  if (state.carPressId !== "exit" || state.carPress == null) return 0;
  return ease(clamp01((state.carPress - PULL.hold) / (PULL.open - PULL.hold)));
}

function drawSideOutside(ctx, parkedAt) {
  // Side view seen through the driver window, receding toward the A-pillar.
  if (parkedAt === "lot") {
    ctx.fillStyle = "#8d96aa";
    ctx.fillRect(0, 0, 340, 220);
    shape(ctx, [[0, 150], [300, 96], [300, 230], [0, 300]], "#7a808c", 0);
    shape(ctx, [[12, 164], [140, 128], [148, 236], [8, 258]], "#9aa2ae", 2);
    shape(ctx, [[168, 132], [278, 108], [284, 204], [170, 222]], "#5c6472", 2);
    ctx.fillStyle = "#6e7480";
    ctx.fillRect(0, 280, 340, 260);
    line(ctx, [[0, 300], [300, 230]], "#d8d2b8", 3);
  } else {
    ctx.fillStyle = "#868a8e";
    ctx.fillRect(0, 0, 340, 230);
    shape(ctx, [[0, 160], [310, 100], [310, 250], [0, 320]], "#707478", 0);
    shape(ctx, [[6, 78], [146, 48], [158, 250], [2, 276]], "#9a9ea2", 2.2);
    shape(ctx, [[34, 108], [126, 86], [132, 220], [28, 238]], "#6e7276", 1.8);
    shape(ctx, [[180, 70], [286, 50], [294, 200], [182, 214]], "#8e9296", 2);
    shape(ctx, [[202, 94], [268, 80], [272, 182], [200, 192]], "#666a6e", 1.6);
    ctx.fillStyle = "#5a5e62";
    ctx.fillRect(0, 300, 340, 240);
    line(ctx, [[0, 318], [310, 236]], "#c9b46a", 3.4);
  }
}

function drawOpenDoorIcon(ctx, t, pull) {
  const pulse = 0.5 + 0.5 * Math.sin(t / 12);
  const drop = pull * 3;
  const top = DOOR_BUTTON.map(([x, y]) => [x - pull * 6, y + drop]);
  const thick = 16;
  // Thickness faces sit under the tilted top, following the armrest.
  const side = [
    top[0],
    top[3],
    [top[3][0] + 1, top[3][1] + thick + 2],
    [top[0][0] - 5, top[0][1] + thick],
  ];
  const front = [
    top[3],
    top[2],
    [top[2][0] + 5, top[2][1] + thick - 2],
    [top[3][0] + 1, top[3][1] + thick + 2],
  ];
  ctx.save();
  ctx.shadowColor = `rgba(127,240,220,${0.55 + 0.35 * pulse})`;
  ctx.shadowBlur = (14 + 8 * pulse) * (ctx.getTransform().a || 1);
  shape(ctx, top, pull ? "#2f8f80" : "#1a403c", 0);
  ctx.restore();
  shape(ctx, side, "#0c2220", 1.6);
  shape(ctx, front, "#143834", 1.8);
  shape(ctx, top, pull ? "#2f8f80" : "#1d4a46", 2);
  line(ctx, [top[0], top[1]], "rgba(180,255,244,0.5)", 1.5);
  const inset = [
    quadPoint(top, 0.1, 0.12),
    quadPoint(top, 0.9, 0.12),
    quadPoint(top, 0.9, 0.86),
    quadPoint(top, 0.1, 0.86),
  ];
  shape(ctx, inset, pull ? "#3eaa9a" : "#163834", 1.3);
  // Icon is drawn in the control's own plane, so it shares the door angle.
  const w = 96, h = 46;
  const tl = top[0], tr = top[1], bl = top[3];
  ctx.save();
  ctx.transform((tr[0] - tl[0]) / w, (tr[1] - tl[1]) / w, (bl[0] - tl[0]) / h, (bl[1] - tl[1]) / h, tl[0], tl[1]);
  ctx.translate(w / 2, h / 2 + 1);
  ctx.strokeStyle = "#d8fff8";
  ctx.fillStyle = "#7fe0d0";
  ctx.lineWidth = 2.1;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-15, -8);
  ctx.lineTo(-2, -8);
  ctx.lineTo(-2, 9);
  ctx.lineTo(-15, 9);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2, -7);
  ctx.lineTo(13, -12);
  ctx.lineTo(15, 7);
  ctx.lineTo(-2, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawDriverDoor(ctx, state, open = 0) {
  const pull = state.carPressId === "exit" && state.carPress != null
    ? ease(clamp01((state.carPress - PULL.reach) / (PULL.hold - PULL.reach)))
    : 0;
  if (open > 0.02) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 380, H);
    ctx.clip();
    drawSideOutside(ctx, state.parkedAt);
    ctx.restore();
  }
  ctx.save();
  ctx.translate(-open * 168, open * 8);
  ctx.rotate(-open * 0.04);
  prop(() => {
    // Door card fills the left edge as a side surface: tall and close at the near edge, shorter toward the dash.
    shape(ctx, [[0, 0], [156, 0], [286, 188], [348, 300], [368, H], [0, H]], "#d8d1c4", 2.6);
    // Side window above the card, with the outside mirror beside the A-pillar.
    shape(ctx, SIDE_GLASS, "#2c333c", 2.4);
    ctx.save();
    clipPoly(ctx, SIDE_GLASS);
    drawSideOutside(ctx, state.parkedAt);
    ctx.fillStyle = "rgba(80,96,112,0.18)";
    ctx.fillRect(0, 0, 320, 310);
    line(ctx, [[18, 40], [36, 250]], "rgba(230,236,242,0.28)", 8);
    // Outside mirror on the far side of the glass.
    shape(ctx, [[176, 148], [262, 128], [270, 176], [180, 196]], "#4a5058", 2.2);
    shape(ctx, [[188, 156], [252, 140], [256, 168], [190, 184]], "#8aa0ae", 0);
    line(ctx, [[200, 172], [236, 152]], "rgba(255,255,255,0.28)", 4);
    ctx.restore();
    shape(ctx, SIDE_GLASS, "rgba(0,0,0,0)", 2.2);

    // Beltline is the top of the door, rising toward the dash.
    shape(ctx, [[0, 286], [274, 192], [304, 222], [0, 322]], "#cfc6b6", 2.2);
    shape(ctx, [[0, 316], [298, 216], [318, 244], [0, 350]], "#c2b9a8", 2.2);

    // Door card under the window. Seams follow the same recession.
    const panel = [[0, 344], [318, 238], [368, H], [0, H]];
    shape(ctx, panel, "#d4cdc0", 2.4);
    weather(ctx, () => poly(ctx, panel), 0, 250, 380, 290, 0.7);
    line(ctx, [[0, 438], [328, 318]], "rgba(90,78,64,0.28)", 1.8);
    line(ctx, [[0, 508], [344, 384]], "rgba(90,78,64,0.22)", 1.6);
    // Near edge of the door is the closest surface.
    shape(ctx, [[0, 312], [18, 304], [22, H], [0, H]], "#b7ae9e", 0);
    stain(ctx, 70, 470, 18, 6, "rgba(92,62,40,0.28)");
    line(ctx, [[28, 486], [64, 508]], "rgba(120,110,96,0.35)", 1.6);

    // Armrest is a receding shelf along the door.
    shape(ctx, [[4, 348], [236, 274], [254, 302], [0, 384]], "#c8bfb0", 2);
    shape(ctx, [[0, 380], [248, 298], [266, 340], [0, 432]], "#b7aea0", 2.3);
    shape(ctx, [[12, 392], [232, 314], [238, 330], [10, 410]], "#8e877a", 0);
    const hx = 18 - pull * 8;
    const hy = 362 + pull * 3;
    // Pull handle lies along the armrest.
    shape(ctx, [[hx, hy], [hx + 108, hy - 40], [hx + 116, hy - 24], [hx + 6, hy + 14]], pull ? "#8a8478" : "#6e685c", 2);
    shape(ctx, [[hx + 14, hy + 2], [hx + 96, hy - 32], [hx + 98, hy - 22], [hx + 16, hy + 8]], "#3a342c", 0);
    drawOpenDoorIcon(ctx, state.t, pull);
    // Window switches follow the armrest slope, larger near the driver.
    shape(ctx, [[14, 468], [90, 428], [96, 446], [16, 488]], "#3a342c", 1.6);
    shape(ctx, [[22, 472], [46, 460], [48, 470], [24, 482]], "#6e685c", 1.1);
    shape(ctx, [[52, 456], [76, 444], [78, 454], [54, 466]], "#6e685c", 1.1);

    // Door pocket, foreshortened with the panel, holding the usual litter.
    shape(ctx, [[8, 496], [188, 418], [222, 496], [2, 538]], "#b0a898", 2.2);
    shape(ctx, [[20, 506], [176, 432], [182, 450], [16, 522]], "#8e877a", 0);
    coffeeCup(ctx, 52, 528, 0.7, -0.22);
    wrapper(ctx, 112, 478, 36, 11, "#c85a4a", 0.28);
    paperBall(ctx, 158, 468, 9, "#e6e0d0");
  });
  ctx.restore();
}

function crumpledDoor(ctx, x, y, r, color) {
  paperBall(ctx, x, y, r, color);
}

function drawRightPaw(ctx, t, press = null, button = null) {
  const b = Math.sin(t / 40) * 1.5;
  // Rest on the near seat edge, right of the door.
  const rx = 268;
  const ry = 512 + b;
  if (press == null || !button) {
    withInk(INK, 1, () => {
      noodle(ctx, [276, 600], [268, 552 + b], [rx + 8, ry + 8], OVERALL, 32, 3);
      noodle(ctx, [rx + 22, ry + 12], [rx + 14, ry + 10], [rx + 8, ry + 8], OVERALL_DARK, 34, 0);
      oval(ctx, rx, ry, 20, 15, "#4a3a32", 3, 0.15);
      oval(ctx, rx - 12, ry - 6, 7, 5, "#4a3a32", 2.3);
    });
    return;
  }
  const tx = button.x + button.w * 0.5;
  const ty = button.y + button.h * 0.48;
  const reach = ease(press / PRESS.reach);
  const down = press >= PRESS.reach ? 1 : 0;
  const back = ease((press - PRESS.hold) / (PRESS.end - PRESS.hold));
  const k = reach * (1 - back);
  const hx = lerp(rx, tx, k);
  const hy = lerp(ry, ty + down * (1 - back) * 6, k);
  const ex = lerp(276, hx + 18, k);
  const ey = lerp(560, hy + 40, k);
  withInk(INK, 1, () => {
    noodle(ctx, [286, 610], [ex, ey], [hx + 8, hy + 14], OVERALL, 28, 3);
    noodle(ctx, [hx + 22, hy + 18], [hx + 14, hy + 16], [hx + 8, hy + 14], OVERALL_DARK, 30, 0);
    oval(ctx, hx, hy, 20, 15, "#4a3a32", 3, 0.08);
    oval(ctx, hx - 12, hy - 6, 8, 6, "#4a3a32", 2.4);
  });
}

function drawLeftPaw(ctx, t, pull = null) {
  const b = Math.sin(t / 42) * 1.4;
  // Rest on the near door side, at the bottom left.
  const hx0 = 72;
  const hy0 = 508 + b;
  if (pull == null) {
    withInk(INK, 1, () => {
      noodle(ctx, [56, 600], [64, 548 + b], [hx0, hy0 + 8], OVERALL, 32, 3);
      noodle(ctx, [hx0 - 8, hy0 + 12], [hx0 - 4, hy0 + 10], [hx0, hy0 + 8], OVERALL_DARK, 34, 0);
      oval(ctx, hx0, hy0, 20, 15, "#4a3a32", 3, -0.12);
      oval(ctx, hx0 + 12, hy0 - 4, 7, 5, "#4a3a32", 2.3);
    });
    return;
  }
  const open = ease(clamp01((pull - PULL.hold) / (PULL.open - PULL.hold)));
  const tx = (DOOR_BUTTON[0][0] + DOOR_BUTTON[2][0]) / 2 - open * 168;
  const ty = (DOOR_BUTTON[0][1] + DOOR_BUTTON[2][1]) / 2 + open * 8;
  const reach = ease(pull / PULL.reach);
  const tug = pull >= PULL.reach ? ease(clamp01((pull - PULL.reach) / (PULL.hold - PULL.reach))) : 0;
  const back = ease(clamp01((pull - PULL.open) / (PULL.end - PULL.open)));
  const k = reach * (1 - back);
  const hx = lerp(hx0, tx - tug * 6, k);
  const hy = lerp(hy0, ty + tug * 5, k);
  const ex = lerp(60, hx - 8, k);
  const ey = lerp(556, hy + 36, k);
  withInk(INK, 1, () => {
    noodle(ctx, [48, 610], [ex, ey], [hx - 6, hy + 12], OVERALL, 28, 3);
    noodle(ctx, [hx - 18, hy + 16], [hx - 12, hy + 14], [hx - 6, hy + 12], OVERALL_DARK, 30, 0);
    oval(ctx, hx, hy, 19, 14, "#4a3a32", 3, -0.05);
    oval(ctx, hx + 12, hy - 4, 7, 5, "#4a3a32", 2.3);
  });
}

function drawMap(ctx, x, y, w, h, chosen, t) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.clip();
  ctx.fillStyle = "#26303c";
  ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 8; i++) line(ctx, [[x + i * 44, y], [x + i * 44 - 30, y + h]], "#34404e", 5);
  for (let j = 0; j < 4; j++) line(ctx, [[x, y + 14 + j * 28], [x + w, y + 24 + j * 28]], "#34404e", 5);
  const route = [[x + 40, y + h - 18], [x + 90, y + h - 30], [x + 110, y + 40], [x + 190, y + 34], [x + 240, y + 20]];
  if (chosen) {
    line(ctx, route, "#7fe0d0", 7);
  } else {
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -t / 3;
    line(ctx, route, "rgba(127,224,208,0.45)", 4);
    ctx.setLineDash([]);
  }
  oval(ctx, route[0][0], route[0][1], 6, 6, "#e8f4ff", 0);
  oval(ctx, route[0][0], route[0][1], 3, 3, "#3a8ad8", 0);
  const [ex, ey] = route[route.length - 1];
  oval(ctx, ex, ey, 7, 7, "#ffb85a", 0);
  oval(ctx, ex, ey, 2.5, 2.5, "#26303c", 0);
  ctx.restore();
}

export function drawScreenButton(ctx, b, label, icon, t, glowing = true, pressed = 0) {
  const pulse = 0.5 + 0.5 * Math.sin(t / 12);
  const inset = pressed * 3;
  if (glowing) {
    ctx.save();
    ctx.shadowColor = `rgba(127,240,220,${0.6 + 0.4 * pulse})`;
    ctx.shadowBlur = (14 + 12 * pulse) * (ctx.getTransform().a || 1);
    ctx.beginPath();
    ctx.roundRect(b.x + inset, b.y + inset, b.w - inset * 2, b.h - inset * 2, 12);
    ctx.fillStyle = pressed ? "#3eaa9a" : "#5fd8c4";
    ctx.fill();
    ctx.restore();
  }
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(b.x + inset, b.y + inset, b.w - inset * 2, b.h - inset * 2, 12);
  ctx.fillStyle = vgrad(ctx, b.y, b.y + b.h, [[0, lerpColor(pressed ? "#4cc4b0" : "#7fe8d6", "#a8f4e6", pulse)], [1, pressed ? "#2f8f80" : "#4cc4b0"]]);
  ctx.fill();
  ctx.strokeStyle = "#e6fffa";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  const ix = b.x + 34, iy = b.y + b.h / 2 + pressed;
  ctx.save();
  ctx.translate(ix, iy);
  ctx.scale(0.82, 0.82);
  ctx.fillStyle = "#1d3a38";
  if (icon === "work") {
    ctx.beginPath();
    ctx.roundRect(-15, -8, 30, 20, 4);
    ctx.fill();
    ctx.strokeStyle = "#1d3a38";
    ctx.lineWidth = 3;
    ctx.strokeRect(-6, -14, 12, 6);
  } else if (icon === "home") {
    poly(ctx, [[-14, 2], [0, -12], [14, 2], [10, 2], [10, 14], [-10, 14], [-10, 2]]);
    ctx.fill();
  } else {
    poly(ctx, [[-9, -13], [13, 0], [-9, 13]]);
    ctx.fill();
  }
  ctx.restore();
  text(ctx, label, b.x + b.w / 2 + 14, iy + 1, 22, "#16302e", "center");
}

function drawPerspectiveButton(ctx, q, label, icon, t, pressed = 0) {
  const pulse = 0.5 + 0.5 * Math.sin(t / 12);
  const inset = pressed * 0.03;
  const inner = [
    quadPoint(q, inset, inset),
    quadPoint(q, 1 - inset, inset),
    quadPoint(q, 1 - inset, 1 - inset),
    quadPoint(q, inset, 1 - inset),
  ];
  const mid = quadPoint(q, 0.5, 0.52);
  ctx.save();
  ctx.shadowColor = `rgba(127,240,220,${0.6 + 0.4 * pulse})`;
  ctx.shadowBlur = 16 + 10 * pulse;
  shape(ctx, inner, pressed ? "#3eaa9a" : "#5fd8c4", 0);
  ctx.restore();
  shape(ctx, inner, pressed ? "#3eaa9a" : "#5fd8c4", 2);
  shape(ctx, [
    quadPoint(q, 0.04, 0.08),
    quadPoint(q, 0.96, 0.08),
    quadPoint(q, 0.96, 0.42),
    quadPoint(q, 0.04, 0.42),
  ], pressed ? "#4cc4b0" : "#7fe8d6", 0);
  const ix = mid[0] - 62, iy = mid[1] + pressed * 2;
  ctx.save();
  ctx.translate(ix, iy);
  ctx.scale(0.78, 0.78);
  ctx.fillStyle = "#1d3a38";
  if (icon === "work") {
    ctx.beginPath();
    ctx.roundRect(-15, -8, 30, 20, 4);
    ctx.fill();
    ctx.strokeStyle = "#1d3a38";
    ctx.lineWidth = 3;
    ctx.strokeRect(-6, -14, 12, 6);
  } else if (icon === "home") {
    poly(ctx, [[-14, 2], [0, -12], [14, 2], [10, 2], [10, 14], [-10, 14], [-10, 2]]);
    ctx.fill();
  } else {
    poly(ctx, [[-9, -13], [13, 0], [-9, 13]]);
    ctx.fill();
  }
  ctx.restore();
  text(ctx, label, mid[0] + 12, iy + 1, 16, "#16302e", "center");
}

export function drawCenterScreen(ctx, state, layer = null) {
  const chosen = Boolean(state.routeChosen);
  const home = state.carDest === "home";
  const pressed = state.carPress != null && state.carPress >= PRESS.reach && state.carPress < PRESS.hold ? 1 : 0;
  const q = SCREEN_QUAD;
  // Bezel is a trapezoid standing on the dash, left edge closer to Fox.
  const bezel = [
    [q[0][0] - 12, q[0][1] - 10],
    [q[1][0] + 10, q[1][1] - 10],
    [q[2][0] + 12, q[2][1] + 12],
    [q[3][0] - 14, q[3][1] + 12],
  ];
  prop(() => {
    shape(ctx, [[bezel[0][0] - 8, bezel[0][1] + 6], bezel[0], bezel[3], [bezel[3][0] - 10, bezel[3][1] - 4]], "#14161a", 2);
    shape(ctx, bezel, "#1e2024", 3.2);
  });
  ctx.save();
  ctx.shadowColor = "transparent";
  shape(ctx, q, "#18202a", 0);
  const title = quadPoint(q, 0.08, 0.12);
  const clock = quadPoint(q, 0.92, 0.12);
  text(ctx, "Navigation", title[0], title[1], 13, "#cfe0e8");
  text(ctx, "6:52", clock[0], clock[1], 12, "#8aa0b0", "right");
  const map = [
    quadPoint(q, 0.08, 0.22),
    quadPoint(q, 0.92, 0.22),
    quadPoint(q, 0.92, 0.52),
    quadPoint(q, 0.08, 0.52),
  ];
  ctx.save();
  clipPoly(ctx, map);
  const mx = Math.min(...map.map((p) => p[0]));
  const my = Math.min(...map.map((p) => p[1]));
  const mw = Math.max(...map.map((p) => p[0])) - mx;
  const mh = Math.max(...map.map((p) => p[1])) - my;
  drawMap(ctx, mx, my, mw, mh, chosen, state.t);
  ctx.restore();
  shape(ctx, map, "rgba(0,0,0,0)", 1.4);
  const prompt = quadPoint(q, 0.08, 0.58);
  if (chosen) {
    text(ctx, home ? "Ziel: Zuhause  ·  16 Min." : "Ziel: Arbeit  ·  18 Min.", prompt[0], prompt[1], 12, "#7fe0d0");
  } else {
    text(ctx, home ? "Wohin soll es gehen?" : "Vorschlag für deine Route", prompt[0], prompt[1], 12, "#a8b8c4");
  }
  ctx.restore();
  const b = carButton(state);
  const icon = chosen ? "go" : home ? "home" : "work";
  const draw = (c = ctx) => drawPerspectiveButton(c, SCREEN_BUTTON, b.name, icon, state.t, pressed);
  if (layer) layer(ctx, state, b.id, draw);
  else draw();
}

export function drawCarInterior(ctx, state, layer = null) {
  ctx.fillStyle = "#c8c2b6";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  clipPoly(ctx, WINDSCREEN);
  if (state.parkedAt === "lot") cached("windscreen-lot-scratch", drawLotWindscreen, W, 280, "rgba(220,224,232,0.12)")(ctx);
  else cached("windscreen-scratch", drawWindscreenView, W, 280, "rgba(220,224,232,0.12)")(ctx);
  ctx.restore();
  const open = doorOpenAmount(state);
  const drawDoor = (c = ctx) => drawDriverDoor(c, state, open);
  if (layer) layer(ctx, state, "exit", drawDoor);
  else drawDoor();
  cached("cabin-scratch-2", drawDashboard)(ctx);
  // Smudges stay on the new windscreen.
  ctx.save();
  clipPoly(ctx, WINDSCREEN);
  for (const [x, y, rx, ry] of [[460, 188, 46, 8], [820, 176, 42, 8], [540, 72, 16, 7], [780, 58, 12, 6]]) oval(ctx, x, y, rx, ry, "rgba(200,190,170,0.12)", 0);
  line(ctx, [[840, 64], [818, 98], [830, 122], [806, 144]], "rgba(230,236,245,0.28)", 1.5);
  ctx.restore();
  light(ctx, "interior-scratch", "#c8c4b8", [
    [628, 80, 420, "rgba(255,246,230,0.55)"],
    [600, 300, 260, "rgba(220,255,250,0.7)"],
  ]);
  glow(ctx, 88, 406, 70, "127,224,208", 0.16);
  drawCenterScreen(ctx, state, layer);
  const exiting = state.carPressId === "exit";
  drawLeftPaw(ctx, state.t, exiting ? state.carPress : null);
  drawRightPaw(ctx, state.t, !exiting ? state.carPress : null, !exiting && state.carPress != null ? carButton(state) : null);
  film(ctx);
}

// ---------- leaving the garage ----------

function drawRampBg(ctx) {
  bg(() => {
    dawnSky(ctx, 330);
    skyline(ctx, 330, 11, "#4a5274", 0.12, W, 120);
    // Apartment building.
    rect(ctx, 0, 0, 600, 330, "#b8b2aa", 3);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 5; c++) {
        const wx = 30 + c * 115, wy = 34 + r * 72;
        const lit = (r * 3 + c) % 4 === 1;
        rect(ctx, wx, wy, 70, 46, lit ? "#e8c48a" : "#5c6680", 2.5);
        line(ctx, [[wx + 35, wy], [wx + 35, wy + 46]], null, 2);
      }
    }
    rect(ctx, 0, 180, 600, 150, "#a39d96", 3);
    // Garage opening.
    rect(ctx, 110, 196, 340, 134, "#33353d", 3);
    for (let i = 0; i < 4; i++) line(ctx, [[110, 200 + i * 6], [450, 200 + i * 6]], "#6a6c74", 3);
    rect(ctx, 150, 236, 260, 4, "#e8f0f0", 0);
    shape(ctx, [[110, 330], [450, 330], [400, 300], [160, 300]], "#4a4c54", 0);
    rr(ctx, 480, 220, 40, 40, 6, "#3a6ea8", 2.5);
    text(ctx, "P", 500, 241, 26, "#f2f2ea", "center");
    // Ground.
    rect(ctx, 0, 330, W, 210, "#7e7e86", 0);
    rect(ctx, 0, 330, W, 24, "#a8a6a4", 2);
    shape(ctx, [[110, 330], [450, 330], [500, 356], [70, 356]], "#8a8a90", 2);
    grime(ctx);
    for (let x = 0; x < W; x += 120) rect(ctx, x, 478, 60, 6, "#d8d6cc", 0);
    // Street lamp.
    line(ctx, [[760, 340], [760, 150]], "#4a4e58", 7);
    line(ctx, [[760, 150], [800, 144]], "#4a4e58", 6);
    oval(ctx, 804, 148, 12, 5, "#ffe2a8", 2);
    // Hedge.
    for (let i = 0; i < 5; i++) oval(ctx, 630 + i * 26, 322, 20, 14, "#6e8470", 2);
  });
}

function drawRamp(ctx, state, t) {
  const D = DRIVE;
  if (t < D.ramp) {
    // Inside the garage, the car pulls away toward the exit.
    const k = ease((t - 20) / (D.ramp - 20));
    ctx.save();
    camera(ctx, 520, 310, 1);
    cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
    const { x, y, w, h } = GARAGE_LIFT;
    drawElevator(ctx, x, y, w, h, 0, "-1");
    const cx = lerp(GARAGE_CAR.x, 1250, k * k);
    drawCar(ctx, cx, GARAGE_CAR.y, { scale: GARAGE_CAR.scale, driver: true, lights: true, spin: (cx - GARAGE_CAR.x) / 30, t: state.t });
    garageLight(ctx);
    ctx.restore();
    return;
  }
  const k = clamp01((t - D.ramp) / (D.traffic - D.ramp));
  ctx.save();
  camera(ctx, 500, 310, 1);
  cached("ramp", drawRampBg, W, H, "rgba(220,220,236,0.15)")(ctx);
  // The car comes up out of the garage and turns onto the street.
  const up = ease(k / 0.45);
  const go = clamp01((k - 0.3) / 0.7);
  const cx = lerp(270, 320, up) + 900 * go * go;
  const cy = lerp(lerp(326, 400, up), 450, ease(go * 2));
  const sc = lerp(lerp(0.45, 0.8, up), 0.95, ease(go * 2));
  ctx.save();
  if (cy < 372) {
    ctx.beginPath();
    ctx.rect(110, 196, 340, 134);
    ctx.rect(0, 330, W, 210);
    ctx.clip();
  }
  drawCar(ctx, cx, cy, { scale: sc, driver: true, lights: true, spin: cx / 28, t: state.t, tilt: -0.06 * Math.sin(up * Math.PI) });
  ctx.restore();
  light(ctx, "ramp", "#8e90b0", [
    [800, 160, 260, "rgba(255,226,180,0.9)"],
    [480, 300, 600, "rgba(240,210,210,0.5)", 0.5],
  ]);
  glow(ctx, 804, 150, 60, "255,220,160", 0.4);
  ctx.restore();
}

// ---------- traffic ----------

const HORIZON = 200;
function roadPoint(lane, depth) {
  // depth 0 is at the horizon, 1 is at the bottom of the screen.
  const p = depth;
  const y = HORIZON + (H + 60 - HORIZON) * p * p;
  const spread = lerp(30, 1100, p * p);
  return { x: 480 + lane * spread, y, s: lerp(0.04, 1.5, p * p) };
}

function drawTrafficSky(ctx) {
  bg(() => {
    dawnSky(ctx, HORIZON + 10, 0.4);
    skyline(ctx, HORIZON + 4, 21, "#5a6286", 0.1, W, 110);
    skyline(ctx, HORIZON + 6, 5, "#4a5272", 0.16, W, 60);
    rect(ctx, 0, HORIZON, W, H - HORIZON, "#74767e", 0);
    const edge = (side, d) => roadPoint(side * 0.5, d);
    const l0 = edge(-1, 0), l1 = edge(-1, 1.1), r0 = edge(1, 0), r1 = edge(1, 1.1);
    shape(ctx, [[l0.x, l0.y], [r0.x, r0.y], [r1.x, r1.y], [l1.x, l1.y]], "#5e6068", 0);
    for (const side of [-1, 1]) {
      const a = roadPoint(side * 0.5, 0), b = roadPoint(side * 0.5, 1.1);
      const c = roadPoint(side * 0.56, 1.1), d = roadPoint(side * 0.56, 0);
      shape(ctx, [[a.x, a.y], [d.x, d.y], [c.x, c.y], [b.x, b.y]], "#9a9a9e", 0);
    }
    grime(ctx, 0.8);
  });
}

// Fox's lane over the traffic shot, from -0.3 (left) to 0.3 (right).
function weave(k) {
  const keys = [[0, 0], [0.12, 0], [0.24, -0.28], [0.4, -0.28], [0.52, 0.28], [0.66, 0.28], [0.78, 0], [1, 0]];
  for (let i = 1; i < keys.length; i++) {
    if (k <= keys[i][0]) {
      const [a, va] = keys[i - 1], [b, vb] = keys[i];
      return lerp(va, vb, ease((k - a) / (b - a)));
    }
  }
  return 0;
}

const TRAFFIC = [
  { lane: 0, at: 0.3, c: 0 },
  { lane: -0.28, at: 0.58, c: 1 },
  { lane: 0.28, at: 0.22, c: 2 },
  { lane: 0.28, at: 0.84, c: 3 },
  { lane: -0.28, at: 0.9, c: 4 },
  { lane: 0, at: 0.6, c: 5 },
  { lane: -0.28, at: 0.02, c: 3 },
  { lane: 0.28, at: 1.1, c: 0 },
  { lane: 0, at: 1.2, c: 2 },
];

function drawRoadside(ctx, t) {
  bg(() => {
    const n = 8;
    const phase = t * 0.006 * n;
    const base = Math.floor(phase);
    const off = (phase - base) / n;
    for (let i = 0; i < n; i++) {
      const d0 = i / n + off;
      const d1 = d0 + 0.85 / n;
      const idx = base - i;
      for (const side of [-1, 1]) {
        const seed = (((idx * 7 + (side > 0 ? 3 : 0)) % 5) + 5) % 5;
        const hgt = 240 + seed * 45;
        const col = ["#6a7090", "#747a98", "#62688a", "#70748e", "#68708e"][seed];
        const at = (u, v, lane = 0.62) => {
          const p = roadPoint(side * lane, lerp(d0, d1, u));
          return [p.x, p.y - hgt * p.s * v];
        };
        const face = [at(0, 0), at(0, 1), at(0, 1, 1.6), at(0, 0, 1.6)];
        shape(ctx, face, "#5a6080", 0);
        shape(ctx, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], col, 0);
        for (let row = 0; row < 4; row++) {
          for (let c = 0; c < 3; c++) {
            const lit = (seed + row * 3 + c) % 4 === 0;
            const u0 = 0.12 + c * 0.3, v0 = 0.15 + row * 0.2;
            shape(ctx, [at(u0, v0), at(u0 + 0.16, v0), at(u0 + 0.16, v0 + 0.1), at(u0, v0 + 0.1)], lit ? "rgba(255,214,150,0.7)" : "rgba(40,44,70,0.35)", 0);
          }
        }
      }
    }
  });
}

function drawTraffic(ctx, state, t) {
  const D = DRIVE;
  const k = clamp01((t - D.traffic) / (D.lot - D.traffic));
  const lane = weave(k);
  ctx.save();
  // Hold the traffic shot. One slow push-in is the only camera move.
  camera(ctx, 480, 286, lerp(1, 1.14, ease(k)));
  cached("traffic", drawTrafficSky)(ctx);
  drawRoadside(ctx, t);

  // Lane markings rushing toward the camera.
  for (const m of [-0.14, 0.14, -0.42, 0.42]) {
    for (let i = 0; i < 12; i++) {
      const d0 = ((i / 12 + t * 0.012) % 1);
      const d1 = Math.min(1, d0 + 0.04);
      const a = roadPoint(m, d0), b = roadPoint(m, d1);
      const wa = 1 + a.s * 6, wb = 1 + b.s * 6;
      shape(ctx, [[a.x - wa, a.y], [a.x + wa, a.y], [b.x + wb, b.y], [b.x - wb, b.y]], Math.abs(m) > 0.4 ? "#c8c6bc" : "#d8d6cc", 0);
    }
  }
  // Street lamps passing by.
  for (let i = 0; i < 6; i++) {
    const d = ((i / 6 + t * 0.006) % 1);
    for (const side of [-1, 1]) {
      const p = roadPoint(side * 0.54, d);
      const hgt = 260 * p.s;
      line(ctx, [[p.x, p.y], [p.x, p.y - hgt]], "#3e4250", Math.max(1, 6 * p.s));
      oval(ctx, p.x - side * 20 * p.s, p.y - hgt, Math.max(1, 12 * p.s), Math.max(0.6, 5 * p.s), "#ffe2a8", 0);
    }
  }

  const foxDepth = 0.84;
  const cars = [];
  for (const c of TRAFFIC) {
    // Each car is overtaken when k reaches c.at.
    const d = foxDepth + (k - c.at) * 1.6;
    if (d < 0.05 || d > 1.15) continue;
    cars.push({ d, lane: c.lane, colors: OTHER_CARS[c.c] });
  }
  cars.push({ d: foxDepth, lane, colors: FOX_CAR, fox: true });
  cars.sort((a, b) => a.d - b.d);
  const lean = Math.max(-0.04, Math.min(0.04, (weave(k + 0.01) - lane) * 1.2));
  for (const c of cars) {
    const p = roadPoint(c.lane, c.d);
    drawCarRear(ctx, p.x, p.y, p.s * 0.85, c.colors, { driver: c.fox, pale: !c.fox, lean: c.fox ? lean : 0 });
  }
  light(ctx, "traffic", "#9a98b4", [
    [480, HORIZON, 500, "rgba(255,220,200,0.8)", 0.5],
    [480, 460, 400, "rgba(230,220,230,0.5)", 0.5],
  ]);
  ctx.restore();
}

// ---------- work parking lot ----------

function drawLotBg(ctx) {
  bg(() => {
    dawnSky(ctx, 300, 0.7);
    skyline(ctx, 300, 31, "#6a7294", 0.08, W, 90);
    // The corporation's building.
    shape(ctx, [[380, 300], [380, 20], [W, 0], [W, 300]], "#aeb4bc", 3);
    shape(ctx, [[380, 20], [350, 40], [350, 300], [380, 300]], "#949aa4", 3);
    for (let r = 0; r < 5; r++) {
      const wy = 30 + r * 34;
      rect(ctx, 396, wy, 564, 22, "#6c7890", 2);
      for (let c = 0; c < 14; c++) {
        const wx = 400 + c * 40;
        if ((r * 5 + c * 3) % 7 === 0) rect(ctx, wx, wy + 2, 34, 18, "#e8cc96", 0);
        line(ctx, [[wx - 3, wy], [wx - 3, wy + 22]], "#aeb4bc", 4);
      }
    }
    // A plain corporate logo.
    oval(ctx, 470, 230, 22, 22, "#e4e6ea", 2.5);
    oval(ctx, 470, 230, 11, 11, "#6c7890", 0);
    // Ground.
    rect(ctx, 0, 300, W, 240, "#80828a", 0);
    rect(ctx, 0, 296, W, 14, "#b0aea8", 2);
    grime(ctx, 1.1);
    // Parking bay for Fox's car.
    shape(ctx, [[70, 312], [76, 312], [40, 380], [30, 380]], "#dcdad0", 0);
    shape(ctx, [[430, 312], [436, 312], [434, 380], [424, 380]], "#dcdad0", 0);
    shape(ctx, [[30, 380], [434, 380], [434, 384], [28, 384]], "#dcdad0", 0);
    // Walkway to the janitor door and the main entrance.
    shape(ctx, [[612, 310], [870, 310], [930, 390], [640, 390]], "#a09e98", 2);
    for (const y of [330, 356]) line(ctx, [[lerp(700, 730, (y - 310) / 80), y], [lerp(870, 930, (y - 310) / 80), y]], "rgba(60,60,60,0.25)", 2);
    // Cracks and stains.
    curve(ctx, [600, 460], [640, 450], [680, 470], "rgba(40,40,50,0.25)", 2);
    oval(ctx, 300, 480, 40, 8, "rgba(40,40,50,0.15)", 0);
    // Trees on the left.
    for (const [tx, s] of [[60, 1], [200, 0.8], [300, 0.7]]) {
      rect(ctx, tx - 4, 250, 8, 50, "#6a5a50", 2);
      oval(ctx, tx, 230, 40 * s, 46 * s, "#6f8676", 2.5);
      oval(ctx, tx - 10, 220, 22 * s, 24 * s, "#7e9684", 0);
    }
    // A planter by the building and a few painted arrows.
    box(ctx, 900, 286, 60, 26, 8, -6, ["#9a9aa0", "#b0b0b4", "#84848a"], 2);
    for (let i = 0; i < 3; i++) oval(ctx, 912 + i * 20, 280, 14, 12, "#6f8676", 2);
    shape(ctx, [[560, 450], [620, 450], [620, 442], [650, 455], [620, 468], [620, 460], [560, 460]], "rgba(220,218,208,0.6)", 0);
    // Lamp post.
    line(ctx, [[520, 300], [520, 120]], "#4a4e58", 6);
    oval(ctx, 536, 120, 14, 5, "#ffe2a8", 2);
  });
}

export function drawJanitorDoor(ctx, state, open = 0) {
  ctx.save();
  ctx.translate(0, -30);
  prop(() => {
    rect(ctx, 616, 168, 78, 162, "#5a6270", 3.2);
    rect(ctx, 608, 156, 94, 16, "#c8ccd2", 2.6);
    if (open > 0.02) {
      rect(ctx, 626, 180, 58, 142, "#1a1e24", 0);
      const swing = open * 42;
      const leaf = () => poly(ctx, [[626, 180], [684 - swing, 184 + open * 3], [684 - swing, 318 - open * 2], [626, 322]]);
      flat(ctx, leaf, "#6e7680", 2.4, () => {
        weather(ctx, leaf, 626, 180, 58, 142, 0.8);
      });
      line(ctx, [[672 - swing, 248], [672 - swing, 272]], "#d8dce0", 3.4);
    } else {
      const g = () => poly(ctx, [[626, 180], [684, 180], [684, 322], [626, 322]]);
      flat(ctx, g, "#6e7680", 2.4, () => {
        weather(ctx, g, 626, 180, 58, 142, 0.8);
        rect(ctx, 634, 188, 42, 22, "#5a6270", 1.6);
      });
      line(ctx, [[672, 248], [672, 272]], "#d8dce0", 3.4);
    }
    rr(ctx, 688, 232, 16, 28, 3, "#2e3238", 2.2);
    oval(ctx, 696, 242, 3, 3, state.t % 80 < 40 ? "#7fe0d0" : "#4f8a82", 0);
    text(ctx, "HAUSMEISTER", 655, 164, 8, "#3a3e48", "center");
  });
  ctx.restore();
}

export function drawEntrance(ctx, state, open = 0) {
  ctx.save();
  ctx.translate(0, -30);
  prop(() => {
    rect(ctx, 700, 150, 170, 180, "#5a6270", 3.5);
    rect(ctx, 690, 140, 190, 16, "#c8ccd2", 3);
    if (open > 0.02) rect(ctx, 712, 166, 146, 164, "#2a333c", 0);
    const slide = open * 48;
    for (const [dx, dir] of [[712, -1], [786, 1]]) {
      const x = dx + dir * slide;
      const g = () => poly(ctx, [[x, 166], [x + 72, 166], [x + 72, 330], [x, 330]]);
      flat(ctx, g, "#8aa0b4", 2.5, () => {
        ctx.fillStyle = "rgba(255,226,170,0.35)";
        ctx.fillRect(x, 166, 72, 164);
        line(ctx, [[x + 10, 320], [x + 50, 180]], "rgba(255,255,255,0.3)", 8);
      });
    }
    if (open < 0.2) {
      line(ctx, [[780, 230], [780, 270]], "#e0e2e6", 4);
      line(ctx, [[790, 230], [790, 270]], "#e0e2e6", 4);
    }
    // Badge reader.
    rr(ctx, 878, 230, 18, 30, 4, "#2e3238", 2.5);
    oval(ctx, 887, 240, 3.5, 3.5, state.t % 80 < 40 ? "#7fe0d0" : "#4f8a82", 0);
    text(ctx, "EINGANG", 785, 148, 10, "#3a3e48", "center");
  });
  ctx.restore();
}

export function drawCharger(ctx, state) {
  prop(() => {
    shadow(ctx, 588, 350, 30, 6, 0.2);
    box(ctx, 566, 226, 40, 124, 8, -6, ["#e2e4e2", "#f0f2f0", "#c4c6c4"], 3);
    rr(ctx, 573, 238, 26, 22, 4, "#2e3238", 2);
    ctx.fillStyle = "#7fe0a0";
    ctx.fillRect(577, 246, 12 + (Math.floor(state.t / 20) % 3) * 3, 5);
    curve(ctx, [606, 280], [630, 320], [604, 330], "#2e3238", 5);
    rr(ctx, 578, 276, 16, 18, 4, "#3c4248", 2);
  });
}

function lotLight(ctx, nearby) {
  light(ctx, "lot", "#a8a6c0", [
    [200, 200, 600, "rgba(255,226,206,0.8)"],
    [785, 220, 200, "rgba(255,230,190,0.7)"],
  ], nearby);
}

function drawLotScene(ctx, state, layer, carOpts, drawPlayer) {
  cached("lot", drawLotBg, W, H, "rgba(236,232,236,0.22)")(ctx);
  layer(ctx, state, "entrance", (c = ctx) => drawEntrance(c, state, carOpts.entranceOpen || 0));
  layer(ctx, state, "charger", (c = ctx) => drawCharger(c, state));
  layer(ctx, state, "car", (c = ctx) => drawCar(c, carOpts.x ?? LOT_CAR.x, carOpts.y ?? LOT_CAR.y, { scale: LOT_CAR.scale, t: state.t, ...carOpts }));
  if (!carOpts.hideFolk) drawLotFolk(ctx, state);
  drawPlayer();
  if (carOpts.deferDoor) drawCarDoor(ctx, carOpts.x ?? LOT_CAR.x, carOpts.y ?? LOT_CAR.y, { scale: LOT_CAR.scale, door: carOpts.door || 0 });
  lotLight(ctx, state.nearby);
}

export function drawLot(ctx, state, layer, drawPlayer) {
  drawLotScene(ctx, state, layer, {}, drawPlayer);
  film(ctx);
}

function doorAmount(t, openAt, shutAt, openFor = 12, shutFor = 12) {
  return ease((t - openAt) / openFor) * (1 - ease((t - shutAt) / shutFor));
}

export function drawLotBoard(ctx, state, t) {
  const door = doorAmount(t, BOARD.open, BOARD.shut, 12, 14);
  const walk = clamp01((t - BOARD.walk) / 18);
  const getIn = ease((t - BOARD.walk - 16) / 16);
  const seated = t >= BOARD.shut;
  const doorX = LOT_CAR.x + 22;
  const fx = lerp(state.playerX, doorX, ease(walk)) + getIn * -18;
  const fy = lerp(392, LOT_CAR.y - 8, getIn);
  const plain = (c, s, id, fn) => fn(c);
  drawLotScene(ctx, { ...state, nearby: null }, plain, {
    door,
    driver: seated,
    deferDoor: getIn > 0 && !seated,
    lights: t > BOARD.walk,
  }, () => {
    if (seated) return;
    ctx.save();
    if (getIn > 0) {
      ctx.beginPath();
      ctx.rect(0, 0, W, lerp(H, LOT_CAR.y - 28, getIn));
      ctx.clip();
    }
    fox(ctx, state, fx, fy, { facing: -1, walking: walk < 1 || (getIn > 0 && getIn < 1), scale: lerp(1, 0.82, getIn) });
    ctx.restore();
  });
  film(ctx);
}

export function drawLotExit(ctx, state, t) {
  const door = 1 - ease((t - EXIT.shut) / 20);
  const out = clamp01((t - EXIT.step) / (EXIT.shut + 16 - EXIT.step));
  const inside = t < EXIT.step + 8;
  const plain = (c, s, id, fn) => fn(c);
  drawLotScene(ctx, { ...state, nearby: null }, plain, {
    door,
    driver: inside,
    lights: false,
    deferDoor: true,
  }, () => {
    if (inside) return;
    const rise = ease(out / 0.4);
    const walk = ease((out - 0.3) / 0.7);
    const fx = lerp(LOT_CAR.x + 20, LOT_START_X, walk);
    const fy = lerp(352, 392, rise);
    fox(ctx, state, fx, fy, { scale: lerp(0.75, 1, rise), facing: 1, walking: out < 1 });
  });
  film(ctx);
}

export function drawLotEnter(ctx, state, t) {
  const open = doorAmount(t, DOOR_PASS.open, DOOR_PASS.shut, 10, 12);
  const step = ease((t - DOOR_PASS.through) / 16);
  const inside = step > 0.78;
  const plain = (c, s, id, fn) => fn(c);
  drawLotScene(ctx, { ...state, nearby: null }, plain, { entranceOpen: open }, () => {
    if (inside) return;
    const fx = lerp(state.playerX, 785, step);
    const fy = lerp(392, 348, step);
    fox(ctx, state, fx, fy, { facing: 1, walking: step < 1, scale: lerp(1, 0.86, step) });
  });
  film(ctx);
}

function drawArrival(ctx, state, t) {
  const D = DRIVE;
  const k = clamp01((t - D.lot) / (D.parked - D.lot));
  ctx.save();
  settleCamera(ctx, t, D.end, 470, 320, 1.06, 24);
  // Drive in, stop a little past the bay, then back into it on its own.
  let cx, cy;
  if (k < 0.55) {
    const a = ease(k / 0.55);
    cx = lerp(-220, LOT_CAR.x + 120, a);
    cy = 400;
  } else {
    const b = ease((k - 0.55) / 0.45);
    cx = lerp(LOT_CAR.x + 120, LOT_CAR.x, b);
    cy = lerp(400, LOT_CAR.y, b);
  }
  const door = ease((t - D.doorOpen) / 22) * (1 - ease((t - D.doorShut) / 22));
  const out = clamp01((t - D.stepOut) / (D.doorShut + 20 - D.stepOut));
  const inside = t < D.stepOut + 8;
  const plain = (c, s, id, fn) => fn(c);
  const car = { x: cx, y: cy, door, driver: inside, lights: t < D.parked, spin: cx / 28, deferDoor: true };
  drawLotScene(ctx, { ...state, nearby: null }, plain, car, () => {
    if (k > 0.5 && k < 1) {
      // Parking sensors.
      const pulse = (t % 20) / 20;
      ctx.save();
      ctx.strokeStyle = `rgba(127,224,208,${0.8 - pulse * 0.6})`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.arc(cx - 160, cy - 60, 14 + i * 10 + pulse * 8, Math.PI * 0.75, Math.PI * 1.25);
        ctx.stroke();
      }
      ctx.restore();
    }
    const rise = ease(out / 0.4);
    const walk = ease((out - 0.3) / 0.7);
    const doorBehind = rise >= 1;
    if (doorBehind) drawCarDoor(ctx, cx, cy, { scale: LOT_CAR.scale, door });
    if (!inside) {
      const fx = lerp(LOT_CAR.x + 20, LOT_START_X, walk);
      const fy = lerp(352, 392, rise);
      ctx.save();
      if (rise < 1) {
        ctx.beginPath();
        ctx.rect(0, 0, W, lerp(LOT_CAR.y - 34, H, rise));
        ctx.clip();
      }
      fox(ctx, state, fx, fy, { scale: lerp(0.75, 1, rise), walking: out < 1, headTilt: (1 - rise) * 0.2 });
      ctx.restore();
    }
    if (!doorBehind) drawCarDoor(ctx, cx, cy, { scale: LOT_CAR.scale, door });
  });
  ctx.restore();
}

// ---------- entry points ----------

export function drawLeave(ctx, state, t) {
  const L = LEAVE;
  if (t < L.lift) drawHall(ctx, state, t);
  else if (t < L.garage) drawLift(ctx, state, t);
  else drawGarage(ctx, state, t);
  film(ctx);
  bars(ctx, 1 - ease((t - (L.end - 20)) / 20));
}

export function drawDrive(ctx, state, t) {
  const D = DRIVE;
  if (t < D.traffic) drawRamp(ctx, state, t);
  else if (t < D.lot) drawTraffic(ctx, state, t);
  else drawArrival(ctx, state, t);
  film(ctx);
  bars(ctx, ease(t / 20) * (1 - ease((t - (D.end - 24)) / 24)));
}

export function drawCarScene(ctx, state, layer) {
  drawCarInterior(ctx, state, layer);
}

export const COMMUTE_SHOTS = {
  "shot-hall": ["leave", LEAVE.hallIn + 10],
  "shot-lift": ["leave", LEAVE.liftDown + 110],
  "shot-garage": ["leave", LEAVE.carOpen + 26],
  "shot-ramp": ["drive", DRIVE.ramp + 60],
  "shot-traffic": ["drive", DRIVE.traffic + 150],
  "shot-parking": ["drive", DRIVE.lot + 100],
  "shot-stepout": ["drive", DRIVE.stepOut + 24],
};

function drawLeaveLot(ctx, state, t) {
  const k = clamp01(t / RETURN.traffic);
  ctx.save();
  camera(ctx, 540, 310, 1);
  cached("lot", drawLotBg, W, H, "rgba(236,232,236,0.22)")(ctx);
  drawEntrance(ctx, state);
  drawCharger(ctx, state);
  const cx = lerp(LOT_CAR.x, 1180, ease(k) * ease(k));
  drawCar(ctx, cx, LOT_CAR.y, { scale: LOT_CAR.scale, driver: true, lights: true, spin: cx / 28, t: state.t });
  drawLotFolk(ctx, state);
  lotLight(ctx, null);
  ctx.restore();
}

function drawHomeRamp(ctx, state, t) {
  const k = clamp01((t - RETURN.ramp) / (RETURN.garage - RETURN.ramp));
  ctx.save();
  // Road, stop in front of the entrance, turn toward it, then drive inside.
  const road = ease(clamp01(k / 0.34));
  const turn = ease(clamp01((k - 0.46) / 0.16));
  const enter = ease(clamp01((k - 0.64) / 0.36));
  let cx, cy, sc;
  if (k < 0.34) {
    cx = lerp(1040, 280, road);
    cy = lerp(448, 430, road);
    sc = lerp(1, 0.92, road);
  } else if (k < 0.46) {
    cx = 280;
    cy = 430;
    sc = 0.92;
  } else if (k < 0.64) {
    cx = 280;
    cy = lerp(430, 398, turn);
    sc = lerp(0.92, 0.84, turn);
  } else {
    cx = 280;
    cy = lerp(398, 308, enter);
    sc = lerp(0.84, 0.4, enter);
  }
  camera(ctx, 460, 310, 1);
  cached("ramp", drawRampBg, W, H, "rgba(220,220,236,0.15)")(ctx);
  ctx.save();
  // Once the car is aimed into the opening, keep it on the ramp and inside the doorway.
  if (k >= 0.64 || cy < 372) {
    ctx.beginPath();
    ctx.rect(118, 200, 324, 130);
    ctx.rect(0, 330, W, 210);
    ctx.clip();
  }
  if (turn <= 0) {
    drawCar(ctx, cx, cy, { scale: sc, facing: -1, driver: true, lights: true, spin: -cx / 28, t: state.t });
  } else if (turn < 0.4) {
    // Keep the profile readable while the nose swings toward the opening.
    const squash = lerp(1, 0.78, turn / 0.4);
    drawCar(ctx, cx, cy, { scale: sc, facing: -squash, driver: true, lights: true, spin: 0, t: state.t });
  } else if (turn < 1) {
    const grow = lerp(0.88, 1, (turn - 0.4) / 0.6);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(grow, 1);
    ctx.translate(-cx, -cy);
    drawCarRear(ctx, cx, cy, sc, FOX_CAR, { driver: true });
    ctx.restore();
  } else {
    drawCarRear(ctx, cx, cy, sc, FOX_CAR, { driver: true });
  }
  ctx.restore();
  light(ctx, "ramp", "#8e90b0", [
    [800, 160, 260, "rgba(255,226,180,0.9)"],
    [480, 300, 600, "rgba(240,210,210,0.5)", 0.5],
  ]);
  ctx.restore();
}

function drawParkHome(ctx, state, t) {
  const C = GARAGE_CAR;
  const k = clamp01((t - RETURN.garage) / (RETURN.parked - RETURN.garage));
  ctx.save();
  // Same framing as the garage Fox walks around in after the car stops.
  cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
  drawElevator(ctx, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, 0, "-1");
  // Enter from the left, already facing the way the car leaves later.
  // Roll in along the near lane so the car passes in front of the elevator wall.
  const enter = k;
  const nose = 176 * C.scale;
  const cx = lerp(-nose + 28, C.x, enter);
  const cy = lerp(C.y + 58, C.y, ease(k));
  const door = ease((t - RETURN.doorOpen) / 22) * (1 - ease((t - RETURN.doorShut) / 22));
  const out = clamp01((t - RETURN.stepOut) / (RETURN.doorShut + 16 - RETURN.stepOut));
  const inside = t < RETURN.stepOut + 8;
  const parked = k >= 1;
  const carX = parked ? C.x : cx;
  const carY = parked ? C.y : cy;
  ctx.save();
  // Keep the arriving car on the garage floor, in front of the back wall.
  ctx.beginPath();
  ctx.rect(0, 168, W, H - 168);
  ctx.clip();
  drawCar(ctx, carX, carY, {
    scale: C.scale,
    facing: 1,
    door: parked ? door : 0,
    driver: inside,
    lights: t < RETURN.parked + 40,
    spin: carX / 28,
    t: state.t,
    deferDoor: true,
  });
  ctx.restore();
  if (!inside) {
    const rise = ease(out / 0.4);
    const walk = ease((out - 0.3) / 0.7);
    const fx = lerp(C.x + 20, GARAGE_START_X, walk);
    const fy = lerp(352, 392, rise);
    fox(ctx, state, fx, fy, { scale: lerp(0.78, 1, rise), walking: out < 1 });
  }
  if (parked) drawCarDoor(ctx, C.x, C.y, { scale: C.scale, door });
  garageLight(ctx);
  ctx.restore();
}

export function drawGarageExit(ctx, state, t) {
  const C = GARAGE_CAR;
  const door = 1 - ease((t - EXIT.shut) / 20);
  const out = clamp01((t - EXIT.step) / (EXIT.shut + 16 - EXIT.step));
  const inside = t < EXIT.step + 8;
  cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
  drawElevator(ctx, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, 0, "-1");
  drawCar(ctx, C.x, C.y, {
    scale: C.scale,
    door,
    driver: inside,
    lights: false,
    t: state.t,
    deferDoor: true,
  });
  if (!inside) {
    const rise = ease(out / 0.4);
    const walk = ease((out - 0.3) / 0.7);
    const fx = lerp(C.x + 20, GARAGE_START_X, walk);
    const fy = lerp(352, 392, rise);
    fox(ctx, state, fx, fy, { scale: lerp(0.78, 1, rise), facing: -1, walking: out < 1 });
  }
  drawCarDoor(ctx, C.x, C.y, { scale: C.scale, door });
  garageLight(ctx);
  film(ctx);
}

export function drawReturn(ctx, state, t) {
  const R = RETURN;
  if (t < R.traffic) drawLeaveLot(ctx, state, t);
  else if (t < R.ramp) {
    const mapped = DRIVE.traffic + ((t - R.traffic) / (R.ramp - R.traffic)) * (DRIVE.lot - DRIVE.traffic);
    drawTraffic(ctx, state, mapped);
  } else if (t < R.garage) drawHomeRamp(ctx, state, t);
  else drawParkHome(ctx, state, t);
  film(ctx);
  bars(ctx, ease(t / 20) * (1 - ease((t - (R.end - 24)) / 24)));
}

function drawRideUp(ctx, state, t) {
  const U = UP;
  if (t < U.lift) {
    const open = ease((t - U.open) / 24) * (1 - ease((t - U.shut) / 22));
    const step = ease((t - U.enter) / 34);
    const from = rideFrom(state, 180);
    ctx.save();
    rideCamera(ctx, t, 400, 312, 1.08);
    cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
    drawCar(ctx, GARAGE_CAR.x, GARAGE_CAR.y, { scale: GARAGE_CAR.scale, t: state.t });
    const fx = lerp(from.x, 165, step);
    const fy = lerp(from.y, 318, step);
    const inside = step > 0.42;
    const drawF = () => fox(ctx, state, fx, fy, {
      scale: lerp(1, 0.84, step),
      facing: step > 0 ? -1 : from.facing,
      walking: step > 0 && step < 1,
      nixFacesPlayer: step >= 1,
    });
    drawElevator(ctx, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, open, "-1", inside ? drawF : null);
    if (!inside) drawF();
    garageLight(ctx);
    ctx.restore();
    return;
  }
  if (t < U.hall) {
    const k = clamp01((t - U.move) / (U.stop - U.move));
    const moving = k > 0 && k < 1;
    const shake = moving ? Math.sin(t * 1.15) * 0.7 : 0;
    const jolt = t > U.stop ? Math.sin(clamp01((t - U.stop) / 12) * Math.PI) * 2.4 : 0;
    ctx.save();
    ctx.translate(shake, -jolt);
    camera(ctx, 512, 292, 1.24);
    cached("lift", drawLiftBg, W, H, "rgba(240,236,230,0.2)")(ctx);
    const floors = ["-1", "EG", "1", "2", "3", "4"];
    const idx = Math.min(floors.length - 1, Math.floor(k * (floors.length - 1) + 0.0001));
    prop(() => {
      rr(ctx, 620, 96, 110, 64, 8, "#2e3238", 3);
      text(ctx, floors[idx], 678, 128, 28, "#ffb85a", "center");
      const bob = moving ? Math.sin(t / 6) * 2 : 0;
      shape(ctx, [[704, 138 - bob], [722, 138 - bob], [713, 118 - bob]], moving || k >= 1 ? "#ffb85a" : "#6a5a44", 0);
    });
    if (moving) {
      const ly = 620 - ((t * 8) % 700);
      ctx.fillStyle = vgrad(ctx, ly - 36, ly + 36, [[0, "rgba(255,240,210,0)"], [0.5, "rgba(255,240,210,0.14)"], [1, "rgba(255,240,210,0)"]]);
      ctx.fillRect(0, ly - 36, W, 72);
    }
    fox(ctx, state, 468, 468, { scale: 1.42, nixFacesPlayer: true, mood: state.coffeeDrunk ? "alert" : "groggy" });
    light(ctx, "lift", "#9a98aa", [[480, 40, 520, "rgba(255,240,214,1)"]]);
    ctx.restore();
    return;
  }
  const open = ease((t - U.hallOpen) / 22) * (1 - ease((t - U.hallShut) / 22));
  const out = ease((t - U.hallOut) / 36);
  ctx.save();
  settleCamera(ctx, t, U.end, 548, 304, 1.05);
  cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
  const fx = lerp(678, HALL_START_X, out);
  const fy = lerp(318, 392, out);
  const inside = out < 0.38;
  const drawF = () => fox(ctx, state, fx, fy, {
    scale: lerp(0.84, 1, out),
    facing: -1,
    walking: out > 0 && out < 1,
    nixFacesPlayer: out <= 0,
  });
  drawElevator(ctx, HALL_LIFT.x, HALL_LIFT.y, HALL_LIFT.w, HALL_LIFT.h, open, "4", inside ? drawF : null);
  if (!inside) drawF();
  light(ctx, "hall", "#8a8aa4", [
    [280, 60, 320, "rgba(255,236,200,0.9)"],
    [680, 60, 340, "rgba(255,236,200,0.95)"],
    [480, 420, 400, "rgba(220,210,200,0.4)", 0.4],
  ]);
  ctx.restore();
}

function drawRideDown(ctx, state, t) {
  const R = RIDE;
  if (t < R.lift) {
    const open = ease((t - R.hallOpen) / 22) * (1 - ease((t - R.hallShut) / 24));
    const step = ease((t - R.hallIn) / 30);
    const from = rideFrom(state, 660);
    ctx.save();
    rideCamera(ctx, t, 540, 300, 1.04);
    cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
    const fx = lerp(from.x, 675, step);
    const fy = lerp(from.y, 322, step);
    const inside = fy <= HALL_LIFT.y + HALL_LIFT.h;
    const drawF = () => fox(ctx, state, fx, fy, {
      scale: lerp(1, 0.86, step),
      facing: step > 0 ? 1 : from.facing,
      walking: step > 0 && step < 1,
    });
    drawElevator(ctx, HALL_LIFT.x, HALL_LIFT.y, HALL_LIFT.w, HALL_LIFT.h, open, "4", inside ? drawF : null);
    if (!inside) drawF();
    light(ctx, "hall", "#8a8aa4", [
      [280, 60, 320, "rgba(255,236,200,0.9)"],
      [680, 60, 340, "rgba(255,236,200,0.95)"],
    ]);
    ctx.restore();
    return;
  }
  if (t < R.garage) {
    drawLift(ctx, state, LEAVE.lift + (t - R.lift));
    return;
  }
  const open = ease((t - R.garageOpen) / 22) * (1 - ease((t - R.garageShut) / 24));
  const out = ease((t - R.garageOut) / 28);
  ctx.save();
  settleCamera(ctx, t, R.end, 420, 312, 1.06);
  cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
  const fx = lerp(165, GARAGE_START_X, out);
  const fy = lerp(322, 392, out);
  const inside = fy <= GARAGE_LIFT.y + GARAGE_LIFT.h;
  const drawF = () => fox(ctx, state, fx, fy, { scale: lerp(0.86, 1, out), facing: -1, walking: out < 1 });
  drawElevator(ctx, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, open, "-1", inside ? drawF : null);
  drawCar(ctx, GARAGE_CAR.x, GARAGE_CAR.y, { scale: GARAGE_CAR.scale, t: state.t });
  if (!inside) drawF();
  garageLight(ctx);
  ctx.restore();
}

export function drawRide(ctx, state, t, dir) {
  if (dir === "up") {
    drawRideUp(ctx, state, t);
    film(ctx);
    return;
  }
  drawRideDown(ctx, state, t);
  film(ctx);
}

export function drawGaragePlay(ctx, state, layer, drawPlayer) {
  cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
  layer(ctx, state, "elevator", (c = ctx) => drawElevator(c, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, 0, "-1"));
  layer(ctx, state, "car", (c = ctx) => drawCar(c, GARAGE_CAR.x, GARAGE_CAR.y, { scale: GARAGE_CAR.scale, t: state.t }));
  drawPlayer();
  garageLight(ctx);
  film(ctx);
}

export function drawHallPlay(ctx, state, layer, drawPlayer) {
  cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
  layer(ctx, state, "elevator", (c = ctx) => drawElevator(c, HALL_LIFT.x, HALL_LIFT.y, HALL_LIFT.w, HALL_LIFT.h, 0, "4"));
  drawPlayer();
  light(ctx, "hall", "#8a8aa4", [
    [280, 60, 320, "rgba(255,236,200,0.9)"],
    [680, 60, 340, "rgba(255,236,200,0.95)"],
    [480, 420, 400, "rgba(220,210,200,0.4)", 0.4],
  ]);
  film(ctx);
}

export function drawCommuteShot(ctx, state, kind, t) {
  if (kind === "leave") drawLeave(ctx, state, t);
  else if (kind === "return") drawReturn(ctx, state, t);
  else if (kind === "up" || kind === "down") drawRide(ctx, state, t, kind);
  else drawDrive(ctx, state, t);
}
