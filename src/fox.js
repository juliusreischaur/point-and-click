import { INK, curve, fillInk, flat, ink, lerp, line, noodle, oval, shadow, shape, softShade } from "./art.js?v=coffee-awake";
import { reachPose } from "./morning-light.js";
import { dressPose, drawLooseOverall, drawOverallPile, drawZipper } from "./dressing.js?v=coffee-awake";
import { DRINK, drawCup, drawDrip, drawScratchMarks, drawSwirlMarks, drinkPose, scratchPose, yawnPose } from "./morning.js?v=coffee-awake";

// Hand target is already in Fox's local space. The arm follows the same reach as the lamp.
function buttonPressPose(state) {
  const press = state.buttonPress;
  const facing = state.facing || 1;
  const k = press.k;
  const lean = lerp(0.15, 0.08, k);
  const wx = (press.target[0] - facing * 12 - state.playerX) * facing;
  const wy = press.target[1] + (press.down || 0) * 3 - (state.playerY - 70);
  const c = Math.cos(-lean), s = Math.sin(-lean);
  const target = [wx * c - wy * s, wx * s + wy * c - 72];
  return { k, lean, target, head: lerp(0.1, 0.02, k) };
}

const FUR = "#e2813a";
const FUR_DARK = "#c96a2c";
const CREAM = "#f7ead2";
const SUIT = "#4f7fa0";
const SUIT_DARK = "#416d8b";
const VEST = "#c99a3e";
const PAW = "#4a3a32";
export const OVERALL = "#3f6aa3";
export const OVERALL_DARK = "#33598c";
const OVERALL_WORN = "#6d8fbd";
const SHOE = "#1f1f22";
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

function drawWorkLeg(ctx, hipX, footX, lift, back, _sleep, shoe = true) {
  const fy = -4 - lift;
  const kx = (hipX + footX) / 2 + 3;
  const ky = -38 - lift / 2;
  noodle(ctx, [hipX, -72], [kx, ky], [footX, fy - 8], back ? OVERALL_DARK : OVERALL, 7.5, 2.2);
  const mx = 0.25 * hipX + 0.5 * kx + 0.25 * footX;
  const my = 0.25 * -72 + 0.5 * ky + 0.25 * (fy - 8);
  if (!back) {
    // Knee patch and a scuffed spot.
    ctx.beginPath();
    ctx.roundRect(mx - 3.4, my - 4, 6.8, 8, 1.5);
    fillInk(ctx, "#5a6f86", 1.2);
    line(ctx, [[mx - 2, my - 2.4], [mx + 2, my - 2.4]], "#c9d3df", 0.9);
    oval(ctx, mx + 0.5, my + 13, 2.2, 3.4, OVERALL_WORN, 0);
    oval(ctx, mx - 1, my - 14, 1.8, 2.4, "rgba(40,40,40,0.35)", 0);
  }
  // Frayed cuff.
  line(ctx, [[footX - 3.6, fy - 12], [footX + 3.6, fy - 12]], "#2a4a74", 1.4);
  if (!shoe) {
    ctx.save();
    ctx.translate(footX, fy);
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
  drawBoot(ctx, footX, fy, back);
}

export function drawBoot(ctx, footX, fy, back) {
  ctx.save();
  ctx.translate(footX, fy);
  const boot = () => {
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(5, -11);
    ctx.lineTo(6, -4);
    ctx.quadraticCurveTo(16, -3, 18, 2);
    ctx.lineTo(18, 6);
    ctx.lineTo(-7, 6);
    ctx.closePath();
  };
  flat(ctx, boot, back ? "#161618" : SHOE, 2.2, () => {
    ctx.fillStyle = "#3a3a3e";
    ctx.fillRect(-8, 3.2, 28, 4);
    line(ctx, [[-8, 3.2], [20, 3.2]], "#55555a", 1);
    curve(ctx, [11, -2.5], [9.5, 0.5], [11, 3], "#4a4a50", 1.2);
    for (const y of [-8.5, -6, -3.5]) line(ctx, [[1.5, y], [5.5, y + 0.6]], "#6a6a70", 1.1);
    line(ctx, [[-4, -8], [-3, -1]], "rgba(255,255,255,0.12)", 1.6);
  });
  ctx.restore();
}

function drawWorkTorso(ctx) {
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-10, -128);
    ctx.quadraticCurveTo(2, -132, 12, -127);
    ctx.bezierCurveTo(17, -108, 18, -86, 14, -66);
    ctx.quadraticCurveTo(1, -62, -12, -66);
    ctx.bezierCurveTo(-16, -88, -15, -110, -10, -128);
    ctx.closePath();
  };
  flat(ctx, body, OVERALL, L, () => {
    // Faded wear and stains.
    oval(ctx, -6, -100, 5, 9, "rgba(130,165,210,0.35)", 0);
    oval(ctx, 8, -74, 6, 4, "rgba(130,165,210,0.35)", 0);
    oval(ctx, -4, -76, 3.2, 2.4, "rgba(45,40,35,0.35)", 0);
    oval(ctx, 12, -98, 2, 3, "rgba(45,40,35,0.3)", 0);
    // Zipper and waist seam.
    line(ctx, [[5, -126], [6, -64]], INK, 1.3);
    line(ctx, [[6.8, -124], [7.8, -66]], "#8aa6c8", 0.9);
    curve(ctx, [-20, -86], [2, -82], [24, -86], OVERALL_DARK, 2.4);
    line(ctx, [[-20, -87.5], [24, -87.5]], INK, 1);
    // Chest pocket with a name tag.
    ctx.beginPath();
    ctx.rect(9, -116, 7, 8);
    fillInk(ctx, OVERALL_DARK, 1.1);
    ctx.beginPath();
    ctx.rect(-6, -117, 8, 4.5);
    fillInk(ctx, "#e6e1d4", 1);
    line(ctx, [[-4.5, -114.8], [0.5, -114.8]], "#8a3030", 1.2);
    // Stitched patch.
    ctx.beginPath();
    ctx.rect(-10, -100, 8, 8);
    fillInk(ctx, "#5a6f86", 1.1);
    line(ctx, [[-8.5, -98.5], [-3.5, -98.5]], "#c9d3df", 0.8);
    line(ctx, [[-8.5, -93.5], [-3.5, -93.5]], "#c9d3df", 0.8);
    softShade(ctx, body, 12, -120, -14, -70, 0.22);
  });
  // Collar.
  shape(ctx, [[-6, -129], [4, -126], [0, -120], [-8, -125]], OVERALL_DARK, 1.6);
  shape(ctx, [[12, -128], [5, -126], [9, -120], [13, -125]], OVERALL_DARK, 1.6);
}

