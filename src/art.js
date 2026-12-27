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
  ctx.lineWidth = width * inkScale;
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
  ctx.lineWidth = color ? width : width * inkScale;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

export function curve(ctx, a, c, b, color = null, width = 2.5) {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]);
  ctx.strokeStyle = color || inkColor;
  ctx.lineWidth = color ? width : width * inkScale;
  ctx.lineCap = "round";
  ctx.stroke();
}

// A thin, noodle-like limb.
export function noodle(ctx, a, c, b, color, width = 5, outline = 2.4) {
  curve(ctx, a, c, b, INK, width + outline * 2);
  curve(ctx, a, c, b, color, width);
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
  ctx.fillStyle = `rgba(40, 30, 20, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function box(ctx, x, y, w, h, dx, dy, colors, width = 3) {
  const [front, top, side] = colors;
  shape(ctx, [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], top, width);
  const sx = dx < 0 ? x : x + w;
  shape(ctx, [[sx, y], [sx + dx, y + dy], [sx + dx, y + h + dy], [sx, y + h]], side, width);
  rect(ctx, x, y, w, h, front, width);
}

export function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
