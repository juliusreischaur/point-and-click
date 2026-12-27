import { INK, clamp01, curve, ease, flat, ink, lerp, oval } from "./art.js?v=fox-miserable";

export const SCRATCH_LEN = 110;

export const DRINK = {
  grab: 22,
  hold: 46,
  sip: 72,
  sipEnd: 150,
  lower: 172,
  swirlEnd: 262,
  last: 286,
  lastEnd: 350,
  down: 370,
  wind: 392,
  release: 404,
  land: 452,
  end: 490,
};

export const CUP_CORNER = { x: 900, y: 452, a: 1.45 };

const span = (t, a, b) => ease((t - a) / (b - a));
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

export function bodyToWorld(state, x, y, lean = 0.15) {
  const [rx, ry] = rot(x, y + 72, lean);
  return [state.playerX + rx * (state.facing || 1), state.playerY + ry - 70];
}

export function scratchPose(kind, t) {
  if (kind === "yawn") {
    const k = span(t, 0, 26) * (1 - span(t, SCRATCH_LEN - 30, SCRATCH_LEN));
    const open = span(t, 10, 40) * (1 - span(t, SCRATCH_LEN - 36, SCRATCH_LEN - 12));
    const head = lerp(0.12, -0.2, k) + Math.sin(t / 5) * 0.01 * open;
    const [mx, my] = rot(36, 30, head);
    return { k, open, head, lean: lerp(0.15, 0.05, k), hand: [8 + mx, -146 + my], elbow: [30, -96], marks: null };
  }
  const k = span(t, 0, 18) * (1 - span(t, SCRATCH_LEN - 18, SCRATCH_LEN));
  const rub = Math.sin(t / 2.6) * 3.2 * k;
  if (kind === "butt") {
    return {
      k,
      hand: [-13 + rub * 0.3, -72 + rub],
      elbow: [-22, -100],
      lean: 0.15 + 0.04 * k,
      head: 0.12 + 0.04 * k,
      marks: [-22, -74],
    };
  }
  return {
    k,
    hand: [12 + rub * 0.4, -98 + rub],
    elbow: [26, -108],
    lean: 0.15 - 0.07 * k,
    head: 0.12 + 0.08 * k,
    marks: [22, -98],
  };
}

function atMouth(head, tip) {
  const [mx, my] = rot(40, 13, head);
  const mouth = [8 + mx, -146 + my];
  const a = head + tip;
  // Keep the near rim of the cup on Fox's mouth.
  const [ox, oy] = rot(-7, -8, a);
  return { cup: [mouth[0] - ox, mouth[1] - oy], a };
}

export function drinkPose(t) {
  const D = DRINK;
  const rest = [15, -64];
  const reach = [44, -112];
  const chest = [34, -100];
  let hand = rest;
  let head = 0.12;
  let lean = 0.15;
  let cup = null;
  let fill = 1;
  let slosh = 0;
  let drinking = false;
  let gulp = 0;

  const held = (h, a = 0) => ({ cup: [h[0] + 6, h[1] - 4], a });

  const blend = (from, to, k) => {
    hand = mix(from.hand, to.hand, k);
    head = lerp(from.head, to.head, k);
    lean = lerp(from.lean, to.lean, k);
    cup = { cup: mix(from.c.cup, to.c.cup, k), a: lerp(from.c.a, to.c.a, k) };
  };
  const grip = (c) => {
    const [gx, gy] = rot(4, 4, c.a);
    return [c.cup[0] + gx, c.cup[1] + gy];
  };
  const sipPose = (h, tip, l) => {
    const c = atMouth(h, tip);
    return { hand: grip(c), head: h, lean: l, c };
  };
  const holdPose = (h = chest, a = 0, hd = 0.14, l = 0.12) => ({ hand: h, head: hd, lean: l, c: held(h, a) });

  if (t < D.grab) {
    const k = span(t, 0, D.grab);
    hand = mix(rest, reach, k);
    lean = lerp(0.15, 0.2, k);
  } else if (t < D.hold) {
    blend(holdPose(reach, 0, 0.12, 0.2), holdPose(), span(t, D.grab, D.hold));
  } else if (t < D.sip) {
    blend(holdPose(), sipPose(-0.42, -1.15, 0.02), span(t, D.hold, D.sip));
  } else if (t < D.sipEnd) {
    const u = (t - D.sip) / (D.sipEnd - D.sip);
    gulp = Math.sin(u * Math.PI * 8);
    blend(sipPose(-0.42, -1.15, 0.02), sipPose(-0.55, -1.45, -0.02), u);
    head += gulp * 0.015;
    fill = lerp(1, 0.3, u);
    drinking = true;
  } else if (t < D.lower) {
    blend(sipPose(-0.55, -1.45, -0.02), holdPose(chest, 0, 0.22), span(t, D.sipEnd, D.lower));
    fill = 0.3;
  } else if (t < D.swirlEnd) {
    const u = (t - D.lower) / (D.swirlEnd - D.lower);
    const amp = Math.sin(u * Math.PI);
    const ph = u * Math.PI * 7;
    const h = [chest[0] + Math.cos(ph) * 6 * amp, chest[1] + Math.sin(ph) * 3 * amp];
    blend(holdPose(chest, 0, 0.22), holdPose(h, Math.cos(ph) * 0.32 * amp, 0.22), 1);
    slosh = Math.cos(ph) * amp;
    fill = 0.3;
  } else if (t < D.last) {
    blend(holdPose(chest, 0, 0.22), sipPose(-0.55, -1.6, -0.04), span(t, D.swirlEnd, D.last));
    fill = 0.3;
  } else if (t < D.lastEnd) {
    const u = (t - D.last) / (D.lastEnd - D.last);
    gulp = Math.sin(u * Math.PI * 6);
    blend(sipPose(-0.55, -1.6, -0.04), sipPose(-0.64, -1.9, -0.06), u);
    cup.a += Math.sin(u * Math.PI * 10) * 0.06 * (u > 0.5 ? 1 : 0);
    fill = lerp(0.3, 0, clamp01(u * 1.4));
    drinking = true;
  } else if (t < D.down) {
    blend(sipPose(-0.64, -1.9, -0.06), holdPose(), span(t, D.lastEnd, D.down));
    fill = 0;
  } else if (t < D.wind) {
    blend(holdPose(), holdPose([-6, -138], -0.5, 0.02, 0.02), span(t, D.down, D.wind));
    fill = 0;
  } else if (t < D.release) {
    const k = clamp01((t - D.wind) / (D.release - D.wind));
    blend(holdPose([-6, -138], -0.5, 0.02, 0.02), holdPose([48, -132], 0.6, 0.1, 0.22), k);
    fill = 0;
  } else {
    const k = span(t, D.release + 8, D.release + 40);
    hand = mix([48, -132], rest, k);
    head = lerp(0.1, 0.12, k);
    lean = lerp(0.22, 0.15, k);
    fill = 0;
  }
  return { hand, head, lean, cup, fill, slosh, drinking, gulp };
}

