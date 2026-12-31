import { drawFox } from "./fox.js?v=elevator-press";
import * as home from "./home.js?v=elevator-press";
import { CUP_CORNER, DRINK, SCRATCH_LEN } from "./morning.js?v=live-check";
import { DRESS, DRESS_X, SHOE_X } from "./dressing.js?v=live-check";
import * as commute from "./commute.js?v=reception-hands-behind";
import * as office from "./office.js?v=live-check";
import * as work from "./work.js?v=reception-hands-behind";
import { FOX_CAR, drawCar, drawCarRear } from "./car.js?v=elevator-press";

const MORNING_FRAMES = {
  "frame-belly": { scratch: { kind: "belly", t: 50 } },
  "frame-butt": { scratch: { kind: "butt", t: 50 } },
  "frame-yawn": { scratch: { kind: "yawn", t: 55 } },
  "frame-grab": { drink: DRINK.grab + 6 },
  "frame-sip": { drink: DRINK.sip + 40 },
  "frame-swirl": { drink: DRINK.lower + 38 },
  "frame-last": { drink: DRINK.last + 45 },
  "frame-throw": { drink: DRINK.release - 4 },
};

export const WAKE = home.WAKE;
export const HOME_SPOTS = home.HOME_SPOTS;
export const HOME_START_X = home.HOME_START_X;
export const MIRROR = home.MIRROR;
export const OFFICE_SPOTS = office.OFFICE_SPOTS;
export const OFFICE_START_X = office.OFFICE_START_X;
export const LOT_DOOR_X = office.LOT_DOOR_X;

const INK = "#16120e";

function strokeFill(ctx, fill, width = 5) {
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

function ellipse(ctx, x, y, rx, ry, fill, width = 5) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  strokeFill(ctx, fill, width);
}

function wash(ctx, color, blobs) {
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.fillStyle = color;
  for (const [x, y, rx, ry] of blobs) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function applyDialogueCam(ctx, W, H, state) {
  const cam = state.dialogueCam;
  if (!cam || cam.z <= 1.01) return false;
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(cam.z, cam.z);
  ctx.translate(-cam.cx, -cam.cy);
  return true;
}

export function drawScene(ctx, W, H, state, FLOOR_Y) {
  const door = state.doorAnim;
  if (door?.kind === "board") {
    commute.drawLotBoard(ctx, state, door.t);
    return;
  }
  if (door?.kind === "lot-out") {
    commute.drawLotExit(ctx, state, door.t);
    return;
  }
  if (door?.kind === "garage-out") {
    commute.drawGarageExit(ctx, state, door.t);
    return;
  }
  if (door?.kind === "building-in") {
    commute.drawLotEnter(ctx, state, door.t);
    return;
  }
  if (door?.kind === "building-out") {
    work.drawReceptionPass(ctx, state, door.t);
    return;
  }
  if (door?.kind === "office-in") {
    const open = Math.min(1, door.t / 10) * (1 - Math.min(1, Math.max(0, (door.t - 28) / 12)));
    const step = Math.min(1, Math.max(0, (door.t - 10) / 16));
    work.drawCorridor(ctx, { ...state, doorOpen: open }, drawLayer, () => {
      if (step > 0.8) return;
      drawNix(ctx, { ...state, playerX: state.playerX + (780 - state.playerX) * step, playerY: 392 - 16 * step, facing: 1, walking: step < 1 });
    });
    return;
  }
  if (door?.kind === "office-out") {
    office.drawOfficeLeave(ctx, state, door.t, (step) => {
      const fx = state.playerX + (800 - state.playerX) * step;
      drawNix(ctx, { ...state, playerX: fx, playerY: 392 - 18 * step, facing: 1, walking: step < 1 });
    });
    return;
  }
  if (door?.kind === "home-in") {
    commute.drawHallEnter(ctx, state, door.t, drawHeldItem);
    return;
  }
  const c = state.commute;
  if (c?.kind === "out" || (c?.kind === "leave" && c.t < commute.LEAVE.hall)) {
    const span = c.kind === "out" ? commute.OUT.end : commute.LEAVE.hall;
    const k = Math.min(1, c.t / span);
    if (c.kind === "out" && k >= 0.8) {
      commute.drawHallPlay(ctx, { ...state, nearby: null }, drawLayer, () => {
        drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, {
          ...state,
          playerX: commute.HALL_DOOR_X,
          playerY: FLOOR_Y,
          facing: 1,
          walking: false,
        }));
      });
      return;
    }
    home.drawHome(ctx, W, H, { ...state, nearby: null, hover: null }, drawLayer, () => {
      drawNix(ctx, { ...state, playerX: state.playerX + (790 - state.playerX) * k, playerY: 392 - 60 * k, facing: 1, walking: k < 1 });
    }, drawHeldItem);
    return;
  }
  if (c?.kind === "leave") {
    commute.drawLeave(ctx, state, c.t);
    return;
  }
  if (c?.kind === "drive") {
    commute.drawDrive(ctx, state, c.t);
    return;
  }
  if (c?.kind === "return") {
    commute.drawReturn(ctx, state, c.t);
    return;
  }
  if (c?.kind === "up" || c?.kind === "down") {
    commute.drawRide(ctx, state, c.t, c.kind);
    return;
  }
  if (state.scene === "car") {
    commute.drawCarScene(ctx, state, drawLayer);
    ctx.save();
    commute.applyCabinCamera(ctx);
    drawClickMark(ctx, state);
    ctx.restore();
    return;
  }
  if (state.scene === "lot") {
    commute.drawLot(ctx, state, drawLayer, () => drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, state)));
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "office") {
    office.drawOffice(ctx, state, drawLayer, () => drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, state)));
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "reception") {
    work.drawReception(ctx, state, drawLayer, () => drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, state)));
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "corridor") {
    work.drawCorridor(ctx, state, drawLayer, () => drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, state)));
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "garage") {
    commute.drawGaragePlay(ctx, state, drawLayer, () => drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, state)));
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "hall") {
    commute.drawHallPlay(ctx, state, drawLayer, () => drawLayer(ctx, state, "nix", (g = ctx) => drawNix(g, state)));
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "home") {
    home.drawHome(ctx, W, H, state, drawLayer, (extra) => drawLayer(ctx, state, "nix", (c = ctx) => drawNix(c, extra ? { ...state, ...extra } : state)), drawHeldItem);
    drawClickMark(ctx, state);
    return;
  }
  if (state.scene === "next") {
    const zoomed = applyDialogueCam(ctx, W, H, state);
    drawNextScene(ctx, W, H, state, FLOOR_Y);
    if (zoomed) ctx.restore();
    return;
  }
  if (state.scene === "third") {
    drawThirdScene(ctx, W, H, state, FLOOR_Y);
    return;
  }
  const zoomed = applyDialogueCam(ctx, W, H, state);
  drawBackdrop(ctx, W, H, FLOOR_Y);
  drawWallBits(ctx, W);
  drawLayer(ctx, state, "sign", (c = ctx) => drawSign(c, state));
  drawLayer(ctx, state, "lamp", (c = ctx) => drawLamp(c, state), (c = ctx) => drawLamp(c, state, false));
  drawLayer(ctx, state, "crate", (c = ctx) => drawCrate(c));
  drawLayer(ctx, state, "hatch", (c = ctx) => drawHatch(c, state));
  drawLayer(ctx, state, "mara", (c = ctx) => drawMara(c, state));
  drawLayer(ctx, state, "puddle", (c = ctx) => drawPuddle(c));
  drawLayer(ctx, state, "tag", (c = ctx) => drawTag(c, state));
  drawLayer(ctx, state, "nix", (c = ctx) => drawNix(c, state));
  drawRain(ctx, W, H, state);
  drawClickMark(ctx, state);
  if (zoomed) ctx.restore();
}

