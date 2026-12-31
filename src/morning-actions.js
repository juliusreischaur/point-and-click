import { BG_INK, INK, clamp01, curve, ease, fillInk, flat, ink, lerp, line, oval, poly, shadow, shape, softShade, weather, withInk } from "./art.js?v=dialogue-cuts-2";
import { OVERALL, OVERALL_DARK, drawBoot, drawFox } from "./fox.js?v=dialogue-cuts-2";
import { DRESS_X, SHOE_X, cupboardOpen, drawLooseOverall, overallInCupboard, shoesOnFloor } from "./dressing.js?v=dialogue-cuts-2";

export const MIRROR = { turn: 24, close: 64, back: 250, end: 280 };

export const CUPBOARD_SPOT = { id: "cupboard", name: "Kleiderschrank", x: 826, y: 104, w: 130, h: 320, approach: DRESS_X };

// The cupboard stands against the right wall. Its front faces into the room.
const FAR = { x: 834, top: 124, bottom: 336 };
const NEAR = { x: 912, top: 104, bottom: 420 };

function wall(u, v) {
  const x = lerp(FAR.x, NEAR.x, u);
  return [x, lerp(lerp(FAR.top, NEAR.top, u), lerp(FAR.bottom, NEAR.bottom, u), v)];
}

function panel(u0, v0, u1, v1) {
  return [wall(u0, v0), wall(u1, v0), wall(u1, v1), wall(u0, v1)];
}

function quad(ctx, pts, fill, width = 3.5, shade = 0.14) {
  const path = () => poly(ctx, pts);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys);
  const w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  flat(ctx, path, fill, width, () => {
    softShade(ctx, path, x0, y0, x0 + w, y0 + h, shade);
    weather(ctx, path, x0, y0, w, h, 0.8);
  });
}

export function drawCupboard(ctx, state) {
  withInk(BG_INK, 0.5, () => drawCupboardBody(ctx, state));
}

function drawCupboardBody(ctx, state) {
  const depth = 44;
  shadow(ctx, 890, 400, 70, 14, 0.16);

  // The end facing the viewer.
  quad(ctx, [[NEAR.x, NEAR.top], [NEAR.x + depth, NEAR.top], [NEAR.x + depth, NEAR.bottom], [NEAR.x, NEAR.bottom]], "#b3a48b", 4, 0.2);
  quad(ctx, panel(0, 0, 1, 1), "#d6c7ad", 4);

  const open = cupboardOpen(state);
  const inside = overallInCupboard(state);
  if (open > 0.01) {
    quad(ctx, panel(0.07, 0.04, 0.93, 0.86), "#5d5044", 3, 0.3);
    line(ctx, [wall(0.08, 0.14), wall(0.92, 0.14)], "#c8c0b2", 3);
    for (const u of [0.28, 0.52, 0.76]) {
      const [hx, hy] = wall(u, 0.14);
      curve(ctx, [hx, hy + 2], [hx + 4, hy - 6], [hx, hy - 3], null, 2);
      shape(ctx, [[hx - 8, hy + 10], [hx, hy + 3], [hx + 8, hy + 10]], "#b08a60", 2);
    }
    const [sx, sy] = wall(0.76, 0.14);
    shape(ctx, [[sx - 8, sy + 10], [sx + 8, sy + 10], [sx + 9, sy + 74], [sx - 9, sy + 70]], "#8c7a6a", 2.5);
    line(ctx, [wall(0.07, 0.74), wall(0.93, 0.74)], "#8a7a66", 4);
    if (inside) {
      const [ox, oy] = wall(0.4, 0.14);
      ctx.save();
      ctx.translate(ox, oy + 8);
      ctx.scale(0.8, 1.15);
      withInk(BG_INK, 0.8, () => drawLooseOverall(ctx, 0, 0, 0));
      ctx.restore();
    }
    // Both doors swing out toward the room.
    for (const [hinge, edge, out] of [[0.05, 0.49, -14], [0.95, 0.51, -20]]) {
      const h0 = wall(hinge, 0.03), h1 = wall(hinge, 0.87);
      const e0 = wall(edge, 0.03), e1 = wall(edge, 0.87);
      const t0 = [lerp(e0[0], h0[0] + out, open), lerp(e0[1], h0[1] + 12, open)];
      const t1 = [lerp(e1[0], h1[0] + out, open), lerp(e1[1], h1[1] + 14, open)];
      quad(ctx, [h0, t0, t1, h1], open > 0.5 ? "#cbbca2" : "#e0d3bb", 3, 0.1);
    }
  } else {
    for (const [u0, u1] of [[0.05, 0.49], [0.51, 0.95]]) {
      quad(ctx, panel(u0, 0.03, u1, 0.87), "#e0d3bb", 3, 0.1);
      shape(ctx, panel(u0 + 0.08, 0.08, u1 - 0.08, 0.82), "#d8cab0", 2);
    }
    for (const u of [0.43, 0.57]) {
      line(ctx, [wall(u, 0.4), wall(u, 0.52)], BG_INK, 5);
      line(ctx, [wall(u, 0.4), wall(u, 0.52)], "#9aa2aa", 3);
    }
    if (inside) {
      // A blue sleeve caught in the door.
      const [px, py] = wall(0.5, 0.6);
      shape(ctx, [[px - 2, py], [px + 5, py + 2], [px + 8, py + 28], [px + 1, py + 30]], OVERALL, 2.5);
      line(ctx, [[px + 1.5, py + 25], [px + 7.5, py + 23.5]], OVERALL_DARK, 2);
    }
    // Smart label.
    const [tx, ty] = wall(0.27, 0.13);
    ctx.beginPath();
    ctx.roundRect(tx - 5, ty - 4, 11, 9, 2);
    fillInk(ctx, "#2e3238", 2);
    ctx.fillStyle = "#7fe0d0";
    ctx.fillRect(tx - 2, ty - 1, 5, 2);
  }
  quad(ctx, panel(0.05, 0.89, 0.95, 0.97), "#cdbfa6", 2.5, 0.1);
  line(ctx, [wall(0.4, 0.93), wall(0.6, 0.93)], null, 3);

  // Black work shoes waiting in front of the cupboard.
  const shoes = shoesOnFloor(state);
  if (shoes > 0) {
    shadow(ctx, SHOE_X + 4, 395, 24, 5, 0.18);
    withInk(INK, 1, () => {
      drawBoot(ctx, SHOE_X - 8, 388, true);
      if (shoes > 1) drawBoot(ctx, SHOE_X + 9, 388, false);
    });
  }
}

