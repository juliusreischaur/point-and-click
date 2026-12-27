import { INK, curve, fillInk, flat, ink, lerp, line, noodle, oval, shadow, shape, softShade } from "./art.js?v=fox-miserable";
import { DRINK, drawCup, drawDrip, drawScratchMarks, drawSwirlMarks, drinkPose, scratchPose } from "./morning.js?v=fox-miserable";

const FUR = "#e2813a";
const FUR_DARK = "#c96a2c";
const CREAM = "#f7ead2";
const SUIT = "#4f7fa0";
const SUIT_DARK = "#416d8b";
const VEST = "#c99a3e";
const PAW = "#4a3a32";
const L = 2.4;

function drawTail(ctx, sway) {
  ctx.save();
  ctx.translate(-8, -74);
  ctx.rotate(sway);
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(2, -5);
    ctx.bezierCurveTo(-26, -14, -52, 0, -58, 30);
    ctx.bezierCurveTo(-46, 40, -20, 30, 2, 6);
    ctx.closePath();
  };
  flat(ctx, path, FUR, L, () => {
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(-40, -10);
    ctx.quadraticCurveTo(-32, 14, -42, 46);
    ctx.lineTo(-70, 46);
    ctx.lineTo(-70, -10);
    ctx.fill();
    curve(ctx, [-40, -4], [-33, 14], [-42, 40], INK, 1.6);
    softShade(ctx, path, -20, -10, -30, 36, 0.18);
  });
  ctx.restore();
}

function drawLeg(ctx, hipX, footX, lift, back, sleep) {
  const color = sleep ? (back ? FUR_DARK : FUR) : back ? SUIT_DARK : SUIT;
  const fy = -4 - lift;
  noodle(ctx, [hipX, -72], [(hipX + footX) / 2 + 3, -38 - lift / 2], [footX, fy - 4], color, sleep ? 4.2 : 5, 2.2);
  ctx.save();
  ctx.translate(footX, fy);
  if (sleep) {
    ctx.beginPath();
    ctx.moveTo(-4, -3);
    ctx.quadraticCurveTo(4, -4, 12, 0);
    ctx.quadraticCurveTo(15, 5, 10, 5);
    ctx.lineTo(-4, 5);
    ctx.closePath();
    fillInk(ctx, PAW, 2);
    ctx.restore();
    return;
  }
  ctx.beginPath();
  ctx.moveTo(-5, -6);
  ctx.lineTo(4, -6);
  ctx.quadraticCurveTo(6, -1, 15, 0);
  ctx.quadraticCurveTo(18, 5, 13, 6);
  ctx.lineTo(-6, 6);
  ctx.closePath();
  fillInk(ctx, "#5a4434", 2.2);
  ctx.restore();
}

function drawTorso(ctx) {
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-9, -128);
    ctx.quadraticCurveTo(2, -132, 11, -127);
    ctx.bezierCurveTo(16, -108, 17, -86, 13, -68);
    ctx.quadraticCurveTo(1, -64, -11, -68);
    ctx.bezierCurveTo(-15, -88, -14, -110, -9, -128);
    ctx.closePath();
  };
  flat(ctx, body, SUIT, L, () => {
    ctx.fillStyle = VEST;
    ctx.beginPath();
    ctx.moveTo(-20, -130);
    ctx.lineTo(-3, -127);
    ctx.lineTo(4, -108);
    ctx.lineTo(10, -127);
    ctx.lineTo(22, -130);
    ctx.lineTo(22, -82);
    ctx.quadraticCurveTo(0, -78, -20, -82);
    ctx.closePath();
    ctx.fill();
    ink(ctx, 1.8);
    line(ctx, [[4, -108], [5, -80]], INK, 1.4);
    for (const y of [-101, -91]) oval(ctx, 7.5, y, 1.4, 1.4, "#f3e2b8", 0.8);
    ctx.fillStyle = "#7a5636";
    ctx.fillRect(-20, -79, 44, 6);
    line(ctx, [[-20, -79], [24, -79]], INK, 1.4);
    line(ctx, [[-20, -73], [24, -73]], INK, 1.4);
    ctx.beginPath();
    ctx.rect(2, -79.5, 6, 7);
    fillInk(ctx, "#e0c878", 1.2);
    softShade(ctx, body, 12, -120, -14, -70, 0.2);
  });
  shape(ctx, [[-10, -74], [-3, -74], [-4, -60], [-7, -62], [-9, -59]], "#e4dcc4", 1.6);
}

