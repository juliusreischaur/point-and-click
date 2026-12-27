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

export function drawScene(ctx, W, H, state, FLOOR_Y) {
  if (state.scene === "home") {
    drawHomeScene(ctx, W, H, state, FLOOR_Y);
    return;
  }
  if (state.scene === "next") {
    drawNextScene(ctx, W, H, state, FLOOR_Y);
    return;
  }
  if (state.scene === "third") {
    drawThirdScene(ctx, W, H, state, FLOOR_Y);
    return;
  }
  drawBackdrop(ctx, W, H, FLOOR_Y);
  drawWallBits(ctx, W);
  drawLayer(ctx, state, "sign", () => drawSign(ctx, state));
  drawLayer(ctx, state, "lamp", () => drawLamp(ctx, state), () => drawLamp(ctx, state, false));
  drawLayer(ctx, state, "crate", () => drawCrate(ctx));
  drawLayer(ctx, state, "hatch", () => drawHatch(ctx, state));
  drawLayer(ctx, state, "mara", () => drawMara(ctx, state));
  drawLayer(ctx, state, "puddle", () => drawPuddle(ctx));
  drawLayer(ctx, state, "tag", () => drawTag(ctx, state));
  drawLayer(ctx, state, "nix", () => drawNix(ctx, state));
  drawRain(ctx, W, H, state);
  drawClickMark(ctx, state);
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
  ctx.translate(314, 462);
  ctx.rotate(-0.18);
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
  strokeFill(ctx, "#e6d38a", 3);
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

function drawBadgeShape(ctx, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.roundRect(-15, -11, 30, 22, 3);
  strokeFill(ctx, "#eef2f4", 3);
  ctx.fillStyle = "#3a6ea8";
  ctx.fillRect(-15, -11, 30, 7);
  ctx.fillStyle = "#e08a42";
  ctx.fillRect(-11, -1, 8, 9);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1, 1);
  ctx.lineTo(11, 1);
  ctx.moveTo(1, 6);
  ctx.lineTo(8, 6);
  ctx.stroke();
  ctx.restore();
}

