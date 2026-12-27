import { clamp01, ease, lerp } from "./art.js?v=fox-miserable";

export const LAMP = { x: 560, y: 252 };
export const LAMP_X = 646;
export const REACH = { touch: 22, release: 38, end: 58 };

// Fox reaches out to the lamp's base and presses it.
export function reachPose(state) {
  const t = state.lampReach;
  const k = ease(t / REACH.touch) * (1 - ease((t - REACH.release) / (REACH.end - REACH.release)));
  const press = t >= REACH.touch && t < REACH.release ? Math.sin(((t - REACH.touch) / (REACH.release - REACH.touch)) * Math.PI) : 0;
  const lean = lerp(0.15, 0.18, k);
  const facing = state.facing || 1;
  // World point on the lamp, turned into Fox's leaning body space.
  const wx = (LAMP.x - facing * 12 - state.playerX) * facing;
  const wy = 278 + press * 3 - (state.playerY - 70);
  const c = Math.cos(-lean), s = Math.sin(-lean);
  const target = [wx * c - wy * s, wx * s + wy * c - 72];
  return { k, lean, target, head: lerp(0.12, 0.08, k) };
}

const W = 960, H = 540, PAD = 60;
const maps = {};
let blend = null;

function makeMap(paint) {
  const c = document.createElement("canvas");
  c.width = (W + PAD * 2) / 2;
  c.height = (H + PAD * 2) / 2;
  const g = c.getContext("2d");
  g.setTransform(0.5, 0, 0, 0.5, PAD / 2, PAD / 2);
  paint(g);
  return c;
}

function fill(g, style) {
  g.fillStyle = style;
  g.fillRect(-PAD, -PAD, W + PAD * 2, H + PAD * 2);
}

function radial(g, x, y, r, stops, sy = 1) {
  g.save();
  g.translate(x, y);
  g.scale(1, sy);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  g.fillStyle = gr;
  g.fillRect(-r, -r, r * 2, r * 2);
  g.restore();
}

function darkMap() {
  return (maps.dark ??= makeMap((g) => {
    fill(g, "#5c6488");
    // A little cool light from the window.
    radial(g, 284, 150, 300, [[0, "rgba(150, 162, 205, 0.85)"], [0.45, "rgba(130, 140, 185, 0.45)"], [1, "rgba(130, 140, 185, 0)"]]);
    radial(g, 300, 400, 260, [[0, "rgba(120, 130, 175, 0.35)"], [1, "rgba(120, 130, 175, 0)"]], 0.5);
  }));
}

function litMap() {
  return (maps.lit ??= makeMap((g) => {
    fill(g, "#6e6a84");
    radial(g, LAMP.x, LAMP.y + 20, 640, [
      [0, "rgba(255, 240, 210, 1)"],
      [0.14, "rgba(255, 226, 184, 1)"],
      [0.4, "rgba(232, 190, 156, 0.92)"],
      [0.75, "rgba(180, 146, 140, 0.55)"],
      [1, "rgba(150, 124, 134, 0)"],
    ], 0.85);
    // Light falling down onto the dresser and the floor.
    radial(g, LAMP.x, 400, 300, [[0, "rgba(255, 214, 160, 0.55)"], [1, "rgba(255, 214, 160, 0)"]], 0.45);
  }));
}

export function lampLevel(state) {
  const target = state.lampOn ? 1 : 0;
  if (state.lampOnAt == null) return target;
  const k = ease(clamp01((state.t - state.lampOnAt) / 14));
  return target ? k : 1 - k;
}

function ringingMap() {
  return (maps.ringing ??= makeMap((g) => {
    g.drawImage(darkMap(), -PAD, -PAD, W + PAD * 2, H + PAD * 2);
    // The alarm screen lights up the nightstand.
    radial(g, 395, 282, 90, [[0, "rgba(255, 236, 220, 1)"], [0.25, "rgba(240, 214, 206, 0.8)"], [0.5, "rgba(220, 190, 196, 0.3)"], [1, "rgba(200, 180, 190, 0)"]]);
  }));
}

let lifted = null;

// Keep highlighted silhouettes bright even while the room is dark.
function liftForGlow(map, nearby) {
  if (!lifted) {
    lifted = document.createElement("canvas");
    lifted.width = map.width;
    lifted.height = map.height;
  }
  const g = lifted.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(map, 0, 0);
  g.setTransform(0.5, 0, 0, 0.5, PAD / 2, PAD / 2);
  for (const n of Object.values(nearby)) {
    const a = 0.5 + 0.5 * n.k;
    g.save();
    g.translate(n.x, n.y);
    g.scale(1, (n.h + 50) / (n.w + 50));
    radial(g, 0, 0, n.w / 2 + 25, [[0, `rgba(255, 244, 220, ${a})`], [0.7, `rgba(255, 244, 220, ${a * 0.85})`], [1, "rgba(255, 244, 220, 0)"]]);
    g.restore();
  }
  return lifted;
}

export function drawMorningLight(ctx, state, ringing = false) {
  const k = lampLevel(state);
  let map = k <= 0 ? (ringing ? ringingMap() : darkMap()) : litMap();
  if (k > 0 && k < 1) {
    if (!blend) {
      blend = document.createElement("canvas");
      blend.width = map.width;
      blend.height = map.height;
    }
    const g = blend.getContext("2d");
    g.globalAlpha = 1;
    g.drawImage(darkMap(), 0, 0);
    g.globalAlpha = k;
    g.drawImage(litMap(), 0, 0);
    map = blend;
  }
  if (state.nearby) map = liftForGlow(map, state.nearby);
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.drawImage(map, -PAD, -PAD, W + PAD * 2, H + PAD * 2);
  if (k > 0) {
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = k;
    radial(ctx, LAMP.x, LAMP.y, 90, [[0, "rgba(255, 196, 110, 0.55)"], [0.3, "rgba(255, 180, 90, 0.22)"], [1, "rgba(255, 170, 80, 0)"]]);
  }
  ctx.restore();
}
