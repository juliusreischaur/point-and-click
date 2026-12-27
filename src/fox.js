import { INK, fillInk, ink, limb, line, oval, shaded, shadow, shape } from "./art.js?v=fox-art";

const FUR = "#e07b2e";
const FUR_DARK = "#b85a1e";
const FUR_LIGHT = "#f2a04e";
const CREAM = "#f6e7cc";
const CREAM_DARK = "#dcc39c";
const SUIT = "#3f6f8a";
const SUIT_DARK = "#2c5168";
const SUIT_LIGHT = "#5a8aa3";
const VEST = "#b8862e";
const VEST_DARK = "#8e6420";

function drawTail(ctx, sway) {
  ctx.save();
  ctx.translate(-12, -52);
  ctx.rotate(sway);
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(2, -6);
    ctx.bezierCurveTo(-30, -18, -58, -6, -64, 22);
    ctx.bezierCurveTo(-52, 34, -22, 28, 2, 8);
    ctx.closePath();
  };
  shaded(ctx, path, FUR, FUR_DARK, () => {
    ctx.beginPath();
    ctx.ellipse(-28, 26, 40, 12, -0.3, 0, Math.PI * 2);
    ctx.fill();
  }, 0, () => {
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(-44, -10);
    ctx.quadraticCurveTo(-36, 10, -46, 40);
    ctx.lineTo(-80, 40);
    ctx.lineTo(-80, -10);
    ctx.fill();
    ctx.fillStyle = CREAM_DARK;
    ctx.fillRect(-80, 22, 40, 20);
  });
  path();
  ink(ctx, 4);
  line(ctx, [[-44, -8], [-39, 8], [-45, 28]], INK, 2.5);
  ctx.restore();
}

function drawLeg(ctx, hipX, footX, lift, back) {
  const color = back ? SUIT_DARK : SUIT;
  const kneeX = (hipX + footX) / 2 + 3;
  limb(ctx, [[hipX, -50], [kneeX, -26 - lift / 2], [footX, -6 - lift]], color, 11, 3.5);
  ctx.save();
  ctx.translate(footX, -4 - lift);
  const boot = () => {
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(6, -8);
    ctx.quadraticCurveTo(8, -1, 18, 1);
    ctx.quadraticCurveTo(21, 8, 16, 9);
    ctx.lineTo(-9, 9);
    ctx.closePath();
  };
  shaded(ctx, boot, back ? "#3a2a20" : "#4a3426", "#2a1c14", () => ctx.fillRect(-12, 5, 36, 6), 3.5);
  ctx.restore();
}

function drawTorso(ctx) {
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-14, -104);
    ctx.quadraticCurveTo(2, -110, 16, -103);
    ctx.bezierCurveTo(24, -86, 26, -64, 20, -46);
    ctx.quadraticCurveTo(2, -40, -18, -46);
    ctx.bezierCurveTo(-24, -66, -22, -88, -14, -104);
    ctx.closePath();
  };
  shaded(ctx, body, SUIT, SUIT_DARK, () => {
    ctx.beginPath();
    ctx.moveTo(-30, -110);
    ctx.lineTo(-8, -110);
    ctx.quadraticCurveTo(-14, -76, -6, -40);
    ctx.lineTo(-30, -40);
    ctx.fill();
  }, 4, () => {
    ctx.fillStyle = SUIT_LIGHT;
    ctx.beginPath();
    ctx.ellipse(14, -84, 4, 12, 0.1, 0, Math.PI * 2);
    ctx.fill();
  });

  // Cardigan vest worn over the coveralls.
  const vest = () => {
    ctx.beginPath();
    ctx.moveTo(-15, -102);
    ctx.lineTo(-2, -100);
    ctx.lineTo(6, -82);
    ctx.lineTo(12, -100);
    ctx.lineTo(17, -101);
    ctx.bezierCurveTo(24, -86, 25, -70, 22, -58);
    ctx.quadraticCurveTo(2, -54, -19, -58);
    ctx.bezierCurveTo(-23, -74, -21, -90, -15, -102);
    ctx.closePath();
  };
  shaded(ctx, vest, VEST, VEST_DARK, () => ctx.fillRect(-30, -110, 20, 60), 3);
  line(ctx, [[6, -82], [7, -57]], INK, 2);
  for (const y of [-76, -66]) oval(ctx, 10, y, 1.8, 1.8, "#f0dcae", 0);


  // Tool belt with a rag and keys.
  ctx.beginPath();
  ctx.moveTo(-20, -56);
  ctx.quadraticCurveTo(2, -51, 22, -56);
  ctx.lineTo(21, -49);
  ctx.quadraticCurveTo(2, -44, -19, -49);
  ctx.closePath();
  fillInk(ctx, "#6b4a2c", 2.5);
  ctx.beginPath();
  ctx.rect(4, -54, 7, 7);
  fillInk(ctx, "#d8c070", 1.8);
  shape(ctx, [[-14, -50], [-4, -50], [-6, -34], [-10, -37], [-13, -33]], "#d9d2b8", 2.2);
  oval(ctx, 17, -46, 3.5, 3.5, "#c8ccd0", 1.8);
  line(ctx, [[17, -43], [19, -36]], "#c8ccd0", 2.2);
}