export function drawPhoneShape(ctx, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.roundRect(-10, -17, 20, 34, 4);
  fillInk(ctx, "#2a2e34", 2);
  ctx.beginPath();
  ctx.roundRect(-7.5, -14.5, 15, 29, 2.5);
  ctx.fillStyle = "#3e5a78";
  ctx.fill();
  ctx.fillStyle = "#fff8ec";
  ctx.fillRect(-4.5, -9, 9, 2.5);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fillRect(-4.5, -2, 9, 2);
  ctx.fillRect(-4.5, 2.5, 6, 2);
  ctx.fillStyle = "#7fe0a0";
  ctx.fillRect(-4.5, 8, 3.5, 3.5);
  ctx.fillStyle = "#ff9a5a";
  ctx.fillRect(1, 8, 3.5, 3.5);
  ctx.restore();
}

export function mirrorCamera(m) {
  if (m < MIRROR.turn) return { x: 480, y: 270, z: 1, r: 0 };
  if (m < MIRROR.close) {
    const k = ease((m - MIRROR.turn) / (MIRROR.close - MIRROR.turn));
    return { x: lerp(480, 630, k), y: lerp(270, 230, k), z: lerp(1, 2.1, k), r: 0 };
  }
  const k = ease((m - MIRROR.back) / (MIRROR.end - MIRROR.back));
  return { x: lerp(630, 480, k), y: lerp(230, 270, k), z: lerp(2.1, 1, k), r: 0 };
}

export function mirrorCloseUp(m) {
  return m != null && m >= MIRROR.close && m < MIRROR.back;
}

// Fox's reflection inside the small bedroom mirror.
export function drawMirrorReflection(ctx, state) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(614, 138, 64, 130, 12);
  ctx.clip();
  ctx.globalAlpha = 0.85;
  ctx.translate(664, 296);
  ctx.scale(0.7, 0.7);
  drawFox(ctx, { ...state, playerX: 0, playerY: 0, facing: -1, walking: false, talking: false, noShadow: true, noTail: true, nixFacesPlayer: false, nixTurnAt: null, headTilt: -0.1 }, null, () => {});
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(614, 138, 64, 130, 12);
  ctx.clip();
  ctx.fillStyle = "rgba(196,216,222,0.28)";
  ctx.fillRect(614, 138, 64, 130);
  line(ctx, [[624, 176], [644, 152]], "rgba(238,246,248,0.8)", 4);
  ctx.restore();
}

