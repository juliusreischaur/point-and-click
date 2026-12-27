export const INK = "#1b1410";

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

export function ink(ctx, width = 4) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

export function fillInk(ctx, fill, width = 4) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (width) ink(ctx, width);
}

export function poly(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

export function shape(ctx, pts, fill, width = 4) {
  poly(ctx, pts);
  fillInk(ctx, fill, width);
}

export function oval(ctx, x, y, rx, ry, fill, width = 4, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  fillInk(ctx, fill, width);
}

export function line(ctx, pts, color = INK, width = 3) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

export function limb(ctx, pts, color, width, outline = 3.5) {
  line(ctx, pts, INK, width + outline * 2);
  line(ctx, pts, color, width);
}

export function grad(ctx, x0, y0, x1, y1, a, b) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  return g;
}

export function shaded(ctx, path, base, shade, shadeFn, width = 4, light = null) {
  path();
  ctx.fillStyle = base;
  ctx.fill();
  ctx.save();
  ctx.shadowColor = "transparent";
  path();
  ctx.clip();
  ctx.fillStyle = shade;
  shadeFn();
  if (light) light();
  ctx.restore();
  if (width) {
    path();
    ink(ctx, width);
  }
}

export function shadow(ctx, x, y, rx, ry, alpha = 0.28) {
  ctx.save();
  ctx.shadowColor = "transparent";
  ctx.fillStyle = `rgba(30, 18, 10, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// A box seen slightly from above: front face, top face and one side face.
export function box(ctx, x, y, w, h, dx, dy, colors, width = 4) {
  const [front, top, side] = colors;
  shape(ctx, [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], top, width);
  const sx = dx < 0 ? x : x + w;
  shape(ctx, [[sx, y], [sx + dx, y + dy], [sx + dx, y + h + dy], [sx, y + h]], side, width);
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  fillInk(ctx, front, width);
}
