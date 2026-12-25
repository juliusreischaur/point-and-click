import { drawScene } from "./draw.js";
import {
  audioState,
  debugAudio,
  onAudioChange,
  playClick,
  setIndoors,
  speak,
  startAudio,
  toggleMute,
} from "./audio.js";
import {
  backOutside,
  hatchOpenStatus,
  lookLine,
  maraBlocksDoor,
  maraGoneLine,
  nextOpening,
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

const placeEl = document.getElementById("place");
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const speechEl = document.getElementById("speech");
const statusEl = document.getElementById("status");
const itemBtn = document.getElementById("item-tag");
const emptyPockets = document.getElementById("empty-pockets");
const muteBtn = document.getElementById("mute");
const fillBtn = document.getElementById("fill");
const verbButtons = [...document.querySelectorAll("#verbs button")];

const W = canvas.width;
const H = canvas.height;
const FLOOR_Y = 392;
const WALK_MIN = 78;
const WALK_MAX = 860;

const firstHotspots = [
  { id: "nix", name: "Nix", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
  { id: "mara", name: "Mara", x: 612, y: 228, w: 108, h: 168 },
  { id: "hatch", name: "freight hatch", x: 742, y: 158, w: 176, h: 246 },
  { id: "tag", name: "freight tag", x: 268, y: 432, w: 96, h: 58 },
  { id: "crate", name: "dented crate", x: 142, y: 300, w: 122, h: 78 },
  { id: "lamp", name: "buzzing lamp", x: 420, y: 18, w: 90, h: 100 },
  { id: "sign", name: "first scene sign", x: 36, y: 86, w: 168, h: 82 },
  { id: "puddle", name: "oil puddle", x: 456, y: 464, w: 148, h: 44 },
];

const nextHotspots = [
  { id: "door", name: "open door", x: 36, y: 150, w: 168, h: 250 },
  { id: "clipboard", name: "clipboard", x: 292, y: 190, w: 78, h: 104 },
  { id: "mara", name: "Mara", x: 494, y: 228, w: 108, h: 168 },
  { id: "plant", name: "plant", x: 656, y: 318, w: 68, h: 92 },
  { id: "cooler", name: "cooler", x: 748, y: 236, w: 150, h: 168 },
  { id: "nix", name: "Nix", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
];

let lastAction = opening;

const state = {
  scene: "first",
  verb: "walk",
  selectedItem: null,
  hasTag: false,
  tagTaken: false,
  hatchOpen: false,
  maraX: 662,
  maraLeaving: false,
  maraGone: false,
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
  const list = state.scene === "next" ? nextHotspots : firstHotspots;
  const spot = { ...list.find((h) => h.id === id) };
  if (state.scene === "first" && id === "mara" && state.hatchOpen) {
    spot.x = (state.maraX ?? 708) - 54;
    spot.y = 228;
    spot.w = 108;
    spot.h = 168;
  }
  return spot;
}

function hitTest(px, py) {
  const pb = playerBox();
  const ordered =
    state.scene === "next"
      ? [
          { ...liveHotspot("door"), visible: true },
          { ...liveHotspot("clipboard"), visible: true },
          { ...liveHotspot("mara"), visible: true },
          { ...liveHotspot("plant"), visible: true },
          { ...liveHotspot("cooler"), visible: true },
          { id: "nix", name: "Nix", ...pb, visible: true },
        ]
      : [
          { ...liveHotspot("tag"), visible: !state.tagTaken },
          ...(state.hatchOpen
            ? [
                { ...liveHotspot("hatch"), visible: true },
                { ...liveHotspot("mara"), visible: !state.maraGone && !state.maraLeaving },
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

function sceneIsFilled() {
  return (
    document.documentElement.classList.contains("fill-screen") ||
    Boolean(document.fullscreenElement || document.webkitFullscreenElement)
  );
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  if (sceneIsFilled()) {
    return {
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
  }
  const scale = Math.min(rect.width / W, rect.height / H);
  const contentW = W * scale;
  const contentH = H * scale;
  const offsetX = (rect.width - contentW) / 2;
  const offsetY = (rect.height - contentH) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
}

function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function syncFill() {
  const filled = document.documentElement.classList.contains("fill-screen");
  fillBtn.textContent = filled ? "Exit fill" : "Fill screen";
  fillBtn.setAttribute("aria-pressed", filled ? "true" : "false");
  fillBtn.classList.toggle("on", filled);
}

async function setFilled(filled) {
  document.documentElement.classList.toggle("fill-screen", filled);
  syncFill();
  try {
    if (filled && !fullscreenElement()) {
      const root = document.documentElement;
      if (root.requestFullscreen) await root.requestFullscreen();
      else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    } else if (!filled && fullscreenElement()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  } catch {
    // The page still fills the browser window when the browser blocks fullscreen.
  }
  syncFill();
}

function walkTo(x) {
  state.targetX = Math.max(WALK_MIN, Math.min(WALK_MAX, x));
  state.walking = Math.abs(state.targetX - state.playerX) > 2;
  if (state.walking) state.facing = state.targetX >= state.playerX ? 1 : -1;
}

function approachX(spot) {
  if (!spot) return state.playerX;
  if (spot.id === "nix") return state.playerX;
  if (state.scene === "next") {
    if (spot.id === "door") return 140;
    if (spot.id === "clipboard") return 330;
    if (spot.id === "mara") return 470;
    if (spot.id === "plant") return 640;
    if (spot.id === "cooler") return 720;
    return spot.x + spot.w / 2;
  }
  if (spot.id === "hatch") return state.maraGone ? 820 : state.hatchOpen ? 620 : 700;
  if (spot.id === "mara") return state.hatchOpen ? 640 : 600;
  if (spot.id === "tag") return 310;
  if (spot.id === "crate") return 200;
  if (spot.id === "lamp") return 460;
  if (spot.id === "sign") return 130;
  if (spot.id === "puddle") return 520;
  return spot.x + spot.w / 2;
}

function enterNextScene() {
  state.scene = "next";
  state.playerX = 180;
  state.targetX = 180;
  state.walking = false;
  state.facing = 1;
  state.hover = null;
  state.hoverBox = null;
  placeEl.textContent = "THE NEXT SCENE";
  canvas.setAttribute("aria-label", "The next scene");
  setIndoors(true);
  say(nextOpening, "narrator");
  setAction(nextOpening);
}

function leaveNextScene() {
  state.scene = "first";
  state.playerX = 700;
  state.targetX = 700;
  state.walking = false;
  state.facing = -1;
  state.hover = null;
  state.hoverBox = null;
  placeEl.textContent = "THE FIRST SCENE · NIGHT SHIFT";
  canvas.setAttribute("aria-label", "The first scene");
  setIndoors(false);
  say(backOutside, "narrator");
  setAction(backOutside);
}

function startMaraLeave() {
  if (state.maraLeaving || state.maraGone) return;
  state.maraLeaving = true;
  state.maraX = 708;
}

function lookAt(spot) {
  say(lookLine(spot.id, state), "narrator");
}

function talkTo(spot) {
  say(talkLine(spot.id, state), spot.id === "mara" ? "mara" : spot.id === "nix" ? "nix" : "narrator");
  if (state.scene === "first" && spot.id === "mara" && state.hatchOpen) startMaraLeave();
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
  if (state.scene === "next" && spot.id === "door") {
    leaveNextScene();
    return;
  }
  if (spot.id === "hatch") {
    if (!state.hatchOpen && (state.selectedItem === "tag" || state.hasTag)) {
      openHatch();
      return;
    }
    if (state.maraGone) {
      walkTo(820);
      setAction(walkLine("the open hatch"));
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
    if (state.scene === "first" && spot.id === "hatch" && state.hatchOpen && !state.maraGone) {
      say(maraBlocksDoor, "narrator");
      return;
    }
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
    if (state.scene === "first" && state.hatchOpen && !state.maraGone && p.x > 760) {
      say(maraBlocksDoor, "narrator");
      return;
    }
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

fillBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  unlockAudio();
  const filled = document.documentElement.classList.contains("fill-screen");
  setFilled(!filled);
});

document.addEventListener("fullscreenchange", () => {
  if (!fullscreenElement()) {
    document.documentElement.classList.remove("fill-screen");
  }
  syncFill();
});

document.addEventListener("webkitfullscreenchange", () => {
  if (!fullscreenElement()) {
    document.documentElement.classList.remove("fill-screen");
  }
  syncFill();
});

document.body.addEventListener(
  "pointerdown",
  () => {
    unlockAudio();
  },
  { once: false },
);

function update() {
  if (state.maraLeaving) {
    state.maraX += 3.2;
    if (state.maraX >= 848) {
      state.maraLeaving = false;
      state.maraGone = true;
      say(maraGoneLine, "narrator");
      setAction(maraGoneLine);
    }
  }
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
  if (state.scene === "first" && state.maraGone && !state.walking && state.playerX >= 800) {
    enterNextScene();
  } else if (state.scene === "next" && !state.walking && state.playerX <= 150) {
    leaveNextScene();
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
  scene: state.scene,
  verb: state.verb,
  hasTag: state.hasTag,
  tagTaken: state.tagTaken,
  hatchOpen: state.hatchOpen,
  maraLeaving: state.maraLeaving,
  maraGone: state.maraGone,
  maraX: state.maraX,
  playerX: state.playerX,
  speech: state.speech,
});

onAudioChange(syncMute);
syncInventory();
syncMute();
syncFill();
setAction(`${opening} ${soundHint}`);
requestAnimationFrame(loop);