function drawBackdrop(ctx, W, H, FLOOR_Y) {
  ctx.fillStyle = "#35506a";
  ctx.fillRect(0, 0, W, H);
  wash(ctx, "#2a4258", [
    [120, 70, 180, 70],
    [420, 40, 220, 80],
    [760, 90, 200, 70],
  ]);
  wash(ctx, "#4a6a82", [
    [200, 30, 90, 28],
    [610, 50, 110, 32],
  ]);

  ctx.fillStyle = "#6a7a68";
  ctx.fillRect(0, 168, W, 210);
  wash(ctx, "#7d8c74", [
    [80, 220, 140, 50],
    [340, 250, 180, 60],
    [700, 210, 160, 55],
  ]);
  wash(ctx, "#4f6158", [
    [500, 300, 200, 40],
    [40, 310, 90, 30],
    [860, 250, 70, 40],
  ]);
  wash(ctx, "#8a9478", [
    [250, 200, 80, 24],
    [620, 280, 90, 22],
  ]);

  ctx.strokeStyle = "#2a332c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 168);
  ctx.lineTo(W, 168);
  ctx.stroke();
  for (let x = 40; x < W; x += 118) {
    ctx.beginPath();
    ctx.moveTo(x, 168);
    ctx.lineTo(x + 8, 360);
    ctx.stroke();
  }

  ctx.fillStyle = "#8a7a5c";
  ctx.fillRect(0, 360, W, H - 360);
  wash(ctx, "#9a8a68", [
    [180, 430, 160, 40],
    [520, 470, 200, 36],
    [820, 420, 120, 30],
  ]);
  wash(ctx, "#6f6248", [
    [300, 500, 140, 28],
    [70, 460, 80, 22],
  ]);

  ctx.strokeStyle = "#3f3828";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.lineTo(W, 360);
  ctx.stroke();

  ctx.strokeStyle = "rgba(50, 44, 32, 0.45)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(20 + i * 110, 378);
    ctx.lineTo(70 + i * 110, 530);
    ctx.stroke();
  }

  ctx.fillStyle = "#3a3428";
  ctx.fillRect(0, FLOOR_Y + 18, W, 10);
}

function drawWallBits(ctx, W) {
  ctx.fillStyle = "#3d3830";
  ctx.fillRect(W - 24, 150, 24, 212);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.strokeRect(W - 24, 150, 24, 212);

  ctx.strokeStyle = "#2a2820";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(210, 168);
  ctx.quadraticCurveTo(250, 210, 300, 176);
  ctx.stroke();

  ctx.fillStyle = "#6a5a3a";
  ctx.fillRect(300, 188, 54, 18);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(300, 188, 54, 18);
}

function drawSign(ctx, state) {
  ctx.fillStyle = "#c4a46a";
  ctx.fillRect(36, 86, 168, 82);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(36, 86, 168, 82);
  ctx.fillStyle = "#8a3030";
  ctx.fillRect(36, 86, 168, 10);
  ctx.fillStyle = state.t % 100 < 88 ? "#2a2418" : "#6a5a3a";
  ctx.font = "bold 18px Trebuchet MS, sans-serif";
  ctx.fillText("ERSTE SZENE", 48, 128);
  ctx.font = "14px Trebuchet MS, sans-serif";
  ctx.fillText("NACHTFRACHT", 62, 150);
}

function drawLamp(ctx, state, glowOn = true) {
  const x = 468;
  const baseY = 358;

  ctx.beginPath();
  ctx.ellipse(x, baseY, 16, 6, 0, 0, Math.PI * 2);
  strokeFill(ctx, "#3d3830", 4);

  ctx.beginPath();
  ctx.moveTo(x, baseY - 4);
  ctx.lineTo(x, 198);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, baseY - 6);
  ctx.lineTo(x, 202);
  ctx.strokeStyle = "#5c5648";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, 204);
  ctx.quadraticCurveTo(x, 176, 490, 170);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, 204);
  ctx.quadraticCurveTo(x, 180, 488, 174);
  ctx.strokeStyle = "#5c5648";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(458, 142);
  ctx.lineTo(516, 142);
  ctx.lineTo(506, 170);
  ctx.lineTo(468, 170);
  ctx.closePath();
  strokeFill(ctx, "#e0b14a", 4);
  ctx.beginPath();
  ctx.rect(476, 170, 22, 8);
  strokeFill(ctx, "#f3e6d0", 3);

  if (!glowOn) return;
  const flicker = 0.22 + Math.sin(state.t / 7) * 0.05;
  const glow = ctx.createRadialGradient(492, 178, 6, 492, 240, 150);
  glow.addColorStop(0, `rgba(240, 210, 120, ${flicker})`);
  glow.addColorStop(1, "rgba(240, 210, 120, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(330, 120, 300, 240);
}

function drawCrate(ctx) {
  ctx.beginPath();
  ctx.rect(158, 300, 122, 78);
  strokeFill(ctx, "#b07a42", 5);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(158, 300);
  ctx.lineTo(280, 378);
  ctx.moveTo(280, 300);
  ctx.lineTo(158, 378);
  ctx.stroke();
  ctx.fillStyle = "#8a3030";
  ctx.fillRect(174, 318, 52, 14);
  ctx.strokeRect(174, 318, 52, 14);
  ctx.fillStyle = "#2a2418";
  ctx.font = "bold 8px Trebuchet MS, sans-serif";
  ctx.fillText("GEFÜHLE", 180, 329);
}