function drawFoxFromBehind(ctx, state) {
  const fur = "#d6772f";
  const furDark = "#b85e24";
  const dressed = Boolean(state.dressed);
  // Neck running down into the shoulders.
  const neck = () => {
    ctx.beginPath();
    ctx.moveTo(-44, 40);
    ctx.quadraticCurveTo(-30, 100, -48, 150);
    ctx.lineTo(52, 150);
    ctx.quadraticCurveTo(32, 100, 44, 40);
    ctx.closePath();
  };
  flat(ctx, neck, fur, 1.6, () => softShade(ctx, neck, 30, 60, -30, 150, 0.25));
  const back = () => {
    ctx.beginPath();
    ctx.moveTo(-96, 440);
    ctx.bezierCurveTo(-100, 250, -90, 140, -44, 120);
    ctx.quadraticCurveTo(2, 132, 48, 120);
    ctx.bezierCurveTo(94, 140, 104, 250, 104, 440);
    ctx.closePath();
  };
  flat(ctx, back, dressed ? OVERALL : fur, 1.6, () => {
    if (dressed) {
      line(ctx, [[2, 150], [4, 440]], OVERALL_DARK, 3);
      curve(ctx, [-100, 230], [0, 205], [110, 235], OVERALL_DARK, 3);
      oval(ctx, 46, 300, 22, 30, "rgba(130,165,210,0.35)", 0);
      ctx.beginPath();
      ctx.rect(-66, 270, 34, 34);
      fillInk(ctx, "#5a6f86", 1.2);
    } else {
      curve(ctx, [-30, 220], [-22, 260], [-28, 300], furDark, 3);
      curve(ctx, [30, 250], [38, 290], [32, 330], furDark, 3);
    }
    softShade(ctx, back, 80, 150, -90, 420, 0.25);
  });
  if (dressed) {
    ctx.beginPath();
    ctx.moveTo(-44, 112);
    ctx.quadraticCurveTo(2, 126, 48, 112);
    ctx.lineTo(58, 140);
    ctx.quadraticCurveTo(2, 154, -54, 140);
    ctx.closePath();
    fillInk(ctx, OVERALL_DARK, 1.4);
  }

  for (const [x, tilt] of [[-52, -0.8], [50, 0.75]]) {
    ctx.save();
    ctx.translate(x, -44);
    ctx.rotate(tilt);
    const ear = () => {
      ctx.beginPath();
      ctx.moveTo(-28, 10);
      ctx.quadraticCurveTo(-24, -56, 2, -98);
      ctx.quadraticCurveTo(30, -50, 28, 10);
      ctx.closePath();
    };
    flat(ctx, ear, furDark, 1.6, () => {
      ctx.fillStyle = "#3e302a";
      ctx.fillRect(-40, -120, 80, 60);
    });
    ctx.restore();
  }
  // Snout peeking past the cheek toward the mirror.
  const snout = () => {
    ctx.beginPath();
    ctx.moveTo(50, -14);
    ctx.bezierCurveTo(100, -10, 140, 4, 150, 20);
    ctx.bezierCurveTo(140, 40, 100, 50, 50, 52);
    ctx.closePath();
  };
  flat(ctx, snout, fur, 1.6, () => {
    ctx.fillStyle = "#e8dcc4";
    ctx.beginPath();
    ctx.moveTo(50, 22);
    ctx.quadraticCurveTo(100, 14, 160, 24);
    ctx.lineTo(160, 60);
    ctx.lineTo(50, 60);
    ctx.fill();
  });
  oval(ctx, 148, 20, 11, 9, "#2a201c", 1.2);

  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-84, 20);
    ctx.bezierCurveTo(-94, -56, -40, -86, 4, -84);
    ctx.bezierCurveTo(60, -82, 92, -44, 88, 14);
    ctx.lineTo(102, 34);
    ctx.lineTo(78, 40);
    ctx.bezierCurveTo(56, 82, -46, 84, -72, 48);
    ctx.lineTo(-98, 44);
    ctx.lineTo(-84, 30);
    ctx.closePath();
  };
  flat(ctx, skull, fur, 1.6, () => {
    ctx.fillStyle = "#e8dcc4";
    ctx.beginPath();
    ctx.moveTo(64, 24);
    ctx.quadraticCurveTo(84, 14, 110, 18);
    ctx.lineTo(110, 60);
    ctx.lineTo(74, 52);
    ctx.fill();
    curve(ctx, [-26, -44], [-10, -16], [-18, 20], furDark, 3);
    curve(ctx, [18, -36], [30, -8], [22, 28], furDark, 3);
    softShade(ctx, skull, 60, -80, -80, 80, 0.22);
  });
  ctx.beginPath();
  ctx.moveTo(-28, -78);
  ctx.quadraticCurveTo(-38, -102, -52, -98);
  ctx.quadraticCurveTo(-24, -112, -4, -90);
  ctx.quadraticCurveTo(2, -108, -12, -114);
  ctx.quadraticCurveTo(18, -112, 20, -82);
  ctx.closePath();
  fillInk(ctx, furDark, 1.4);
}

