const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const speechEl = document.getElementById("speech");
const statusEl = document.getElementById("status");
const itemBtn = document.getElementById("item-tag");
const emptyPockets = document.getElementById("empty-pockets");
const verbButtons = [...document.querySelectorAll("#verbs button")];

const W = canvas.width;
const H = canvas.height;
const FLOOR_Y = 392;
const WALK_MIN = 70;
const WALK_MAX = 890;

const hotspots = [
  { id: "nix", name: "Nix", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
  { id: "mara", name: "Mara", x: 618, y: 248, w: 92, h: 118 },
  { id: "hatch", name: "freight hatch", x: 742, y: 168, w: 168, h: 230 },
  { id: "tag", name: "freight tag", x: 270, y: 436, w: 86, h: 48 },
  { id: "crate", name: "dented crate", x: 148, y: 318, w: 110, h: 78 },
  { id: "lamp", name: "buzzing lamp", x: 430, y: 78, w: 70, h: 54 },
  { id: "sign", name: "dock sign", x: 36, y: 92, w: 150, h: 70 },
  { id: "puddle", name: "oil puddle", x: 470, y: 468, w: 120, h: 36 },
];

let lastAction = "Night shift in the first scene. Click the floor to walk.";

const state = {
  verb: "walk",
  selectedItem: null,
  hasTag: false,
  tagTaken: false,
  hatchOpen: false,
  playerX: 210,
  playerY: FLOOR_Y,
  targetX: 210,
  facing: 1,
  walking: false,
  hover: null,
  speech: "",
  speechUntil: 0,
  rain: Array.from({ length: 70 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: 4 + Math.random() * 7,
  })),
  t: 0,
};

function setStatus(text) {
  statusEl.textContent = text;
}

function setAction(text) {
  lastAction = text;
  setStatus(text);
}

function say(text, ms = 4200) {
  state.speech = text;
  state.speechUntil = performance.now() + ms;
  speechEl.hidden = false;
  speechEl.textContent = text;
}

function clearSpeechIfDue(now) {
  if (state.speech && now > state.speechUntil) {
    state.speech = "";
    speechEl.hidden = true;
  }
}

function syncInventory() {
  itemBtn.hidden = !state.hasTag;
  emptyPockets.hidden = state.hasTag;
  itemBtn.classList.toggle("selected", state.selectedItem === "tag");
}

function setVerb(verb) {
  state.verb = verb;
  verbButtons.forEach((btn) => btn.classList.toggle("on", btn.dataset.verb === verb));
  setAction(`${verb[0].toUpperCase()}${verb.slice(1)} selected.`);
}

function playerBox() {
  return { x: state.playerX - 28, y: state.playerY - 92, w: 56, h: 96 };
}

function liveHotspot(id) {
  const spot = { ...hotspots.find((h) => h.id === id) };
  if (id === "mara" && state.hatchOpen) {
    spot.x = 612;
    spot.y = 248;
    spot.w = 64;
    spot.h = 118;
  }
  return spot;
}

function hitTest(px, py) {
  const pb = playerBox();
  const ordered = [
    { ...liveHotspot("tag"), visible: !state.tagTaken },
    { ...liveHotspot("mara"), visible: true },
    { ...liveHotspot("hatch"), visible: true },
    { ...liveHotspot("crate"), visible: true },
    { ...liveHotspot("lamp"), visible: true },
    { ...liveHotspot("sign"), visible: true },
    { ...liveHotspot("puddle"), visible: true },
    { id: "nix", name: "Nix", ...pb, visible: true },
  ];
  for (const spot of ordered) {
    if (!spot.visible) continue;
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) {
      return spot;
    }
  }
  return null;
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function walkTo(x) {
  state.targetX = Math.max(WALK_MIN, Math.min(WALK_MAX, x));
  state.walking = Math.abs(state.targetX - state.playerX) > 2;
  if (state.walking) state.facing = state.targetX >= state.playerX ? 1 : -1;
}

function approachX(spot) {
  if (!spot) return state.playerX;
  if (spot.id === "nix") return state.playerX;
  if (spot.id === "hatch") return 760;
  if (spot.id === "mara") return state.hatchOpen ? 640 : 640;
  if (spot.id === "tag") return 300;
  if (spot.id === "crate") return 200;
  if (spot.id === "lamp") return 460;
  if (spot.id === "sign") return 120;
  if (spot.id === "puddle") return 520;
  return spot.x + spot.w / 2;
}