function drawSleepTorso(ctx) {
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-9, -128);
    ctx.quadraticCurveTo(2, -132, 11, -127);
    ctx.bezierCurveTo(16, -108, 18, -86, 13, -68);
    ctx.quadraticCurveTo(1, -64, -11, -68);
    ctx.bezierCurveTo(-15, -88, -14, -110, -9, -128);
    ctx.closePath();
  };
  flat(ctx, body, FUR, L, () => {
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.ellipse(8, -100, 9, 28, 0.05, 0, Math.PI * 2);
    ctx.fill();
    curve(ctx, [-8, -112], [-6, -108], [-7, -104], FUR_DARK, 1.4);
    curve(ctx, [-10, -96], [-8, -92], [-9, -88], FUR_DARK, 1.4);
    softShade(ctx, body, 12, -120, -14, -70, 0.2);
  });
  // Boxer shorts.
  const shorts = () => {
    ctx.beginPath();
    ctx.moveTo(-13, -84);
    ctx.quadraticCurveTo(2, -81, 16, -84);
    ctx.lineTo(18, -58);
    ctx.lineTo(4, -57);
    ctx.lineTo(2, -64);
    ctx.lineTo(0, -57);
    ctx.lineTo(-14, -58);
    ctx.closePath();
  };
  flat(ctx, shorts, "#8fa3c4", L, () => {
    ctx.fillStyle = "#c9d4e6";
    for (let x = -14; x < 20; x += 6) ctx.fillRect(x, -86, 2.2, 32);
    ctx.fillStyle = "#6f84a8";
    ctx.fillRect(-16, -86, 36, 6);
    line(ctx, [[-16, -80], [20, -80]], INK, 1.4);
    softShade(ctx, shorts, 16, -84, -14, -58, 0.18);
  });
}

function drawBowTie(ctx) {
  shape(ctx, [[3, -124], [-5, -129], [-5, -119]], "#b83a32", 1.8);
  shape(ctx, [[3, -124], [11, -129], [11, -119]], "#b83a32", 1.8);
  oval(ctx, 3, -124, 2.3, 2.6, "#c84a40", 1.4);
}

function drawHand(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3, -3);
  ctx.quadraticCurveTo(6, -5, 8, 0);
  ctx.lineTo(11, 1);
  ctx.lineTo(7, 2);
  ctx.lineTo(9, 5);
  ctx.lineTo(4, 4);
  ctx.quadraticCurveTo(-2, 5, -3, 3);
  ctx.closePath();
  fillInk(ctx, PAW, 1.8);
  ctx.restore();
}

function drawArm(ctx, sx, sy, hx, hy, back, bend = 5, sleep = false) {
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back && sleep ? FUR_DARK : FUR, 4, 2.1);
  if (sleep) {
    drawHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
    return;
  }
  const mx = 0.25 * sx + 0.5 * cx + 0.25 * hx;
  const my = 0.25 * sy + 0.5 * cy + 0.25 * hy;
  noodle(ctx, [sx, sy], [(sx + cx) / 2, (sy + cy) / 2], [mx, my], back ? SUIT_DARK : SUIT, 6.5, 2.1);
  drawHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
}