function drawWorkArm(ctx, sx, sy, hx, hy, back, bend = 5) {
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back ? FUR_DARK : FUR, 4, 2.1);
  const t = 0.86;
  const u = 1 - t;
  const ex = u * u * sx + 2 * u * t * cx + t * t * hx;
  const ey = u * u * sy + 2 * u * t * cy + t * t * hy;
  const qx = sx + (cx - sx) * t;
  const qy = sy + (cy - sy) * t;
  noodle(ctx, [sx, sy], [qx, qy], [ex, ey], back ? OVERALL_DARK : OVERALL, 7, 2.1);
  if (!back) {
    const mx = 0.25 * sx + 0.5 * cx + 0.25 * hx;
    const my = 0.25 * sy + 0.5 * cy + 0.25 * hy;
    oval(ctx, mx, my, 2.6, 3.4, OVERALL_WORN, 0, Math.atan2(hy - sy, hx - sx) - Math.PI / 2);
  }
  drawHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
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
  const alert = mood === "alert";
  // Eye bags. After coffee they stay as a faint line, not a tired pouch.
  if (alert) {
    curve(ctx, [x - r * 0.45, y + r * 1.08], [x, y + r * 1.22], [x + r * 0.45, y + r * 1.08], "rgba(138,74,42,0.32)", 1.05);
  } else {
    curve(ctx, [x - r * 0.8, y + r * 1.05], [x, y + r * 1.75], [x + r * 0.8, y + r * 1.05], "#8a4a2a", 1.8);
    curve(ctx, [x - r * 0.5, y + r * 1.6], [x, y + r * 2.1], [x + r * 0.5, y + r * 1.6], "#a85a30", 1.3);
  }
  if (mood === "asleep" || mood === "yawn" || blink) {
    curve(ctx, [x - r, y + 1 + outer * -0.8], [x, y + r * 0.9], [x + r, y + 1 + outer * 0.8], INK, 2.1);
    return;
  }
  const eye = () => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
  };
  // Before coffee the lids stay heavy. After coffee they open, without a stare.
  const lid = mood === "drink" ? 0.68 : mood === "groggy" ? 0.62 : alert ? 0.3 : mood === "awake" ? 0.52 : mood === "talk" ? 0.5 : 0.56;
  flat(ctx, eye, alert ? "#f7f2ea" : "#f3ece4", 2, () => {
    if (!alert) {
      line(ctx, [[x - r, y + r * 0.4], [x - r * 0.4, y + r * 0.3]], "#d98a80", 1);
      line(ctx, [[x - r * 0.7, y + r * 0.8], [x - r * 0.3, y + r * 0.5]], "#d98a80", 1);
    }
    const ly = y - r + r * 2 * lid;
    const pupilR = alert ? 1.55 : 1.5;
    const pupilY = alert ? Math.max(ly + pupilR + 0.25, y + r * 0.02) : ly + r * 0.22;
    oval(ctx, x + r * 0.12, pupilY, pupilR, pupilR, INK, 0);
    // After coffee the lid covers a little of the eye. Before coffee it sags and covers more.
    const sag = alert ? 0.02 : 0.16;
    const left = ly - outer * r * sag;
    const right = ly + outer * r * sag;
    ctx.fillStyle = FUR;
    ctx.beginPath();
    ctx.moveTo(x - r - 1, y - r - 1);
    ctx.lineTo(x + r + 1, y - r - 1);
    ctx.lineTo(x + r + 1, right);
    ctx.lineTo(x - r - 1, left);
    ctx.closePath();
    ctx.fill();
    line(ctx, [[x - r, left], [x + r, right]], INK, alert ? 1.45 : 1.8);
  });
}