function drawPuddle(ctx) {
  ctx.beginPath();
  ctx.ellipse(530, 486, 70, 18, 0, 0, Math.PI * 2);
  strokeFill(ctx, "#3f5c68", 4);
  ctx.fillStyle = "#c45a28";
  ctx.beginPath();
  ctx.ellipse(548, 484, 10, 5, 0.3, 0, Math.PI * 2);
  ctx.fill();
}

function drawTag(ctx, state) {
  if (state.tagTaken) return;
  ctx.save();
  ctx.translate(220, 288);
  ctx.rotate(-0.08);
  ctx.beginPath();
  ctx.rect(-24, -12, 52, 26);
  strokeFill(ctx, "#e6d38a", 4);
  ctx.fillStyle = "#8a3030";
  ctx.fillRect(-24, -12, 52, 7);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, 2);
  ctx.lineTo(16, 2);
  ctx.stroke();
  ctx.restore();
}

function drawHatch(ctx, state) {
  ctx.beginPath();
  ctx.rect(742, 158, 176, 246);
  strokeFill(ctx, "#5a6460", 6);

  if (state.hatchOpen) {
    ctx.fillStyle = "#d9a45a";
    ctx.fillRect(760, 178, 140, 206);
    ctx.fillStyle = "#f0d7a4";
    ctx.fillRect(792, 206, 72, 150);
    ctx.beginPath();
    ctx.rect(888, 168, 22, 226);
    strokeFill(ctx, "#6a5840", 4);
  } else {
    ctx.beginPath();
    ctx.rect(758, 176, 144, 210);
    strokeFill(ctx, "#6d7874", 4);
    ctx.beginPath();
    ctx.rect(812, 262, 32, 22);
    strokeFill(ctx, "#c43a32", 3);
    ctx.beginPath();
    ctx.rect(850, 246, 20, 54);
    strokeFill(ctx, "#d8d2c4", 3);
  }

}

function drawMara(ctx, state) {
  if (state.maraGone) return;
  const x = state.maraX ?? (state.hatchOpen ? 708 : 662);
  const talking = Boolean(state.talking && state.speaker === "mara");
  const y = 292 + (talking ? Math.sin(state.t / 4) * 2 : 0);
  const blink = state.t % 140 < 6;
  const beakOpen = talking && Math.floor(state.t / 5) % 2 === 0;

  const facing = state.maraFacing ?? 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);

  ctx.beginPath();
  ctx.moveTo(-8, 78);
  ctx.lineTo(-10, 112);
  ctx.moveTo(10, 78);
  ctx.lineTo(12, 112);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-18, 114);
  ctx.lineTo(-4, 114);
  ctx.moveTo(4, 114);
  ctx.lineTo(20, 114);
  ctx.stroke();

  ellipse(ctx, 0, 36, 30, 42, "#2a2c30", 5);
  ellipse(ctx, 18, 40, 16, 22, "#1c1e22", 4);

  ctx.beginPath();
  ctx.moveTo(-28, 18);
  ctx.quadraticCurveTo(talking ? -52 : -46, talking ? 28 : 40, talking ? -34 : -30, talking ? 50 : 62);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.stroke();

  ellipse(ctx, 2, -8, 24, 20, "#24262a", 5);

  ctx.beginPath();
  ctx.moveTo(20, -8);
  ctx.lineTo(52, beakOpen ? -8 : -2);
  ctx.lineTo(20, beakOpen ? -1 : 8);
  ctx.closePath();
  strokeFill(ctx, "#e0a03a", 4);
  if (beakOpen) {
    ctx.beginPath();
    ctx.moveTo(20, 2);
    ctx.lineTo(48, 8);
    ctx.lineTo(20, 10);
    ctx.closePath();
    strokeFill(ctx, "#c98428", 3);
  }

  if (!blink) {
    ctx.fillStyle = "#f4efe4";
    ctx.beginPath();
    ctx.ellipse(8, -10, 8, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(10, -9, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1, -16);
    ctx.lineTo(16, -17);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(1, -10);
    ctx.lineTo(16, -10);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.strokeStyle = "#6a4a32";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -16, 18, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  ctx.fillStyle = "#c45a28";
  ctx.fillRect(-22, -18, 10, 10);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(-22, -18, 10, 10);

  ctx.restore();
}

function drawHeldTag(ctx, x, y, rot = -0.2) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.rect(-18, -10, 36, 20);
  strokeFill(ctx, "#e6d38a", 1.3);
  ctx.fillStyle = "#8a3030";
  ctx.fillRect(-18, -10, 36, 6);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, 3);
  ctx.lineTo(12, 3);
  ctx.stroke();
  ctx.restore();
}

function drawHeldItem(ctx, state, x, y, rot) {
  const item = state.heldItem || state.selectedItem;
  if (item === "phone") {
    ctx.save();
    ctx.translate(x, y - 6);
    ctx.rotate(rot + 0.3);
    home.drawPhoneShape(ctx, 0.95);
    ctx.restore();
    return;
  }
  if (item !== "badge") {
    drawHeldTag(ctx, x, y, rot);
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  home.drawBadgeShape(ctx, 0.95);
  ctx.restore();
}

function holdPose(state) {
  const holding = Boolean(state.heldItem || state.selectedItem);
  if (!holding) return null;
  const pickup = state.tagPickup;
  const pull = state.tagPull;
  if (pickup != null && pickup < 1) {
    // Pickups sit at hand height, so Fox reaches out for them.
    const t = Math.max(0, Math.min(1, pickup));
    const out = t < 0.4 ? t / 0.4 : 1 - (t - 0.4) / 0.6;
    return {
      handX: 46 + out * 10 - (t < 0.4 ? (1 - out) * 20 : 0),
      handY: -32 - out * 8,
      tag: t > 0.4,
      behind: false,
      rot: -0.18 - out * 0.3,
    };
  }
  if (pull != null && pull < 1) {
    const t = Math.max(0, Math.min(1, pull));
    if (t < 0.3) {
      const u = t / 0.3;
      return { handX: -6 - u * 22, handY: -40 + u * 8, tag: u > 0.45, behind: true, rot: 0.45 };
    }
    if (t < 0.65) {
      const u = (t - 0.3) / 0.35;
      return { handX: -28 + u * 36, handY: -32 - u * 6, tag: true, behind: u < 0.35, rot: 0.35 - u * 0.4 };
    }
    const u = (t - 0.65) / 0.35;
    return { handX: 8 + u * 36, handY: -38 + u * 8, tag: true, behind: false, rot: -0.18 };
  }
  return { handX: 46, handY: -32, tag: true, behind: false, rot: -0.18 };
}

function drawNix(ctx, state) {
  const lean = state.scene === "lot" ? state.smoke?.lean || 0 : 0;
  const drawn = lean ? { ...state, playerX: state.playerX - lean * 26, headTilt: (state.headTilt || 0) + lean * 0.06 } : state;
  drawFox(ctx, drawn, holdPose(state), drawHeldItem);
}

function drawRain(ctx, W, H, state) {
  ctx.strokeStyle = "rgba(210, 226, 236, 0.55)";
  ctx.lineWidth = 2;
  for (const drop of state.rain) {
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x - 3, drop.y + drop.s);
    ctx.stroke();
    const scale = state.frameScale ?? 1;
    drop.y += drop.s * 0.85 * scale;
    drop.x -= 0.8 * scale;
    if (drop.y > H) {
      drop.y = -12;
      drop.x = Math.random() * W;
    }
  }
}

