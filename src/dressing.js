import { clamp01, curve, ease, fillInk, flat, lerp, line, oval, shape } from "./art.js?v=dialogue-cuts-2";

export const DRESS = {
  reach: 14,
  open: 40,
  grab: 56,
  pull: 88,
  lower: 110,
  step1: 130,
  step2: 150,
  up: 184,
  zip: 244,
  shut: 262,
  closed: 286,
  walk: 318,
  shoe1: 338,
  shoe2: 358,
  end: 380,
};

export const DRESS_X = 796;
export const SHOE_X = 848;

const span = (t, a, b) => ease((t - a) / (b - a));
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

export function cupboardOpen(state) {
  const t = state.dress;
  if (t == null) return 0;
  return span(t, DRESS.reach, DRESS.open) * (1 - span(t, DRESS.shut, DRESS.closed));
}

export function overallInCupboard(state) {
  return !state.dressed && (state.dress == null || state.dress < DRESS.grab);
}

export function shoesOnFloor(state) {
  if (state.dressed) return 0;
  if (state.dress == null) return 2;
  if (state.dress >= DRESS.shoe2 - 4) return 0;
  return state.dress >= DRESS.shoe1 - 4 ? 1 : 2;
}

export function dressX(t, from = DRESS_X) {
  return lerp(lerp(from, DRESS_X, span(t, 0, DRESS.reach)), SHOE_X, span(t, DRESS.closed, DRESS.walk));
}

export function dressPose(t) {
  const D = DRESS;
  const rest = [15, -64];
  const handle = [56, -120];
  const pulled = [30, -112];
  const inside = [58, -128];
  const hold = [40, -112];
  const low = [24, -50];
  let hand = rest;
  let back = [-12, -64];
  let lean = 0.15;
  let head = 0.12;
  let lift = [0, 0];
  let shift = [0, 0];
  let clothes = null;

  if (t < D.reach) {
    const k = span(t, 0, D.reach);
    hand = mix(rest, handle, k);
    lean = lerp(0.15, 0.2, k);
  } else if (t < D.open) {
    const k = span(t, D.reach, D.open);
    hand = mix(handle, pulled, k);
    lean = lerp(0.2, 0.1, k);
  } else if (t < D.grab) {
    const k = span(t, D.open, D.grab);
    hand = mix(pulled, inside, k);
    lean = lerp(0.1, 0.22, k);
  } else if (t < D.pull) {
    const k = span(t, D.grab, D.pull);
    hand = mix(inside, hold, k);
    lean = lerp(0.22, 0.08, k);
    head = lerp(0.12, 0.2, k);
    clothes = { at: hand, drop: 0 };
  } else if (t < D.lower) {
    const k = span(t, D.pull, D.lower);
    hand = mix(hold, low, k);
    back = mix([-12, -64], [14, -50], k);
    lean = lerp(0.08, 0.42, k);
    head = lerp(0.2, 0.3, k);
    clothes = { at: hand, drop: k };
  } else if (t < D.step2) {
    hand = low;
    back = [14, -50];
    lean = 0.42;
    head = 0.3;
    const first = t < D.step1;
    const u = first ? clamp01((t - D.lower) / (D.step1 - D.lower)) : clamp01((t - D.step1) / (D.step2 - D.step1));
    const h = Math.sin(u * Math.PI) * 18;
    lift = first ? [0, h] : [h, 0];
    shift = first ? [0, Math.sin(u * Math.PI) * 6] : [Math.sin(u * Math.PI) * 6, 0];
    clothes = { at: hand, drop: 1 };
  } else if (t < D.up) {
    const k = span(t, D.step2, D.up);
    const top = lerp(-56, -122, k);
    hand = [lerp(22, 10, k), top];
    back = [lerp(14, -4, k), top];
    lean = lerp(0.42, 0.12, k);
    head = lerp(0.3, 0.22, k);
  } else if (t < D.zip) {
    const k = span(t, D.up + 6, D.zip - 4);
    const zy = lerp(-72, -124, k);
    hand = mix([10, -122], [0, zy + 2], span(t, D.up, D.up + 6));
    back = mix([-4, -122], [-12, -64], span(t, D.up, D.up + 10));
    lean = 0.12;
    head = lerp(0.24, 0.14, k);
  } else if (t < D.shut) {
    const k = span(t, D.zip, D.shut);
    hand = mix([0, -122], pulled, k);
    lean = lerp(0.12, 0.12, k);
  } else if (t < D.closed) {
    const k = span(t, D.shut, D.closed);
    hand = mix(pulled, handle, k);
    lean = lerp(0.12, 0.2, k);
  } else if (t < D.walk) {
    const k = span(t, D.closed, D.closed + 12);
    hand = mix(handle, rest, k);
    lean = lerp(0.2, 0.15, k);
    head = lerp(0.12, 0.28, k);
  } else if (t < D.shoe2) {
    const first = t < D.shoe1;
    const u = first ? clamp01((t - D.walk) / (D.shoe1 - D.walk)) : clamp01((t - D.shoe1) / (D.shoe2 - D.shoe1));
    const h = Math.sin(u * Math.PI) * 14;
    lift = first ? [0, h] : [h, 0];
    shift = first ? [0, Math.sin(u * Math.PI) * 4] : [Math.sin(u * Math.PI) * 4, 0];
    head = 0.28;
    lean = 0.18;
  } else {
    const k = span(t, D.shoe2, D.end);
    head = lerp(0.28, 0.12, k);
    lean = lerp(0.18, 0.15, k);
  }

  const rise = span(t, D.step2, D.up);
  return {
    hand,
    back,
    lean,
    head,
    lift,
    shift,
    clothes,
    legs: [t >= D.step2 - 6, t >= D.step1 - 6],
    shoes: [t >= D.shoe2 - 4, t >= D.shoe1 - 4],
    torso: t >= D.step2 ? rise : -1,
    sleeves: t >= D.up - 4,
    zip: span(t, D.up + 6, D.zip - 4),
    walking: t > D.closed && t < D.walk,
  };
}