function lookAt(spot) {
  const lines = {
    nix: "Nix. Flight jacket, wet fur, a courier who should have clocked out already.",
    mara: "A crow in a patched headset. She keeps one eye on the hatch and one on you.",
    hatch: state.hatchOpen
      ? "The hatch is open. Warm dock-light spills onto the wet concrete."
      : "A freight hatch with a mag-lock. The reader is scratched, but it still wants a tag.",
    tag: "A plastic freight tag, face-down in the runoff. The stripe still looks readable.",
    crate: "Dented, stenciled, and older than the shift roster.",
    lamp: "The lamp buzzes like it owes somebody money.",
    sign: "The first scene. Night freight only. The paint is losing the argument with the rain.",
    puddle: "Oil, rain, and a crushed ration tin. Nothing you'd put in a pocket.",
  };
  say(lines[spot.id] || `It's ${spot.name}.`);
}

function talkTo(spot) {
  if (spot.id === "mara") {
    if (state.hatchOpen) {
      say("Mara: Hatch is breathing again. Don't make a speech. Just get the crate moving.");
    } else if (state.hasTag) {
      say("Mara: That's a live tag. Reader's on the hatch. I'm not asking twice.");
    } else {
      say("Mara: Hatch jammed on my side. Mag-lock wants a freight tag. Check the runoff. People drop things when they run.");
    }
    return;
  }
  if (spot.id === "nix") {
    say("Nix: Still here. Still unpaid for the overtime.");
    return;
  }
  say(`${spot.name} isn't in a talking mood.`);
}

function takeSpot(spot) {
  if (spot.id === "tag" && !state.tagTaken) {
    state.tagTaken = true;
    state.hasTag = true;
    syncInventory();
    say("You pocket the freight tag. It's still damp.");
    setAction("Freight tag taken.");
    return;
  }
  if (spot.id === "tag" && state.tagTaken) {
    say("The tag is already in your pocket.");
    return;
  }
  say(`You can't take the ${spot.name}.`);
}

function openHatch() {
  state.hatchOpen = true;
  state.hasTag = false;
  state.selectedItem = null;
  syncInventory();
  say("The mag-lock clicks. The hatch grinds open. Mara steps out beside it.");
  setAction("Hatch opened.");
}

function useOn(spot) {
  if (spot.id === "hatch") {
    if (state.hatchOpen) {
      say("Warm air. The night shift just got a little less stuck.");
      return;
    }
    if (state.selectedItem === "tag" || state.hasTag) {
      openHatch();
      return;
    }
    say("The reader blinks red. It wants a freight tag.");
    return;
  }

  if (state.selectedItem === "tag" && spot.id === "hatch") {
    openHatch();
    return;
  }

  if (spot.id === "tag" && !state.tagTaken) {
    takeSpot(spot);
    return;
  }

  if (state.selectedItem === "tag") {
    say(`The freight tag doesn't do anything to the ${spot.name}.`);
    return;
  }

  say(`You can't use the ${spot.name} like that.`);
}

function handleSpot(spot) {
  if (!spot) return;
  if (state.verb === "walk") {
    walkTo(approachX(spot));
    setAction(`Walking to ${spot.name}.`);
    return;
  }
  walkTo(approachX(spot));
  if (state.verb === "look") lookAt(spot);
  else if (state.verb === "talk") talkTo(spot);
  else if (state.verb === "take") takeSpot(spot);
  else if (state.verb === "use") useOn(spot);
}

canvas.addEventListener("mousemove", (event) => {
  const p = canvasPoint(event);
  const spot = hitTest(p.x, p.y);
  state.hover = spot;
  canvas.style.cursor = spot ? "pointer" : "crosshair";
  if (spot) setStatus(`${state.verb} ${spot.name}`);
  else setStatus(lastAction);
});

canvas.addEventListener("mouseleave", () => {
  state.hover = null;
  canvas.style.cursor = "crosshair";
  setStatus(lastAction);
});

canvas.addEventListener("click", (event) => {
  const p = canvasPoint(event);
  const spot = hitTest(p.x, p.y);
  if (spot) {
    handleSpot(spot);
    return;
  }
  if (p.y >= FLOOR_Y - 20) {
    walkTo(p.x);
    setAction("Walking.");
    return;
  }
  setAction("Nothing there.");
});

verbButtons.forEach((btn) => {
  btn.addEventListener("click", () => setVerb(btn.dataset.verb));
});

itemBtn.addEventListener("click", () => {
  if (!state.hasTag) return;
  state.selectedItem = state.selectedItem === "tag" ? null : "tag";
  state.verb = "use";
  verbButtons.forEach((btn) => btn.classList.toggle("on", btn.dataset.verb === "use"));
  syncInventory();
  setAction(state.selectedItem ? "Freight tag selected. Click the hatch." : "Freight tag put away.");
});