function hoveredId(state) {
  if (!state.hover) return null;
  if (state.hover.id === "tag" && state.tagTaken) return null;
  if (state.hover.id === "badge" && state.badgeTaken) return null;
  if (state.hover.id === "phone" && state.phoneTaken) return null;
  return state.hover.id;
}

const glowCache = new Map();
let glowMask = null;

function glowCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function buildGlow(near, glowFn, entry) {
  const pad = 60;
  const x0 = Math.floor(near.x - near.w / 2 - pad);
  const y0 = Math.floor(near.y - near.h / 2 - pad);
  const w = Math.ceil(near.w + pad * 2);
  const h = Math.ceil(near.h + pad * 2);
  if (!glowMask || glowMask.width < w || glowMask.height < h) {
    glowMask = glowCanvas(Math.max(w, glowMask?.width || 0), Math.max(h, glowMask?.height || 0));
  }
  const m = glowMask.getContext("2d");
  m.setTransform(1, 0, 0, 1, 0, 0);
  m.globalCompositeOperation = "source-over";
  m.clearRect(0, 0, w, h);
  m.save();
  m.beginPath();
  m.rect(0, 0, w, h);
  m.clip();
  m.translate(-x0, -y0);
  glowFn(m);
  m.restore();
  m.globalCompositeOperation = "source-in";
  m.fillStyle = "#f3e6c4";
  m.fillRect(0, 0, w, h);

  if (!entry || entry.canvas.width !== w || entry.canvas.height !== h) entry = { canvas: glowCanvas(w, h) };
  const g = entry.canvas.getContext("2d");
  g.clearRect(0, 0, w, h);
  g.save();
  g.shadowColor = "#f0d9a8";
  g.shadowBlur = 7;
  g.drawImage(glowMask, 0, 0, w, h, 0, 0, w, h);
  g.restore();
  for (let i = 0; i < 8; i++) {
    const t = (i / 8) * Math.PI * 2;
    g.drawImage(glowMask, 0, 0, w, h, Math.cos(t) * 1.5, Math.sin(t) * 1.5, w, h);
  }
  entry.x0 = x0;
  entry.y0 = y0;
  return entry;
}

function drawSilhouetteGlow(ctx, state, id, near, glowFn) {
  const key = `${state.scene}-${id}`;
  let entry = glowCache.get(key);
  const moving = id === "nix" || id === "mara";
  const age = entry ? state.t - entry.at : Infinity;
  if (!entry || age < 0 || age > (moving ? 3 : 30) || entry.cx !== near.x) {
    entry = buildGlow(near, glowFn, entry);
    entry.at = state.t;
    entry.cx = near.x;
    glowCache.set(key, entry);
  }
  ctx.save();
  ctx.globalAlpha = 0.3 + 0.3 * near.k;
  ctx.drawImage(entry.canvas, entry.x0, entry.y0);
  ctx.restore();
  return entry;
}

function drawLayer(ctx, state, id, drawFn, glowFn = drawFn) {
  const near = state.nearby?.[id];
  if (near) {
    near.glow = drawSilhouetteGlow(ctx, state, id, hoveredId(state) === id ? { ...near, k: 1 } : near, glowFn);
  } else if (hoveredId(state) === id) {
    ctx.save();
    ctx.shadowColor = "rgba(255, 214, 90, 0.95)";
    const px = ctx.getTransform().a || 1;
    ctx.shadowBlur = 22 * px;
    glowFn();
    ctx.shadowBlur = 8 * px;
    ctx.shadowColor = "rgba(255, 244, 196, 1)";
    glowFn();
    ctx.restore();
  }
  drawFn();
}

function drawClickMark(ctx, state) {
  const mark = state.clickMark;
  if (!mark) return;
  const age = (performance.now() - mark.at) / 280;
  if (age >= 1) {
    state.clickMark = null;
    return;
  }
  const radius = 8 + age * 22;
  ctx.save();
  ctx.globalAlpha = 1 - age;
  ctx.strokeStyle = "#fff6d8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(mark.x, mark.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(255, 246, 216, 0.35)";
  ctx.beginPath();
  ctx.arc(mark.x, mark.y, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawNextScene(ctx, W, H, state, FLOOR_Y) {
  ctx.fillStyle = "#3a342c";
  ctx.fillRect(0, 0, W, H);
  wash(ctx, "#4a4034", [
    [180, 80, 200, 70],
    [620, 50, 180, 60],
  ]);

  ctx.fillStyle = "#6a5a48";
  ctx.fillRect(0, 168, W, 210);
  wash(ctx, "#7a6a54", [
    [240, 230, 160, 46],
    [700, 250, 140, 40],
  ]);
  ctx.strokeStyle = "#3a2e22";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 168);
  ctx.lineTo(W, 168);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(468, 0);
  ctx.lineTo(468, 46);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(430, 46);
  ctx.lineTo(506, 46);
  ctx.lineTo(492, 78);
  ctx.lineTo(444, 78);
  ctx.closePath();
  strokeFill(ctx, "#e0b14a", 4);

  ctx.fillStyle = "#8a7358";
  ctx.fillRect(0, FLOOR_Y - 18, W, H - FLOOR_Y + 18);
  ctx.strokeStyle = "#3a2e22";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, FLOOR_Y - 18);
  ctx.lineTo(W, FLOOR_Y - 18);
  ctx.stroke();

  drawLayer(ctx, state, "door", (c = ctx) => drawBackDoor(c));
  drawLayer(ctx, state, "clipboard", (c = ctx) => drawClipboard(c));
  drawLayer(ctx, state, "cooler", (c = ctx) => drawCooler(c, state));
  drawLayer(ctx, state, "plant", (c = ctx) => drawPlant(c));
  drawLayer(ctx, state, "mara", (c = ctx) =>
    drawMara(c, { ...state, hatchOpen: false, maraX: 548, maraLeaving: false, maraGone: false }),
  );
  drawLayer(ctx, state, "nix", (c = ctx) => drawNix(c, state));
  drawDoorRain(ctx, state);
  drawClickMark(ctx, state);
}