function drawEar(ctx, x, y, tilt) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  const ear = () => {
    ctx.beginPath();
    ctx.moveTo(-9, 3);
    ctx.quadraticCurveTo(-8, -18, 1, -32);
    ctx.quadraticCurveTo(10, -16, 9, 3);
    ctx.closePath();
  };
  flat(ctx, ear, FUR, L, () => {
    ctx.fillStyle = "#3e302a";
    ctx.fillRect(-15, -40, 30, 17);
    ctx.fillStyle = "#f0c2a8";
    ctx.beginPath();
    ctx.moveTo(-4, 2);
    ctx.quadraticCurveTo(-3, -10, 1, -18);
    ctx.quadraticCurveTo(5, -10, 5, 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawEye(ctx, x, y, r, mood, blink, outer) {
  // Eye bags.
  curve(ctx, [x - r * 0.8, y + r * 1.05], [x, y + r * 1.75], [x + r * 0.8, y + r * 1.05], "#8a4a2a", 1.8);
  curve(ctx, [x - r * 0.5, y + r * 1.6], [x, y + r * 2.1], [x + r * 0.5, y + r * 1.6], "#a85a30", 1.3);
  if (mood === "asleep" || mood === "yawn" || blink) {
    curve(ctx, [x - r, y + 1 + outer * -0.8], [x, y + r * 0.9], [x + r, y + 1 + outer * 0.8], INK, 2.1);
    return;
  }
  const eye = () => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
  };
  const lid = mood === "drink" ? 0.68 : mood === "groggy" ? 0.62 : mood === "awake" ? 0.52 : mood === "talk" ? 0.5 : 0.56;
  flat(ctx, eye, "#f3ece4", 2, () => {
    line(ctx, [[x - r, y + r * 0.4], [x - r * 0.4, y + r * 0.3]], "#d98a80", 1);
    line(ctx, [[x - r * 0.7, y + r * 0.8], [x - r * 0.3, y + r * 0.5]], "#d98a80", 1);
    const ly = y - r + r * 2 * lid;
    // Small, dull pupil staring straight ahead.
    oval(ctx, x + r * 0.2, ly + r * 0.22, 1.5, 1.5, INK, 0);
    // Heavy lid that sags toward the outside.
    const left = ly - outer * r * 0.16;
    const right = ly + outer * r * 0.16;
    ctx.fillStyle = FUR;
    ctx.beginPath();
    ctx.moveTo(x - r - 1, y - r - 1);
    ctx.lineTo(x + r + 1, y - r - 1);
    ctx.lineTo(x + r + 1, right);
    ctx.lineTo(x - r - 1, left);
    ctx.closePath();
    ctx.fill();
    line(ctx, [[x - r, left], [x + r, right]], INK, 1.8);
  });
}

export function drawFoxHead(ctx, { mood = "neutral", blink = false, mouthOpen = false, glasses = true, tilt = 0 } = {}) {
  ctx.save();
  ctx.rotate(tilt);
  const droop = mood === "asleep" || mood === "groggy" || mood === "awake" ? 0.6 : 0.5;
  drawEar(ctx, 8, -14, 0.22 + droop * 0.8);
  drawEar(ctx, -10, -12, -0.32 - droop);

  if (glasses) {
    ctx.save();
    ctx.translate(-18, -13);
    ctx.rotate(-0.35);
    ctx.beginPath();
    ctx.rect(-14, -2, 22, 4);
    fillInk(ctx, "#f2c94c", 1.4);
    shape(ctx, [[8, -2], [13, 0], [8, 2]], "#ecd0aa", 1.1);
    ctx.restore();
  }

  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-20, 2);
    ctx.bezierCurveTo(-22, -18, -6, -25, 6, -22);
    ctx.bezierCurveTo(17, -20, 22, -11, 24, -4);
    ctx.bezierCurveTo(34, -2, 46, 1, 50, 6);
    ctx.bezierCurveTo(48, 13, 32, 17, 16, 19);
    ctx.bezierCurveTo(4, 22, -8, 21, -14, 17);
    ctx.lineTo(-24, 18);
    ctx.lineTo(-20, 12);
    ctx.lineTo(-27, 9);
    ctx.closePath();
  };
  flat(ctx, skull, FUR, L, () => {
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(-30, 6);
    ctx.quadraticCurveTo(-6, 12, 12, 3);
    ctx.quadraticCurveTo(30, 3, 56, 7);
    ctx.lineTo(56, 30);
    ctx.lineTo(-30, 30);
    ctx.fill();
    softShade(ctx, skull, 20, -20, -10, 22, 0.16);
  });

  // Limp, flattened tuft.
  ctx.beginPath();
  ctx.moveTo(-10, -21);
  ctx.quadraticCurveTo(-12, -27, -17, -26);
  ctx.quadraticCurveTo(-9, -30, -2, -24);
  ctx.quadraticCurveTo(0, -29, -5, -31);
  ctx.quadraticCurveTo(4, -31, 6, -22);
  ctx.closePath();
  fillInk(ctx, FUR_DARK, 1.8);
  // Worn cheek lines.
  curve(ctx, [-14, 0], [-11, 4], [-12, 8], FUR_DARK, 1.4);
  curve(ctx, [-17, -6], [-14, -3], [-15, 1], FUR_DARK, 1.3);

  oval(ctx, 49, 6, 4.4, 3.6, "#2a201c", 1.6);

  if (mood === "yawn") {
    const open = () => {
      ctx.beginPath();
      ctx.moveTo(21, 14);
      ctx.quadraticCurveTo(29, 9, 37, 13);
      ctx.quadraticCurveTo(36, 23, 29, 23);
      ctx.quadraticCurveTo(22, 22, 21, 14);
      ctx.closePath();
    };
    flat(ctx, open, "#6a2e34", 2, () => oval(ctx, 28, 22.5, 7, 3, "#c46a6a", 0));
  } else if (mood === "drink") {
    oval(ctx, 34, 14, 6, 3.2, "#6a2e34", 1.8);
  } else if (mouthOpen) {
    oval(ctx, 29, 14, 5, 2.4, "#6a2e34", 1.8);
  } else if (mood === "asleep") {
    curve(ctx, [22, 14], [29, 12.5], [36, 13.5], INK, 1.8);
  } else {
    // Flat, slack mouth with a slightly drooping corner.
    curve(ctx, [20, 16.5], [27, 11.5], [37, 13.8], INK, 1.9);
  }

  drawEye(ctx, 18, -8, 5.6, mood, blink, 1);
  drawEye(ctx, 4, -7, 6.8, mood, blink, -1);
  // Sad, slack brows that rise in the middle and fall outward.
  const lift = mood === "asleep" || mood === "yawn" ? 1.5 : 0;
  curve(ctx, [-3, -13 + lift], [3, -15 + lift], [7.5, -18.5 + lift], INK, 1.9);
  curve(ctx, [12, -17 + lift], [15, -16 + lift], [18, -15 + lift], INK, 1.7);

  if (glasses) {
    const slide = mood === "groggy" ? 2.5 : 0;
    ctx.beginPath();
    ctx.arc(4, -6 + slide, 9.4, 0, Math.PI * 2);
    ink(ctx, 2);
    ctx.beginPath();
    ctx.arc(19, -7 + slide, 7.4, 0, Math.PI * 2);
    ink(ctx, 1.9);
    line(ctx, [[-5, -8 + slide], [-17, -9 + slide]], INK, 1.7);
  }
  ctx.restore();
}