function drawHeldItem(ctx, state, x, y, rot) {
  if ((state.heldItem || state.selectedItem) !== "badge") {
    drawHeldTag(ctx, x, y, rot);
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  drawBadgeShape(ctx, 1.15);
  ctx.restore();
}

function holdPose(state) {
  const holding = Boolean(state.heldItem || state.selectedItem);
  if (!holding) return null;
  const pickup = state.tagPickup;
  const pull = state.tagPull;
  if (pickup != null && pickup < 1) {
    const t = Math.max(0, Math.min(1, pickup));
    const reach = t < 0.45 ? t / 0.45 : 1;
    const lift = t < 0.45 ? 0 : (t - 0.45) / 0.55;
    return {
      handX: 28 + lift * 16,
      handY: -6 + reach * 18 - lift * 48,
      tag: t > 0.28,
      behind: false,
      rot: -0.4 + lift * 0.2,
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
  const x = state.playerX;
  const y = state.playerY;
  const talking = Boolean(state.talking && state.speaker === "nix");
  const bob = state.walking ? Math.sin(state.t / 3.2) * 3 : talking ? Math.sin(state.t / 5) * 1.5 : 0;
  const step = state.walking ? Math.sin(state.t / 3.2) * 7 : 0;
  const blink = state.eyesClosed || state.t % 150 < 6;
  const mouthOpen = state.yawn || (talking && Math.floor(state.t / 5) % 2 === 0);
  const gesture = talking ? Math.sin(state.t / 6) * 8 : 0;
  const pose = holdPose(state);

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(state.facing, 1);


  ctx.beginPath();
  ctx.moveTo(-18, -8);
  ctx.quadraticCurveTo(-58, -28, -46, 8);
  ctx.quadraticCurveTo(-30, 18, -16, 4);
  ctx.closePath();
  strokeFill(ctx, "#d4783a", 5);
  ctx.beginPath();
  ctx.ellipse(-46, 4, 10, 8, 0.4, 0, Math.PI * 2);
  strokeFill(ctx, "#f0e0c8", 4);

  ctx.beginPath();
  ctx.moveTo(-12, -18);
  ctx.lineTo(-16 + step, 8);
  ctx.moveTo(10, -18);
  ctx.lineTo(14 - step, 8);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-24 + step, 10);
  ctx.lineTo(-8 + step, 10);
  ctx.moveTo(4 - step, 10);
  ctx.lineTo(22 - step, 10);
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(-22, -62, 44, 48, 10);
  strokeFill(ctx, "#4d6a4a", 5);
  ctx.fillStyle = "#c45a28";
  ctx.fillRect(-22, -50, 44, 8);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(-22, -50, 44, 8);

  ctx.beginPath();
  ctx.moveTo(-20, -48);
  ctx.quadraticCurveTo(-42, -30 + gesture, -34, -10 + gesture);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  if (pose) {
    ctx.moveTo(20, -46);
    ctx.quadraticCurveTo((20 + pose.handX) / 2 + 6, ( -46 + pose.handY) / 2, pose.handX, pose.handY);
  } else {
    ctx.moveTo(20, -46);
    ctx.quadraticCurveTo(40, -28 - gesture, 34, -8 - gesture);
  }
  ctx.stroke();
  if (pose && pose.tag) drawHeldItem(ctx, state, pose.handX + 10, pose.handY - 2, pose.rot);

  ctx.beginPath();
  ctx.moveTo(-16, -96);
  ctx.lineTo(-8, -124);
  ctx.lineTo(2, -94);
  ctx.closePath();
  strokeFill(ctx, "#d4783a", 5);
  ctx.beginPath();
  ctx.moveTo(8, -94);
  ctx.lineTo(20, -124);
  ctx.lineTo(26, -92);
  ctx.closePath();
  strokeFill(ctx, "#d4783a", 5);
  ctx.fillStyle = "#e8b090";
  ctx.beginPath();
  ctx.moveTo(-10, -100);
  ctx.lineTo(-8, -116);
  ctx.lineTo(-2, -100);
  ctx.fill();

  ellipse(ctx, 4, -82, 26, 22, "#e08a42", 5);

  ctx.beginPath();
  ctx.ellipse(18, -76, 14, 9, 0.1, 0, Math.PI * 2);
  strokeFill(ctx, "#f3e6d0", 4);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(28, -76, 2.6, 0, Math.PI * 2);
  ctx.fill();
  if (mouthOpen) {
    ctx.beginPath();
    ctx.ellipse(22, -70, state.yawn ? 5.5 : 4.2, state.yawn ? 5.5 : 3.2, 0.15, 0, Math.PI * 2);
    strokeFill(ctx, "#3a2218", 2);
  } else {
    ctx.beginPath();
    ctx.moveTo(16, -70);
    ctx.lineTo(26, -69);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  if (!blink) {
    ctx.fillStyle = "#f4efe4";
    ctx.beginPath();
    ctx.ellipse(6, -86, 7, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(8, -85, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -91);
    ctx.lineTo(13, -92);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -86);
    ctx.lineTo(13, -86);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.restore();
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
  return state.hover.id;
}

function drawLayer(ctx, state, id, drawFn, glowFn = drawFn) {
  if (hoveredId(state) === id) {
    ctx.save();
    ctx.shadowColor = "rgba(255, 214, 90, 0.95)";
    ctx.shadowBlur = 22;
    glowFn();
    ctx.shadowBlur = 8;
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

  drawLayer(ctx, state, "door", () => drawBackDoor(ctx));
  drawLayer(ctx, state, "clipboard", () => drawClipboard(ctx));
  drawLayer(ctx, state, "cooler", () => drawCooler(ctx, state));
  drawLayer(ctx, state, "plant", () => drawPlant(ctx));
  drawLayer(ctx, state, "mara", () =>
    drawMara(ctx, { ...state, hatchOpen: false, maraX: 548, maraLeaving: false, maraGone: false }),
  );
  drawLayer(ctx, state, "nix", () => drawNix(ctx, state));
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
    drawScene(ctx, 960, 540, { ...state, scene: "home", playerX: 250, wake: null }, 392);
    return;
  }
  if (id === "fox-wake") {
    ctx.save();
    ctx.scale(W / 480, W / 480);
    ctx.translate(0, -110);
    drawScene(ctx, 960, 540, { ...state, scene: "home", playerX: 250, wake: state.t % WAKE.end }, 392);
    ctx.restore();
    return;
  }
  const homeArt = {
    bed: [180, 310, 0.9, () => drawBed(ctx, { ...state, wake: null })],
    alarm: [388, 278, 1.6, () => drawAlarm(ctx, { ...state, wake: null })],
    "alarm-ring": [388, 278, 1.6, () => drawAlarm(ctx, { ...state, wake: WAKE.alarm + (state.t % 100) })],
    books: [530, 215, 1.4, () => drawBooks(ctx)],
    mirror: [675, 225, 1.1, () => drawMirror(ctx)],
    badge: [552, 452, 1.8, () => drawBadge(ctx, { ...state, badgeTaken: false })],
    exit: [850, 263, 0.75, () => drawExit(ctx, { ...state, exitOpen: false })],
    "exit-open": [850, 263, 0.75, () => drawExit(ctx, { ...state, exitOpen: state.t % 120 >= 60 })],
    window: [195, 135, 1.2, () => drawHomeWindow(ctx)],
  }[id];
  if (homeArt) {
    const [cx, cy, scale, draw] = homeArt;
    ctx.fillStyle = "#8fa3a0";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#9a7a58";
    ctx.fillRect(0, H - 40, W, 40);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    draw();
    ctx.restore();
    return;
  }
  if (id === "fox-badge-hold") {
    previewBackdrop(ctx, W, H, true);
    drawNix(ctx, {
      ...state,
      playerX: W / 2,
      playerY: H - 58,
      facing: state.t % 120 >= 60 ? -1 : 1,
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
      playerY: H - 58,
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
    ctx.translate(W / 2 - 314, H / 2 - 462);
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
  drawLayer(ctx, state, "pipe", () => drawPipe(ctx));
  drawLayer(ctx, state, "pallets", () => drawPallets(ctx));
  drawLayer(ctx, state, "bin", () => drawBin(ctx));
  drawLayer(ctx, state, "drain", () => drawDrain(ctx));
  drawLayer(ctx, state, "nix", () => drawNix(ctx, state));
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

export const WAKE = {
  alarm: 180,
  sit: 400,
  fadeOut: 640,
  stand: 670,
  end: 700,
};

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function drawHomeBackdrop(ctx, W, H, FLOOR_Y) {
  ctx.fillStyle = "#8fa3a0";
  ctx.fillRect(0, 0, W, H);
  wash(ctx, "#9fb3ae", [
    [160, 90, 180, 60],
    [560, 60, 200, 50],
    [820, 140, 140, 50],
  ]);
  wash(ctx, "#7c918e", [
    [300, 250, 160, 50],
    [700, 280, 150, 40],
  ]);
  ctx.strokeStyle = "rgba(60, 80, 78, 0.25)";
  ctx.lineWidth = 6;
  for (let x = 30; x < W; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, FLOOR_Y - 18);
    ctx.stroke();
  }

  ctx.fillStyle = "#9a7a58";
  ctx.fillRect(0, FLOOR_Y - 18, W, H - FLOOR_Y + 18);
  wash(ctx, "#a88866", [
    [220, 450, 170, 34],
    [640, 480, 200, 30],
  ]);
  ctx.strokeStyle = "rgba(70, 50, 32, 0.4)";
  ctx.lineWidth = 2;
  for (let y = FLOOR_Y + 14; y < H; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.rect(-4, FLOOR_Y - 30, W + 8, 14);
  strokeFill(ctx, "#d8ccb0", 3);

  ellipse(ctx, 470, 478, 150, 26, "#7a5a78", 4);
  ctx.strokeStyle = "#c9a0b8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(470, 478, 120, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawHomeWindow(ctx) {
  ctx.beginPath();
  ctx.rect(110, 70, 170, 120);
  strokeFill(ctx, "#e6dcc4", 5);
  ctx.save();
  ctx.beginPath();
  ctx.rect(122, 82, 146, 96);
  ctx.clip();
  ctx.fillStyle = "#f0c48a";
  ctx.fillRect(122, 82, 146, 96);
  ctx.fillStyle = "#f6dc9a";
  ctx.beginPath();
  ctx.arc(230, 150, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6f7f96";
  ctx.fillRect(122, 140, 34, 40);
  ctx.fillRect(160, 112, 30, 70);
  ctx.fillRect(196, 150, 26, 30);
  ctx.fillRect(244, 128, 30, 52);
  ctx.fillStyle = "#c8d4e0";
  for (let y = 120; y < 170; y += 12) ctx.fillRect(168, y, 14, 4);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(122, 82, 146, 96);
  ctx.beginPath();
  ctx.moveTo(195, 82);
  ctx.lineTo(195, 178);
  ctx.stroke();
  ctx.beginPath();
  ctx.rect(100, 188, 190, 12);
  strokeFill(ctx, "#c8b898", 3);
}

function drawBedBack(ctx) {
  ctx.beginPath();
  ctx.roundRect(30, 236, 26, 150, 6);
  strokeFill(ctx, "#8a5a3a", 5);
  ctx.beginPath();
  ctx.roundRect(306, 300, 22, 86, 5);
  strokeFill(ctx, "#8a5a3a", 5);
  ctx.beginPath();
  ctx.rect(50, 318, 262, 46);
  strokeFill(ctx, "#a06a44", 5);
  ctx.beginPath();
  ctx.roundRect(52, 298, 258, 26, 8);
  strokeFill(ctx, "#e8e0cc", 4);
  ctx.beginPath();
  ctx.ellipse(96, 292, 36, 14, -0.08, 0, Math.PI * 2);
  strokeFill(ctx, "#f4efe4", 4);
}

function drawBlanket(ctx, lift = 0) {
  ctx.beginPath();
  ctx.moveTo(128, 300 - lift);
  ctx.quadraticCurveTo(200, 284 - lift * 1.4, 312, 298);
  ctx.lineTo(312, 340);
  ctx.lineTo(124, 340);
  ctx.closePath();
  strokeFill(ctx, "#4f6f9a", 4);
  ctx.strokeStyle = "#8aa4c4";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(140, 322);
  ctx.lineTo(300, 322);
  ctx.stroke();
}

function drawBed(ctx, state) {
  const wake = state.wake;
  drawBedBack(ctx);
  if (wake == null || wake >= WAKE.stand) {
    drawBlanket(ctx, 0);
    return;
  }
  const sit = clamp01((wake - WAKE.sit) / 70);
  const eased = sit * sit * (3 - 2 * sit);
  const breathe = sit === 0 ? Math.sin(wake / 14) * 1.5 : 0;
  const angle = -0.95 * (1 - eased);
  const fx = 176 + eased * 6;
  const fy = 330 - eased * 18 + breathe;
  ctx.save();
  ctx.beginPath();
  ctx.rect(40, 120, 280, 200);
  ctx.clip();
  ctx.translate(fx, fy);
  ctx.rotate(angle);
  drawNix(ctx, {
    ...state,
    playerX: 0,
    playerY: 0,
    facing: 1,
    walking: false,
    heldItem: null,
    selectedItem: null,
    talking: false,
    eyesClosed: wake < WAKE.alarm + 50,
    yawn: wake > WAKE.sit + 80 && wake < WAKE.sit + 140,
  });
  ctx.restore();
  drawBlanket(ctx, 10 + eased * 6 + breathe);
  if (wake < WAKE.alarm) {
    ctx.fillStyle = "#f4efe4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const phase = ((wake + i * 30) % 90) / 90;
      const zx = 120 + i * 14 + phase * 20;
      const zy = 250 - phase * 50;
      ctx.font = `bold ${14 + i * 4}px Trebuchet MS, sans-serif`;
      ctx.globalAlpha = 1 - phase * 0.7;
      ctx.strokeText("Z", zx, zy);
      ctx.fillText("Z", zx, zy);
      ctx.globalAlpha = 1;
    }
  }
}

function drawNightstand(ctx) {
  ctx.beginPath();
  ctx.rect(346, 312, 84, 74);
  strokeFill(ctx, "#a06a44", 5);
  ctx.beginPath();
  ctx.rect(340, 304, 96, 12);
  strokeFill(ctx, "#8a5a3a", 4);
  ctx.beginPath();
  ctx.rect(358, 328, 60, 24);
  strokeFill(ctx, "#b07a52", 3);
  ellipse(ctx, 388, 340, 4, 4, "#e0b14a", 2);
}

function drawAlarm(ctx, state) {
  const wake = state.wake;
  const ringing = wake != null && wake >= WAKE.alarm && wake < WAKE.sit;
  const shake = ringing ? Math.sin(wake * 1.7) * 3 : 0;
  ctx.save();
  ctx.translate(388 + shake, 278);
  if (ringing) ctx.rotate(Math.sin(wake * 1.3) * 0.08);
  ellipse(ctx, -16, -22, 9, 8, "#e0b14a", 3);
  ellipse(ctx, 16, -22, 9, 8, "#e0b14a", 3);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-12, 18);
  ctx.lineTo(-16, 26);
  ctx.moveTo(12, 18);
  ctx.lineTo(16, 26);
  ctx.stroke();
  ellipse(ctx, 0, 0, 22, 22, "#c43a32", 4);
  ellipse(ctx, 0, 0, 15, 15, "#f4efe4", 2.5);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -10);
  ctx.moveTo(0, 0);
  ctx.lineTo(7, 4);
  ctx.stroke();
  if (ringing) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-32, -20);
    ctx.lineTo(-40, -28);
    ctx.moveTo(-34, -4);
    ctx.lineTo(-44, -4);
    ctx.moveTo(32, -20);
    ctx.lineTo(40, -28);
    ctx.moveTo(34, -4);
    ctx.lineTo(44, -4);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBooks(ctx) {
  ctx.beginPath();
  ctx.rect(470, 236, 120, 12);
  strokeFill(ctx, "#8a5a3a", 4);
  const books = [
    [480, 180, 18, 56, "#8a3030"],
    [500, 170, 22, 66, "#3e6a58"],
    [524, 188, 16, 48, "#c49a3a"],
    [542, 176, 20, 60, "#4a4a7a"],
  ];
  for (const [x, y, w, h, c] of books) {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    strokeFill(ctx, c, 3);
    ctx.fillStyle = "#e6d38a";
    ctx.fillRect(x + 4, y + 10, w - 8, 4);
  }
  ctx.save();
  ctx.translate(566, 236);
  ctx.rotate(0.28);
  ctx.beginPath();
  ctx.rect(0, -46, 14, 46);
  strokeFill(ctx, "#6a8a4a", 3);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(486, 248);
  ctx.lineTo(486, 262);
  ctx.lineTo(500, 248);
  ctx.moveTo(574, 248);
  ctx.lineTo(574, 262);
  ctx.lineTo(560, 248);
  ctx.stroke();
}

function drawMirror(ctx) {
  ctx.beginPath();
  ctx.roundRect(630, 150, 90, 150, 40);
  strokeFill(ctx, "#c49a4a", 5);
  ctx.beginPath();
  ctx.roundRect(642, 162, 66, 126, 30);
  strokeFill(ctx, "#bcd4dc", 3);
  ctx.strokeStyle = "#f4fbfc";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(656, 200);
  ctx.lineTo(676, 178);
  ctx.moveTo(660, 222);
  ctx.lineTo(690, 190);
  ctx.stroke();
}

function drawBadge(ctx, state) {
  if (state.badgeTaken) return;
  ctx.save();
  ctx.translate(560, 452);
  ctx.rotate(-0.2);
  ctx.strokeStyle = "#3a6ea8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-20, -6);
  ctx.quadraticCurveTo(-44, -20, -40, 4);
  ctx.quadraticCurveTo(-36, 16, -20, 4);
  ctx.stroke();
  drawBadgeShape(ctx, 1.5);
  ctx.restore();
}

function drawExit(ctx, state) {
  ctx.beginPath();
  ctx.rect(780, 140, 140, 246);
  strokeFill(ctx, "#6a4a32", 6);
  if (state.exitOpen) {
    ctx.fillStyle = "#d9c49a";
    ctx.fillRect(794, 154, 112, 230);
    ctx.fillStyle = "#c4ae84";
    ctx.fillRect(794, 330, 112, 54);
    ctx.beginPath();
    ctx.moveTo(794, 154);
    ctx.lineTo(830, 172);
    ctx.lineTo(830, 400);
    ctx.lineTo(794, 384);
    ctx.closePath();
    strokeFill(ctx, "#8a6040", 4);
    return;
  }
  ctx.beginPath();
  ctx.rect(794, 154, 112, 230);
  strokeFill(ctx, "#8a6040", 4);
  ctx.beginPath();
  ctx.rect(810, 172, 80, 80);
  strokeFill(ctx, "#7a5438", 3);
  ctx.beginPath();
  ctx.rect(810, 280, 80, 86);
  strokeFill(ctx, "#7a5438", 3);
  ellipse(ctx, 892, 266, 7, 7, "#e0b14a", 3);
}

function drawHomeScene(ctx, W, H, state, FLOOR_Y) {
  drawHomeBackdrop(ctx, W, H, FLOOR_Y);
  drawHomeWindow(ctx);
  drawLayer(ctx, state, "exit", () => drawExit(ctx, state));
  drawLayer(ctx, state, "books", () => drawBooks(ctx));
  drawLayer(ctx, state, "mirror", () => drawMirror(ctx));
  drawNightstand(ctx);
  drawLayer(ctx, state, "alarm", () => drawAlarm(ctx, state));
  drawLayer(ctx, state, "bed", () => drawBed(ctx, state));
  drawLayer(ctx, state, "badge", () => drawBadge(ctx, state));
  const wake = state.wake;
  if (wake == null || wake >= WAKE.stand) {
    drawLayer(ctx, state, "nix", () => drawNix(ctx, state));
  }
  if (wake != null && wake > WAKE.fadeOut) {
    const dark = wake < WAKE.stand
      ? clamp01((wake - WAKE.fadeOut) / (WAKE.stand - WAKE.fadeOut))
      : 1 - clamp01((wake - WAKE.stand) / (WAKE.end - WAKE.stand));
    ctx.fillStyle = `rgba(0, 0, 0, ${dark})`;
    ctx.fillRect(0, 0, W, H);
  }
  drawClickMark(ctx, state);
}