function drawBackDoor(ctx) {
  ctx.beginPath();
  ctx.rect(36, 150, 168, 250);
  strokeFill(ctx, "#4a4038", 6);
  ctx.fillStyle = "#35506a";
  ctx.fillRect(54, 170, 132, 210);
  ctx.fillStyle = "#d9a45a";
  ctx.fillRect(168, 176, 18, 204);
}

function drawClipboard(ctx) {
  ctx.beginPath();
  ctx.roundRect(292, 198, 78, 96, 6);
  strokeFill(ctx, "#e6d7b8", 4);
  ctx.fillStyle = "#8a3030";
  ctx.fillRect(314, 190, 34, 14);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(314, 190, 34, 14);
  ctx.strokeStyle = "#5a4634";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(306, 224);
  ctx.lineTo(354, 224);
  ctx.moveTo(306, 240);
  ctx.lineTo(348, 240);
  ctx.moveTo(306, 256);
  ctx.lineTo(340, 256);
  ctx.stroke();
}

function drawCooler(ctx, state) {
  ctx.beginPath();
  ctx.roundRect(748, 236, 150, 168, 10);
  strokeFill(ctx, "#c8d0c4", 5);
  ctx.beginPath();
  ctx.rect(766, 258, 114, 70);
  strokeFill(ctx, "#9aada4", 4);
  ctx.fillStyle = "#c45a28";
  ctx.fillRect(860, 286, 10, 18);
  if (state.t % 80 < 40) {
    ctx.fillStyle = "#e0b14a";
    ctx.beginPath();
    ctx.arc(776, 250, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPlant(ctx) {
  ctx.beginPath();
  ctx.moveTo(668, 372);
  ctx.lineTo(676, 404);
  ctx.lineTo(708, 404);
  ctx.lineTo(716, 372);
  ctx.closePath();
  strokeFill(ctx, "#c47a48", 4);
  ctx.beginPath();
  ctx.ellipse(692, 348, 10, 28, -0.4, 0, Math.PI * 2);
  strokeFill(ctx, "#4d7a42", 4);
  ctx.beginPath();
  ctx.ellipse(708, 352, 9, 24, 0.5, 0, Math.PI * 2);
  strokeFill(ctx, "#3e6a38", 4);
}

function previewBackdrop(ctx, W, H, indoor) {
  ctx.fillStyle = indoor ? "#6a5a48" : "#6a7a68";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = indoor ? "#8a7358" : "#9a8b72";
  ctx.fillRect(0, H - 46, W, 46);
}

export function drawInspectable(ctx, W, H, id, state) {
  ctx.clearRect(0, 0, W, H);
  if (id === "scene-first") {
    drawScene(ctx, 960, 540, { ...state, scene: "first" }, 392);
    return;
  }
  if (id === "scene-next") {
    drawScene(ctx, 960, 540, { ...state, scene: "next", maraGone: false }, 392);
    return;
  }
  if (id === "scene-third") {
    drawScene(ctx, 960, 540, { ...state, scene: "third" }, 392);
    return;
  }
  if (id === "scene-home") {
    drawScene(ctx, 960, 540, { ...state, scene: "home", playerX: HOME_START_X, wake: null }, 392);
    return;
  }
  const trip = { ...state, dressed: true, wake: null, nearby: null, hover: null };
  const commuteShot = commute.COMMUTE_SHOTS[id];
  const commuteLoop = {
    "commute-leave": ["leave", commute.LEAVE.hall + (state.t % (commute.LEAVE.end - commute.LEAVE.hall))],
    "commute-drive": ["drive", state.t % commute.DRIVE.end],
    "commute-return": ["return", state.t % commute.RETURN.end],
  }[id];
  const tripShot = commuteShot || commuteLoop;
  if (id === "scene-reception" || id === "scene-corridor") {
    ctx.save();
    ctx.scale(W / 960, H / 540);
    drawScene(ctx, 960, 540, { ...trip, scene: id === "scene-reception" ? "reception" : "corridor", playerX: id === "scene-reception" ? work.RECEPTION_START_X : work.CORRIDOR_START_X, dressed: true, coffeeDrunk: true }, 392);
    ctx.restore();
    return;
  }
  if (id === "scene-office") {
    ctx.save();
    ctx.scale(W / 960, H / 540);
    drawScene(ctx, 960, 540, { ...trip, scene: "office", playerX: office.OFFICE_START_X, dressed: true, coffeeDrunk: true }, 392);
    ctx.restore();
    return;
  }
  if (id === "scene-garage" || id === "scene-hall") {
    ctx.save();
    ctx.scale(W / 960, H / 540);
    drawScene(ctx, 960, 540, { ...trip, scene: id === "scene-garage" ? "garage" : "hall", playerX: id === "scene-garage" ? commute.GARAGE_START_X : commute.HALL_START_X, dressed: true, coffeeDrunk: true }, 392);
    ctx.restore();
    return;
  }
  if (tripShot || id === "scene-car" || id === "scene-lot" || id === "car-screen" || id === "car-screen-home") {
    ctx.save();
    ctx.scale(W / 960, H / 540);
    if (tripShot) commute.drawCommuteShot(ctx, trip, tripShot[0], tripShot[1]);
    else if (id === "scene-lot") drawScene(ctx, 960, 540, { ...trip, scene: "lot", playerX: commute.LOT_START_X, coffeeDrunk: true }, 392);
    else {
      const homeNav = id === "car-screen-home";
      const press = id === "car-screen" || homeNav ? (state.t % 90) : null;
      drawScene(ctx, 960, 540, {
        ...trip,
        scene: "car",
        parkedAt: homeNav ? "lot" : "garage",
        carDest: homeNav ? "home" : "work",
        routeChosen: (id === "car-screen" || homeNav) && state.t % 240 >= 120,
        carPress: press != null && press < commute.PRESS.end ? press : null,
        carPressId: press != null && press < commute.PRESS.end ? "route" : null,
        coffeeDrunk: true,
      }, 392);
    }
    ctx.restore();
    return;
  }
  const officeArt = {
    "office-window": [280, 136, 1.15, () => office.drawOfficeProp(ctx, "window", state)],
    "office-cart": [230, 300, 0.9, () => office.drawOfficeProp(ctx, "cart", state)],
    "office-desk": [476, 270, 1.05, () => { office.drawOfficeProp(ctx, "desk", state); office.drawOfficeProp(ctx, "coffee", state); }],
    "office-coffee": [518, 236, 2.4, () => office.drawOfficeProp(ctx, "coffee", state)],
    "office-overalls": [636, 180, 1.3, () => office.drawOfficeProp(ctx, "overalls", state)],
    "office-shoes": [640, 312, 2, () => office.drawOfficeProp(ctx, "shoes", state)],
    "office-keypad": [882, 219, 3.2, () => office.drawOfficeProp(ctx, "keypad", state)],
    "office-door": [803, 219, 0.85, () => office.drawOfficeProp(ctx, "door", state)],
  }[id];
  if (officeArt) {
    const [cx, cy, scale, draw] = officeArt;
    ctx.fillStyle = "#ddd9ce";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#b8b4aa";
    ctx.fillRect(0, H - 40, W, 40);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    draw();
    ctx.restore();
    return;
  }
  const commuteArt = {
    car: [0, -90, 0.8, () => drawCar(ctx, 0, 0, { t: state.t })],
    "car-rear": [0, -90, 0.95, () => drawCarRear(ctx, 0, 0, 1, FOX_CAR, { driver: true, t: state.t })],
    "car-door": [0, -90, 0.8, () => drawCar(ctx, 0, 0, { t: state.t, driver: true, lights: true, door: Math.sin((state.t % 120) / 120 * Math.PI) })],
    elevator: [0, -10, 0.7, () => commute.drawElevator(ctx, -75, -105, 150, 210, 0.35, "-1")],
    entrance: [795, 205, 0.9, () => commute.drawEntrance(ctx, state)],
    labor: [40, 300, 1.15, () => work.drawLotFolk(ctx, state)],
    charger: [595, 285, 1.3, () => commute.drawCharger(ctx, state)],
  }[id];
  if (commuteArt) {
    const [cx, cy, scale, draw] = commuteArt;
    ctx.fillStyle = "#d8d8e0";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#a8a8b0";
    ctx.fillRect(0, H - 40, W, 40);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    draw();
    ctx.restore();
    return;
  }
  const shot = home.SHOTS[id];
  if (id === "fox-wake" || shot != null) {
    ctx.save();
    ctx.scale(W / 960, H / 540);
    const wake = shot != null ? shot : state.t % WAKE.end;
    home.drawHome(ctx, 960, 540, { ...state, scene: "home", playerX: HOME_START_X, wake }, drawLayer, () => {});
    ctx.restore();
    return;
  }
  const homeArt = {
    bed: [200, 290, 0.85, () => home.drawBed(ctx, { ...state, wake: null })],
    phone: [400, 320, 1.5, () => { home.drawPaleNightstand(ctx, { ...state, wake: null }); home.drawPhone(ctx, { ...state, wake: null }); }],
    "phone-ring": [394, 284, 2.6, () => home.drawPhone(ctx, { ...state, wake: WAKE.phone + (state.t % 100) })],
    books: [522, 188, 1.6, () => home.drawBooks(ctx)],
    coffee: [500, 262, 2.4, () => home.drawCoffee(ctx, state)],
    desklamp: [560, 262, 2.6, () => home.drawDeskLamp(ctx, { ...state, lampOn: state.t % 120 >= 60 })],
    mirror: [646, 203, 1.2, () => home.drawMirror(ctx, state)],
    cupboard: [895, 260, 0.62, () => home.drawCupboard(ctx, { ...state, dressed: false })],
    badge: [427, 162, 2, () => { home.drawBadgeHook(ctx); home.drawBadge(ctx, { ...state, badgeTaken: false }); }],
    exit: [778, 216, 0.85, () => home.drawExit(ctx, { ...state, exitOpen: false })],
    "exit-open": [778, 222, 0.8, () => home.drawExit(ctx, { ...state, exitOpen: state.t % 120 >= 60 })],
    window: [284, 136, 1.15, () => home.drawPaleWindow(ctx, { ...state, wake: null })],
  }[id];
  if (homeArt) {
    const [cx, cy, scale, draw] = homeArt;
    ctx.fillStyle = "#e3e2d8";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d2b48c";
    ctx.fillRect(0, H - 40, W, 40);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    draw();
    ctx.restore();
    return;
  }
  const morning = { ...state, scene: "home", wake: null, sleepwear: true, facing: 1 };
  const frame = MORNING_FRAMES[id];
  const looped = {
    "fox-scratch-belly": { scratch: { kind: "belly", t: state.t % SCRATCH_LEN } },
    "fox-scratch-butt": { scratch: { kind: "butt", t: state.t % SCRATCH_LEN } },
    "fox-yawn": { scratch: { kind: "yawn", t: state.t % SCRATCH_LEN } },
    "fox-slow-walk": { walking: true },
  }[id];
  if (frame || looped) {
    previewBackdrop(ctx, W, H, true);
    drawNix(ctx, { ...morning, ...(frame ? { t: 40 } : {}), playerX: W / 2 - 10, playerY: H - 12, ...(frame || looped) });
    return;
  }
  const roomFrame = { "frame-cup-fly": DRINK.release + 24, "frame-cup-corner": null }[id];
  if (id === "fox-coffee" || roomFrame !== undefined) {
    const t = id === "fox-coffee" ? state.t % (DRINK.end + 60) : roomFrame;
    const done = t == null || t >= DRINK.end;
    const shotState = { ...morning, playerX: 448, drink: done ? null : t, coffeeDrunk: done };
    ctx.save();
    ctx.scale(W / 960, H / 540);
    home.drawHome(ctx, 960, 540, shotState, drawLayer, () => drawNix(ctx, shotState));
    ctx.restore();
    return;
  }
  if (id === "fox-dress") {
    const t = state.t % (DRESS.end + 60);
    const done = t >= DRESS.end;
    const shotState = { ...state, scene: "home", wake: null, facing: 1, lampOn: true, playerX: done ? SHOE_X : DRESS_X, dress: done ? null : t, dressed: done };
    ctx.save();
    ctx.scale(W / 960, H / 540);
    home.drawHome(ctx, 960, 540, shotState, drawLayer, (extra) => drawNix(ctx, { ...shotState, ...extra }));
    ctx.restore();
    return;
  }
  if (id === "cup") {
    ctx.fillStyle = "#e3e2d8";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d2b48c";
    ctx.fillRect(0, H / 2 + 10, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(4, 4);
    ctx.translate(-CUP_CORNER.x, -CUP_CORNER.y);
    home.drawCornerCup(ctx);
    ctx.restore();
    return;
  }
  if (id === "fox-sleepwear") {
    previewBackdrop(ctx, W, H, true);
    drawNix(ctx, { ...state, playerX: W / 2, playerY: H - 14, facing: 1, sleepwear: true });
    return;
  }
  if (id === "fox-dressed") {
    previewBackdrop(ctx, W, H, true);
    drawNix(ctx, { ...state, playerX: W / 2, playerY: H - 14, facing: 1, dressed: true, coffeeDrunk: true });
    return;
  }
  if (id === "fox-phone-hold") {
    previewBackdrop(ctx, W, H, true);
    drawNix(ctx, {
      ...state,
      playerX: W / 2,
      playerY: H - 14,
      facing: state.t % 120 >= 60 ? -1 : 1,
      sleepwear: true,
      heldItem: "phone",
      selectedItem: "phone",
      tagPull: 1,
      tagPickup: null,
    });
    return;
  }
  if (id === "fox-badge-hold") {
    previewBackdrop(ctx, W, H, true);
    drawNix(ctx, {
      ...state,
      playerX: W / 2,
      playerY: H - 14,
      facing: state.t % 120 >= 60 ? -1 : 1,
      sleepwear: true,
      heldItem: "badge",
      selectedItem: "badge",
      tagPull: 1,
      tagPickup: null,
    });
    return;
  }
  if (id === "rain") {
    previewBackdrop(ctx, W, H, false);
    drawRain(ctx, W, H, state);
    return;
  }
  if (id === "door-rain") {
    previewBackdrop(ctx, W, H, true);
    ctx.save();
    ctx.translate((W - 960) / 2, (H - 540) / 2 + 20);
    drawBackDoor(ctx);
    drawDoorRain(ctx, state);
    ctx.restore();
    return;
  }

  const indoor = id === "door" || id === "clipboard" || id === "cooler" || id === "plant" || id === "cooler-light";
  previewBackdrop(ctx, W, H, indoor);
  ctx.save();
  if (id === "nix" || id === "nix-walk" || id === "nix-blink" || id === "nix-tag-pickup" || id === "nix-tag-pull" || id === "nix-tag-hold") {
    const cycle = (state.t % 90) / 90;
    drawNix(ctx, {
      ...state,
      playerX: W / 2,
      playerY: H - 14,
      walking: id === "nix-walk" ? true : state.walking,
      facing: id === "nix-tag-hold" && state.t % 120 >= 60 ? -1 : 1,
      heldItem: id === "nix-tag-pickup" || id === "nix-tag-pull" || id === "nix-tag-hold" ? "tag" : null,
      selectedItem: id === "nix-tag-pickup" || id === "nix-tag-pull" || id === "nix-tag-hold" ? "tag" : null,
      tagPickup: id === "nix-tag-pickup" ? Math.min(1, cycle * 1.35) : null,
      tagPull: id === "nix-tag-pull" ? Math.min(1, cycle * 1.35) : id === "nix-tag-hold" ? 1 : null,
    });
  } else if (id === "mara" || id === "mara-blink" || id === "mara-leave") {
    ctx.translate(0, H / 2 - 310);
    drawMara(ctx, {
      ...state,
      maraX: id === "mara-leave" ? 70 + ((state.t * 2.4) % (W - 40)) : W / 2,
      hatchOpen: false,
      maraLeaving: id === "mara-leave",
      maraGone: false,
    });
  } else if (id === "sign" || id === "sign-blink") {
    ctx.translate(W / 2 - 120, H / 2 - 127);
    drawSign(ctx, state);
  } else if (id === "lamp" || id === "lamp-flicker") {
    ctx.translate(W / 2, H - 12);
    ctx.scale(0.48, 0.48);
    ctx.translate(-468, -358);
    drawLamp(ctx, state);
  } else if (id === "crate") {
    ctx.translate(W / 2 - 219, H / 2 - 339);
    drawCrate(ctx);
  } else if (id === "puddle") {
    ctx.translate(W / 2 - 530, H / 2 - 486);
    drawPuddle(ctx);
  } else if (id === "tag") {
    ctx.translate(W / 2 - 220, H / 2 - 288);
    drawTag(ctx, { ...state, tagTaken: false });
  } else if (id === "hatch" || id === "hatch-open") {
    ctx.translate(W / 2 - 830, H / 2 - 281);
    drawHatch(ctx, { ...state, hatchOpen: id === "hatch-open" ? true : state.hatchOpen });
  } else if (id === "door") {
    ctx.translate(W / 2 - 120, H / 2 - 275);
    drawBackDoor(ctx);
  } else if (id === "clipboard") {
    ctx.translate(W / 2 - 331, H / 2 - 246);
    drawClipboard(ctx);
  } else if (id === "cooler" || id === "cooler-light") {
    ctx.translate(W / 2 - 823, H / 2 - 320);
    drawCooler(ctx, state);
  } else if (id === "plant") {
    ctx.translate(W / 2 - 692, H / 2 - 376);
    drawPlant(ctx);
  } else if (id === "passage" || id === "passage-back") {
    ctx.translate(W / 2 - (id === "passage-back" ? 888 : 72), H / 2 - 290);
    drawSidePassage(ctx, id === "passage-back");
  } else if (id === "pallets") {
    ctx.translate(W / 2 - 234, H / 2 - 342);
    drawPallets(ctx);
  } else if (id === "bin") {
    ctx.translate(W / 2 - 488, H / 2 - 327);
    drawBin(ctx);
  } else if (id === "drain") {
    ctx.translate(W / 2 - 640, H / 2 - 486);
    drawDrain(ctx);
  } else if (id === "pipe") {
    ctx.translate(W / 2 - 730, H / 2 - 223);
    drawPipe(ctx);
  }
  ctx.restore();
}

function drawSidePassage(ctx, fromThird) {
  const x = fromThird ? 828 : 12;
  const y = 176;
  const w = 120;
  const h = 228;
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  strokeFill(ctx, "#3d3830", 6);
  ctx.fillStyle = fromThird ? "#6a7a68" : "#5a4a42";
  ctx.fillRect(x + 16, y + 20, w - 32, h - 40);
  ctx.fillStyle = fromThird ? "#8a7a5c" : "#7a6858";
  ctx.fillRect(x + 16, y + 176, w - 32, h - 196);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 16, y + 20, w - 32, h - 40);
  ctx.fillStyle = fromThird ? "#35506a" : "#2a4258";
  ctx.fillRect(x + 28, y + 34, w - 56, 70);
}

function drawThirdBackdrop(ctx, W, H, FLOOR_Y) {
  ctx.fillStyle = "#2c4660";
  ctx.fillRect(0, 0, W, H);
  wash(ctx, "#24384c", [
    [160, 60, 190, 64],
    [520, 36, 210, 74],
    [800, 88, 170, 60],
  ]);
  wash(ctx, "#456480", [
    [280, 28, 80, 24],
    [700, 54, 100, 28],
  ]);

  ctx.fillStyle = "#5c534c";
  ctx.fillRect(0, 168, W, 210);
  wash(ctx, "#6e645a", [
    [120, 230, 150, 48],
    [420, 250, 180, 52],
    [740, 214, 140, 46],
  ]);
  wash(ctx, "#463e38", [
    [300, 300, 160, 36],
    [40, 290, 80, 28],
    [860, 270, 60, 34],
  ]);

  ctx.strokeStyle = "#2c2824";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 168);
  ctx.lineTo(W, 168);
  ctx.stroke();
  for (let y = 196; y < 350; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (let row = 0; row < 6; row++) {
    const y = 196 + row * 28;
    const shift = row % 2 === 0 ? 0 : 36;
    for (let x = 24 + shift; x < W; x += 72) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 28);
      ctx.stroke();
    }
  }

  ctx.fillStyle = "#7a6a52";
  ctx.fillRect(0, 360, W, H - 360);
  wash(ctx, "#8a7a60", [
    [200, 430, 150, 36],
    [560, 468, 190, 34],
    [840, 418, 110, 28],
  ]);
  wash(ctx, "#5e5240", [
    [340, 500, 130, 26],
    [80, 456, 70, 20],
  ]);

  ctx.strokeStyle = "#3a3226";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.lineTo(W, 360);
  ctx.stroke();

  ctx.strokeStyle = "rgba(50, 44, 32, 0.45)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(30 + i * 108, 378);
    ctx.lineTo(78 + i * 108, 530);
    ctx.stroke();
  }

  ctx.fillStyle = "#3a3428";
  ctx.fillRect(0, FLOOR_Y + 18, W, 10);
}