function drawSky() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#121820");
  g.addColorStop(0.45, "#1a2228");
  g.addColorStop(1, "#14110e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#1c242c";
  ctx.fillRect(0, 210, W, 90);
  ctx.fillStyle = "#232018";
  ctx.fillRect(0, 300, W, 240);

  ctx.fillStyle = "#2a241c";
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.lineTo(W, 318);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();
}

function drawDock() {
  ctx.fillStyle = "#3a3228";
  ctx.fillRect(0, 300, W, 18);
  ctx.fillStyle = "#5a4634";
  for (let x = 0; x < W; x += 48) {
    ctx.fillRect(x, 300, 28, 6);
  }

  ctx.fillStyle = "#2c2822";
  ctx.fillRect(0, FLOOR_Y - 8, W, 8);

  ctx.strokeStyle = "rgba(180, 150, 90, 0.18)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(40 + i * 120, 430);
    ctx.lineTo(90 + i * 120, 520);
    ctx.stroke();
  }

  ctx.fillStyle = "#1a1814";
  ctx.fillRect(0, 168, 18, 150);
  ctx.fillRect(W - 22, 150, 22, 170);
}

function drawSign() {
  ctx.fillStyle = "#3a2418";
  ctx.fillRect(36, 92, 150, 70);
  ctx.strokeStyle = "#8a5a32";
  ctx.strokeRect(36, 92, 150, 70);
  ctx.fillStyle = state.t % 90 < 82 ? "#e0a24a" : "#7a5a28";
  ctx.font = "bold 14px Courier New";
  ctx.fillText("FIRST SCENE", 48, 124);
  ctx.font = "12px Courier New";
  ctx.fillStyle = "#d7c4a4";
  ctx.fillText("NIGHT FREIGHT", 52, 146);
}

