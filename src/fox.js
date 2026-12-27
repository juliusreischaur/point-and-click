import { INK, curve, fillInk, flat, ink, line, noodle, oval, shadow, shape, softShade } from "./art.js?v=fox-tired";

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

function drawEye(ctx, x, y, r, mood, blink) {
  if (mood === "asleep" || blink) {
    curve(ctx, [x - r, y], [x, y + r * 0.8], [x + r, y], INK, 2.2);
    return;
  }
  if (mood === "yawn") {
    line(ctx, [[x - r, y - 3], [x + r * 0.5, y], [x - r, y + 3]], INK, 2.2);
    return;
  }
  const wide = mood === "startled";
  const rr = wide ? r * 1.2 : r;
  const eye = () => {
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, Math.PI * 2);
  };
  // Eye bags.
  curve(ctx, [x - rr * 0.8, y + rr * 1.05], [x, y + rr * 1.75], [x + rr * 0.8, y + rr * 1.05], "#8a4a2a", 1.8);
  curve(ctx, [x - rr * 0.5, y + rr * 1.6], [x, y + rr * 2.1], [x + rr * 0.5, y + rr * 1.6], "#a85a30", 1.3);
  const lid = wide ? 0 : mood === "groggy" ? 0.7 : mood === "talk" ? 0.5 : 0.6;
  flat(ctx, eye, "#fbf3ea", 2, () => {
    line(ctx, [[x - rr, y + rr * 0.4], [x - rr * 0.4, y + rr * 0.3]], "#d98a80", 1);
    line(ctx, [[x - rr * 0.7, y + rr * 0.8], [x - rr * 0.3, y + rr * 0.5]], "#d98a80", 1);
    oval(ctx, x + rr * 0.35, y + rr * 0.15, wide ? 1.3 : 1.7, wide ? 1.3 : 1.7, INK, 0);
    if (lid) {
      const ly = y - rr + rr * 2 * lid;
      ctx.fillStyle = FUR;
      ctx.fillRect(x - rr - 1, y - rr - 1, rr * 2 + 2, ly - (y - rr) + 1);
      line(ctx, [[x - rr, ly], [x + rr, ly]], INK, 1.8);
    }
  });
}