export function drawFoxHead(ctx, { mood = "neutral", blink = false, mouthOpen = false, glasses = true, tilt = 0, yawnOpen = 1 } = {}) {
  ctx.save();
  ctx.rotate(tilt);
  const droop = mood === "alert" ? -0.08 : mood === "asleep" || mood === "groggy" || mood === "awake" ? 0.6 : 0.5;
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
    const low = lerp(16, 23, yawnOpen);
    const open = () => {
      ctx.beginPath();
      ctx.moveTo(21, 14);
      ctx.quadraticCurveTo(29, 9, 37, 13);
      ctx.quadraticCurveTo(36, low, 29, low);
      ctx.quadraticCurveTo(22, low - 1, 21, 14);
      ctx.closePath();
    };
    flat(ctx, open, "#6a2e34", 2, () => oval(ctx, 28, low - 0.5, 7, 3, "#c46a6a", 0));
  } else if (mood === "drink") {
    oval(ctx, 34, 14, 6, 3.2, "#6a2e34", 1.8);
  } else if (mouthOpen) {
    oval(ctx, 29, 14, 5, 2.4, "#6a2e34", 1.8);
  } else if (mood === "asleep") {
    curve(ctx, [22, 14], [29, 12.5], [36, 13.5], INK, 1.8);
  } else if (mood === "alert") {
    curve(ctx, [21, 14.6], [28, 13.6], [36, 14.4], INK, 1.9);
  } else {
    // Flat, slack mouth with a slightly drooping corner.
    curve(ctx, [20, 16.5], [27, 11.5], [37, 13.8], INK, 1.9);
  }

  drawEye(ctx, 18, -8, 5.6, mood, blink, 1);
  drawEye(ctx, 4, -7, 6.8, mood, blink, -1);
  // Sad, slack brows: outer ends low, inner ends slightly raised. Never a frown toward the nose.
  const lift = mood === "asleep" || mood === "yawn" ? 1.2 : mood === "alert" ? -1.1 : 0;
  curve(ctx, [-4, -12.2 + lift], [2, -13.4 + lift], [8, -14.6 + lift], INK, 1.45);
  curve(ctx, [11.5, -14.4 + lift], [15.5, -13.6 + lift], [19.5, -12.6 + lift], INK, 1.4);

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

function drawBentArm(ctx, sx, sy, ex, ey, hx, hy, color, sleeve = null) {
  noodle(ctx, [sx, sy], [(sx + ex) / 2, (sy + ey) / 2], [ex, ey], color, 4, 2.1);
  noodle(ctx, [ex, ey], [(ex + hx) / 2, (ey + hy) / 2], [hx, hy], color, 4, 2.1);
  oval(ctx, ex, ey, 2, 2, color, 0);
  if (sleeve) {
    const wx = lerp(ex, hx, 0.72);
    const wy = lerp(ey, hy, 0.72);
    noodle(ctx, [sx, sy], [(sx + ex) / 2, (sy + ey) / 2], [ex, ey], sleeve, 7, 2.1);
    noodle(ctx, [ex, ey], [(ex + wx) / 2, (ey + wy) / 2], [wx, wy], sleeve, 7, 2.1);
    oval(ctx, ex, ey, 3.5, 3.5, sleeve, 0);
  }
  drawHand(ctx, hx, hy, Math.atan2(hy - ey, hx - ex));
}

function drawFrontHead(ctx, { mood, blink, mouthOpen, glasses, tilt }) {
  ctx.save();
  ctx.rotate(tilt);
  drawEar(ctx, -15, -12, -0.85);
  drawEar(ctx, 15, -12, 0.85);
  if (glasses) {
    ctx.save();
    ctx.translate(-22, -12);
    ctx.rotate(-0.35);
    ctx.beginPath();
    ctx.rect(-12, -2, 18, 4);
    fillInk(ctx, "#f2c94c", 1.4);
    shape(ctx, [[6, -2], [11, 0], [6, 2]], "#ecd0aa", 1.1);
    ctx.restore();
  }
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.bezierCurveTo(16, -24, 25, -14, 25, -2);
    ctx.lineTo(31, 6);
    ctx.lineTo(24, 9);
    ctx.lineTo(27, 15);
    ctx.lineTo(19, 14);
    ctx.bezierCurveTo(12, 22, 6, 25, 0, 25);
    ctx.bezierCurveTo(-6, 25, -12, 22, -19, 14);
    ctx.lineTo(-27, 15);
    ctx.lineTo(-24, 9);
    ctx.lineTo(-31, 6);
    ctx.lineTo(-25, -2);
    ctx.bezierCurveTo(-25, -14, -16, -24, 0, -24);
    ctx.closePath();
  };
  flat(ctx, skull, FUR, L, () => {
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(-36, 4);
    ctx.quadraticCurveTo(-16, 10, -7, 2);
    ctx.quadraticCurveTo(0, -2, 7, 2);
    ctx.quadraticCurveTo(16, 10, 36, 4);
    ctx.lineTo(36, 32);
    ctx.lineTo(-36, 32);
    ctx.fill();
    softShade(ctx, skull, 16, -22, -16, 24, 0.16);
  });
  ctx.beginPath();
  ctx.moveTo(-9, -22);
  ctx.quadraticCurveTo(-11, -28, -16, -27);
  ctx.quadraticCurveTo(-8, -31, -1, -25);
  ctx.quadraticCurveTo(1, -30, -4, -32);
  ctx.quadraticCurveTo(5, -32, 7, -23);
  ctx.closePath();
  fillInk(ctx, FUR_DARK, 1.8);
  curve(ctx, [-20, 1], [-17, 5], [-18, 9], FUR_DARK, 1.4);
  curve(ctx, [20, 1], [17, 5], [18, 9], FUR_DARK, 1.4);

  // Snout pointing at the viewer.
  curve(ctx, [-6, -1], [-7, 4], [-9, 8], FUR_DARK, 1.3);
  curve(ctx, [6, -1], [7, 4], [9, 8], FUR_DARK, 1.3);
  oval(ctx, 0, 8, 5, 3.6, "#2a201c", 1.6);
  if (mouthOpen) {
    oval(ctx, 0, 17, 5.5, 2.8, "#6a2e34", 1.8);
  } else if (mood === "alert") {
    curve(ctx, [-6, 16.5], [0, 15.2], [6, 16.5], INK, 1.9);
  } else {
    curve(ctx, [-7, 18], [0, 14.5], [7, 18], INK, 1.9);
  }
  const browLift = mood === "alert" ? -1.1 : 0;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 11, -7);
    ctx.scale(-side, 1);
    drawEye(ctx, 0, 0, 6.4, mood, blink, -1);
    ctx.restore();
    // Outer end sits lower than the inner end, so the face stays sad instead of scowling.
    curve(ctx, [side * 19, -12.4 + browLift], [side * 13, -13.6 + browLift], [side * 7.2, -14.8 + browLift], INK, 1.45);
    if (glasses) {
      ctx.beginPath();
      ctx.arc(side * 11, -6, 9, 0, Math.PI * 2);
      ink(ctx, 2);
      line(ctx, [[side * 20, -8], [side * 25, -9]], INK, 1.7);
    }
  }
  if (glasses) curve(ctx, [-2, -8], [0, -10], [2, -8], INK, 1.7);
  ctx.restore();
}

