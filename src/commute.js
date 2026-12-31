import { BG_INK, INK, box, clamp01, curve, ease, fillInk, flat, grain, ink, lerp, line, noodle, oval, poly, rect, seeded, shadow, shape, softShade, weather, withInk } from "./art.js?v=live-check";
import { drawFox, OVERALL, OVERALL_DARK } from "./fox.js?v=elevator-press";
import { drawLotFolk, drawLotHandoff } from "./work.js?v=reception-hands-hidden";
import { FOX_CAR, drawCar, drawCarDoor, drawCarFront, drawCarRear } from "./car.js?v=elevator-press";
import { drawHome } from "./home.js?v=elevator-press";

const W = 960, H = 540;
const FONT = "Trebuchet MS, sans-serif";

export const LEAVE = {
  hall: 50,
  hallBtn: 196,
  hallPress: 200,
  hallPressOn: 214,
  hallOpen: 252,
  hallIn: 282,
  hallShut: 322,
  lift: 362,
  liftPress: 438,
  liftPressOn: 452,
  liftDown: 530,
  liftStop: 660,
  garage: 690,
  garageOpen: 705,
  garageOut: 735,
  carOpen: 840,
  carIn: 870,
  carShut: 910,
  end: 960,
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
  ...[10, 36, 64, 92, 120, 148, 176, 290, 308, 374, 392, 410, 498, 514, 750, 778, 806, 834].map((at) => [at, "footstep"]),
  [LEAVE.hallPressOn, "click"],
  [LEAVE.hallOpen, "elevator"],
  [LEAVE.hallShut, "door"],
  [LEAVE.liftPressOn, "click"],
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
// Where Fox stands after walking out of the garage elevator.
export const GARAGE_LIFT_X = 180;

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
  hallBtn: 34,
  hallPress: 38,
  hallPressOn: 52,
  hallOpen: 90,
  hallIn: 122,
  hallShut: 162,
  lift: 192,
  liftWalk: 204,
  liftPress: 268,
  liftPressOn: 282,
  liftBack: 316,
  liftMove: 360,
  liftStop: 490,
  garage: 520,
  garageOpen: 540,
  garageOut: 566,
  garageShut: 602,
  end: 646,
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
  [8, "footstep"],
  [24, "footstep"],
  [RIDE.hallPressOn, "click"],
  [RIDE.hallOpen, "elevator"],
  [RIDE.hallIn + 6, "footstep"],
  [RIDE.hallIn + 20, "footstep"],
  [RIDE.hallShut, "door"],
  [RIDE.liftWalk + 10, "footstep"],
  [RIDE.liftWalk + 28, "footstep"],
  [RIDE.liftWalk + 46, "footstep"],
  [RIDE.liftPressOn, "click"],
  [RIDE.liftBack + 12, "footstep"],
  [RIDE.liftBack + 28, "footstep"],
  [RIDE.liftMove, "motor"],
  [RIDE.liftStop, "elevator"],
  [RIDE.garageOpen, "door"],
  [RIDE.garageOut + 6, "footstep"],
  [RIDE.garageOut + 18, "footstep"],
  [RIDE.garageShut, "door"],
];

// Hall door opens first. Fox walks in only after the doorway is clear.
export const HOME_IN = { open: 6, enter: 36, inside: 70, shut: 108, end: 132 };
export const HOME_IN_SOUNDS = [
  [HOME_IN.open, "door"],
  [HOME_IN.enter + 4, "footstep"],
  [HOME_IN.enter + 18, "footstep"],
  [HOME_IN.inside + 6, "footstep"],
  [HOME_IN.inside + 20, "footstep"],
  [HOME_IN.shut, "door"],
];

// Garage to floor 4. Fox walks in, the cabin climbs, and he steps out in the hall.
export const UP = {
  walk: 6,
  callBtn: 30,
  callPress: 34,
  callPressOn: 48,
  call: 78,
  open: 86,
  enter: 118,
  shut: 158,
  lift: 188,
  liftWalk: 200,
  liftPress: 264,
  liftPressOn: 278,
  liftBack: 312,
  move: 356,
  stop: 486,
  hall: 516,
  hallOpen: 536,
  hallOut: 568,
  hallShut: 616,
  end: 660,
};

export const UP_SOUNDS = [
  [UP.walk + 4, "footstep"],
  [UP.walk + 18, "footstep"],
  [UP.callPressOn, "click"],
  [UP.call, "elevator"],
  [UP.enter + 6, "footstep"],
  [UP.enter + 20, "footstep"],
  [UP.shut, "door"],
  [UP.liftWalk + 10, "footstep"],
  [UP.liftWalk + 28, "footstep"],
  [UP.liftWalk + 46, "footstep"],
  [UP.liftPressOn, "click"],
  [UP.liftBack + 12, "footstep"],
  [UP.liftBack + 28, "footstep"],
  [UP.move, "motor"],
  [UP.stop, "elevator"],
  [UP.hallOpen, "door"],
  [UP.hallOut + 8, "footstep"],
  [UP.hallOut + 28, "footstep"],
  [UP.hallShut, "door"],
];

// After the interior reach, the outside door opens, Fox steps out, and the last frame matches the walkable scene.
export const EXIT = { open: 22, step: 30, shut: 72, end: 96 };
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
// Left hand reaches the handle. The cabin door stays shut; the view then cuts outside.
export const PULL = { reach: 14, hold: 24, end: 28 };

// Center screen sits on the receding dash, matching the approved sketch.
const SCREEN_QUAD = [[478, 156], [792, 160], [796, 358], [474, 354]];
const SCREEN_BUTTON = [[506, 292], [762, 296], [764, 344], [504, 340]];
export const ROUTE_BUTTON = { id: "route", name: "Arbeit", x: 498, y: 286, w: 274, h: 64 };
export const HOME_BUTTON = { id: "route", name: "Zuhause", x: 498, y: 286, w: 274, h: 64 };
export const START_BUTTON = { id: "start", name: "Fahrt starten", x: 498, y: 286, w: 274, h: 64 };
export const DOOR_HANDLE = { id: "exit", name: "Türgriff", x: 164, y: 328, w: 92, h: 80 };
// Raised cabin view: the knees and legs sit below the frame.
export const CABIN_CAM = { x: 486, y: 208, z: 1.24 };
// Softly glowing pull handle on the receding driver door.
const DOOR_BUTTON = [[196, 336], [228, 332], [230, 398], [198, 402]];

// Sketch v2: door and A-pillar recede, dash is a deep shelf, windscreen stays the far view.
const WINDSCREEN = [
  [192, 0], [960, 0], [960, 242], [930, 240], [880, 224], [800, 210], [720, 203],
  [640, 200], [560, 199], [480, 199], [400, 201], [360, 204], [318, 203],
  [306, 180], [282, 140], [257, 100], [231, 60], [218, 40], [205, 20], [192, 0],
];
const SIDE_GLASS = [
  [0, 10], [84, 0], [104, 20], [125, 40], [145, 60], [164, 80], [183, 100],
  [201, 120], [218, 140], [232, 160], [235, 180], [240, 228], [200, 240],
  [160, 252], [120, 265], [80, 278], [40, 291], [20, 299], [0, 307],
];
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