export function drawMirrorCloseUp(ctx, W, H, state, drawItem) {
  const m = state.mirrorLook;
  const k = clamp01((m - MIRROR.close) / (MIRROR.back - MIRROR.close));
  const z = lerp(1, 1.06, ease(k));
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(z, z);
  ctx.translate(-W / 2, -H / 2);

  const wallPath = () => poly(ctx, [[-40, -40], [W + 40, -40], [W + 40, H + 40], [-40, H + 40]]);
  flat(ctx, wallPath, "#e9e7de", 0, () => {
    weather(ctx, wallPath, -40, -40, W + 80, H + 80, 1);
    softShade(ctx, wallPath, 500, 0, 500, H, 0.12);
  });

  const frame = () => { ctx.beginPath(); ctx.roundRect(330, 60, 470, 560, 70); };
  const glass = () => { ctx.beginPath(); ctx.roundRect(358, 88, 414, 520, 50); };
  withInk(BG_INK, 0.8, () => {
    flat(ctx, frame, "#3c4248", 4, () => weather(ctx, frame, 330, 60, 470, 560, 1));
    flat(ctx, glass, "#c4d8de", 3, () => {
      // Reflected room behind Fox.
      ctx.fillStyle = "#b6ccd2";
      ctx.fillRect(358, 88, 150, 520);
      ctx.fillStyle = "#d9d2c2";
      ctx.fillRect(640, 170, 110, 90);
      ctx.fillStyle = "#c9a98c";
      ctx.fillRect(358, 470, 414, 140);
    });
  });

  ctx.save();
  glass();
  ctx.clip();
  const lean = Math.sin(k * Math.PI) * 0.04;
  ctx.save();
  ctx.translate(610, 720);
  ctx.scale(2.8, 2.8);
  const held = state.heldItem || state.selectedItem;
  const pose = held ? { handX: 46, handY: -32, tag: true, behind: false, rot: -0.18 } : null;
  withInk(INK, 0.6, () => drawFox(ctx, {
    ...state,
    playerX: 0,
    playerY: 0,
    facing: -1,
    walking: false,
    talking: false,
    noShadow: true,
    noTail: true,
    nixFacesPlayer: false,
    nixTurnAt: null,
    headTilt: -0.16 + lean,
    t: m,
  }, pose, drawItem || (() => {})));
  ctx.restore();
  ctx.fillStyle = "rgba(196,216,222,0.18)";
  ctx.fillRect(358, 88, 414, 520);
  line(ctx, [[400, 250], [480, 150]], "rgba(238,246,248,0.75)", 12);
  line(ctx, [[420, 320], [540, 170]], "rgba(238,246,248,0.6)", 7);
  ctx.fillStyle = "#c0602a";
  ctx.font = "bold 30px Trebuchet MS, sans-serif";
  ctx.fillText("IQ ?", 680, 500);
  ctx.restore();
  withInk(BG_INK, 0.8, () => { glass(); ink(ctx, 3); });

  ctx.save();
  ctx.translate(220, 270 + Math.sin(m / 30) * 2);
  ctx.scale(1.15, 1.15);
  withInk(INK, 1.4, () => drawFoxFromBehind(ctx, state));
  ctx.restore();
  ctx.restore();
}