function drawBowTie(ctx) {
  shape(ctx, [[4, -99], [-6, -105], [-6, -93]], "#a8322c", 2.5);
  shape(ctx, [[4, -99], [14, -105], [14, -93]], "#a8322c", 2.5);
  oval(ctx, 4, -99, 3, 3.4, "#c8463c", 2);
}

function lerpN(a, b, t) {
  return a + (b - a) * t;
}

function drawArm(ctx, sx, sy, hx, hy, back, bend = 6) {
  const mx = lerpN(sx, hx, 0.45) + bend;
  const my = lerpN(sy, hy, 0.5);
  const sleeve = back ? SUIT_DARK : SUIT;
  limb(ctx, [[sx, sy], [mx, my], [hx, hy]], back ? FUR_DARK : FUR, 6.5, 3.2);
  limb(ctx, [[sx, sy], [mx, my]], sleeve, 10, 3.2);
  oval(ctx, mx, my, 6, 4, back ? SUIT : SUIT_LIGHT, 2.4, Math.atan2(hy - my, hx - mx) + Math.PI / 2);
  oval(ctx, hx, hy, 6.5, 6, back ? "#3a2a22" : "#4a3328", 3);
}

function drawEar(ctx, x, y, tilt, back, flop = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  const ear = () => {
    ctx.beginPath();
    ctx.moveTo(-11, 4);
    ctx.quadraticCurveTo(-10, -22, 2 + flop, -38 + flop * 0.4);
    ctx.quadraticCurveTo(12, -18, 11, 4);
    ctx.closePath();
  };
  shaded(ctx, ear, back ? FUR_DARK : FUR, "#3a2a22", () => ctx.fillRect(-20, -45, 50, 18), 0, () => {
    ctx.fillStyle = back ? "#b98a70" : "#e8b49a";
    ctx.beginPath();
    ctx.moveTo(-5, 2);
    ctx.quadraticCurveTo(-4, -14, 2 + flop * 0.5, -24);
    ctx.quadraticCurveTo(7, -12, 6, 2);
    ctx.fill();
  });
  ear();
  ink(ctx, 3.8);
  ctx.restore();
}

function drawEye(ctx, x, y, r, mood, blink) {
  if (mood === "asleep" || blink) {
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.quadraticCurveTo(x, y + r * 0.7, x + r, y);
    ink(ctx, 3);
    return;
  }
  if (mood === "yawn") {
    line(ctx, [[x - r, y - 3], [x + r * 0.6, y], [x - r, y + 3]], INK, 3);
    return;
  }
  const wide = mood === "startled";
  const ry = wide ? r * 1.25 : r * 0.95;
  const eye = () => {
    ctx.beginPath();
    ctx.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  };
  eye();
  ctx.fillStyle = "#fbf6ea";
  ctx.fill();
  ctx.save();
  ctx.shadowColor = "transparent";
  eye();
  ctx.clip();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + r * 0.35, y + (wide ? 0 : 1), wide ? 1.8 : 2.6, 0, Math.PI * 2);
  ctx.fill();
  const lid = wide ? 0 : mood === "groggy" ? 0.62 : mood === "talk" ? 0.3 : 0.42;
  if (lid) {
    ctx.fillStyle = FUR;
    ctx.fillRect(x - r - 1, y - ry - 1, r * 2 + 2, ry * 2 * lid + 1);
    line(ctx, [[x - r, y - ry + ry * 2 * lid], [x + r, y - ry + ry * 2 * lid]], INK, 2.6);
  }
  ctx.restore();
  eye();
  ink(ctx, 2.8);
}