function pressPose(t, start) {
  const local = t - start;
  if (local < 0 || local > PRESS.end) return null;
  const k = ease(clamp01(local / PRESS.reach)) * (1 - ease(clamp01((local - PRESS.hold) / (PRESS.end - PRESS.hold))));
  const down = local >= PRESS.reach && local < PRESS.hold ? 1 : 0;
  return { k, down, on: local >= PRESS.reach };
}

function fox(ctx, state, x, y, extra = {}) {
  const { scale = 1, press = null, ...rest } = extra;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const buttonPress = press ? {
    k: press.k,
    down: press.down,
    target: [(press.button.x - x) / scale, (press.button.y - y) / scale],
  } : null;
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
      buttonPress,
      nixFacesPlayer: buttonPress ? false : (rest.nixFacesPlayer ?? false),
    }, null, () => {}),
  );
  ctx.restore();
}

// Step Fox out of the open door as one figure. Feet stay on the sill until
// he is standing on the ground, and the clip keeps the legs from hanging
// in the gap under the car.
function drawFoxSteppingOut(ctx, state, { x0, x1, sill, rise, walk, facing = 1, scale0 = 0.86 }) {
  const fy = lerp(sill, 392, rise);
  const fx = lerp(x0, x1, walk);
  ctx.save();
  if (rise < 1) {
    ctx.beginPath();
    ctx.rect(0, 0, W, lerp(sill, H, rise));
    ctx.clip();
  }
  fox(ctx, state, fx, fy, {
    scale: lerp(scale0, 1, rise),
    facing,
    walking: walk > 0.02 && walk < 1,
    headTilt: (1 - rise) * 0.16,
  });
  ctx.restore();
}

function exitStep(t) {
  const out = clamp01((t - EXIT.step) / (EXIT.shut + 16 - EXIT.step));
  return {
    out,
    rise: ease(out / 0.38),
    walk: ease((out - 0.36) / 0.64),
    stepping: t >= EXIT.step,
  };
}

function camera(ctx, x, y, z) {
  const hw = W / 2 / z, hh = H / 2 / z;
  const cx = Math.max(hw, Math.min(W - hw, x));
  const cy = Math.max(hh, Math.min(H - hh, y));
  ctx.translate(W / 2, H / 2);
  ctx.scale(z, z);
  ctx.translate(-cx, -cy);
}

export function cabinCamera() {
  const z = CABIN_CAM.z;
  const hw = W / 2 / z, hh = H / 2 / z;
  return {
    z,
    cx: Math.max(hw, Math.min(W - hw, CABIN_CAM.x)),
    cy: Math.max(hh, Math.min(H - hh, CABIN_CAM.y)),
  };
}

export function applyCabinCamera(ctx) {
  const cam = cabinCamera();
  camera(ctx, cam.cx, cam.cy, cam.z);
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

export function drawElevator(ctx, x, y, w, h, open, floorLabel, inside = null, called = false) {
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
    oval(ctx, x + w + 31, y + h * 0.42 + 17, 4, 4, called || open > 0 ? "#7fe0d0" : "#ffb85a", 0);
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
// Call buttons sit on the right jamb. Fox stands just left of them to press.
const HALL_CALL = { x: HALL_LIFT.x + HALL_LIFT.w + 31, y: HALL_LIFT.y + HALL_LIFT.h * 0.42 + 17, stand: 708 };
const GARAGE_CALL = { x: 90 + 150 + 31, y: 110 + 210 * 0.42 + 17, stand: 218 };
const LIFT_PANEL = { up: { x: 840, y: 170 }, down: { x: 840, y: 290 } };
const LIFT_STAND = { x: 748, y: 468, scale: 1.26 };
const LIFT_CENTER = { x: 468, y: 468, scale: 1.42 };

function drawHall(ctx, state, t) {
  const L = LEAVE;
  ctx.save();
  // Hold the hall. The cut comes when the lift scene starts.
  camera(ctx, 520, 300, 1.04);
  cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
  const open = ease((t - L.hallOpen) / 26) * (1 - ease((t - L.hallShut) / 28));
  const walk = clamp01((t - L.hall) / (L.hallBtn - L.hall));
  const press = pressPose(t, L.hallPress);
  const step = ease((t - L.hallIn) / 36);
  const atBtn = lerp(200, HALL_CALL.stand, walk);
  const fx = lerp(atBtn, 675, step);
  const fy = lerp(400, 322, step);
  const sc = lerp(1, 0.86, step);
  const inside = fy <= HALL_LIFT.y + HALL_LIFT.h;
  const facing = step > 0 ? -1 : 1;
  const drawF = () => fox(ctx, state, fx, fy, {
    scale: sc,
    facing,
    walking: (walk > 0 && walk < 1) || (step > 0 && step < 1),
    nixFacesPlayer: step >= 1,
    press: press && step <= 0 ? { ...press, button: HALL_CALL } : null,
  });
  const { x, y, w, h } = HALL_LIFT;
  drawElevator(ctx, x, y, w, h, open, "4", inside ? drawF : null, t >= L.hallPressOn);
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
    // Button panel on the right wall. The chosen floor lights after Fox presses it.
    shape(ctx, [[800, 150], [880, 120], [880, 330], [800, 320]], "#3c4248", 3);
    for (let i = 0; i < 6; i++) {
      const by = 170 + i * 24;
      oval(ctx, 840, by, 7, 8, "#6a7078", 1.5);
    }
  });
}

function drawLiftButtons(ctx, lit) {
  prop(() => {
    for (let i = 0; i < 6; i++) {
      const by = 170 + i * 24;
      oval(ctx, 840, by, 7, 8, i === lit ? "#7fe0d0" : "#6a7078", 1.5);
    }
  });
}

const FLOORS = ["4", "3", "2", "1", "EG", "-1"];