export function flyingCup(state, t) {
  const D = DRINK;
  const p = drinkPose(D.release - 0.001);
  const [x0, y0] = bodyToWorld(state, p.cup.cup[0], p.cup.cup[1], p.lean);
  const { x: x1, y: y1 } = CUP_CORNER;
  const restA = CUP_CORNER.a;
  if (t < D.land) {
    const u = clamp01((t - D.release) / (D.land - D.release));
    return {
      x: lerp(x0, x1 - 14, u),
      y: lerp(y0, y1, u) - Math.sin(u * Math.PI) * 90,
      a: lerp(p.cup.a + p.lean, restA + Math.PI * 4, u),
    };
  }
  const u = clamp01((t - D.land) / (D.end - D.land - 10));
  const bounce = u < 0.6 ? Math.sin((u / 0.6) * Math.PI) * 14 : Math.sin(((u - 0.6) / 0.4) * Math.PI) * 4;
  return { x: lerp(x1 - 14, x1, ease(u)), y: y1 - bounce, a: restA - (1 - u) * 0.8 };
}

export function drawCup(ctx, x, y, a = 0, fill = 0, slosh = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(scale, scale);
  // Handle
  ctx.beginPath();
  ctx.arc(7, 0, 4.2, -1.5, 1.5);
  ink(ctx, 4.2);
  ctx.beginPath();
  ctx.arc(7, 0, 4.2, -1.5, 1.5);
  ctx.strokeStyle = "#f4efe6";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(8, -8);
    ctx.lineTo(6.5, 7);
    ctx.quadraticCurveTo(0, 9.5, -6.5, 7);
    ctx.closePath();
  };
  flat(ctx, body, "#f4efe6", 2, () => {
    ctx.fillStyle = "#b8563e";
    ctx.fillRect(-9, -1, 18, 3.5);
    ctx.fillStyle = "rgba(90,70,50,0.14)";
    ctx.fillRect(3, -9, 6, 20);
  });
  oval(ctx, 0, -8, 8, 2.6, "#e4dccf", 1.8);
  if (fill > 0.02) {
    const s = 0.55 + fill * 0.45;
    oval(ctx, slosh * 2.2, -8 + (1 - fill) * 0.6, 6.8 * s, 1.9 * s, "#4a2c1c", 0, slosh * 0.25);
  } else {
    oval(ctx, 0, -7.6, 4.5, 1.1, "#cbbfae", 0);
  }
  ctx.restore();
}

export function drawScratchMarks(ctx, x, y, t, k) {
  if (k < 0.6) return;
  const o = Math.sin(t / 2.6) * 1.5;
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (const dy of [-5, 0, 5]) curve(ctx, [x, y + dy + o], [x + 3, y + dy - 1 + o], [x + 5, y + dy + o], INK, 1.1);
  ctx.restore();
}

export function drawSwirlMarks(ctx, x, y, slosh) {
  const s = Math.abs(slosh);
  if (s < 0.2) return;
  ctx.save();
  ctx.globalAlpha = 0.5 * s;
  curve(ctx, [x - 13, y + 4], [x - 16, y - 2], [x - 12, y - 8], INK, 1.2);
  curve(ctx, [x + 15, y - 6], [x + 18, y], [x + 14, y + 6], INK, 1.2);
  ctx.restore();
}

export function drawDrip(ctx, x, y, t) {
  const u = (t % 16) / 16;
  oval(ctx, x, y + u * 6, 1.3, 1.8, "#4a2c1c", 0);
}
