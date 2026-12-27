export const INK = "#1c1714";
export const BG_INK = "#3a322c";

export function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function ease(v) {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export const LINE = 0.62;
let inkColor = INK;
let inkScale = 1;

export function withInk(color, scale, fn) {
  const prev = [inkColor, inkScale];
  inkColor = color;
  inkScale = scale;
  try {
    fn();
  } finally {
    [inkColor, inkScale] = prev;
  }
}

export function ink(ctx, width = 3) {
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = width * inkScale * LINE;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

export function fillInk(ctx, fill, width = 3) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (width) ink(ctx, width);
}

export function poly(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

export function shape(ctx, pts, fill, width = 3) {
  poly(ctx, pts);
  fillInk(ctx, fill, width);
}

export function rect(ctx, x, y, w, h, fill, width = 3) {
  shape(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, width);
}

export function oval(ctx, x, y, rx, ry, fill, width = 3, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  fillInk(ctx, fill, width);
}

export function line(ctx, pts, color = null, width = 2.5) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color || inkColor;
  ctx.lineWidth = (color ? width : width * inkScale) * LINE;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

export function curve(ctx, a, c, b, color = null, width = 2.5) {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]);
  ctx.strokeStyle = color || inkColor;
  ctx.lineWidth = (color ? width : width * inkScale) * LINE;
  ctx.lineCap = "round";
  ctx.stroke();
}

// A thin, noodle-like limb.
export function noodle(ctx, a, c, b, color, width = 5, outline = 2.4) {
  ctx.lineCap = "round";
  for (const [c2, w2] of [[INK, width + outline * 2 * LINE], [color, width]]) {
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]);
    ctx.strokeStyle = c2;
    ctx.lineWidth = w2;
    ctx.stroke();
  }
}

export function flat(ctx, path, base, width = 3, inside = null) {
  path();
  ctx.fillStyle = base;
  ctx.fill();
  if (inside) {
    ctx.save();
    ctx.shadowColor = "transparent";
    path();
    ctx.clip();
    inside();
    ctx.restore();
  }
  if (width) {
    path();
    ink(ctx, width);
  }
}

export function shadow(ctx, x, y, rx, ry, alpha = 0.18) {
  ctx.save();
  ctx.shadowColor = "transparent";
  ctx.translate(x, y);
  ctx.scale(rx * 1.15, ry * 1.4);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(40, 30, 22, ${alpha * 1.5})`);
  g.addColorStop(0.6, `rgba(40, 30, 22, ${alpha})`);
  g.addColorStop(1, "rgba(40, 30, 22, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Soft shading clipped to the current path's bounds.
export function softShade(ctx, path, x0, y0, x1, y1, alpha = 0.16) {
  ctx.save();
  ctx.shadowColor = "transparent";
  path();
  ctx.clip();
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, "rgba(40, 28, 20, 0)");
  g.addColorStop(1, `rgba(40, 28, 20, ${alpha})`);
  ctx.fillStyle = g;
  ctx.fillRect(Math.min(x0, x1) - 200, Math.min(y0, y1) - 200, Math.abs(x1 - x0) + 400, Math.abs(y1 - y0) + 400);
  ctx.restore();
}

let grainTile = null;
let mottleTile = null;

function makeTile(size, fn) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  fn(c.getContext("2d"), size);
  return c;
}

const patterns = new WeakMap();
function pattern(ctx, tile) {
  let m = patterns.get(ctx);
  if (!m) patterns.set(ctx, (m = new Map()));
  if (!m.has(tile)) m.set(tile, ctx.createPattern(tile, "repeat"));
  return m.get(tile);
}

export function grain(ctx) {
  if (!grainTile) {
    grainTile = makeTile(256, (g, n) => {
      const img = g.createImageData(n, n);
      const rnd = seeded(77);
      for (let i = 0; i < n * n; i++) {
        const v = rnd();
        const c = v > 0.5 ? 255 : 0;
        img.data[i * 4] = c;
        img.data[i * 4 + 1] = c;
        img.data[i * 4 + 2] = c;
        img.data[i * 4 + 3] = Math.floor(Math.abs(v - 0.5) * 2 * 255);
      }
      g.putImageData(img, 0, 0);
    });
  }
  return pattern(ctx, grainTile);
}

export function mottle(ctx) {
  if (!mottleTile) {
    mottleTile = makeTile(512, (g, n) => {
      const rnd = seeded(1234);
      for (let i = 0; i < 160; i++) {
        const x = rnd() * n, y = rnd() * n, r = 8 + rnd() * 60;
        const dark = rnd() > 0.4;
        for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) {
          const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
          gr.addColorStop(0, dark ? "rgba(90,70,50,0.06)" : "rgba(255,255,255,0.07)");
          gr.addColorStop(1, dark ? "rgba(90,70,50,0)" : "rgba(255,255,255,0)");
          g.fillStyle = gr;
          g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
        }
      }
      for (let i = 0; i < 90; i++) {
        const x = rnd() * n, y = rnd() * n, len = 4 + rnd() * 18, a = rnd() * Math.PI;
        g.strokeStyle = "rgba(80,60,40,0.08)";
        g.lineWidth = 0.8;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
        g.stroke();
      }
    });
  }
  return pattern(ctx, mottleTile);
}

export function weather(ctx, path, x, y, w, h, amount = 1) {
  ctx.save();
  ctx.shadowColor = "transparent";
  path();
  ctx.clip();
  ctx.globalAlpha = amount;
  ctx.fillStyle = mottle(ctx);
  ctx.fillRect(x, y, w, h);
  ctx.globalAlpha = 0.05 * amount;
  ctx.scale(0.5, 0.5);
  ctx.fillStyle = grain(ctx);
  ctx.fillRect(x * 2, y * 2, w * 2, h * 2);
  ctx.restore();
}

export function box(ctx, x, y, w, h, dx, dy, colors, width = 3) {
  const [front, top, side] = colors;
  shape(ctx, [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], top, width);
  const sx = dx < 0 ? x : x + w;
  shape(ctx, [[sx, y], [sx + dx, y + dy], [sx + dx, y + h + dy], [sx, y + h]], side, width);
  const face = () => poly(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  face();
  ctx.fillStyle = front;
  ctx.fill();
  softShade(ctx, face, x, y, x + w, y + h, 0.14);
  weather(ctx, face, x, y, w, h, 0.8);
  if (width) {
    face();
    ink(ctx, width);
  }
}

export function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function woodGrain(ctx, path, x, y, w, h, seed = 1, color = "rgba(90,60,35,0.16)") {
  ctx.save();
  ctx.shadowColor = "transparent";
  path();
  ctx.clip();
  const rnd = seeded(seed);
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.7;
  for (let gy = y + 2; gy < y + h; gy += 2.5 + rnd() * 3) {
    const x0 = x + rnd() * w * 0.3;
    const len = w * (0.3 + rnd() * 0.6);
    ctx.beginPath();
    ctx.moveTo(x0, gy);
    ctx.bezierCurveTo(x0 + len * 0.3, gy - 1.5, x0 + len * 0.6, gy + 1.5, x0 + len, gy);
    ctx.stroke();
  }
  ctx.restore();
}
