import { drawScene } from "./draw.js";
import {
  audioState,
  debugAudio,
  onAudioChange,
  playClick,
  speak,
  startAudio,
  toggleMute,
} from "./audio.js";
import {
  hatchOpenStatus,
  lookLine,
  nothingThere,
  opening,
  soundHint,
  tagPutAway,
  tagSelected,
  tagTakenStatus,
  takeLine,
  talkLine,
  useLine,
  walkLine,
} from "./lines.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const speechEl = document.getElementById("speech");
const statusEl = document.getElementById("status");
const itemBtn = document.getElementById("item-tag");
const emptyPockets = document.getElementById("empty-pockets");
const muteBtn = document.getElementById("mute");
const verbButtons = [...document.querySelectorAll("#verbs button")];

const W = canvas.width;
const H = canvas.height;
const FLOOR_Y = 392;
const WALK_MIN = 78;
const WALK_MAX = 860;

const hotspots = [
  { id: "nix", name: "Nix", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
  { id: "mara", name: "Mara", x: 612, y: 228, w: 108, h: 168 },
  { id: "hatch", name: "freight hatch", x: 742, y: 158, w: 176, h: 246 },
  { id: "tag", name: "freight tag", x: 268, y: 432, w: 96, h: 58 },
  { id: "crate", name: "dented crate", x: 142, y: 300, w: 122, h: 78 },
  { id: "lamp", name: "buzzing lamp", x: 420, y: 18, w: 90, h: 100 },
  { id: "sign", name: "first scene sign", x: 36, y: 86, w: 168, h: 82 },
  { id: "puddle", name: "oil puddle", x: 456, y: 464, w: 148, h: 44 },
];

let lastAction = opening;

const state = {
  verb: "walk",
  selectedItem: null,
  hasTag: false,
  tagTaken: false,
  hatchOpen: false,
  playerX: 372,
  playerY: FLOOR_Y,
  targetX: 372,
  facing: 1,
  walking: false,
  hover: null,
  hoverBox: null,
  speech: "",
  speechUntil: 0,
  rain: Array.from({ length: 90 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: 6 + Math.random() * 8,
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

function voiceKindFor(text, fallback) {
  if (text.startsWith("Mara:")) return "mara";
  if (text.startsWith("Nix:")) return "nix";
  return fallback;
}

function say(text, kind = "narrator", ms) {
  const hold = ms ?? Math.max(4200, text.length * 62);
  state.speech = text;
  state.speechUntil = performance.now() + hold;
  speechEl.hidden = false;
  speechEl.textContent = text;
  speak(text, voiceKindFor(text, kind));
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

function syncMute() {
  muteBtn.textContent = audioState.muted ? "Sound off" : "Sound on";
  muteBtn.setAttribute("aria-pressed", audioState.muted ? "true" : "false");
  muteBtn.classList.toggle("off", audioState.muted);
}

function setVerb(verb) {
  state.verb = verb;
  verbButtons.forEach((btn) => btn.classList.toggle("on", btn.dataset.verb === verb));
  setAction(`${verb[0].toUpperCase()}${verb.slice(1)} selected.`);
}

function playerBox() {
  return { x: state.playerX - 58, y: state.playerY - 128, w: 116, h: 158 };
}

function liveHotspot(id) {
  const spot = { ...hotspots.find((h) => h.id === id) };
  if (id === "mara" && state.hatchOpen) {
    spot.x = 654;
    spot.y = 228;
    spot.w = 108;
    spot.h = 168;
  }
  return spot;
}

function hitTest(px, py) {
  const pb = playerBox();
  const ordered = [
    { ...liveHotspot("tag"), visible: !state.tagTaken },
    ...(state.hatchOpen
      ? [
          { ...liveHotspot("hatch"), visible: true },
          { ...liveHotspot("mara"), visible: true },
        ]
      : [
          { ...liveHotspot("mara"), visible: true },
          { ...liveHotspot("hatch"), visible: true },
        ]),
    { ...liveHotspot("crate"), visible: true },
    { ...liveHotspot("lamp"), visible: true },
    { ...liveHotspot("sign"), visible: true },
    { ...liveHotspot("puddle"), visible: true },
    { id: "nix", name: "Nix", ...pb, visible: true },
  ];
  for (const spot of ordered) {
    if (!spot.visible) continue;
    const pad = 6;
    if (
      px >= spot.x - pad &&
      px <= spot.x + spot.w + pad &&
      py >= spot.y - pad &&
      py <= spot.y + spot.h + pad
    ) {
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
  if (spot.id === "hatch") return state.hatchOpen ? 620 : 700;
  if (spot.id === "mara") return state.hatchOpen ? 640 : 600;
  if (spot.id === "tag") return 310;
  if (spot.id === "crate") return 200;
  if (spot.id === "lamp") return 460;
  if (spot.id === "sign") return 130;
  if (spot.id === "puddle") return 520;
  return spot.x + spot.w / 2;
}

function lookAt(spot) {
  say(lookLine(spot.id, state), "narrator");
}

function talkTo(spot) {
  say(talkLine(spot.id, state), spot.id === "mara" ? "mara" : spot.id === "nix" ? "nix" : "narrator");
}

function takeSpot(spot) {
  if (spot.id === "tag" && !state.tagTaken) {
    state.tagTaken = true;
    state.hasTag = true;
    state.hoverBox = null;
    syncInventory();
    say("You pocket the tag. It is damp, like everything else in your life.", "nix");
    setAction(tagTakenStatus);
    return;
  }
  say(takeLine(spot.id, state), "nix");
}

function openHatch() {
  state.hatchOpen = true;
  state.hasTag = false;
  state.selectedItem = null;
  syncInventory();
  say("The lock clicks like it just remembered its job. The hatch grinds open. Mara steps out like this was always the plan.", "narrator");
  setAction(hatchOpenStatus);
  walkTo(590);
}

function useOn(spot) {
  if (spot.id === "hatch") {
    if (!state.hatchOpen && (state.selectedItem === "tag" || state.hasTag)) {
      openHatch();
      return;
    }
    say(useLine("hatch", state), "narrator");
    return;
  }

  if (spot.id === "tag" && !state.tagTaken) {
    takeSpot(spot);
    return;
  }

  say(useLine(spot.id, state), "nix");
}

function handleSpot(spot) {
  if (!spot) return;
  if (state.verb === "walk") {
    walkTo(approachX(spot));
    setAction(walkLine(spot.name));
    return;
  }
  walkTo(approachX(spot));
  if (state.verb === "look") lookAt(spot);
  else if (state.verb === "talk") talkTo(spot);
  else if (state.verb === "take") takeSpot(spot);
  else if (state.verb === "use") useOn(spot);
}

function unlockAudio() {
  startAudio();
  if (!audioState.started) return;
  if (statusEl.textContent === soundHint) setAction(opening);
}

canvas.addEventListener("pointermove", (event) => {
  const p = canvasPoint(event);
  const spot = hitTest(p.x, p.y);
  state.hover = spot;
  state.hoverBox = spot
    ? spot.id === "nix"
      ? playerBox()
      : spot.id === "mara"
        ? liveHotspot("mara")
        : spot
    : null;
  canvas.style.cursor = spot ? "pointer" : "crosshair";
  if (spot) setStatus(`${state.verb} ${spot.name}`);
  else setStatus(lastAction);
});

canvas.addEventListener("pointerleave", () => {
  state.hover = null;
  state.hoverBox = null;
  canvas.style.cursor = "crosshair";
  setStatus(lastAction);
});

canvas.addEventListener("pointerdown", (event) => {
  unlockAudio();
  playClick();
  const p = canvasPoint(event);
  const spot = hitTest(p.x, p.y);
  if (spot) {
    handleSpot(spot);
    return;
  }
  if (p.y >= FLOOR_Y - 28) {
    walkTo(p.x);
    setAction(walkLine());
    return;
  }
  setAction(nothingThere);
});

verbButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    unlockAudio();
    setVerb(btn.dataset.verb);
  });
});

itemBtn.addEventListener("click", () => {
  unlockAudio();
  if (!state.hasTag) return;
  state.selectedItem = state.selectedItem === "tag" ? null : "tag";
  state.verb = "use";
  verbButtons.forEach((btn) => btn.classList.toggle("on", btn.dataset.verb === "use"));
  syncInventory();
  setAction(state.selectedItem ? tagSelected : tagPutAway);
});

muteBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMute();
  syncMute();
});

document.body.addEventListener(
  "pointerdown",
  () => {
    unlockAudio();
  },
  { once: false },
);

function update() {
  if (state.walking) {
    const dx = state.targetX - state.playerX;
    const step = 3.4;
    if (Math.abs(dx) <= step) {
      state.playerX = state.targetX;
      state.walking = false;
    } else {
      state.playerX += Math.sign(dx) * step;
    }
  }
}

function loop(now) {
  state.t += 1;
  update();
  drawScene(ctx, W, H, state, FLOOR_Y);
  clearSpeechIfDue(now);
  requestAnimationFrame(loop);
}

window.__firstSceneAudio = debugAudio;
window.__firstSceneState = () => ({
  verb: state.verb,
  hasTag: state.hasTag,
  tagTaken: state.tagTaken,
  hatchOpen: state.hatchOpen,
  playerX: state.playerX,
  speech: state.speech,
});

onAudioChange(syncMute);
syncInventory();
syncMute();
setAction(`${opening} ${soundHint}`);
requestAnimationFrame(loop);