function drawLamp() {
  ctx.fillStyle = "#2a221c";
  ctx.fillRect(458, 40, 8, 50);
  ctx.fillStyle = "#c9a15a";
  ctx.beginPath();
  ctx.moveTo(430, 90);
  ctx.lineTo(500, 90);
  ctx.lineTo(486, 118);
  ctx.lineTo(444, 118);
  ctx.fill();
  const glow = ctx.createRadialGradient(465, 120, 8, 465, 180, 150);
  glow.addColorStop(0, "rgba(224, 162, 74, 0.28)");
  glow.addColorStop(1, "rgba(224, 162, 74, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(320, 80, 300, 260);
}

function drawCrate() {
  ctx.fillStyle = "#4a3424";
  ctx.fillRect(148, 318, 110, 78);
  ctx.strokeStyle = "#2a1c12";
  ctx.strokeRect(148, 318, 110, 78);
  ctx.beginPath();
  ctx.moveTo(148, 318);
  ctx.lineTo(258, 396);
  ctx.moveTo(258, 318);
  ctx.lineTo(148, 396);
  ctx.stroke();
  ctx.fillStyle = "#c45a28";
  ctx.fillRect(168, 338, 36, 10);
}

function drawPuddle() {
  ctx.fillStyle = "rgba(40, 70, 80, 0.55)";
  ctx.beginPath();
  ctx.ellipse(530, 486, 62, 16, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawTag() {
  if (state.tagTaken) return;
  ctx.fillStyle = "#d8c48a";
  ctx.fillRect(292, 452, 42, 20);
  ctx.fillStyle = "#8a3030";
  ctx.fillRect(292, 452, 42, 5);
  ctx.fillStyle = "#2a2418";
  ctx.fillRect(300, 460, 24, 3);
}

function drawHatch() {
  ctx.fillStyle = "#2a3034";
  ctx.fillRect(742, 168, 168, 230);
  ctx.strokeStyle = "#6a7068";
  ctx.lineWidth = 3;
  ctx.strokeRect(742, 168, 168, 230);

  if (state.hatchOpen) {
    ctx.fillStyle = "#c9843a";
    ctx.fillRect(758, 186, 136, 196);
    ctx.fillStyle = "#f0d2a0";
    ctx.fillRect(790, 210, 70, 150);
    ctx.fillStyle = "#3a2418";
    ctx.fillRect(900, 176, 18, 210);
  } else {
    ctx.fillStyle = "#3c4448";
    ctx.fillRect(756, 184, 140, 198);
    ctx.strokeStyle = "#1c2022";
    ctx.strokeRect(756, 184, 140, 198);
    ctx.fillStyle = "#8a3030";
    ctx.fillRect(812, 268, 28, 18);
    ctx.fillStyle = "#d0d4d0";
    ctx.fillRect(848, 250, 18, 48);
  }

  ctx.fillStyle = "#1a1410";
  ctx.fillRect(748, 176, 70, 16);
  ctx.fillStyle = "#e0a24a";
  ctx.font = "10px Courier New";
  ctx.fillText(state.hatchOpen ? "OPEN" : "LOCKED", 756, 188);
}

function drawMara() {
  const x = state.hatchOpen ? 644 : 664;
  const y = 268;

  ctx.fillStyle = "#1a1c20";
  ctx.beginPath();
  ctx.ellipse(x, y + 48, 28, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#121418";
  ctx.beginPath();
  ctx.ellipse(x + 4, y + 8, 22, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#d8a03a";
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 8);
  ctx.lineTo(x + 40, y + 14);
  ctx.lineTo(x + 18, y + 18);
  ctx.fill();

  ctx.fillStyle = "#e8dcc4";
  ctx.beginPath();
  ctx.arc(x + 8, y + 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1a1008";
  ctx.beginPath();
  ctx.arc(x + 9, y + 4, 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#6a4a32";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x - 2, y - 4, 16, Math.PI * 0.1, Math.PI * 0.9);
  ctx.stroke();
  ctx.fillStyle = "#c45a28";
  ctx.fillRect(x - 18, y - 8, 8, 8);

  ctx.fillStyle = "#2a3034";
  ctx.fillRect(x - 10, y + 78, 8, 28);
  ctx.fillRect(x + 6, y + 78, 8, 28);

  ctx.fillStyle = "#d7c4a4";
  ctx.font = "11px Courier New";
  ctx.fillText("MARA", x - 16, y + 122);
}

function drawNix() {
  const x = state.playerX;
  const y = state.playerY;
  const bob = state.walking ? Math.sin(state.t / 4) * 2 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(state.facing, 1);

  ctx.fillStyle = "#c45a28";
  ctx.beginPath();
  ctx.moveTo(-18, -78);
  ctx.lineTo(-8, -98);
  ctx.lineTo(-2, -76);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, -76);
  ctx.lineTo(16, -98);
  ctx.lineTo(22, -74);
  ctx.fill();

  ctx.fillStyle = "#d4783a";
  ctx.beginPath();
  ctx.ellipse(2, -68, 20, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f0e0c8";
  ctx.beginPath();
  ctx.ellipse(12, -64, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1a1008";
  ctx.beginPath();
  ctx.arc(16, -64, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(6, -70, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3a4a38";
  ctx.fillRect(-16, -54, 32, 36);
  ctx.fillStyle = "#c45a28";
  ctx.fillRect(-16, -50, 32, 6);

  ctx.fillStyle = "#d4783a";
  ctx.fillRect(-12, -18, 8, 18);
  ctx.fillRect(4, -18, 8, 18);

  ctx.strokeStyle = "#c45a28";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-16, -40);
  ctx.quadraticCurveTo(-40, -20, -28, -4);
  ctx.stroke();

  ctx.restore();

  ctx.fillStyle = "#d7c4a4";
  ctx.font = "11px Courier New";
  ctx.fillText("NIX", x - 12, y + 16);
}

function drawRain() {
  ctx.strokeStyle = "rgba(180, 200, 210, 0.28)";
  ctx.lineWidth = 1;
  for (const drop of state.rain) {
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x - 2, drop.y + drop.s);
    ctx.stroke();
    drop.y += drop.s;
    drop.x -= 0.6;
    if (drop.y > H) {
      drop.y = -10;
      drop.x = Math.random() * W;
    }
  }
}

function drawHover() {
  if (!state.hover) return;
  const spot =
    state.hover.id === "nix"
      ? { ...state.hover, ...playerBox() }
      : state.hover.id === "mara"
        ? liveHotspot("mara")
        : state.hover;
  if (spot.id === "tag" && state.tagTaken) return;
  ctx.strokeStyle = "rgba(224, 162, 74, 0.8)";
  ctx.lineWidth = 1;
  ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
}

function drawGrain() {
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  for (let i = 0; i < 40; i++) {
    ctx.fillRect((state.t * 13 + i * 47) % W, (state.t * 7 + i * 29) % H, 2, 2);
  }
}

function update() {
  if (state.walking) {
    const dx = state.targetX - state.playerX;
    const step = 3.2;
    if (Math.abs(dx) <= step) {
      state.playerX = state.targetX;
      state.walking = false;
    } else {
      state.playerX += Math.sign(dx) * step;
    }
  }
}

function draw() {
  drawSky();
  drawDock();
  drawSign();
  drawLamp();
  drawCrate();
  drawHatch();
  drawMara();
  drawPuddle();
  drawTag();
  drawNix();
  drawRain();
  drawHover();
  drawGrain();
}

function loop(now) {
  state.t += 1;
  update();
  draw();
  clearSpeechIfDue(now);
  requestAnimationFrame(loop);
}

syncInventory();
setAction("Night shift in the first scene. Click the floor to walk.");
requestAnimationFrame(loop);