function cabinFox(t, spec) {
  const press = pressPose(t, spec.pressAt);
  if (t < spec.walkAt) {
    return { x: LIFT_CENTER.x, y: LIFT_CENTER.y, scale: LIFT_CENTER.scale, facing: 1, walking: false, front: true, press: null };
  }
  if (t < spec.pressAt) {
    const walk = clamp01((t - spec.walkAt) / (spec.pressAt - spec.walkAt));
    return {
      x: lerp(LIFT_CENTER.x, LIFT_STAND.x, walk),
      y: lerp(LIFT_CENTER.y, LIFT_STAND.y, walk),
      scale: lerp(LIFT_CENTER.scale, LIFT_STAND.scale, walk),
      facing: 1,
      walking: walk < 1,
      front: false,
      press: null,
    };
  }
  if (t < spec.backAt) {
    return {
      x: LIFT_STAND.x,
      y: LIFT_STAND.y,
      scale: LIFT_STAND.scale,
      facing: 1,
      walking: false,
      front: false,
      press: press ? { ...press, button: spec.button } : null,
    };
  }
  if (t < spec.moveAt) {
    const back = clamp01((t - spec.backAt) / (spec.moveAt - spec.backAt));
    return {
      x: lerp(LIFT_STAND.x, LIFT_CENTER.x, back),
      y: lerp(LIFT_STAND.y, LIFT_CENTER.y, back),
      scale: lerp(LIFT_STAND.scale, LIFT_CENTER.scale, back),
      facing: back < 1 ? -1 : 1,
      walking: back < 1,
      front: back >= 1,
      press: null,
    };
  }
  return { x: LIFT_CENTER.x, y: LIFT_CENTER.y, scale: LIFT_CENTER.scale, facing: 1, walking: false, front: true, press: null };
}

function drawLift(ctx, state, t, spec) {
  const k = clamp01((t - spec.moveAt) / (spec.stopAt - spec.moveAt));
  const moving = k > 0 && k < 1;
  const shake = moving ? Math.sin(t * 1.3) * 0.8 : 0;
  const jolt = t > spec.stopAt ? Math.sin(clamp01((t - spec.stopAt) / 12) * Math.PI) * 3 : 0;
  const pose = cabinFox(t, spec);
  ctx.save();
  ctx.translate(shake, spec.dir === "up" ? -jolt : jolt);
  // One lift shot: Fox and the floor display stay in frame.
  camera(ctx, 530, 286, 1.28);
  cached("lift", drawLiftBg, W, H, "rgba(240,236,230,0.2)")(ctx);
  drawLiftButtons(ctx, t >= spec.pressOn ? spec.lit : -1);
  const floors = spec.dir === "up" ? ["-1", "EG", "1", "2", "3", "4"] : FLOORS;
  const idx = Math.min(floors.length - 1, Math.floor(k * (floors.length - 1) + 0.0001));
  prop(() => {
    rr(ctx, 620, 96, 110, 64, 8, "#2e3238", 3);
    text(ctx, floors[idx], 690, 128, 28, "#ffb85a", "center");
    const bob = moving ? Math.sin(t / 6) * 2 : 0;
    if (spec.dir === "up") shape(ctx, [[704, 138 - bob], [722, 138 - bob], [713, 118 - bob]], moving || k >= 1 ? "#ffb85a" : "#6a5a44", 0);
    else shape(ctx, [[636, 118 + bob], [654, 118 + bob], [645, 136 + bob]], moving ? "#ffb85a" : "#6a5a44", 0);
  });
  if (moving) {
    const ly = spec.dir === "up" ? 620 - ((t * 8) % 700) : ((t * 9) % 700) - 80;
    ctx.fillStyle = vgrad(ctx, H - ly - 40, H - ly + 40, [[0, "rgba(255,240,210,0)"], [0.5, "rgba(255,240,210,0.12)"], [1, "rgba(255,240,210,0)"]]);
    ctx.fillRect(0, H - ly - 40, W, 80);
  }
  fox(ctx, state, pose.x, pose.y, {
    scale: pose.scale,
    facing: pose.facing,
    walking: pose.walking,
    nixFacesPlayer: pose.front,
    mood: state.coffeeDrunk ? "alert" : "groggy",
    press: pose.press,
  });
  light(ctx, "lift", "#9a98aa", [[480, 40, 520, "rgba(255,240,214,1)"]]);
  ctx.restore();
}

function downCabin() {
  return {
    walkAt: 12,
    pressAt: 76,
    pressOn: 90,
    backAt: 124,
    moveAt: 168,
    stopAt: 298,
    dir: "down",
    button: LIFT_PANEL.down,
    lit: 5,
  };
}

