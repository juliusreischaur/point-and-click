import { drawScene } from "./draw.js";
import {
  audioState,
  debugAudio,
  onAudioChange,
  holdAudio,
  playClick,
  playEffect,
  setIndoors,
  setMuted,
  silenceAudio,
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
  maraChoices,
  spokenText,
  takeLine,
  talkLine,
  useLine,
  walkLine,
} from "./lines.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const speechBubble = document.getElementById("speech-bubble");
const speechText = document.getElementById("speech-text");
const narrationEl = document.getElementById("narration");
const narrationText = document.getElementById("narration-text");
const choicesEl = document.getElementById("choices");
const statusEl = document.getElementById("status");
const itemBtn = document.getElementById("item-tag");
const emptyPockets = document.getElementById("empty-pockets");
const muteBtn = document.getElementById("mute");
const inventoryBtn = document.getElementById("inventory-btn");
const inventoryView = document.getElementById("inventory-view");
const frameEl = document.getElementById("frame");
const rotateEl = document.getElementById("rotate");
const assetsLink = document.getElementById("assets");
const moreBtn = document.getElementById("more");
const moreMenu = document.getElementById("more-menu");
const homeGuide = document.getElementById("home-guide");
const homeGuideText = document.getElementById("home-guide-text");
const homeGuideSteps = document.getElementById("home-guide-steps");
const homeGuideDismiss = document.getElementById("home-guide-dismiss");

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
let nextStepAt = 0;
let gameStarted = false;
let paused = false;
let pendingWalk = null;
let holdSceneChange = false;
let dialogueQueue = [];
let afterDialogue = null;

const state = {
  scene: "first",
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
  speaker: null,
  talking: false,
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

function isSpoken(kind) {
  return kind === "mara" || kind === "nix";
}

function hideSpeech() {
  state.speech = "";
  state.speaker = null;
  state.talking = false;
  speechBubble.hidden = true;
  narrationEl.hidden = true;
}

function textBusy() {
  return !speechBubble.hidden || !narrationEl.hidden;
}

function hideChoices() {
  choicesEl.hidden = true;
  choicesEl.replaceChildren();
}

function showLine(line) {
  hideChoices();
  hideSpeech();
  state.speech = spokenText(line.text);
  if (isSpoken(line.who)) {
    state.speaker = line.who;
    state.talking = true;
    speechText.textContent = state.speech;
    speechBubble.hidden = false;
    positionSpeechBubble();
    return;
  }
  state.speaker = null;
  state.talking = false;
  narrationText.textContent = state.speech;
  narrationEl.hidden = false;
  positionNarration();
}

function say(text, kind = "narrator") {
  dialogueQueue = [];
  afterDialogue = null;
  showLine({ who: kind, text });
}

function startConversation(lines, onDone) {
  dialogueQueue = lines.slice(1);
  afterDialogue = onDone || null;
  if (!lines.length) {
    finishDialogue();
    return;
  }
  showLine(lines[0]);
}

function finishDialogue() {
  hideSpeech();
  const done = afterDialogue;
  afterDialogue = null;
  dialogueQueue = [];
  if (done) done();
}

function advanceDialogue() {
  if (!textBusy()) return false;
  if (dialogueQueue.length) {
    showLine(dialogueQueue.shift());
    return true;
  }
  finishDialogue();
  return true;
}

function showChoices(options) {
  hideSpeech();
  dialogueQueue = [];
  afterDialogue = null;
  choicesEl.replaceChildren();
  for (const option of options) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-bubble";
    button.textContent = option.label;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (paused || !gameStarted) return;
      unlockAudio();
      playClick();
      hideChoices();
      startConversation(option.lines, option.leave ? startMaraLeave : null);
    });
    choicesEl.append(button);
  }
  choicesEl.hidden = false;
}


function syncInventory() {
  itemBtn.hidden = !state.hasTag;
  emptyPockets.hidden = state.hasTag;
  itemBtn.classList.toggle("selected", state.selectedItem === "tag");
  inventoryBtn.classList.toggle("selected", state.selectedItem === "tag");
}

function closeInventory() {
  inventoryView.hidden = true;
}

function openInventory() {
  closeMoreMenu();
  inventoryView.hidden = false;
  syncInventory();
}