function drawPallet(ctx, x, y, w) {
  ctx.beginPath();
  ctx.rect(x, y, w, 22);
  strokeFill(ctx, "#b08958", 4);
  ctx.fillStyle = "#8a6840";
  ctx.fillRect(x + 8, y + 16, 14, 6);
  ctx.fillRect(x + w / 2 - 7, y + 16, 14, 6);
  ctx.fillRect(x + w - 22, y + 16, 14, 6);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 8, y + 16, 14, 6);
  ctx.strokeRect(x + w / 2 - 7, y + 16, 14, 6);
  ctx.strokeRect(x + w - 22, y + 16, 14, 6);
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 8);
  ctx.lineTo(x + w - 4, y + 8);
  ctx.stroke();
}

function drawPallets(ctx) {
  drawPallet(ctx, 168, 352, 132);
  drawPallet(ctx, 178, 328, 112);
  drawPallet(ctx, 188, 304, 92);
}

function drawBin(ctx) {
  ctx.beginPath();
  ctx.moveTo(430, 292);
  ctx.lineTo(438, 378);
  ctx.lineTo(538, 378);
  ctx.lineTo(546, 292);
  ctx.closePath();
  strokeFill(ctx, "#4a5a52", 5);
  ctx.beginPath();
  ctx.rect(422, 276, 132, 20);
  strokeFill(ctx, "#3a4842", 4);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(456, 312);
  ctx.lineTo(462, 362);
  ctx.moveTo(488, 312);
  ctx.lineTo(490, 362);
  ctx.moveTo(520, 312);
  ctx.lineTo(516, 362);
  ctx.stroke();
}