function upCabin() {
  return {
    walkAt: 12,
    pressAt: 76,
    pressOn: 90,
    backAt: 124,
    moveAt: 168,
    stopAt: 298,
    dir: "up",
    button: LIFT_PANEL.up,
    lit: 0,
  };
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

function fillCurve(ctx, build, fill, width = 2.2) {
  ctx.beginPath();
  build();
  ctx.closePath();
  fillInk(ctx, fill, width);
}

function drawDashboard(ctx) {
  prop(() => {
    // Footwells stay open and dark, so the seat still reads as sitting back from the dash.
    shape(ctx, [[236, 340], [548, 328], [518, H], [200, H]], "#2a2c30", 0);
    shape(ctx, [[708, 336], [960, 348], [960, H], [768, H]], "#282a2e", 0);
    softShade(ctx, () => poly(ctx, [[236, 340], [548, 328], [518, H], [200, H]]), 370, 340, 370, 530, 0.24);

    // Dash top is a deep receding shelf: far edge meets the glass, near lip comes toward the seat.
    fillCurve(ctx, () => {
      ctx.moveTo(312, 206);
      ctx.bezierCurveTo(330, 202, 360, 201, 430, 199);
      ctx.bezierCurveTo(520, 199, 640, 198, 760, 204);
      ctx.bezierCurveTo(860, 216, 910, 226, 940, 236);
      ctx.bezierCurveTo(952, 239, 960, 241, 960, 242);
      ctx.lineTo(960, 276);
      ctx.bezierCurveTo(920, 274, 860, 273, 800, 272);
      ctx.bezierCurveTo(680, 271, 540, 271, 420, 272);
      ctx.bezierCurveTo(360, 273, 334, 268, 318, 256);
      ctx.lineTo(312, 206);
    }, "#b7ae9f", 2.3);
    softShade(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(330, 210);
      ctx.bezierCurveTo(520, 199, 800, 210, 960, 242);
      ctx.lineTo(960, 276);
      ctx.bezierCurveTo(760, 272, 500, 272, 340, 268);
      ctx.closePath();
    }, 640, 199, 640, 276, 0.16);
    line(ctx, [[360, 214], [520, 206], [720, 210], [860, 224], [940, 238]], "rgba(70,62,52,0.22)", 1.2);
    line(ctx, [[390, 236], [448, 230]], "rgba(78,68,56,0.32)", 1.2);
    line(ctx, [[500, 222], [548, 218]], "rgba(78,68,56,0.26)", 1.1);
    line(ctx, [[780, 236], [828, 246]], "rgba(78,68,56,0.28)", 1.2);
    line(ctx, [[870, 250], [918, 262]], "rgba(78,68,56,0.24)", 1.1);
    for (const [x, y] of [[420, 238], [510, 224], [780, 240], [860, 254], [920, 268]]) oval(ctx, x, y, 1.6, 1.1, "rgba(90,78,64,0.28)", 0);

    // Front face drops from the near lip. The shelf is deeper than the face, so the dash still recedes.
    fillCurve(ctx, () => {
      ctx.moveTo(318, 256);
      ctx.bezierCurveTo(400, 272, 540, 271, 700, 272);
      ctx.bezierCurveTo(820, 273, 910, 276, 960, 278);
      ctx.lineTo(960, 338);
      ctx.bezierCurveTo(900, 332, 820, 328, 720, 326);
      ctx.bezierCurveTo(600, 324, 470, 326, 348, 334);
      ctx.lineTo(318, 256);
    }, "#968d80", 2.1);
    line(ctx, [[350, 274], [520, 272], [700, 273], [860, 276], [940, 280]], "rgba(62,54,46,0.28)", 1.4);

    // Passenger shelf is a recess: the back wall is farther, the lip is closer.
    shape(ctx, [[722, 276], [948, 292], [954, 332], [716, 326]], "#5c5854", 2);
    shape(ctx, [[738, 286], [936, 300], [938, 322], [734, 312]], "#3e3c3a", 0);
    shape(ctx, [[716, 320], [954, 330], [948, 344], [712, 336]], "#6a6560", 1.6);
    coffeeCup(ctx, 792, 326, 0.48, 0.03);
    paperBall(ctx, 838, 314, 7, "#d8d2c4");
    wrapper(ctx, 894, 318, 34, 12, "#c4a05a", 0.1);

    // Console goes back under the screen and widens as it comes toward the seat.
    shape(ctx, [[548, 324], [708, 326], [762, H], [522, H]], "#847c72", 2.3);
    shape(ctx, [[522, 372], [548, 328], [530, H], [506, H]], "#756e66", 0);
    shape(ctx, [[556, 328], [698, 330], [738, H], [540, H]], "#a79e90", 2);
    shape(ctx, [[698, 330], [708, 326], [762, H], [738, H]], "#7a736a", 0);
    line(ctx, [[590, 368], [618, 468], [642, H]], "rgba(78,68,56,0.28)", 1.3);
    line(ctx, [[660, 362], [698, 462], [724, H]], "rgba(78,68,56,0.22)", 1.2);
    line(ctx, [[596, 430], [690, 424]], "rgba(78,68,56,0.28)", 1.1);
    stain(ctx, 648, 486, 16, 5, "rgba(92,62,40,0.22)");
    softShade(ctx, () => poly(ctx, [[556, 328], [702, 330], [738, H], [540, H]]), 630, 332, 630, 530, 0.16);

    // Passenger seat edge is close on the right and falls away toward the dash.
    shape(ctx, [[812, 424], [960, 396], [960, H], [752, H], [776, 504]], "#6a6258", 2.2);
    shape(ctx, [[856, 454], [960, 432], [960, 506], [836, 520]], "#5c564e", 0);
    line(ctx, [[884, 474], [948, 454]], "rgba(40,34,28,0.28)", 1.3);

    // Thick A-pillar recedes from the roof down onto the dash corner.
    shape(ctx, [[84, 0], [192, 0], [205, 20], [218, 40], [231, 60], [244, 80], [257, 100], [269, 120], [282, 140], [294, 160], [306, 180], [318, 203], [324, 228], [318, 250], [292, 256], [258, 240], [240, 216], [235, 180], [232, 160], [218, 140], [201, 120], [183, 100], [164, 80], [145, 60], [125, 40], [104, 20], [84, 0]], "#55575b", 2.4);
    shape(ctx, [[104, 0], [176, 0], [196, 28], [220, 64], [246, 108], [252, 128], [214, 86], [156, 36]], "#63666a", 0);
    shape(ctx, [[168, 0], [192, 0], [205, 20], [231, 60], [257, 100], [282, 140], [306, 180], [318, 203], [322, 226], [302, 230], [268, 176], [214, 78], [176, 20]], "#4a4c50", 0);
    softShade(ctx, () => poly(ctx, [[84, 0], [192, 0], [324, 250], [240, 216]]), 120, 0, 300, 230, 0.2);

    // Rearview mirror hangs on the windscreen, right of center.
    shape(ctx, [[738, 0], [776, 0], [772, 16], [740, 16]], "#3a3c40", 1.8);
    shape(ctx, [[657, 22], [836, 20], [827, 68], [662, 70]], "#3e4044", 2.3);
    shape(ctx, [[670, 30], [824, 28], [818, 60], [674, 62]], "#6d7276", 0);
    line(ctx, [[692, 50], [768, 36]], "rgba(230,236,240,0.28)", 3);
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
  stain(ctx, 468, 242, 14, 3, "rgba(92,62,40,0.2)");
  stain(ctx, 860, 258, 12, 3, "rgba(92,62,40,0.18)");
}

function drawSideOutside(ctx, parkedAt) {
  // Side glass looks out and back: nearer wall on the left, smaller toward the A-pillar.
  if (parkedAt === "lot") {
    ctx.fillStyle = "#8d96aa";
    ctx.fillRect(0, 0, 280, 320);
    shape(ctx, [[0, 168], [250, 118], [250, 250], [0, 310]], "#7a808c", 0);
    shape(ctx, [[8, 150], [118, 122], [126, 248], [4, 272]], "#9aa2ae", 2);
    shape(ctx, [[140, 128], [230, 112], [234, 214], [142, 228]], "#5c6472", 2);
    ctx.fillStyle = "#6e7480";
    ctx.fillRect(0, 290, 280, 80);
    line(ctx, [[0, 304], [240, 236]], "#d8d2b8", 3);
  } else {
    ctx.fillStyle = "#9aa0a4";
    ctx.fillRect(0, 0, 280, 330);
    shape(ctx, [[0, 188], [250, 132], [250, 280], [0, 330]], "#7c8286", 0);
    shape(ctx, [[4, 92], [118, 64], [128, 246], [2, 272]], "#b0b4b6", 2.2);
    shape(ctx, [[28, 118], [102, 98], [108, 216], [24, 234]], "#7a8084", 1.8);
    shape(ctx, [[146, 84], [224, 68], [228, 200], [148, 214]], "#a4a8aa", 2);
    shape(ctx, [[164, 106], [210, 94], [212, 180], [166, 190]], "#747a7e", 1.6);
    ctx.fillStyle = "#6a7074";
    ctx.fillRect(0, 286, 280, 80);
    line(ctx, [[0, 308], [230, 236]], "#c9b46a", 3.2);
  }
}

function drawOpenDoorIcon(ctx, t, pull) {
  const pulse = 0.5 + 0.5 * Math.sin(t / 12);
  const drop = pull * 4;
  // Pull handle stands on the receding door card, with a small lamp above it.
  const hx = 212 - pull * 5;
  const hy = 366 + drop;
  ctx.save();
  ctx.shadowColor = `rgba(255, 214, 150, ${0.45 + 0.3 * pulse})`;
  ctx.shadowBlur = (16 + 8 * pulse) * (ctx.getTransform().a || 1);
  oval(ctx, hx - 2, hy - 28, 16, 12, "rgba(255, 220, 160, 0.22)", 0);
  ctx.restore();
  shape(ctx, [[hx - 10, hy - 40], [hx + 8, hy - 44], [hx + 12, hy - 30], [hx - 8, hy - 26]], "#5a564c", 1.8);
  shape(ctx, [[hx - 6, hy - 36], [hx + 6, hy - 38], [hx + 8, hy - 30], [hx - 4, hy - 28]], "#ffe2b0", 0);
  shape(ctx, [[hx - 4, hy - 24], [hx + 8, hy - 28], [hx + 14, hy + 18], [hx + 2, hy + 24]], pull ? "#8a8478" : "#6e685c", 2);
  shape(ctx, [[hx + 1, hy - 18], [hx + 7, hy - 20], [hx + 10, hy + 12], [hx + 4, hy + 14]], "#3a342c", 0);
  glow(ctx, hx - 2, hy - 30, 34, "255,214,150", 0.24 + 0.08 * pulse);
}

function drawDriverDoor(ctx, state) {
  const pull = state.carPressId === "exit" && state.carPress != null
    ? ease(clamp01((state.carPress - PULL.reach) / (PULL.hold - PULL.reach)))
    : 0;
  ctx.save();
  prop(() => {
    // Door card is close and tall on the left, then shortens as it runs back to the A-pillar.
    shape(ctx, [[0, 0], [84, 0], [145, 60], [201, 120], [235, 180], [248, 228], [276, 268], [304, 340], [328, H], [0, H]], "#54565a", 2.4);
    shape(ctx, SIDE_GLASS, "#8e969c", 2.4);
    ctx.save();
    clipPoly(ctx, SIDE_GLASS);
    drawSideOutside(ctx, state.parkedAt);
    ctx.fillStyle = "rgba(90, 104, 116, 0.12)";
    ctx.fillRect(0, 0, 260, 330);
    line(ctx, [[18, 42], [28, 278]], "rgba(236,242,246,0.28)", 7);
    ctx.restore();
    shape(ctx, SIDE_GLASS, "rgba(0,0,0,0)", 2.2);

    // Beltline rises toward the dash, so the door reads as going away from the seat.
    shape(ctx, [[0, 307], [80, 278], [160, 252], [220, 236], [244, 248], [168, 274], [0, 338]], "#6e7074", 2.2);
    shape(ctx, [[0, 332], [150, 274], [236, 246], [258, 268], [160, 304], [0, 366]], "#4e5054", 2);

    const panel = [[0, 358], [148, 296], [250, 262], [318, H], [0, H]];
    shape(ctx, panel, "#585a5e", 2.2);
    weather(ctx, () => poly(ctx, panel), 0, 270, 340, 270, 0.5);
    // Panel seams converge toward the A-pillar.
    line(ctx, [[0, 438], [214, 348]], "rgba(28,26,24,0.28)", 1.6);
    line(ctx, [[0, 504], [246, 400]], "rgba(28,26,24,0.22)", 1.4);
    line(ctx, [[42, 470], [78, 492]], "rgba(30,28,26,0.28)", 1.3);
    stain(ctx, 64, 488, 14, 5, "rgba(70,52,36,0.22)");

    // Armrest shelf follows the door back: longer and lower up front, smaller toward the handle.
    shape(ctx, [[8, 424], [118, 356], [184, 336], [206, 356], [148, 384], [16, 452]], "#6a6c70", 1.8);
    shape(ctx, [[4, 450], [128, 372], [198, 350], [214, 380], [18, 484]], "#4a4c50", 2);
    shape(ctx, [[16, 460], [136, 388], [184, 372], [176, 390], [18, 472]], "#3a3c40", 0);

    drawOpenDoorIcon(ctx, state.t, pull);

    // Door pocket, foreshortened with the panel.
    shape(ctx, [[8, 512], [112, 458], [164, 444], [186, 512], [8, 538]], "#4a4c50", 2);
    shape(ctx, [[20, 520], [118, 470], [154, 460], [148, 478], [18, 530]], "#3a3c40", 0);
  });
  ctx.restore();
}

function drawLap(ctx, t) {
  const b = Math.sin(t / 44) * 1.2;
  // Knees sit in the near foreground. The thighs run back toward the dash, as in the sketch.
  shadow(ctx, 330, 510, 78, 16, 0.14);
  shadow(ctx, 520, 510, 70, 16, 0.14);
  fillCurve(ctx, () => {
    ctx.moveTo(214, H);
    ctx.bezierCurveTo(208, 486, 240, 414 + b, 304, 378 + b);
    ctx.bezierCurveTo(352, 354 + b, 408, 396, 424, 462);
    ctx.lineTo(434, H);
    ctx.closePath();
  }, "#6e655c", 2.2);
  fillCurve(ctx, () => {
    ctx.moveTo(430, H);
    ctx.bezierCurveTo(438, 472, 472, 388, 526, 366 + b);
    ctx.bezierCurveTo(574, 348 + b, 612, 404, 618, 470);
    ctx.lineTo(628, H);
    ctx.closePath();
  }, "#6a6158", 2.2);
  shape(ctx, [[404, 476], [448, 456], [472, 484], [458, H], [396, H]], "#5c564e", 0);
  line(ctx, [[292, 444], [268, H]], "rgba(40,34,28,0.26)", 1.4);
  line(ctx, [[548, 436], [574, H]], "rgba(40,34,28,0.26)", 1.4);
}

function drawPaw(ctx, x, y, flip = 1) {
  oval(ctx, x, y, 18, 13, "#4a3a32", 2.2, flip * 0.12);
  oval(ctx, x - 11 * flip, y - 5, 6, 4.5, "#4a3a32", 1.8);
  oval(ctx, x + 2 * flip, y + 2, 5, 3.2, "#6a5348", 0);
  oval(ctx, x - 6 * flip, y + 3, 3.2, 2.2, "#6a5348", 0);
  oval(ctx, x + 8 * flip, y + 1, 3, 2.1, "#6a5348", 0);
}

function drawRightPaw(ctx, t, press = null, button = null) {
  const b = Math.sin(t / 40) * 1.5;
  // Rest on the right knee.
  const rx = 524;
  const ry = 388 + b;
  if (press == null || !button) {
    withInk(INK, 1, () => {
      noodle(ctx, [600, 610], [572, 500 + b], [rx + 6, ry + 10], OVERALL, 30, 3);
      noodle(ctx, [rx + 16, ry + 12], [rx + 10, ry + 10], [rx + 6, ry + 10], OVERALL_DARK, 32, 0);
      drawPaw(ctx, rx, ry, 1);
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
  const ex = lerp(590, hx + 16, k);
  const ey = lerp(560, hy + 36, k);
  withInk(INK, 1, () => {
    noodle(ctx, [600, 610], [ex, ey], [hx + 8, hy + 12], OVERALL, 26, 3);
    noodle(ctx, [hx + 18, hy + 16], [hx + 12, hy + 14], [hx + 8, hy + 12], OVERALL_DARK, 28, 0);
    drawPaw(ctx, hx, hy, 1);
  });
}

function drawLeftPaw(ctx, t, pull = null) {
  const b = Math.sin(t / 42) * 1.4;
  // Rest on the left knee.
  const hx0 = 314;
  const hy0 = 396 + b;
  if (pull == null) {
    withInk(INK, 1, () => {
      noodle(ctx, [262, 610], [282, 508 + b], [hx0, hy0 + 10], OVERALL, 30, 3);
      noodle(ctx, [hx0 - 10, hy0 + 12], [hx0 - 4, hy0 + 10], [hx0, hy0 + 10], OVERALL_DARK, 32, 0);
      drawPaw(ctx, hx0, hy0, -1);
    });
    return;
  }
  const tx = (DOOR_BUTTON[0][0] + DOOR_BUTTON[2][0]) / 2;
  const ty = (DOOR_BUTTON[0][1] + DOOR_BUTTON[2][1]) / 2;
  const reach = ease(pull / PULL.reach);
  const tug = pull >= PULL.reach ? ease(clamp01((pull - PULL.reach) / (PULL.hold - PULL.reach))) : 0;
  const hx = lerp(hx0, tx - tug * 6, reach);
  const hy = lerp(hy0, ty + tug * 5, reach);
  const ex = lerp(268, hx - 8, reach);
  const ey = lerp(560, hy + 34, reach);
  withInk(INK, 1, () => {
    noodle(ctx, [256, 610], [ex, ey], [hx - 6, hy + 12], OVERALL, 26, 3);
    noodle(ctx, [hx - 16, hy + 14], [hx - 10, hy + 12], [hx - 6, hy + 12], OVERALL_DARK, 28, 0);
    drawPaw(ctx, hx, hy, -1);
  });
}

function drawMap(ctx, x, y, w, h, chosen, t) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.clip();
  ctx.fillStyle = "#26303c";
  ctx.fillRect(x, y, w, h);
  const gx = w / 7, gy = h / 4;
  for (let i = 0; i < 8; i++) line(ctx, [[x + i * gx, y], [x + i * gx - w * 0.12, y + h]], "#34404e", Math.max(4, h * 0.06));
  for (let j = 0; j < 4; j++) line(ctx, [[x, y + gy * (0.35 + j)], [x + w, y + gy * (0.55 + j)]], "#34404e", Math.max(4, h * 0.06));
  const route = [
    [x + w * 0.14, y + h * 0.78],
    [x + w * 0.34, y + h * 0.64],
    [x + w * 0.42, y + h * 0.38],
    [x + w * 0.68, y + h * 0.32],
    [x + w * 0.86, y + h * 0.2],
  ];
  if (chosen) {
    line(ctx, route, "#7fe0d0", Math.max(6, h * 0.08));
  } else {
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -t / 3;
    line(ctx, route, "rgba(127,224,208,0.45)", Math.max(4, h * 0.05));
    ctx.setLineDash([]);
  }
  oval(ctx, route[0][0], route[0][1], 7, 7, "#e8f4ff", 0);
  oval(ctx, route[0][0], route[0][1], 3.5, 3.5, "#3a8ad8", 0);
  const [ex, ey] = route[route.length - 1];
  oval(ctx, ex, ey, 8, 8, "#ffb85a", 0);
  oval(ctx, ex, ey, 3, 3, "#26303c", 0);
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
  const ix = mid[0] - 78, iy = mid[1] + pressed * 2;
  ctx.save();
  ctx.translate(ix, iy);
  ctx.scale(1.05, 1.05);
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
  text(ctx, label, mid[0] + 16, iy + 1, 22, "#16302e", "center");
}

export function drawCenterScreen(ctx, state, layer = null) {
  const chosen = Boolean(state.routeChosen);
  const home = state.carDest === "home";
  const pressed = state.carPress != null && state.carPress >= PRESS.reach && state.carPress < PRESS.hold ? 1 : 0;
  const q = SCREEN_QUAD;
  const bezel = [
    [q[0][0] - 12, q[0][1] - 12],
    [q[1][0] + 12, q[1][1] - 12],
    [q[2][0] + 12, q[2][1] + 12],
    [q[3][0] - 12, q[3][1] + 12],
  ];
  prop(() => {
    shape(ctx, [[bezel[0][0] - 4, bezel[0][1] + 4], bezel[0], bezel[3], [bezel[3][0] - 6, bezel[3][1] - 2]], "#14161a", 1.8);
    shape(ctx, bezel, "#1e2024", 2.6);
  });
  ctx.save();
  ctx.shadowColor = "transparent";
  shape(ctx, q, "#18202a", 0);
  const title = quadPoint(q, 0.08, 0.12);
  const clock = quadPoint(q, 0.92, 0.12);
  text(ctx, "Navigation", title[0], title[1], 18, "#cfe0e8");
  text(ctx, "6:52", clock[0], clock[1], 16, "#8aa0b0", "right");
  const map = [
    quadPoint(q, 0.08, 0.22),
    quadPoint(q, 0.92, 0.22),
    quadPoint(q, 0.92, 0.58),
    quadPoint(q, 0.08, 0.58),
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
  const prompt = quadPoint(q, 0.08, 0.66);
  if (chosen) {
    text(ctx, home ? "Ziel: Zuhause · 16 Min." : "Ziel: Arbeit · 18 Min.", prompt[0], prompt[1], 15, "#7fe0d0");
  } else {
    text(ctx, home ? "Wohin soll es gehen?" : "Vorschlag für deine Route", prompt[0], prompt[1], 14, "#a8b8c4");
  }
  ctx.restore();
  const b = carButton(state);
  const icon = chosen ? "go" : home ? "home" : "work";
  const draw = (c = ctx) => drawPerspectiveButton(c, SCREEN_BUTTON, b.name, icon, state.t, pressed);
  if (layer) layer(ctx, state, b.id, draw);
  else draw();
}

export function drawCarInterior(ctx, state, layer = null) {
  ctx.fillStyle = "#3a3c40";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  applyCabinCamera(ctx);
  ctx.fillStyle = "#c5ced2";
  ctx.fillRect(0, 0, W, 250);
  ctx.save();
  clipPoly(ctx, WINDSCREEN);
  if (state.parkedAt === "lot") cached("windscreen-lot-v2", drawLotWindscreen, W, 280, "rgba(220,224,232,0.12)")(ctx);
  else cached("windscreen-v2", drawWindscreenView, W, 280, "rgba(220,224,232,0.12)")(ctx);
  ctx.restore();
  const drawDoor = (c = ctx) => drawDriverDoor(c, state);
  if (layer) layer(ctx, state, "exit", drawDoor);
  else drawDoor();
  cached("cabin-v16", drawDashboard)(ctx);
  ctx.save();
  clipPoly(ctx, WINDSCREEN);
  for (const [x, y, rx, ry] of [[520, 140, 36, 7], [800, 132, 32, 6], [610, 58, 14, 6]]) oval(ctx, x, y, rx, ry, "rgba(200,190,170,0.1)", 0);
  ctx.restore();
  light(ctx, "interior-v6", "#c5ced2", [
    [700, 64, 400, "rgba(230,236,240,0.42)"],
    [210, 348, 96, "rgba(255,214,150,0.55)"],
  ]);
  drawCenterScreen(ctx, state, layer);
  // Resting paws sit on the lap. The raised view drops the legs, so paws only appear while reaching.
  const exiting = state.carPressId === "exit";
  if (exiting && state.carPress != null) drawLeftPaw(ctx, state.t, state.carPress);
  if (!exiting && state.carPress != null) drawRightPaw(ctx, state.t, state.carPress, carButton(state));
  ctx.restore();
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
    // Inside the garage, the car drives toward the exit.
    const k = ease(clamp01((t - 20) / (D.ramp - 20)));
    const C = GARAGE_CAR;
    ctx.save();
    cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
    drawElevator(ctx, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, 0, "-1");
    const cx = lerp(C.x, 980, k);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 168, W, H - 168);
    ctx.clip();
    drawCar(ctx, cx, C.y, {
      scale: C.scale,
      facing: 1,
      driver: true,
      lights: true,
      spin: (cx - C.x) / 30,
      t: state.t,
    });
    ctx.restore();
    garageLight(ctx);
    ctx.restore();
    return;
  }
  const k = clamp01((t - D.ramp) / (D.traffic - D.ramp));
  ctx.save();
  // Reverse of the home arrival: out of the doorway facing the player, then turn onto the road.
  const emerge = ease(clamp01(k / 0.32));
  const roll = ease(clamp01((k - 0.32) / 0.12));
  const turn = ease(clamp01((k - 0.50) / 0.16));
  const away = ease(clamp01((k - 0.68) / 0.32));
  let cx, cy, sc;
  if (k < 0.32) {
    cx = 280;
    cy = lerp(308, 398, emerge);
    sc = lerp(0.4, 0.84, emerge);
  } else if (k < 0.50) {
    cx = 280;
    cy = lerp(398, 430, roll);
    sc = lerp(0.84, 0.92, roll);
  } else if (k < 0.68) {
    cx = 280;
    cy = 430;
    sc = 0.92;
  } else {
    cx = lerp(280, 1040, away);
    cy = lerp(430, 448, away);
    sc = lerp(0.92, 1, away);
  }
  camera(ctx, 460, 310, 1);
  cached("ramp", drawRampBg, W, H, "rgba(220,220,236,0.15)")(ctx);
  ctx.save();
  // Keep the emerging car on the ramp and inside the doorway until it is on the street.
  if (k < 0.50 || cy < 372) {
    ctx.beginPath();
    ctx.rect(118, 200, 324, 130);
    ctx.rect(0, 330, W, 210);
    ctx.clip();
  }
  if (turn <= 0) {
    drawCarFront(ctx, cx, cy, sc, FOX_CAR, { driver: true, lights: true, t: state.t });
  } else if (turn < 0.45) {
    const squash = lerp(1, 0.78, turn / 0.45);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(squash, 1);
    ctx.translate(-cx, -cy);
    drawCarFront(ctx, cx, cy, sc, FOX_CAR, { driver: true, lights: true, t: state.t });
    ctx.restore();
  } else if (turn < 1) {
    const grow = lerp(0.78, 1, (turn - 0.45) / 0.55);
    drawCar(ctx, cx, cy, { scale: sc, facing: grow, driver: true, lights: true, spin: 0, t: state.t });
  } else {
    drawCar(ctx, cx, cy, { scale: sc, facing: 1, driver: true, lights: true, spin: cx / 28, t: state.t });
  }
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
  if (!carOpts.hideFolk) drawLotHandoff(ctx, state);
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
  const door = ease(t / EXIT.open) * (1 - ease((t - EXIT.shut) / 20));
  const step = exitStep(t);
  const inside = !step.stepping;
  const plain = (c, s, id, fn) => fn(c);
  // Once Fox is stepping out, draw the door with the car so it stays behind him.
  drawLotScene(ctx, { ...state, nearby: null }, plain, {
    door,
    driver: inside,
    lights: false,
    deferDoor: inside,
  }, () => {
    if (inside) return;
    drawFoxSteppingOut(ctx, state, {
      x0: LOT_CAR.x + 8,
      x1: LOT_START_X,
      sill: LOT_CAR.y - 34 * LOT_CAR.scale,
      rise: step.rise,
      walk: step.walk,
      facing: 1,
    });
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
  else if (t < L.garage) drawLift(ctx, state, t - L.lift, downCabin());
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
  "shot-hall": ["leave", LEAVE.hallPressOn + 4],
  "shot-lift": ["leave", LEAVE.liftPressOn + 4],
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
  const rise = ease(out / 0.38);
  const walk = ease((out - 0.36) / 0.64);
  const inside = t < RETURN.stepOut;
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
  if (parked) drawCarDoor(ctx, C.x, C.y, { scale: C.scale, door });
  if (!inside) {
    drawFoxSteppingOut(ctx, state, {
      x0: C.x + 8,
      x1: GARAGE_START_X,
      sill: C.y - 34 * C.scale,
      rise,
      walk,
      facing: 1,
    });
  }
  garageLight(ctx);
  ctx.restore();
}

export function drawGarageExit(ctx, state, t) {
  const C = GARAGE_CAR;
  const door = ease(t / EXIT.open) * (1 - ease((t - EXIT.shut) / 20));
  const step = exitStep(t);
  const inside = !step.stepping;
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
  // Door behind Fox while he steps out, so the open panel cannot cut off an arm.
  drawCarDoor(ctx, C.x, C.y, { scale: C.scale, door });
  if (!inside) {
    drawFoxSteppingOut(ctx, state, {
      x0: C.x + 8,
      x1: GARAGE_START_X,
      sill: C.y - 34 * C.scale,
      rise: step.rise,
      walk: step.walk,
      facing: -1,
    });
  }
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
    const toBtn = clamp01((t - U.walk) / (U.callBtn - U.walk));
    const press = pressPose(t, U.callPress);
    ctx.save();
    rideCamera(ctx, t, 400, 312, 1.08);
    cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
    drawCar(ctx, GARAGE_CAR.x, GARAGE_CAR.y, { scale: GARAGE_CAR.scale, t: state.t });
    const approach = lerp(from.x, GARAGE_CALL.stand, toBtn);
    const fx = lerp(approach, 165, step);
    const fy = lerp(from.y, 318, step);
    const inside = step > 0.42;
    const walking = (toBtn > 0 && toBtn < 1) || (step > 0 && step < 1);
    const facing = step > 0 ? -1 : toBtn < 1 ? (GARAGE_CALL.stand >= from.x ? 1 : -1) : 1;
    const drawF = () => fox(ctx, state, fx, fy, {
      scale: lerp(1, 0.84, step),
      facing,
      walking,
      nixFacesPlayer: step >= 1,
      press: press && step <= 0 ? { ...press, button: GARAGE_CALL } : null,
    });
    drawElevator(ctx, GARAGE_LIFT.x, GARAGE_LIFT.y, GARAGE_LIFT.w, GARAGE_LIFT.h, open, "-1", inside ? drawF : null, t >= U.callPressOn);
    if (!inside) drawF();
    garageLight(ctx);
    ctx.restore();
    return;
  }
  if (t < U.hall) {
    drawLift(ctx, state, t - U.lift, upCabin());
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
    const toBtn = clamp01(t / R.hallBtn);
    const press = pressPose(t, R.hallPress);
    ctx.save();
    rideCamera(ctx, t, 540, 300, 1.04);
    cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
    const approach = lerp(from.x, HALL_CALL.stand, toBtn);
    const fx = lerp(approach, 675, step);
    const fy = lerp(from.y, 322, step);
    const inside = fy <= HALL_LIFT.y + HALL_LIFT.h;
    const walking = (toBtn > 0 && toBtn < 1) || (step > 0 && step < 1);
    const facing = step > 0 ? -1 : toBtn < 1 ? (HALL_CALL.stand >= from.x ? 1 : -1) : 1;
    const drawF = () => fox(ctx, state, fx, fy, {
      scale: lerp(1, 0.86, step),
      facing,
      walking,
      press: press && step <= 0 ? { ...press, button: HALL_CALL } : null,
    });
    drawElevator(ctx, HALL_LIFT.x, HALL_LIFT.y, HALL_LIFT.w, HALL_LIFT.h, open, "4", inside ? drawF : null, t >= R.hallPressOn);
    if (!inside) drawF();
    light(ctx, "hall", "#8a8aa4", [
      [280, 60, 320, "rgba(255,236,200,0.9)"],
      [680, 60, 340, "rgba(255,236,200,0.95)"],
    ]);
    ctx.restore();
    return;
  }
  if (t < R.garage) {
    drawLift(ctx, state, t - R.lift, downCabin());
    return;
  }
  const open = ease((t - R.garageOpen) / 22) * (1 - ease((t - R.garageShut) / 24));
  // Constant pace, about a normal walk, and only while he is actually stepping out.
  const out = clamp01((t - R.garageOut) / 28);
  ctx.save();
  settleCamera(ctx, t, R.end, 420, 312, 1.06);
  cached("garage", drawGarageBg, W, H, "rgba(230,232,236,0.2)")(ctx);
  const fx = lerp(165, GARAGE_LIFT_X, out);
  const fy = lerp(312, 392, out);
  const inside = fy <= GARAGE_LIFT.y + GARAGE_LIFT.h;
  const drawF = () => fox(ctx, state, fx, fy, {
    scale: lerp(0.86, 1, out),
    facing: 1,
    walking: out > 0 && out < 1,
  });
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

function doorFrom(state) {
  const anim = state.doorAnim;
  return {
    x: Number.isFinite(anim?.fromX) ? anim.fromX : HALL_DOOR_X,
    y: Number.isFinite(anim?.fromY) ? anim.fromY : 392,
  };
}

// Fox's hall door is painted shut in the cached background. Redraw it when it opens.
function drawHallDoor(ctx, open) {
  if (open <= 0.01) return;
  const x = 330, y = 120, w = 92, h = 210;
  prop(() => {
    rect(ctx, x, y, w, h, "#2c2824", 0);
    rect(ctx, x + 6, y + 8, w - 12, h - 16, "#cbb892", 0);
    shape(ctx, [[x + 6, y + h - 36], [x + w - 6, y + h - 36], [x + w - 6, y + h - 8], [x + 6, y + h - 8]], "#a89070", 0);
    const swing = open * 58;
    const leaf = () => poly(ctx, [
      [x, y],
      [x + w - swing, y + 10 * open],
      [x + w - swing, y + h - 2],
      [x, y + h],
    ]);
    flat(ctx, leaf, "#c4bbaa", 3, () => {
      weather(ctx, leaf, x, y, w, h, 0.7);
    });
    if (open < 0.92) {
      const hx = x + w - swing - 16;
      rr(ctx, hx, y + 90, 10, 24, 3, "#3c4248", 2);
    }
  });
}

export function drawHallEnter(ctx, state, t, drawItem) {
  const D = HOME_IN;
  if (t < D.inside) {
    const open = ease((t - D.open) / 20);
    const step = ease(clamp01((t - D.enter) / 28));
    const from = doorFrom(state);
    cached("hall", drawHallBg, W, H, "rgba(240,236,230,0.25)")(ctx);
    drawElevator(ctx, HALL_LIFT.x, HALL_LIFT.y, HALL_LIFT.w, HALL_LIFT.h, 0, "4");
    drawHallDoor(ctx, open);
    const fx = lerp(from.x, 368, step);
    const fy = lerp(from.y, 334, step);
    const drawF = () => fox(ctx, state, fx, fy, {
      scale: lerp(1, 0.9, step),
      facing: -1,
      walking: step > 0 && step < 1,
    });
    if (step > 0.55) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(330, 120, 92, 214);
      ctx.clip();
      drawF();
      ctx.restore();
    } else {
      drawF();
    }
    light(ctx, "hall", "#8a8aa4", [
      [280, 60, 320, "rgba(255,236,200,0.9)"],
      [680, 60, 340, "rgba(255,236,200,0.95)"],
      [480, 420, 400, "rgba(220,210,200,0.4)", 0.4],
    ]);
    film(ctx);
    return;
  }
  const shut = ease((t - D.shut) / 18);
  const open = 1 - shut;
  const walk = ease(clamp01((t - D.inside) / 28));
  const fx = lerp(756, 700, walk);
  const homeState = {
    ...state,
    scene: "home",
    nearby: null,
    hover: null,
    wake: null,
    exitOpen: open < 0.02 ? false : open,
    playerX: fx,
    playerY: 392,
    facing: -1,
    walking: walk < 1,
  };
  const plain = (c, s, id, fn) => fn(c);
  drawHome(ctx, W, H, homeState, plain, () => {
    fox(ctx, homeState, fx, 392, { facing: -1, walking: walk < 1 });
  }, drawItem || (() => {}));
}

export function drawCommuteShot(ctx, state, kind, t) {
  if (kind === "leave") drawLeave(ctx, state, t);
  else if (kind === "return") drawReturn(ctx, state, t);
  else if (kind === "up" || kind === "down") drawRide(ctx, state, t, kind);
  else drawDrive(ctx, state, t);
}