function syncMute() {
  const label = audioState.muted ? "Sound off" : "Sound on";
  muteBtn.setAttribute("aria-label", label);
  muteBtn.setAttribute("aria-pressed", audioState.muted ? "true" : "false");
  muteBtn.classList.toggle("off", audioState.muted);
  muteBtn.classList.toggle("on", !audioState.muted);
}

function closeMoreMenu() {
  moreMenu.hidden = true;
  moreBtn.setAttribute("aria-expanded", "false");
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

function canvasToFrame(cx, cy) {
  const rect = canvas.getBoundingClientRect();
  const frame = frameEl.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const contentW = W * scale;
  const contentH = H * scale;
  const offsetX = (rect.width - contentW) / 2;
  const offsetY = (rect.height - contentH) / 2;
  return {
    x: rect.left - frame.left + offsetX + cx * scale,
    y: rect.top - frame.top + offsetY + cy * scale,
  };
}

function speakerAnchor(who) {
  if (who === "mara" && !state.maraGone) {
    const x =
      state.scene === "next" ? 548 : (state.maraX ?? (state.hatchOpen ? 708 : 662));
    return canvasToFrame(x, 248);
  }
  return canvasToFrame(state.playerX, state.playerY - 132);
}

function positionNarration() {
  if (narrationEl.hidden) return;
  const frame = frameEl.getBoundingClientRect();
  const landscapePhone = document.documentElement.classList.contains("phone-landscape");
  const inset = 8;
  const safeTop = landscapePhone ? Math.max(inset, Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-top")) || 0) : inset;
  const safeLeft = landscapePhone ? Math.max(inset, Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-left")) || 0) : inset;
  const safeRight = landscapePhone ? Math.max(inset, Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-right")) || 0) : inset;
  const cornerReserve = 44 + 8 + 44 + 20;
  const width = Math.max(160, frame.width - safeLeft - safeRight - cornerReserve);
  narrationEl.style.left = `${safeLeft}px`;
  narrationEl.style.top = `${safeTop}px`;
  narrationEl.style.width = `${width}px`;
}

function positionSpeechBubble() {
  if (speechBubble.hidden) return;
  const frame = frameEl.getBoundingClientRect();
  const anchor = speakerAnchor(state.speaker);
  const width = Math.min(280, Math.max(160, frame.width - 24));
  speechBubble.style.width = `${width}px`;
  const height = speechBubble.offsetHeight || 64;
  let left = anchor.x - width / 2;
  let top = anchor.y - height - 16;
  left = Math.max(8, Math.min(left, frame.width - width - 8));
  top = Math.max(8, Math.min(top, frame.height - height - 8));
  speechBubble.style.left = `${left}px`;
  speechBubble.style.top = `${top}px`;
  const tail = Math.max(18, Math.min(anchor.x - left, width - 18));
  speechBubble.style.setProperty("--tail-x", `${tail}px`);
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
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

function walkTo(x) {
  state.targetX = Math.max(WALK_MIN, Math.min(WALK_MAX, x));
  state.walking = Math.abs(state.targetX - state.playerX) > 2;
  if (state.walking) state.facing = state.targetX >= state.playerX ? 1 : -1;
  holdSceneChange = false;
}

function nearSpot(spot) {
  if (!spot || spot.id === "nix") return true;
  return Math.abs(approachX(spot) - state.playerX) <= 10;
}

function spotById(id) {
  if (id === "nix") return { id: "nix", name: "Nix", ...playerBox() };
  return liveHotspot(id);
}

function clearPendingWalk() {
  pendingWalk = null;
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
  if (spot.id === "hatch") return state.hatchOpen ? 820 : 700;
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
  clearPendingWalk();
  holdSceneChange = false;
  canvas.setAttribute("aria-label", "The next scene");
  setIndoors(true);
  playEffect("door");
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
  clearPendingWalk();
  holdSceneChange = false;
  canvas.setAttribute("aria-label", "The first scene");
  setIndoors(false);
  playEffect("door");
  say(backOutside, "narrator");
  setAction(backOutside);
}

function startMaraLeave() {
  if (state.maraLeaving || state.maraGone) return;
  state.maraLeaving = true;
  state.maraX = 708;
}

function lookAt(spot) {
  playEffect("look");
  say(lookLine(spot.id, state), "narrator");
}

function talkTo(spot) {
  playEffect("talk");
  if (spot.id === "mara") {
    showChoices(maraChoices(state));
    return;
  }
  say(talkLine(spot.id, state), spot.id === "nix" ? "nix" : "narrator");
}

function takeSpot(spot) {
  if (spot.id === "tag" && !state.tagTaken) {
    state.tagTaken = true;
    state.hasTag = true;
    state.hoverBox = null;
    syncInventory();
    playEffect("pickup");
    say("You pocket the tag. It is damp, like everything else in your life.", "narrator");
    setAction(tagTakenStatus);
    return;
  }
  playEffect("use");
  say(takeLine(spot.id, state), "narrator");
}

function openHatch() {
  state.hatchOpen = true;
  state.hasTag = false;
  state.selectedItem = null;
  syncInventory();
  playEffect("hatch");
  say("The lock clicks like it just remembered its job. The hatch grinds open. Mara steps out like this was always the plan.", "narrator");
  setAction(hatchOpenStatus);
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
      say(useLine("hatch", state), "narrator");
      return;
    }
    playEffect("use");
    say(useLine("hatch", state), "narrator");
    return;
  }

  if (spot.id === "tag" && !state.tagTaken) {
    takeSpot(spot);
    return;
  }

  playEffect("use");
  say(useLine(spot.id, state), "narrator");
}

function hoverLabel(spot) {
  if (!spot) return lastAction;
  if (state.scene === "first" && spot.id === "hatch" && state.hatchOpen) return "Walk through freight hatch";
  if (state.selectedItem === "tag") return `Use freight tag on ${spot.name}`;
  if (spot.id === "nix" || spot.id === "mara") return `Talk to ${spot.name}`;
  if (spot.id === "tag" && !state.tagTaken) return "Pick up freight tag";
  return `Look at ${spot.name}`;
}

function performSpot(spot) {
  if (!spot) return;
  if (state.scene === "first" && spot.id === "hatch" && state.hatchOpen) {
    enterNextScene();
    return;
  }
  holdSceneChange = true;
  if (state.selectedItem === "tag") {
    useOn(spot);
    if (!state.hatchOpen) {
      state.selectedItem = null;
      syncInventory();
    }
    return;
  }
  if (spot.id === "nix" || spot.id === "mara") {
    talkTo(spot);
    return;
  }
  if (spot.id === "tag" && !state.tagTaken) {
    takeSpot(spot);
    return;
  }
  lookAt(spot);
}

function handleSpot(spot) {
  if (!spot) return;
  if (!nearSpot(spot)) {
    pendingWalk = { id: spot.id, useItem: state.selectedItem === "tag" };
    walkTo(approachX(spot));
    setAction(walkLine(spot.name));
    return;
  }
  clearPendingWalk();
  performSpot(spot);
}

function finishWalk() {
  state.playerX = state.targetX;
  state.walking = false;
  const job = pendingWalk;
  pendingWalk = null;
  if (!job) return;
  if (job.useItem && state.selectedItem !== "tag") return;
  performSpot(spotById(job.id));
}

function viewportSize() {
  const view = window.visualViewport;
  return {
    w: Math.round(view ? view.width : window.innerWidth),
    h: Math.round(view ? view.height : window.innerHeight),
    top: Math.round(view ? view.offsetTop : 0),
    left: Math.round(view ? view.offsetLeft : 0),
  };
}

function isPhone() {
  const { w, h } = viewportSize();
  const shortSide = Math.min(w, h);
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const noHover = window.matchMedia("(hover: none)").matches;
  const touch = navigator.maxTouchPoints > 0;
  return (coarse || noHover || touch) && shortSide <= 600;
}

function isPortrait() {
  const { w, h } = viewportSize();
  return h > w;
}

function phoneNeedsRotate() {
  return isPhone() && isPortrait();
}

function fitPhoneLandscape() {
  const root = document.documentElement;
  if (!document.documentElement.classList.contains("phone-landscape")) {
    frameEl.style.width = "";
    frameEl.style.height = "";
    root.style.removeProperty("--phone-w");
    root.style.removeProperty("--phone-h");
    root.style.removeProperty("--phone-top");
    root.style.removeProperty("--phone-left");
    root.classList.remove("short-phone");
    return;
  }
  const { w, h, top, left } = viewportSize();
  root.style.setProperty("--phone-w", `${w}px`);
  root.style.setProperty("--phone-h", `${h}px`);
  root.style.setProperty("--phone-top", `${top}px`);
  root.style.setProperty("--phone-left", `${left}px`);
  root.classList.toggle("short-phone", h <= 380);
  frameEl.style.width = `${w}px`;
  frameEl.style.height = `${h}px`;
}

function runningFromHomeScreen() {
  return (
    window.navigator.standalone === true ||
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: minimal-ui)").matches
  );
}

function isIOSDevice() {
  const ua = navigator.userAgent || "";
  const iPadOS = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPad|iPhone|iPod/.test(ua) || iPadOS;
}

function isAndroidDevice() {
  return /Android/i.test(navigator.userAgent || "");
}

const guideIcons = {
  share: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="18" width="28" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 8v22M16 16l8-8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  add: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="8" width="32" height="32" rx="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 16v16M16 24h16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  menu: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="12" r="3.5" fill="currentColor"/><circle cx="24" cy="24" r="3.5" fill="currentColor"/><circle cx="24" cy="36" r="3.5" fill="currentColor"/></svg>`,
  install: `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8v22M16 22l8 8 8-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 34v4h28v-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  open: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="8" width="24" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="34" r="2" fill="currentColor"/></svg>`,
};

function fillHomeGuide(intro, steps) {
  homeGuideText.textContent = intro;
  homeGuideSteps.replaceChildren();
  for (const step of steps) {
    const item = document.createElement("li");
    item.innerHTML = `${guideIcons[step.icon]}<span>${step.label}</span>`;
    homeGuideSteps.append(item);
  }
  homeGuide.hidden = false;
}

function syncHomeGuide() {
  if (!homeGuide) return;
  const dismissed = sessionStorage.getItem("home-guide-dismissed") === "1";
  if (dismissed || runningFromHomeScreen()) {
    homeGuide.hidden = true;
    return;
  }
  if (isIOSDevice()) {
    fillHomeGuide("Safari needs these taps before the game can use the full screen.", [
      { icon: "share", label: "Tap the Share button" },
      { icon: "add", label: "Tap Add to Home Screen" },
      { icon: "open", label: "Open the game from that icon" },
    ]);
    return;
  }
  if (isAndroidDevice()) {
    fillHomeGuide("The browser needs these taps before the game can use the full screen.", [
      { icon: "menu", label: "Open the browser menu" },
      { icon: "install", label: "Tap Add to Home screen or Install app" },
      { icon: "open", label: "Open the game from that icon" },
    ]);
    return;
  }
  homeGuide.hidden = true;
}

function guideIsOpen() {
  return Boolean(homeGuide && !homeGuide.hidden);
}

function syncPhoneLayout() {
  syncHomeGuide();
  const guideUp = guideIsOpen();
  const rotate = phoneNeedsRotate();
  const landscapePhone = isPhone() && !isPortrait();
  document.documentElement.classList.toggle("phone-portrait", rotate && !guideUp);
  document.documentElement.classList.toggle("phone-landscape", landscapePhone && !guideUp);
  rotateEl.hidden = guideUp || !rotate;
  frameEl.hidden = guideUp || rotate;
  fitPhoneLandscape();
  positionSpeechBubble();
  positionNarration();

  if (guideUp || rotate) {
    paused = true;
    holdAudio(true);
    return;
  }

  holdAudio(false);
  paused = false;
  if (!gameStarted) {
    gameStarted = true;
    requestAnimationFrame(loop);
  }
}

function unlockAudio() {
  if (paused || !gameStarted) return;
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
  if (spot) setStatus(hoverLabel(spot));
  else setStatus(lastAction);
});

canvas.addEventListener("pointerleave", () => {
  state.hover = null;
  state.hoverBox = null;
  canvas.style.cursor = "crosshair";
  setStatus(lastAction);
});

let lastCanvasTap = 0;

function onCanvasTap(event) {
  const now = performance.now();
  if (now - lastCanvasTap < 350) return;
  lastCanvasTap = now;
  if (paused || !gameStarted) return;
  if (!inventoryView.hidden || !moreMenu.hidden) {
    closeInventory();
    closeMoreMenu();
    return;
  }
  if (!choicesEl.hidden) return;
  if (advanceDialogue()) return;
  unlockAudio();
  playClick();
  const p = canvasPoint(event);
  const spot = hitTest(p.x, p.y);
  clearPendingWalk();
  if (state.selectedItem === "tag") {
    if (spot) {
      handleSpot(spot);
      return;
    }
    state.selectedItem = null;
    syncInventory();
    setAction(tagPutAway);
    return;
  }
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
}

canvas.addEventListener("pointerdown", onCanvasTap);
canvas.addEventListener("click", onCanvasTap);

inventoryBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted) return;
  unlockAudio();
  if (inventoryView.hidden) openInventory();
  else closeInventory();
});

itemBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted) return;
  unlockAudio();
  if (!state.hasTag) return;
  state.selectedItem = "tag";
  closeInventory();
  syncInventory();
  setAction(tagSelected);
});

muteBtn.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
});

muteBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted) return;
  if (!audioState.started) {
    startAudio();
    setMuted(false);
    syncMute();
    if (statusEl.textContent.includes(soundHint)) setAction(opening);
    return;
  }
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
    if (performance.now() >= nextStepAt) {
      playEffect("footstep");
      nextStepAt = performance.now() + 260;
    }
    if (Math.abs(dx) <= step) {
      finishWalk();
    } else {
      state.playerX += Math.sign(dx) * step;
    }
  }
  if (holdSceneChange) return;
  if (state.scene === "first" && state.maraGone && !state.walking && state.playerX >= 800) {
    enterNextScene();
  } else if (state.scene === "next" && !state.walking && state.playerX <= 150) {
    leaveNextScene();
  }
}

function loop(now) {
  if (!paused && gameStarted) {
    state.t += 1;
    update();
    drawScene(ctx, W, H, state, FLOOR_Y);
    positionSpeechBubble();
    positionNarration();
  }
  requestAnimationFrame(loop);
}

window.__firstSceneAudio = debugAudio;
window.__firstSceneState = () => ({
  scene: state.scene,
  selectedItem: state.selectedItem,
  inventoryOpen: !inventoryView.hidden,
  hasTag: state.hasTag,
  tagTaken: state.tagTaken,
  hatchOpen: state.hatchOpen,
  maraLeaving: state.maraLeaving,
  maraGone: state.maraGone,
  maraX: state.maraX,
  playerX: state.playerX,
  walking: state.walking,
  pendingWalk: pendingWalk ? pendingWalk.id : null,
  speech: state.speech,
  speaker: state.speaker,
  talking: state.talking,
  choicesOpen: !choicesEl.hidden,
  narrationOpen: !narrationEl.hidden,
  speechOpen: !speechBubble.hidden,
  paused,
  gameStarted,
  phone: isPhone(),
  portrait: isPortrait(),
});