// The loose overall, hanging from Fox's hand.
export function drawLooseOverall(ctx, x, y, drop) {
  const blue = "#3f6aa3";
  const dark = "#33598c";
  ctx.save();
  ctx.translate(x, y);
  if (drop < 1) {
    const len = lerp(1, 0.45, drop);
    ctx.scale(1, len);
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-12, 2);
      ctx.quadraticCurveTo(0, -2, 12, 2);
      ctx.lineTo(20, 30);
      ctx.lineTo(14, 32);
      ctx.lineTo(11, 18);
      ctx.lineTo(12, 40);
      ctx.lineTo(11, 84);
      ctx.lineTo(2, 84);
      ctx.lineTo(0, 50);
      ctx.lineTo(-2, 84);
      ctx.lineTo(-11, 84);
      ctx.lineTo(-12, 40);
      ctx.lineTo(-11, 18);
      ctx.lineTo(-14, 32);
      ctx.lineTo(-20, 30);
      ctx.closePath();
    };
    flat(ctx, body, blue, 2.2, () => {
      line(ctx, [[0, 2], [0, 46]], "#1c1714", 1.2);
      line(ctx, [[-12, 30], [12, 30]], dark, 2.2);
      ctx.beginPath();
      ctx.rect(3, 10, 6, 7);
      fillInk(ctx, dark, 1);
      ctx.beginPath();
      ctx.rect(-9, 60, 6, 7);
      fillInk(ctx, "#5a6f86", 1);
      oval(ctx, 6, 66, 2.2, 3.4, "#6d8fbd", 0);
    });
  }
  ctx.restore();
}

export function drawOverallPile(ctx, x, topX, topY) {
  ctx.save();
  // The upper half of the overall, held open while Fox steps in.
  const upper = () => {
    ctx.beginPath();
    ctx.moveTo(x - 14, -14);
    ctx.quadraticCurveTo(x - 12, (topY - 14) / 2, topX - 12, topY);
    ctx.lineTo(topX + 12, topY);
    ctx.quadraticCurveTo(x + 16, (topY - 14) / 2, x + 16, -14);
    ctx.closePath();
  };
  flat(ctx, upper, "#3f6aa3", 2.2, () => {
    line(ctx, [[topX, topY], [x + 2, -14]], "#33598c", 2);
    oval(ctx, (x + topX) / 2 - 5, (topY - 14) / 2, 3, 4, "#6d8fbd", 0);
  });
  oval(ctx, topX, topY, 12, 3.5, "#33598c", 1.8);
  ctx.translate(x, 0);
  const pile = () => {
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(-22, -16, -8, -18);
    ctx.quadraticCurveTo(2, -22, 12, -18);
    ctx.quadraticCurveTo(24, -16, 22, 0);
    ctx.quadraticCurveTo(0, 5, -20, 0);
    ctx.closePath();
  };
  flat(ctx, pile, "#3f6aa3", 2.2, () => {
    curve(ctx, [-12, -10], [0, -4], [12, -11], "#33598c", 2);
    oval(ctx, 8, -6, 4, 2.5, "#6d8fbd", 0);
  });
  ctx.restore();
}

export function drawZipper(ctx, zip) {
  // Open front above the zipper pull.
  const zy = lerp(-72, -124, zip);
  if (zip < 0.98) {
    shape(ctx, [[-8, -128], [8, -128], [0, zy]], "#f7ead2", 1.6);
    line(ctx, [[-8, -128], [0, zy]], "#1c1714", 1.4);
    line(ctx, [[8, -128], [0, zy]], "#1c1714", 1.4);
  }
  ctx.beginPath();
  ctx.rect(-2, zy - 2, 4, 6);
  fillInk(ctx, "#e4e4dc", 1.2);
}