function drawFrontTorso(ctx, sleep, work = false) {
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-13, -126);
    ctx.quadraticCurveTo(0, -132, 13, -126);
    ctx.bezierCurveTo(18, -108, 18, -86, 14, -68);
    ctx.quadraticCurveTo(0, -64, -14, -68);
    ctx.bezierCurveTo(-18, -86, -18, -108, -13, -126);
    ctx.closePath();
  };
  flat(ctx, body, work ? OVERALL : sleep ? FUR : SUIT, L, () => {
    if (work) {
      oval(ctx, -8, -98, 5, 9, "rgba(130,165,210,0.35)", 0);
      oval(ctx, 7, -75, 5, 4, "rgba(130,165,210,0.35)", 0);
      oval(ctx, -6, -76, 3, 2.4, "rgba(45,40,35,0.35)", 0);
      line(ctx, [[0, -126], [0, -66]], INK, 1.3);
      line(ctx, [[1.8, -124], [1.8, -68]], "#8aa6c8", 0.9);
      curve(ctx, [-20, -86], [0, -82], [20, -86], OVERALL_DARK, 2.4);
      line(ctx, [[-20, -87.5], [20, -87.5]], INK, 1);
      ctx.beginPath();
      ctx.rect(5, -116, 8, 8);
      fillInk(ctx, OVERALL_DARK, 1.1);
      ctx.beginPath();
      ctx.rect(-12, -117, 8, 4.5);
      fillInk(ctx, "#e6e1d4", 1);
      line(ctx, [[-10.5, -114.8], [-5.5, -114.8]], "#8a3030", 1.2);
      ctx.beginPath();
      ctx.rect(-12, -100, 8, 8);
      fillInk(ctx, "#5a6f86", 1.1);
      line(ctx, [[-10.5, -98.5], [-5.5, -98.5]], "#c9d3df", 0.8);
      line(ctx, [[-10.5, -93.5], [-5.5, -93.5]], "#c9d3df", 0.8);
    } else if (sleep) {
      ctx.fillStyle = CREAM;
      ctx.beginPath();
      ctx.ellipse(0, -102, 10, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      curve(ctx, [-13, -110], [-11, -106], [-12, -102], FUR_DARK, 1.4);
      curve(ctx, [13, -100], [11, -96], [12, -92], FUR_DARK, 1.4);
    } else {
      ctx.fillStyle = VEST;
      ctx.beginPath();
      ctx.moveTo(-22, -132);
      ctx.lineTo(-8, -128);
      ctx.lineTo(0, -108);
      ctx.lineTo(8, -128);
      ctx.lineTo(22, -132);
      ctx.lineTo(22, -82);
      ctx.quadraticCurveTo(0, -78, -22, -82);
      ctx.closePath();
      ctx.fill();
      ink(ctx, 1.8);
      line(ctx, [[0, -108], [0, -80]], INK, 1.4);
      for (const y of [-101, -91]) oval(ctx, 2.5, y, 1.4, 1.4, "#f3e2b8", 0.8);
      ctx.fillStyle = "#7a5636";
      ctx.fillRect(-22, -79, 44, 6);
      line(ctx, [[-22, -79], [22, -79]], INK, 1.4);
      line(ctx, [[-22, -73], [22, -73]], INK, 1.4);
      ctx.beginPath();
      ctx.rect(-3, -79.5, 6, 7);
      fillInk(ctx, "#e0c878", 1.2);
    }
    softShade(ctx, body, 14, -120, -16, -70, 0.2);
  });
  if (sleep) {
    const shorts = () => {
      ctx.beginPath();
      ctx.moveTo(-16, -84);
      ctx.quadraticCurveTo(0, -81, 16, -84);
      ctx.lineTo(18, -58);
      ctx.lineTo(2, -57);
      ctx.lineTo(0, -65);
      ctx.lineTo(-2, -57);
      ctx.lineTo(-18, -58);
      ctx.closePath();
    };
    flat(ctx, shorts, "#8fa3c4", L, () => {
      ctx.fillStyle = "#c9d4e6";
      for (let x = -18; x < 20; x += 6) ctx.fillRect(x, -86, 2.2, 32);
      ctx.fillStyle = "#6f84a8";
      ctx.fillRect(-20, -86, 40, 6);
      line(ctx, [[-20, -80], [20, -80]], INK, 1.4);
      softShade(ctx, shorts, 16, -84, -16, -58, 0.18);
    });
  } else if (work) {
    shape(ctx, [[-9, -129], [0, -126], [-5, -120], [-11, -125]], OVERALL_DARK, 1.6);
    shape(ctx, [[9, -129], [0, -126], [5, -120], [11, -125]], OVERALL_DARK, 1.6);
  } else {
    ctx.save();
    ctx.translate(-3, 6);
    drawBowTie(ctx);
    ctx.restore();
  }
}