export function drawFoxHead(ctx, { mood = "neutral", blink = false, mouthOpen = false, glasses = true, tilt = 0 } = {}) {
  ctx.save();
  ctx.rotate(tilt);
  const droop = mood === "asleep" || mood === "groggy" ? 0.45 : mood === "startled" ? -0.12 : 0.28;
  drawEar(ctx, 8, -14, 0.22 + droop * 0.4);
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

  // Messy, flattened tuft.
  ctx.beginPath();
  ctx.moveTo(-10, -21);
  ctx.lineTo(-8, -29);
  ctx.lineTo(-3, -24);
  ctx.lineTo(1, -31);
  ctx.lineTo(4, -24);
  ctx.lineTo(11, -27);
  ctx.lineTo(8, -21);
  ctx.closePath();
  fillInk(ctx, FUR_DARK, 1.8);
  // Worn cheek lines.
  curve(ctx, [-14, 0], [-11, 4], [-12, 8], FUR_DARK, 1.4);
  curve(ctx, [-17, -6], [-14, -3], [-15, 1], FUR_DARK, 1.3);

  oval(ctx, 49, 6, 4.4, 3.6, "#2a201c", 1.6);

  if (mood === "yawn") {
    const open = () => {
      ctx.beginPath();
      ctx.moveTo(16, 12);
      ctx.quadraticCurveTo(30, 10, 42, 12);
      ctx.quadraticCurveTo(37, 30, 26, 28);
      ctx.quadraticCurveTo(16, 24, 16, 12);
      ctx.closePath();
    };
    flat(ctx, open, "#6a2e34", 2, () => oval(ctx, 27, 27, 8, 4, "#c46a6a", 0));
  } else if (mouthOpen) {
    oval(ctx, 29, 14, 6, 3.8, "#6a2e34", 1.8, -0.1);
  } else if (mood === "startled") {
    oval(ctx, 29, 14, 3.4, 4.2, "#6a2e34", 1.8);
  } else if (mood === "asleep") {
    curve(ctx, [22, 13], [29, 16], [36, 13], INK, 1.8);
  } else {
    curve(ctx, [19, 15], [28, 10], [38, 13], INK, 2.1);
    line(ctx, [[19, 15], [17, 17]], INK, 1.6);
  }

  drawEye(ctx, 18, -8, 5.6, mood, blink);
  drawEye(ctx, 4, -7, 6.8, mood, blink);
  if (mood === "startled") {
    line(ctx, [[-3, -22], [10, -23]], INK, 2.2);
    line(ctx, [[14, -21], [23, -20]], INK, 2);
  } else if (mood === "asleep") {
    line(ctx, [[-3, -15], [10, -15]], INK, 2);
    line(ctx, [[14, -14], [23, -14]], INK, 1.8);
  } else {
    // Grumpy, furrowed brows.
    line(ctx, [[-4, -17], [11, -12]], INK, 2.6);
    line(ctx, [[13, -12], [24, -16]], INK, 2.3);
    line(ctx, [[11, -19], [12, -15]], FUR_DARK, 1.4);
  }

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

export function drawFox(ctx, state, pose, drawItem) {
  const talking = Boolean(state.talking && state.speaker === "nix");
  const phase = state.t / 3.8;
  const walk = state.walking ? Math.sin(phase) : 0;
  const bob = state.walking ? -Math.abs(Math.cos(phase)) * 2 : talking ? Math.sin(state.t / 5) * 1 : Math.sin(state.t / 36) * 0.8;
  const blink = state.t % 150 < 8;
  const mood = state.mood || (state.eyesClosed ? "asleep" : state.yawn ? "yawn" : talking ? "talk" : "neutral");
  const mouthOpen = talking && Math.floor(state.t / 5) % 2 === 0;
  const gesture = talking ? Math.sin(state.t / 6) * 5 : 0;
  const sleep = Boolean(state.sleepwear ?? state.scene === "home");

  if (!state.noShadow) shadow(ctx, state.playerX + 2, state.playerY + 3, 26, 5, 0.2);

  ctx.save();
  ctx.translate(state.playerX, state.playerY + bob);
  ctx.scale(state.facing || 1, 1);

  if (!state.noTail) drawTail(ctx, -0.28 + (state.walking ? walk * 0.06 : Math.sin(state.t / 30) * 0.03));

  drawLeg(ctx, -5, -8 - walk * 11, Math.max(0, -walk) * 4, true, sleep);
  drawLeg(ctx, 6, 9 + walk * 11, Math.max(0, walk) * 4, false, sleep);

  // Slumped upper body, leaning forward from the hips.
  ctx.save();
  ctx.translate(0, -70);
  ctx.rotate(state.armsUp ? 0 : 0.13);
  ctx.translate(0, 72);

  if (state.armsUp) drawArm(ctx, -6, -120, -40, -150, true, -8, sleep);
  else drawArm(ctx, -6, -120, -14 - walk * 7 - (talking ? 6 : 0), -66 + gesture - (talking ? 6 : 0), true, -2, sleep);

  if (sleep) drawSleepTorso(ctx);
  else drawTorso(ctx);

  ctx.beginPath();
  ctx.moveTo(-4, -126);
  ctx.lineTo(0, -138);
  ctx.lineTo(10, -137);
  ctx.lineTo(7, -126);
  ctx.closePath();
  fillInk(ctx, CREAM, 2);

  let hx = 18 + walk * 7;
  let hy = -66 - gesture;
  if (pose) {
    hx = pose.handX - 6;
    hy = pose.handY - 52;
  } else if (state.armsUp) {
    hx = 50;
    hy = -118;
  } else if (talking) {
    hx = 26;
    hy = -84 - gesture;
  }
  const behind = pose && pose.behind;
  if (behind) {
    drawArm(ctx, 8, -120, hx, hy, false, 4, sleep);
    if (pose.tag) drawItem(ctx, state, hx + 8, hy - 2, pose.rot);
  }

  if (!sleep) drawBowTie(ctx);
  ctx.save();
  ctx.translate(8, -146);
  drawFoxHead(ctx, {
    mood,
    blink: mood === "neutral" || mood === "talk" ? blink : false,
    mouthOpen,
    glasses: state.glasses ?? !sleep,
    tilt: (state.headTilt || 0) + (state.armsUp ? 0 : 0.08) + (talking ? Math.sin(state.t / 7) * 0.03 : 0),
  });
  ctx.restore();

  if (!behind) {
    drawArm(ctx, 11, -116, hx, hy, false, pose ? 0 : 3, sleep);
    if (pose && pose.tag) {
      drawItem(ctx, state, hx + 10, hy - 2, pose.rot);
      drawHand(ctx, hx, hy, 0);
    }
  }
  ctx.restore();
  ctx.restore();
}