function keepPlaySteady(event) {
  event.preventDefault();
}

document.addEventListener("gesturestart", keepPlaySteady, { passive: false });
document.addEventListener("gesturechange", keepPlaySteady, { passive: false });
document.addEventListener("gestureend", keepPlaySteady, { passive: false });
document.addEventListener("dblclick", keepPlaySteady, { passive: false });
document.addEventListener("selectstart", keepPlaySteady);
document.addEventListener(
  "touchmove",
  (event) => {
    if (event.touches.length > 1) event.preventDefault();
  },
  { passive: false },
);

onAudioChange(syncMute);
syncInventory();
syncMute();
setAction(`${opening} ${soundHint}`);
syncPhoneLayout();
window.addEventListener("resize", syncPhoneLayout);
window.addEventListener("orientationchange", syncPhoneLayout);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", syncPhoneLayout);
  window.visualViewport.addEventListener("scroll", syncPhoneLayout);
}

homeGuideDismiss.addEventListener("click", (event) => {
  event.stopPropagation();
  try {
    sessionStorage.setItem("home-guide-dismissed", "1");
  } catch {
    // Dismissal still hides the guide for this page view.
  }
  homeGuide.hidden = true;
  syncPhoneLayout();
});

moreBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const open = moreMenu.hidden;
  moreMenu.hidden = !open;
  moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

assetsLink.addEventListener("click", () => {
  silenceAudio();
});

window.addEventListener("pagehide", () => {
  silenceAudio();
});

window.addEventListener("pageshow", () => {
  if (audioState.started && gameStarted && !paused) startAudio();
});

try {
  const audioChannel = new BroadcastChannel("point-and-click-audio");
  audioChannel.addEventListener("message", (event) => {
    if (event.data === "silence") silenceAudio();
  });
} catch {
  // The game still stops its own audio when Assets is opened in this tab.
}