function drawBentArm(ctx, sx, sy, ex, ey, hx, hy, color) {
  noodle(ctx, [sx, sy], [(sx + ex) / 2, (sy + ey) / 2], [ex, ey], color, 4, 2.1);
  noodle(ctx, [ex, ey], [(ex + hx) / 2, (ey + hy) / 2], [hx, hy], color, 4, 2.1);
  oval(ctx, ex, ey, 2, 2, color, 0);
  drawHand(ctx, hx, hy, Math.atan2(hy - ey, hx - ex));
}

export function drawFox(ctx, state, pose, drawItem) {
  const talking = Boolean(state.talking && state.speaker === "nix");
  const slow = state.scene === "home";
  const phase = state.t / (slow ? 6.6 : 3.8);
  const walk = state.walking ? Math.sin(phase) : 0;
  const drink = state.drink != null ? drinkPose(state.drink) : null;
  const scratch = !drink && state.scratch ? scratchPose(state.scratch.kind, state.scratch.t) : null;
  const bob = drink ? 0 : state.walking ? -Math.abs(Math.cos(phase)) * (slow ? 1.4 : 2) : Math.sin(state.t / 36) * 0.8;
  const blink = state.t % 150 < 8;
  const mood = drink?.drinking ? "drink" : state.mood || (state.eyesClosed ? "asleep" : state.yawn ? "yawn" : talking ? "talk" : "neutral");
  const mouthOpen = talking && Math.floor(state.t / 5) % 2 === 0;
  const gesture = talking ? Math.sin(state.t / 10) * 1.5 : 0;
  const sleep = Boolean(state.sleepwear ?? state.scene === "home");
  if (drink) pose = null;

  if (!state.noShadow) shadow(ctx, state.playerX + 2, state.playerY + 3, 26, 5, 0.2);

  ctx.save();
  ctx.translate(state.playerX, state.playerY + bob);
  ctx.scale(state.facing || 1, 1);

  const stride = slow ? 8 : 11;
  if (!state.noTail) drawTail(ctx, -0.4 + (state.walking ? walk * 0.06 : Math.sin(state.t / 30) * 0.03) - (scratch && state.scratch.kind === "butt" ? 0.25 * scratch.k : 0));

  drawLeg(ctx, -5, -8 - walk * stride, Math.max(0, -walk) * (slow ? 2.5 : 4), true, sleep);
  drawLeg(ctx, 6, 9 + walk * stride, Math.max(0, walk) * (slow ? 2.5 : 4), false, sleep);

  // Slumped upper body, leaning forward from the hips.
  ctx.save();
  ctx.translate(0, -70);
  ctx.rotate(drink ? drink.lean : scratch ? scratch.lean : state.armsUp ? 0.04 : 0.15);
  ctx.translate(0, 72);

  const backScratch = scratch && (pose || state.scratch.kind === "butt");
  if (state.armsUp) drawArm(ctx, -6, -120, -22, -92, true, -4, sleep);
  else if (!backScratch) drawArm(ctx, -6, -120, -12 - walk * 7, -64 + gesture, true, -2, sleep);

  if (sleep) drawSleepTorso(ctx);
  else drawTorso(ctx);

  ctx.beginPath();
  ctx.moveTo(-4, -126);
  ctx.lineTo(0, -138);
  ctx.lineTo(10, -137);
  ctx.lineTo(7, -126);
  ctx.closePath();
  fillInk(ctx, CREAM, 2);
  if (drink?.drinking) oval(ctx, 6, -131 + drink.gulp * 1.5, 2.2, 1.6, "#e6d3b4", 0);

  let hx = 15 + walk * 7;
  let hy = -64 - gesture;
  if (drink) {
    [hx, hy] = drink.hand;
  } else if (pose) {
    hx = pose.handX - 6;
    hy = pose.handY - 52;
  } else if (state.armsUp) {
    hx = 30;
    hy = -104;
  } else if (talking) {
    hx = 19;
    hy = -68 - gesture;
  }
  const behind = pose && pose.behind;
  if (behind) {
    drawArm(ctx, 8, -120, hx, hy, false, 4, sleep);
    if (pose.tag) drawItem(ctx, state, hx + 8, hy - 2, pose.rot);
  }

  const scratchArm = (sx, sy, rx, ry, color) => {
    const k = scratch.k;
    const tx = lerp(rx, scratch.hand[0], k);
    const ty = lerp(ry, scratch.hand[1], k);
    const ex = lerp((sx + rx) / 2, scratch.elbow[0], k);
    const ey = lerp((sy + ry) / 2, scratch.elbow[1], k);
    drawBentArm(ctx, sx, sy, ex, ey, tx, ty, color);
    drawScratchMarks(ctx, scratch.marks[0], scratch.marks[1], state.scratch.t, k);
  };
  if (backScratch) scratchArm(-6, -120, -12, -64, FUR_DARK);

  if (!sleep) drawBowTie(ctx);
  ctx.save();
  ctx.translate(8, -146);
  drawFoxHead(ctx, {
    mood,
    blink: mood === "neutral" || mood === "talk" ? blink : false,
    mouthOpen,
    glasses: state.glasses ?? !sleep,
    tilt: drink ? drink.head : scratch ? scratch.head : (state.headTilt || 0) + (state.armsUp ? 0 : 0.12) + (talking ? Math.sin(state.t / 12) * 0.01 : 0),
  });
  ctx.restore();

  if (drink) {
    const raised = Math.max(0, Math.min(1, (-64 - hy) / 50));
    const ex = lerp(hx + 2, 30, raised);
    const ey = lerp((hy - 116) / 2, -98, raised);
    drawBentArm(ctx, 11, -116, ex, ey, hx, hy, FUR);
    if (drink.cup && state.drink < DRINK.release) {
      const [cx, cy] = drink.cup.cup;
      drawCup(ctx, cx, cy, drink.cup.a, drink.fill, drink.slosh);
      if (drink.slosh) drawSwirlMarks(ctx, cx, cy, drink.slosh);
      if (state.drink > DRINK.last + 30 && state.drink < DRINK.lastEnd) {
        const a = drink.head;
        drawDrip(ctx, 8 + 40 * Math.cos(a) - 13 * Math.sin(a), -146 + 40 * Math.sin(a) + 13 * Math.cos(a) - 4, state.drink);
      }
      drawHand(ctx, hx, hy, drink.cup.a - 0.4);
    }
  } else if (scratch && !backScratch) {
    scratchArm(11, -116, hx, hy, FUR);
  } else if (!behind) {
    drawArm(ctx, 11, -116, hx, hy, false, pose ? 0 : 3, sleep);
    if (pose && pose.tag) {
      drawItem(ctx, state, hx + 10, hy - 2, pose.rot);
      drawHand(ctx, hx, hy, 0);
    }
  }
  ctx.restore();
  ctx.restore();
}