function drawDrain(ctx) {
  ctx.beginPath();
  ctx.ellipse(640, 486, 54, 16, 0, 0, Math.PI * 2);
  strokeFill(ctx, "#3a4a50", 4);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(640 + i * 10, 476);
    ctx.lineTo(640 + i * 10, 496);
    ctx.stroke();
  }
}

function drawPipe(ctx) {
  ctx.beginPath();
  ctx.moveTo(700, 168);
  ctx.lineTo(700, 250);
  ctx.quadraticCurveTo(700, 278, 728, 278);
  ctx.lineTo(760, 278);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(700, 168);
  ctx.lineTo(700, 250);
  ctx.quadraticCurveTo(700, 274, 728, 274);
  ctx.lineTo(760, 274);
  ctx.strokeStyle = "#6a7068";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(700, 198, 8, 0, Math.PI * 2);
  strokeFill(ctx, "#5a6058", 3);
}

function drawThirdScene(ctx, W, H, state, FLOOR_Y) {
  drawThirdBackdrop(ctx, W, H, FLOOR_Y);
  ctx.fillStyle = "#3d3830";
  ctx.fillRect(0, 168, 22, 194);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 168, 22, 194);
  drawLayer(ctx, state, "pipe", (c = ctx) => drawPipe(c));
  drawLayer(ctx, state, "pallets", (c = ctx) => drawPallets(c));
  drawLayer(ctx, state, "bin", (c = ctx) => drawBin(c));
  drawLayer(ctx, state, "drain", (c = ctx) => drawDrain(c));
  drawLayer(ctx, state, "nix", (c = ctx) => drawNix(c, state));
  drawRain(ctx, W, H, state);
  drawClickMark(ctx, state);
}

function drawDoorRain(ctx, state) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(54, 170, 132, 210);
  ctx.clip();
  ctx.strokeStyle = "rgba(210, 226, 236, 0.7)";
  ctx.lineWidth = 2;
  for (const drop of state.rain) {
    const x = 54 + (drop.x % 132);
    const y = 170 + (drop.y % 210);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 2, y + 8);
    ctx.stroke();
  }
  ctx.restore();
  const scale = state.frameScale ?? 1;
  for (const drop of state.rain) {
    drop.y += drop.s * 0.85 * scale;
    drop.x -= 0.8 * scale;
    if (drop.y > 540) {
      drop.y = -12;
      drop.x = Math.random() * 960;
    }
  }
}