function lotSmoke(state) {
  return state.scene === "lot" ? state.smoke : null;
}

function smokeHandPose(smoke) {
  if (!smoke) return null;
  const phase = smoke.phase;
  const u = smoke.t || 0;
  const drag = smoke.drag || 0;
  // Reach the filter, the tan end that goes in the mouth.
  if (phase === "take") {
    const k = Math.min(1, u / 70);
    return [lerp(22, 58, k), lerp(-78, -152, k)];
  }
  if (phase === "mouth") {
    const k = Math.min(1, u / 56);
    return [lerp(58, 34, k), lerp(-152, -132, k)];
  }
  if (phase === "smoking") return smoke.hand || [22, -68];
  if (phase === "toss") return smoke.hand || [22, -68];
  return null;
}

function foxSmokeTilt(state, smoke) {
  const talking = Boolean(state.talking && state.speaker === "nix");
  const dragLook = smoke?.phase === "smoking" && smoke.beat === "drag" ? -0.34 : 0;
  return (state.headTilt || 0) + (state.armsUp ? 0 : state.coffeeDrunk ? -0.06 : 0.12) + (talking ? Math.sin(state.t / 12) * 0.01 : 0) + (smoke?.lean || 0) * 0.08 + dragLook;
}

function drawFoxCigarette(ctx, state, smoke, front = false) {
  if (!smoke) return;
  const phase = smoke.phase;
  const u = smoke.t || 0;
  let mode = "none";
  if (phase === "take" && u > 48) mode = "hand";
  else if (phase === "mouth") mode = u > 42 ? "mouth" : "hand";
  else if (phase === "lean" || phase === "light") mode = "mouth";
  else if (phase === "smoking") mode = smoke.cig === "mouth" ? "mouth" : smoke.cig === "hand" ? "hand" : "none";
  else if (phase === "toss" && u < 34) mode = "hand";
  if (mode === "none" && !(phase === "smoking" && (smoke.puff || 0) > 0)) return;
  const litNow = (phase === "smoking" && smoke.lit !== 0 && smoke.beat !== "rest") || (phase === "light" && u > 58) || (phase === "toss" && u < 34);
  const glow = smoke.glow || 0;
  ctx.save();
  if (mode === "mouth") {
    if (front) {
      ctx.translate(0, state.coffeeDrunk ? -152 : -146);
      ctx.rotate(state.coffeeDrunk ? -0.04 : 0.04);
      // Filter sits in the lips; the lit end sticks out and down.
      ctx.translate(1.5, 16.4);
      ctx.rotate(0.42);
    } else {
      ctx.translate(8, state.coffeeDrunk ? -152 : -146);
      ctx.rotate(foxSmokeTilt(state, smoke));
      // Filter seated in the lips under the snout, cigarette angled down.
      ctx.translate(30.5, 14.4);
      ctx.rotate(0.38);
    }
  } else {
    const hand = smokeHandPose(smoke) || [32, -120];
    const hold = phase === "take" ? -1.25 : phase === "mouth" ? -1.05 : phase === "smoking" || phase === "toss" ? -0.22 : -0.55;
    // Seat the tan filter in the fingers. The cigarette is drawn over the paw so that end stays visible.
    const grip = phase === "smoking" || phase === "toss" ? 1 : 11;
    ctx.translate(hand[0] + Math.cos(hold) * grip, hand[1] + Math.sin(hold) * grip);
    ctx.rotate(hold);
  }
  if (mode !== "none") {
    ctx.beginPath();
    ctx.rect(0, -2.3, 28, 4.6);
    ctx.fillStyle = "#f4efe4";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "#d8b07a";
    ctx.fillRect(0, -2.3, 6.2, 4.6);
    ctx.strokeStyle = "#b08958";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(6.2, -2.3);
    ctx.lineTo(6.2, 2.3);
    ctx.stroke();
    if (litNow) {
      if (glow > 0.2) {
        ctx.globalAlpha = 0.35 + glow * 0.4;
        ctx.beginPath();
        ctx.ellipse(29.4, 0, 5.2, 4.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#f0a24a";
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.ellipse(28.6, 0, 2.8, 2.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = glow > 0.2 ? "#ff8a3a" : "#e07040";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(29.2, 0, 1.2, 1.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = glow > 0.2 ? "#ffe08a" : "#f0c14a";
      ctx.fill();
    }
  }
  ctx.restore();
  if (phase === "smoking" && smoke.beat === "light") {
    const hand = smoke.hand || [30, -118];
    ctx.save();
    ctx.translate(hand[0] - 8, hand[1] + 10);
    ctx.fillStyle = "#c45a3a";
    ctx.fillRect(-5, -10, 10, 14);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-5, -10, 10, 14);
    if (smoke.flame) {
      ctx.beginPath();
      ctx.ellipse(0, -16, 3.2, 5.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f0c14a";
      ctx.fill();
    }
    ctx.restore();
  }
  if (phase === "smoking" && (smoke.puff || 0) > 0) {
    const fade = smoke.puff;
    const rise = smoke.puffRise || 0;
    ctx.save();
    ctx.globalAlpha = 0.55 * fade;
    ctx.fillStyle = "#d8dde2";
    ctx.beginPath();
    ctx.ellipse(42 + rise * 16, -142 - rise * 40, 10 + rise * 7, 7 + rise * 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e8ecef";
    ctx.beginPath();
    ctx.ellipse(54 + rise * 20, -156 - rise * 48, 7 + rise * 5, 5 + rise * 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawFrontFox(ctx, state, pose, drawItem, { mood, blink, mouthOpen, gesture, sleep, work, talking }) {
  const arm = work ? drawWorkArm : drawArm;
  if (!state.noTail) {
    ctx.save();
    ctx.scale(state.facing || 1, 1);
    drawTail(ctx, -0.5 + Math.sin(state.t / 30) * 0.03);
    ctx.restore();
  }
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    if (work) {
      noodle(ctx, [7, -72], [9, -38], [9, -12], OVERALL, 7.5, 2.2);
      if (side > 0) {
        ctx.beginPath();
        ctx.roundRect(5.4, -44, 6.8, 8, 1.5);
        fillInk(ctx, "#5a6f86", 1.2);
      } else oval(ctx, 8.8, -26, 2.2, 3.4, OVERALL_WORN, 0);
      const boot = () => {
        ctx.beginPath();
        ctx.moveTo(4, -15);
        ctx.lineTo(14, -15);
        ctx.lineTo(15, -7);
        ctx.quadraticCurveTo(21, -5, 21, 2);
        ctx.lineTo(3, 2);
        ctx.closePath();
      };
      flat(ctx, boot, SHOE, 2.2, () => {
        ctx.fillStyle = "#3a3a3e";
        ctx.fillRect(2, -0.8, 20, 4);
        for (const y of [-12, -9.5]) line(ctx, [[7, y], [12, y]], "#6a6a70", 1.1);
      });
      ctx.restore();
      continue;
    }
    noodle(ctx, [7, -72], [9, -38], [9, -8], sleep ? FUR : SUIT, sleep ? 4.2 : 5, 2.2);
    if (sleep) oval(ctx, 11, -2, 6.5, 4, PAW, 2);
    else oval(ctx, 11.5, -2.5, 7.5, 5, "#5a4434", 2.2);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.rect(-5, -138, 10, 14);
  fillInk(ctx, CREAM, 2);
  drawFrontTorso(ctx, sleep, work);

  ctx.save();
  ctx.scale(-1, 1);
  arm(ctx, 13, -120, 21, -66 + gesture, false, 4, sleep);
  ctx.restore();

  ctx.save();
  ctx.translate(0, state.coffeeDrunk ? -152 : -146);
  drawFrontHead(ctx, {
    mood,
    blink,
    mouthOpen,
    glasses: state.glasses ?? !(sleep || work),
    tilt: talking ? Math.sin(state.t / 12) * 0.015 : state.coffeeDrunk ? -0.04 : 0.04,
  });
  ctx.restore();
  drawFoxCigarette(ctx, state, lotSmoke(state), true);

  let hx = talking ? 24 : 21;
  let hy = (talking ? -72 : -66) - gesture;
  if (pose) {
    hx = Math.max(18, pose.handX - 10);
    hy = pose.handY - 52;
  }
  arm(ctx, 13, -120, hx, hy, false, 4, sleep);
  if (pose && pose.tag) {
    drawItem(ctx, state, hx + 10, hy - 2, pose.rot);
    drawHand(ctx, hx, hy, 0);
  }
}

export function drawFox(ctx, state, pose, drawItem) {
  const talking = Boolean(state.talking && state.speaker === "nix");
  const slow = !state.coffeeDrunk && (state.scene === "home" || state.scene === "lot");
  const phase = state.t / (slow ? 6.6 : 3.8);
  const walk = state.walking ? Math.sin(phase) : 0;
  const dress = state.dress != null ? dressPose(state.dress) : null;
  const drink = state.drink != null ? drinkPose(state.drink) : null;
  const reach = state.buttonPress && !drink && !dress ? buttonPressPose(state) : state.lampReach != null && !drink && !dress ? reachPose(state) : null;
  const idle = !state.coffeeDrunk && !drink && !dress && !reach && state.scratch ? state.scratch : null;
  const yawn = idle?.kind === "yawn" ? yawnPose(idle.t) : null;
  const scratch = idle && !yawn ? scratchPose(idle.kind, idle.t) : null;
  const bob = drink || dress || reach ? 0 : state.walking ? -Math.abs(Math.cos(phase)) * (slow ? 1.4 : 2) : Math.sin(state.t / 36) * 0.8;
  const blink = state.t % 150 < 8;
  const yawning = yawn?.open > 0.15;
  const mood = drink?.drinking ? "drink" : yawning ? "yawn" : state.mood || (state.eyesClosed ? "asleep" : state.yawn ? "yawn" : state.coffeeDrunk ? "alert" : talking ? "talk" : "neutral");
  const mouthOpen = talking && Math.floor(state.t / 5) % 2 === 0;
  const gesture = talking ? Math.sin(state.t / 10) * 1.5 : 0;
  const work = Boolean(state.dressed) && state.sleepwear !== true;
  const sleep = !work && Boolean(state.sleepwear ?? state.scene === "home");
  const leg = work ? drawWorkLeg : drawLeg;
  const arm = work ? drawWorkArm : drawArm;
  if (drink || dress) pose = null;

  if (!state.noShadow) shadow(ctx, state.playerX + 2, state.playerY + 3, 26, 5, 0.2);

  ctx.save();
  ctx.translate(state.playerX, state.playerY + bob);

  // A quick squeeze sells the turn between the side view and the front view.
  const turn = state.nixTurnAt == null ? 1 : (state.t - state.nixTurnAt) / 10;
  const turning = turn >= 0 && turn < 1;
  const front = turning && turn < 0.5 ? !state.nixFacesPlayer : Boolean(state.nixFacesPlayer);
  if (turning) ctx.scale(0.72 + 0.28 * Math.abs(turn * 2 - 1), 1);
  if (front) {
    drawFrontFox(ctx, state, pose, drawItem, {
      mood,
      blink: mood === "neutral" || mood === "talk" || mood === "alert" ? blink : false,
      mouthOpen,
      gesture,
      sleep,
      work,
      talking,
    });
    ctx.restore();
    return;
  }

  ctx.scale(state.facing || 1, 1);
  const smoke = lotSmoke(state);

  const stride = slow ? 8 : 11;
  if (!state.noTail) drawTail(ctx, -0.4 + (state.walking ? walk * 0.06 : Math.sin(state.t / 30) * 0.03) - (scratch && state.scratch.kind === "butt" ? 0.25 * scratch.k : 0));

  if (dress) {
    const legs = [[-5, -8 - walk * stride, Math.max(0, -walk) * 2.5, true], [6, 9 + walk * stride, Math.max(0, walk) * 2.5, false]];
    legs.forEach(([hip, foot, up, back], i) => {
      const fx = foot + dress.shift[i];
      const fl = up + dress.lift[i];
      if (dress.legs[i]) drawWorkLeg(ctx, hip, fx, fl, back, false, dress.shoes[i]);
      else drawLeg(ctx, hip, fx, fl, back, true);
    });
    if (dress.clothes && dress.clothes.drop > 0.6) {
      const [hx0, hy0] = dress.hand;
      const c = Math.cos(dress.lean), sn = Math.sin(dress.lean);
      const ty = hy0 + 72;
      drawOverallPile(ctx, 4, hx0 * c - ty * sn, hx0 * sn + ty * c - 70);
    }
  } else {
    leg(ctx, -5, -8 - walk * stride, Math.max(0, -walk) * (slow ? 2.5 : 4), true, sleep);
    leg(ctx, 6, 9 + walk * stride, Math.max(0, walk) * (slow ? 2.5 : 4), false, sleep);
  }

  // Slumped upper body, leaning forward from the hips.
  ctx.save();
  ctx.translate(0, -70);
  ctx.rotate((dress ? dress.lean : drink ? drink.lean : reach ? reach.lean : scratch ? scratch.lean : state.armsUp ? 0.04 : state.coffeeDrunk ? -0.02 : 0.15) + (smoke?.lean || 0) * 0.22);
  ctx.translate(0, 72);

  const backScratch = scratch && (pose || state.scratch.kind === "butt");
  const dressArm = (sx, sy, [x, y], back) => {
    const zipping = !back && dress.torso >= 1 && dress.zip < 1;
    const ex = zipping ? 26 : (sx + x) / 2 + 6;
    const ey = zipping ? Math.max(-96, y + 12) : (sy + y) / 2 + 6;
    drawBentArm(ctx, sx, sy, ex, ey, x, y, back ? FUR_DARK : FUR, dress.sleeves ? (back ? OVERALL_DARK : OVERALL) : null);
  };
  const reachArm = (sx, sy, rx, ry, back) => {
    const k = reach.k;
    const tx = lerp(rx, reach.target[0], k);
    const ty = lerp(ry, reach.target[1], k);
    const ex = lerp((sx + rx) / 2 + 2, (sx + tx) / 2, k);
    const ey = lerp((sy + ry) / 2, (sy + ty) / 2 + 8, k);
    drawBentArm(ctx, sx, sy, ex, ey, tx, ty, back ? FUR_DARK : FUR, work ? (back ? OVERALL_DARK : OVERALL) : null);
  };
  const backReach = reach && pose;
  if (dress) dressArm(-6, -120, dress.back, true);
  else if (state.armsUp) arm(ctx, -6, -120, -22, -92, true, -4, sleep);
  else if (!backScratch && !backReach) arm(ctx, -6, -120, -12 - walk * 7, -64 + gesture, true, -2, sleep);

  if (dress) {
    if (dress.torso < 1) drawSleepTorso(ctx);
    if (dress.torso >= 0) {
      const top = lerp(-64, -134, dress.torso);
      ctx.save();
      ctx.beginPath();
      ctx.rect(-30, top, 60, 90);
      ctx.clip();
      drawWorkTorso(ctx);
      ctx.restore();
      if (dress.torso < 1) {
        ctx.beginPath();
        ctx.rect(-13, -72, 28, 10);
        fillInk(ctx, OVERALL, 1.6);
        ctx.beginPath();
        ctx.ellipse(1, top, 15, 4, 0, 0, Math.PI * 2);
        fillInk(ctx, OVERALL_DARK, 1.8);
      }
      if (dress.torso >= 1 && dress.zip < 1) drawZipper(ctx, dress.zip);
    }
  } else if (work) drawWorkTorso(ctx);
  else if (sleep) drawSleepTorso(ctx);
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
  const smokeHand = smokeHandPose(smoke);
  if (smokeHand && !drink && !dress && !reach && !scratch && !pose) {
    hx = smokeHand[0];
    hy = smokeHand[1];
  }
  const behind = pose && pose.behind;
  if (behind) {
    arm(ctx, 8, -120, hx, hy, false, 4, sleep);
    if (pose.tag) drawItem(ctx, state, hx + 8, hy - 2, pose.rot);
  }

  const scratchArm = (sx, sy, rx, ry, color) => {
    const k = scratch.k;
    const tx = lerp(rx, scratch.hand[0], k);
    const ty = lerp(ry, scratch.hand[1], k);
    const ex = lerp((sx + rx) / 2, scratch.elbow[0], k);
    const ey = lerp((sy + ry) / 2, scratch.elbow[1], k);
    drawBentArm(ctx, sx, sy, ex, ey, tx, ty, color, work ? (color === FUR_DARK ? OVERALL_DARK : OVERALL) : null);
    drawScratchMarks(ctx, scratch.marks[0], scratch.marks[1], state.scratch.t, k);
  };
  if (backScratch) scratchArm(-6, -120, -12, -64, FUR_DARK);
  if (backReach) reachArm(-6, -120, -12, -64, true);

  if (!sleep && !work) drawBowTie(ctx);
  ctx.save();
  ctx.translate(8, state.coffeeDrunk ? -152 : -146);
  drawFoxHead(ctx, {
    mood,
    blink: mood === "neutral" || mood === "talk" || mood === "alert" ? blink : false,
    mouthOpen,
    glasses: state.glasses ?? !(sleep || work),
    yawnOpen: yawning ? yawn.open : 1,
    tilt: dress ? dress.head : drink ? drink.head : reach ? reach.head : scratch ? scratch.head : yawn ? yawn.head : (state.headTilt || 0) + (state.armsUp ? 0 : state.coffeeDrunk ? -0.06 : 0.12) + (talking ? Math.sin(state.t / 12) * 0.01 : 0) + (smoke?.lean || 0) * 0.08 + (smoke?.phase === "smoking" && smoke.beat === "drag" ? -0.34 : 0),
  });
  ctx.restore();

  if (dress) {
    if (dress.clothes && dress.clothes.drop <= 0.6) drawLooseOverall(ctx, dress.clothes.at[0] + 4, dress.clothes.at[1], dress.clothes.drop);
    dressArm(dress.torso >= 1 && dress.zip < 1 ? 14 : 11, -116, dress.hand, false);
  } else if (drink) {
    const raised = Math.max(0, Math.min(1, (-64 - hy) / 50));
    const ex = lerp(hx + 2, 30, raised);
    const ey = lerp((hy - 116) / 2, -98, raised);
    drawBentArm(ctx, 11, -116, ex, ey, hx, hy, FUR, work ? OVERALL : null);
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
  } else if (reach && !backReach) {
    reachArm(11, -116, hx, hy, false);
  } else if (scratch && !backScratch) {
    scratchArm(11, -116, hx, hy, FUR);
  } else if (!behind) {
    arm(ctx, 11, -116, hx, hy, false, pose ? 0 : 3, sleep);
    if (pose && pose.tag) {
      drawItem(ctx, state, hx + 10, hy - 2, pose.rot);
      drawHand(ctx, hx, hy, 0);
    }
  }
  const smokeHandPhase = smoke?.phase;
  const holdingCig = smokeHand && !drink && !dress && !reach && !scratch && !pose && (
    (smokeHandPhase === "take" && (smoke.t || 0) > 48)
    || (smokeHandPhase === "mouth" && (smoke.t || 0) <= 42)
    || (smokeHandPhase === "smoking" && smoke.cig === "hand")
    || (smokeHandPhase === "toss" && (smoke.t || 0) < 34)
  );
  if (holdingCig) {
    const hold = smokeHandPhase === "take" ? -1.25 : smokeHandPhase === "mouth" ? -1.05 : smokeHandPhase === "smoking" || smokeHandPhase === "toss" ? -0.22 : -0.55;
    // Close the fingers on the filter end, the end that goes in the mouth.
    const reach = smokeHandPhase === "smoking" || smokeHandPhase === "toss" ? 2 : 14;
    drawHand(ctx, hx + Math.cos(hold) * reach, hy + Math.sin(hold) * reach, hold);
  }
  drawFoxCigarette(ctx, state, smoke);
  ctx.restore();
  ctx.restore();
}