export function drawFoxHead(ctx, { mood = "neutral", blink = false, mouthOpen = false, glasses = true, tilt = 0, t = 0 } = {}) {
  ctx.save();
  ctx.rotate(tilt);
  const earDroop = mood === "asleep" || mood === "groggy" ? 0.35 : mood === "startled" ? -0.15 : 0;
  drawEar(ctx, 10, -16, 0.25 + earDroop * 0.4, true);
  drawEar(ctx, -12, -14, -0.35 - earDroop, false, 6);

  if (glasses) {
  // Pencil tucked behind the ear.
  ctx.save();
  ctx.translate(-20, -16);
  ctx.rotate(-0.35);
  ctx.beginPath();
  ctx.rect(-18, -2.5, 28, 5);
  fillInk(ctx, "#f0c43a", 2);
  shape(ctx, [[10, -2.5], [16, 0], [10, 2.5]], "#e8c8a0", 1.6);
  ctx.restore();
  }

  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-24, 4);
    ctx.bezierCurveTo(-28, -22, -8, -30, 6, -26);
    ctx.bezierCurveTo(20, -23, 26, -12, 28, -4);
    ctx.bezierCurveTo(38, -2, 50, 2, 54, 8);
    ctx.bezierCurveTo(52, 16, 36, 20, 18, 22);
    ctx.bezierCurveTo(2, 26, -18, 22, -24, 4);
    ctx.closePath();
  };
  shaded(ctx, skull, FUR, FUR_DARK, () => {
    ctx.beginPath();
    ctx.ellipse(-22, 10, 14, 26, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }, 0, () => {
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.moveTo(-30, 8);
    ctx.quadraticCurveTo(-6, 14, 14, 4);
    ctx.quadraticCurveTo(34, 4, 60, 8);
    ctx.lineTo(60, 40);
    ctx.lineTo(-30, 40);
    ctx.fill();
    ctx.fillStyle = CREAM_DARK;
    ctx.beginPath();
    ctx.ellipse(10, 26, 40, 7, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = FUR_LIGHT;
    ctx.beginPath();
    ctx.ellipse(4, -20, 10, 3.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
  });
  skull();
  ink(ctx, 4.2);

  // Cheek ruff.
  ctx.beginPath();
  ctx.moveTo(-18, 4);
  ctx.lineTo(-31, 11);
  ctx.lineTo(-23, 14);
  ctx.lineTo(-27, 20);
  ctx.lineTo(-12, 19);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ink(ctx, 3);

  // Combed-over tuft.
  ctx.beginPath();
  ctx.moveTo(-8, -26);
  ctx.quadraticCurveTo(2, -38, 16, -30);
  ctx.quadraticCurveTo(8, -30, 6, -25);
  ctx.closePath();
  fillInk(ctx, FUR_DARK, 2.6);

  oval(ctx, 53, 8, 5.5, 4.5, "#2a1c16", 2.5);
  oval(ctx, 51.5, 6.5, 1.6, 1.2, "#8a7a70", 0);

  if (mood === "yawn") {
    const open = () => {
      ctx.beginPath();
      ctx.moveTo(18, 14);
      ctx.quadraticCurveTo(34, 12, 46, 14);
      ctx.quadraticCurveTo(40, 34, 28, 32);
      ctx.quadraticCurveTo(18, 28, 18, 14);
      ctx.closePath();
    };
    shaded(ctx, open, "#4a1e1a", "#c85a5a", () => {
      ctx.beginPath();
      ctx.ellipse(30, 30, 9, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }, 3);
  } else if (mouthOpen) {
    oval(ctx, 32, 16, 7, 4.5, "#4a1e1a", 2.5, -0.1);
  } else if (mood === "startled") {
    oval(ctx, 32, 16, 4, 5, "#4a1e1a", 2.5);
  } else if (mood === "asleep") {
    ctx.beginPath();
    ctx.moveTo(24, 15);
    ctx.quadraticCurveTo(32, 18, 40, 15);
    ink(ctx, 2.4);
  } else {
    ctx.beginPath();
    ctx.moveTo(22, 15);
    ctx.quadraticCurveTo(32, 17, 42, 13);
    ink(ctx, 2.6);
  }

  drawEye(ctx, 20, -8, 6.5, mood, blink);
  drawEye(ctx, 4, -7, 8, mood, blink);

  // Brows.
  const browLift = mood === "startled" ? -6 : mood === "groggy" ? 2 : 0;
  line(ctx, [[-4, -18 + browLift], [11, -19 + browLift + (mood === "neutral" ? 2 : 0)]], INK, 3);
  line(ctx, [[15, -17 + browLift], [25, -16 + browLift]], INK, 2.6);

  if (glasses) {
    const slide = mood === "groggy" ? 3 : mood === "startled" ? -3 : 0;
    ctx.save();
    ctx.translate(0, slide);
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "rgba(210, 236, 245, 0.22)";
    ctx.beginPath();
    ctx.arc(5, -6, 11, 0, Math.PI * 2);
    ctx.arc(22, -7, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(5, -6, 11, 0, Math.PI * 2);
    ink(ctx, 2.8);
    ctx.beginPath();
    ctx.arc(22, -7, 8.5, 0, Math.PI * 2);
    ink(ctx, 2.6);
    line(ctx, [[-6, -8], [-20, -10]], INK, 2.4);
    line(ctx, [[-1, -12], [3, -15]], "rgba(255,255,255,0.85)", 1.8);
    ctx.restore();
  }
  ctx.restore();
}

export function drawFox(ctx, state, pose, drawItem) {
  const talking = Boolean(state.talking && state.speaker === "nix");
  const phase = state.t / 3.4;
  const walk = state.walking ? Math.sin(phase) : 0;
  const bob = state.walking ? -Math.abs(Math.cos(phase)) * 3 : talking ? Math.sin(state.t / 5) * 1.2 : Math.sin(state.t / 30) * 0.6;
  const blink = state.t % 150 < 6;
  const mood = state.mood || (state.eyesClosed ? "asleep" : state.yawn ? "yawn" : talking ? "talk" : "neutral");
  const mouthOpen = talking && Math.floor(state.t / 5) % 2 === 0;
  const gesture = talking ? Math.sin(state.t / 6) * 8 : 0;

  if (!state.noShadow) shadow(ctx, state.playerX, state.playerY + 6, 34, 7, 0.3);

  ctx.save();
  ctx.translate(state.playerX, state.playerY + bob);
  ctx.scale(state.facing || 1, 1);

  if (!state.noTail) drawTail(ctx, state.walking ? walk * 0.08 : Math.sin(state.t / 25) * 0.04);

  // Far arm.
  const farX = -18 - walk * 10 - (talking ? 10 : 0);
  const farY = -52 + gesture - (talking ? 12 : 0);
  if (state.armsUp) drawArm(ctx, -8, -96, -44, -128, true, -8);
  else drawArm(ctx, -8, -96, farX, farY, true, -3);

  drawLeg(ctx, -8, -12 - walk * 12, Math.max(0, -walk) * 5, true);
  drawLeg(ctx, 9, 12 + walk * 12, Math.max(0, walk) * 5, false);
  drawTorso(ctx);

  // Neck.
  ctx.beginPath();
  ctx.moveTo(-6, -102);
  ctx.lineTo(-4, -118);
  ctx.lineTo(10, -118);
  ctx.lineTo(10, -102);
  ctx.closePath();
  fillInk(ctx, CREAM, 3);

  let hx = 24 + walk * 10;
  let hy = -52 - gesture;
  if (pose) {
    hx = pose.handX;
    hy = pose.handY - 30;
  } else if (state.armsUp) {
    hx = 58;
    hy = -92;
  } else if (talking) {
    hx = 32;
    hy = -70 - gesture;
  }
  const behind = pose && pose.behind;
  if (behind) {
    drawArm(ctx, 10, -96, hx, hy, false, 4);
    if (pose.tag) drawItem(ctx, state, hx + 8, hy - 2, pose.rot);
  }

  ctx.save();
  ctx.translate(4, -128);
  drawFoxHead(ctx, {
    mood,
    blink: mood === "neutral" || mood === "talk" ? blink : false,
    mouthOpen,
    glasses: state.glasses !== false,
    tilt: (state.headTilt || 0) + (talking ? Math.sin(state.t / 7) * 0.04 : 0),
    t: state.t,
  });
  ctx.restore();

  drawBowTie(ctx);
  if (!behind) {
    drawArm(ctx, 17, -90, hx, hy, false, pose ? 0 : 6);
    if (pose && pose.tag) {
      drawItem(ctx, state, hx + 10, hy - 2, pose.rot);
      oval(ctx, hx, hy, 6, 5.5, "#4a3328", 3);
    }
  }
  ctx.restore();
}

