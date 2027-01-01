import { drawScene, WAKE, MIRROR, HOME_SPOTS, HOME_START_X, OFFICE_SPOTS, OFFICE_START_X } from "./draw.js?v=smoker-fingers-down";
import { LOT_FOLK, RECEPTION_SPOTS, CORRIDOR_SPOTS, RECEPTION_START_X, CORRIDOR_START_X, CORRIDOR_OFFICE_X, LOT_EXIT_X, beginCigaretteHandoff, foxReceivingCigarette, updateLotSmoke, updateLotSmoker } from "./work.js?v=smoker-fingers-down";
import { DRINK, SCRATCH_LEN } from "./morning.js?v=live-check";
import { DRESS, SHOE_X } from "./dressing.js?v=live-check";
import { LAMP, REACH } from "./morning-light.js";
import {
  DRIVE,
  DRIVE_SOUNDS,
  GARAGE_SPOTS,
  GARAGE_LIFT_X,
  GARAGE_START_X,
  HALL_DOOR_X,
  HALL_SPOTS,
  HALL_START_X,
  BOARD,
  BOARD_SOUNDS,
  EXIT,
  EXIT_SOUNDS,
  DOOR_PASS,
  DOOR_PASS_SOUNDS,
  HOME_IN,
  HOME_IN_SOUNDS,
  LEAVE,
  LEAVE_SOUNDS,
  OUT,
  OUT_SOUNDS,
  LOT_SPOTS,
  LOT_START_X,
  DOOR_HANDLE,
  PRESS,
  PULL,
  RETURN,
  RETURN_SOUNDS,
  RIDE,
  RIDE_SOUNDS,
  UP,
  UP_SOUNDS,
  carButton,
  cabinCamera,
} from "./commute.js?v=smoker-fingers-down";
import {
  audioState,
  debugAudio,
  onAudioChange,
  holdAudio,
  playClick,
  playEffect,
  setAudioSpeed,
  setIndoors,
  setMuted,
  silenceAudio,
  startAudio,
  toggleMute,
} from "./audio.js?v=live-check";
import {
  badgeLabel,
  badgePutAway,
  badgePutLabel,
  badgeSelected,
  badgeTaken,
  badgeTakenStatus,
  carriesBadge,
  coffeeAgain,
  coffeeDrunk,
  homeDoorCoffee,
  homeDoorAlready,
  homeDoorLocked,
  homeDoorOpen,
  garageNothing,
  garageWalk,
  hallNothing,
  hallWalk,
  homeNothing,
  homeWalk,
  homeWalkAwake,
  lotWalk,
  officeNothing,
  officeWalk,
  lampTurnedOff,
  lampTurnedOn,
  mirrorDone,
  mirrorDressed,
  phoneLabel,
  phonePutAway,
  phonePutLabel,
  phoneSelected,
  phoneTaken,
  phoneTakenStatus,
  cupboardAgain,
  cupboardDressed,
  hatchOpenStatus,
  lookLine,
  maraBlocksDoor,
  nothingThere,
  soundHint,
  tagPutAway,
  tagSelected,
  tagTakenStatus,
  maraChoices,
  laborChoices,
  laborBusyLine,
  spokenText,
  tagPutLabel,
  takeLine,
  talkLine,
  thirdNothing,
  useLine,
  useTalk,
  walkLine,
} from "./lines.js?v=smoker-fingers-down";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const speechBubble = document.getElementById("speech-bubble");
const speechText = document.getElementById("speech-text");
const narrationEl = document.getElementById("narration");
const narrationText = document.getElementById("narration-text");
const choicesEl = document.getElementById("choices");
const statusEl = document.getElementById("status");
const itemBtn = document.getElementById("item-tag");
const phoneBtn = document.getElementById("item-phone");
const putTagBtn = document.getElementById("item-tag-put");
const emptyPockets = document.getElementById("empty-pockets");
const muteBtn = document.getElementById("mute");
const inventoryBtn = document.getElementById("inventory-btn");
const inventoryView = document.getElementById("inventory-view");
const frameEl = document.getElementById("frame");
const rotateEl = document.getElementById("rotate");
const assetsLink = document.getElementById("assets");
const moreBtn = document.getElementById("more");
const moreMenu = document.getElementById("more-menu");
const cornerControls = document.getElementById("corner-controls");
const speedButtons = [...document.querySelectorAll("#speed-row button")];
const homeGuide = document.getElementById("home-guide");
const homeGuideText = document.getElementById("home-guide-text");
const homeGuideSteps = document.getElementById("home-guide-steps");
const homeGuideDismiss = document.getElementById("home-guide-dismiss");
const modeChoice = document.getElementById("mode-choice");
const modeNormal = document.getElementById("mode-normal");
const modePlaytester = document.getElementById("mode-playtester");

const W = canvas.width;
const H = canvas.height;
const RENDER_SCALE = 2;
canvas.width = W * RENDER_SCALE;
canvas.height = H * RENDER_SCALE;
ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
const FLOOR_Y = 392;
const WALK_MIN = 78;
const WALK_MAX = 860;

const homeHotspots = [
  ...HOME_SPOTS,
  { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
];

const lotHotspots = [...LOT_SPOTS, ...LOT_FOLK, { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true }];
const officeHotspots = [...OFFICE_SPOTS, { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true }];
const receptionHotspots = [...RECEPTION_SPOTS, { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true }];
const corridorHotspots = [...CORRIDOR_SPOTS, { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true }];
const garageHotspots = [...GARAGE_SPOTS, { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true }];
const hallHotspots = [...HALL_SPOTS, { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true }];

const firstHotspots = [
  { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
  { id: "mara", name: "Mara", x: 612, y: 228, w: 108, h: 168 },
  { id: "hatch", name: "Frachtluke", x: 742, y: 158, w: 176, h: 246 },
  { id: "tag", name: "Frachtanhänger", x: 190, y: 268, w: 64, h: 36 },
  { id: "crate", name: "verbeulte Kiste", x: 158, y: 300, w: 122, h: 78 },
  { id: "lamp", name: "Straßenlaterne", x: 450, y: 136, w: 74, h: 226 },
  { id: "sign", name: "Schild", x: 36, y: 86, w: 168, h: 82 },
  { id: "puddle", name: "Ölpfütze", x: 456, y: 464, w: 148, h: 44 },
];

const thirdHotspots = [
  { id: "pallets", name: "Paletten", x: 168, y: 304, w: 132, h: 76 },
  { id: "bin", name: "Tonne", x: 422, y: 276, w: 124, h: 102 },
  { id: "pipe", name: "Rohr", x: 688, y: 168, w: 80, h: 122 },
  { id: "drain", name: "Abfluss", x: 586, y: 468, w: 108, h: 36 },
  { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
];

const nextHotspots = [
  { id: "door", name: "offene Tür", x: 36, y: 150, w: 168, h: 250 },
  { id: "clipboard", name: "Klemmbrett", x: 292, y: 190, w: 78, h: 104 },
  { id: "mara", name: "Mara", x: 494, y: 228, w: 108, h: 168 },
  { id: "plant", name: "Pflanze", x: 656, y: 318, w: 68, h: 92 },
  { id: "cooler", name: "Kühlbox", x: 748, y: 236, w: 150, h: 168 },
  { id: "nix", name: "Fox", x: 0, y: 0, w: 0, h: 0, followPlayer: true },
];

const startParams = new URLSearchParams(window.location.search);
const startOutside = startParams.get("start") === "draussen";
let modeChosen = startOutside;
let playtesterMode = false;
let lastAction = "";
let nextStepAt = 0;
let gameStarted = false;
let paused = false;
let pendingWalk = null;
let holdSceneChange = false;
let dialogueQueue = [];
let afterDialogue = null;
let dialogueLineAt = 0;
let dialogueBeat = 0;
let lastFrameAt = 0;
let gameSpeed = readGameSpeed();
let pointerSession = null;
let narrationTimer = 0;

const state = {
  scene: startOutside ? "first" : "home",
  wake: startOutside ? null : 0,
  hasBadge: false,
  badgeTaken: false,
  mirrorUsed: false,
  mirrorLook: null,
  hasPhone: false,
  phoneTaken: false,
  dressed: false,
  coffeeDrunk: false,
  drink: null,
  dress: null,
  scratch: null,
  lampOn: false,
  lampOnAt: null,
  lampReach: null,
  exitOpen: false,
  commute: null,
  doorAnim: null,
  routeChosen: false,
  carAt: null,
  carDest: "work",
  parkedAt: "garage",
  carPress: null,
  carPressId: null,
  selectedItem: null,
  heldItem: null,
  hasTag: false,
  tagTaken: false,
  tagPull: null,
  tagPickup: null,
  hatchOpen: false,
  maraX: 662,
  maraLeaving: false,
  maraGone: false,
  maraFacing: 1,
  maraRestFacing: 1,
  maraTalkingTo: false,
  playerX: startOutside ? 372 : HOME_START_X,
  playerY: FLOOR_Y,
  targetX: startOutside ? 372 : HOME_START_X,
  facing: 1,
  nixRestFacing: 1,
  nixTalkingTo: false,
  nixFacesPlayer: false,
  nixTurnAt: -100,
  walking: false,
  hover: null,
  hoverBox: null,
  probe: null,
  nearby: null,
  clickMark: null,
  frameScale: 1,
  speech: "",
  speaker: null,
  talking: false,
  rain: Array.from({ length: 90 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: 6 + Math.random() * 8,
  })),
  t: 0,
  smoke: null,
};

function setStatus(text) {
  statusEl.textContent = text;
}

function setAction(text) {
  lastAction = text;
  setStatus(text);
}

function isSpoken(kind) {
  return kind === "mara" || kind === "nix" || kind === "labor";
}

function clearNarrationTimer() {
  if (narrationTimer) {
    window.clearTimeout(narrationTimer);
    narrationTimer = 0;
  }
}

function hideNarration() {
  clearNarrationTimer();
  narrationEl.hidden = true;
  if (speechBubble.hidden) state.speech = "";
}

function hideSpeech() {
  state.speech = "";
  state.speaker = null;
  state.talking = false;
  speechBubble.hidden = true;
  hideNarration();
}

function textBusy() {
  return !speechBubble.hidden;
}

function narrationReadMs(text) {
  const base = Math.min(9000, Math.max(2800, 1600 + String(text || "").length * 48));
  return base / gameSpeed;
}

function scheduleNarrationHide(text) {
  clearNarrationTimer();
  narrationTimer = window.setTimeout(() => {
    narrationTimer = 0;
    if (!narrationEl.hidden) hideNarration();
  }, narrationReadMs(text));
}

function hideChoices() {
  choicesEl.hidden = true;
  choicesEl.replaceChildren();
}

function dialogueActive() {
  return !speechBubble.hidden || !choicesEl.hidden;
}

function maraWorldX() {
  return state.scene === "next" ? 548 : (state.maraX ?? (state.hatchOpen ? 708 : 662));
}

function maraPresent() {
  if (state.scene === "next") return true;
  if (state.scene === "first") return !state.maraGone;
  return false;
}

function sceneHotspots() {
  if (state.scene === "home") return homeHotspots;
  if (state.scene === "lot") return lotHotspots;
  if (state.scene === "office") return officeHotspots;
  if (state.scene === "reception") return receptionHotspots;
  if (state.scene === "corridor") return corridorHotspots;
  if (state.scene === "garage") return garageHotspots;
  if (state.scene === "hall") return hallHotspots;
  if (state.scene === "car") return [carButton(state), DOOR_HANDLE];
  if (state.scene === "next") return nextHotspots;
  if (state.scene === "third") return thirdHotspots;
  return firstHotspots;
}

function faceToward(x) {
  if (Math.abs(x - state.playerX) < 1) return;
  state.facing = x >= state.playerX ? 1 : -1;
}

function faceMara() {
  faceToward(maraWorldX());
}

function rememberNixFacing() {
  if (state.nixTalkingTo) return;
  state.nixRestFacing = state.facing ?? 1;
  state.nixTalkingTo = true;
}

function beginMaraTalk() {
  if (!maraPresent()) return;
  if (!state.maraTalkingTo) {
    state.maraRestFacing = state.maraFacing ?? 1;
    state.maraTalkingTo = true;
  }
  rememberNixFacing();
  state.maraFacing = state.playerX <= maraWorldX() ? -1 : 1;
  faceMara();
}

function setNixFacesPlayer(on) {
  if (state.nixFacesPlayer === on) return;
  state.nixFacesPlayer = on;
  state.nixTurnAt = state.t;
}

function facePlayerForSolo(lines) {
  const solo = lines.length > 0 && lines.every((line) => line.who === "nix") && !state.maraTalkingTo;
  if (!solo) {
    setNixFacesPlayer(false);
    return;
  }
  if (state.nixFacesPlayer) return;
  state.nixTalkingTo = false;
  state.walking = false;
  state.targetX = state.playerX;
  setNixFacesPlayer(true);
}

function endMaraTalk() {
  setNixFacesPlayer(false);
  if (state.maraTalkingTo) {
    state.maraFacing = state.maraRestFacing ?? 1;
    state.maraTalkingTo = false;
  }
  if (state.nixTalkingTo) {
    state.facing = state.nixRestFacing ?? state.facing;
    state.nixTalkingTo = false;
  }
}

function showLine(line) {
  hideChoices();
  hideSpeech();
  dialogueLineAt = state.t;
  if (state.maraTalkingTo && isSpoken(line.who)) dialogueBeat += 1;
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
  scheduleNarrationHide(state.speech);
}

function say(text, kind = "narrator") {
  dialogueQueue = [];
  afterDialogue = null;
  facePlayerForSolo([{ who: kind, text }]);
  showLine({ who: kind, text });
}

function startConversation(lines, onDone) {
  dialogueQueue = lines.slice(1);
  afterDialogue = onDone || null;
  dialogueBeat = 0;
  if (!lines.length) {
    finishDialogue();
    return;
  }
  facePlayerForSolo(lines);
  showLine(lines[0]);
}

function finishDialogue() {
  hideSpeech();
  endMaraTalk();
  const done = afterDialogue;
  afterDialogue = null;
  dialogueQueue = [];
  if (done) done();
}

function advanceDialogue() {
  if (!speechBubble.hidden) {
    if (dialogueQueue.length) {
      showLine(dialogueQueue.shift());
      return true;
    }
    finishDialogue();
    return true;
  }
  return false;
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
      if (option.nevermind) {
        dialogueQueue = [];
        afterDialogue = null;
        endMaraTalk();
        return;
      }
      startConversation(option.lines, option.askCigarette ? () => {
        // Stay put for the pass. Walking away pauses the handoff mid-reach.
        pendingWalk = null;
        state.walking = false;
        state.targetX = state.playerX;
        beginCigaretteHandoff(state);
      } : option.leave ? startMaraLeave : null);
    });
    choicesEl.append(button);
  }
  choicesEl.hidden = false;
}


function holdingTag() {
  return state.heldItem === "tag" || state.selectedItem === "tag";
}

function clearHeldTag() {
  state.heldItem = null;
  state.selectedItem = null;
  state.tagPull = null;
  state.tagPickup = null;
}

function holdingBadge() {
  return state.heldItem === "badge" || state.selectedItem === "badge";
}

function holdingPhone() {
  return state.heldItem === "phone" || state.selectedItem === "phone";
}

const STORED = { tag: "hasTag", badge: "hasBadge", phone: "hasPhone" };

function holdTag({ pull = false, pickup = false, item = "tag" } = {}) {
  const previous = state.heldItem || state.selectedItem;
  if (previous && previous !== item) state[STORED[previous]] = true;
  state.heldItem = item;
  state.selectedItem = item;
  state[STORED[item]] = false;
  state.tagPull = pull ? 0 : 1;
  state.tagPickup = pickup ? 0 : null;
}

function wrapLabel(text) {
  return text.replace("Frachtanhänger", "Fracht\u00adanhänger").replace("Dienstausweis", "Dienst\u00adausweis");
}

function syncInventory() {
  const holding = holdingTag() || holdingBadge() || holdingPhone();
  const stored = state.hasTag || state.hasBadge;
  itemBtn.hidden = !stored;
  phoneBtn.hidden = !state.hasPhone;
  phoneBtn.textContent = phoneLabel;
  putTagBtn.hidden = !holding;
  emptyPockets.hidden = stored || state.hasPhone || holding;
  itemBtn.classList.toggle("selected", holding);
  inventoryBtn.classList.toggle("selected", holding);
  itemBtn.textContent = wrapLabel(state.hasBadge ? badgeLabel : "Frachtanhänger");
  putTagBtn.textContent = wrapLabel(holdingPhone() ? phonePutLabel : holdingBadge() ? badgePutLabel : tagPutLabel);
}

function closeInventory() {
  inventoryView.hidden = true;
}

function inCutscene() {
  return !modeChosen || state.wake != null || state.mirrorLook != null || state.commute != null || state.doorAnim != null;
}

function busyAnimating() {
  return state.drink != null || state.dress != null || state.lampReach != null || state.carPress != null;
}

function tiredPace() {
  return !state.coffeeDrunk;
}

function walkCopy() {
  if (state.scene === "home") return state.coffeeDrunk ? homeWalkAwake : homeWalk;
  if (state.scene === "lot") return lotWalk;
  if (state.scene === "office") return officeWalk;
  if (state.scene === "reception") return "Fox geht durch den Empfang.";
  if (state.scene === "corridor") return "Fox geht den Flur entlang.";
  if (state.scene === "garage") return garageWalk;
  if (state.scene === "hall") return hallWalk;
  return walkLine();
}

function emptyCopy() {
  if (state.scene === "home") return homeNothing;
  if (state.scene === "office") return officeNothing;
  if (state.scene === "reception" || state.scene === "corridor") return "Da ist nichts. Nur der Boden, und der hat Dienst.";
  if (state.scene === "garage") return garageNothing;
  if (state.scene === "hall") return hallNothing;
  if (state.scene === "lot") return homeNothing;
  if (state.scene === "third") return thirdNothing;
  return nothingThere;
}

function openInventory() {
  if (dialogueActive() || inCutscene() || busyAnimating()) return;
  closeMoreMenu();
  inventoryView.hidden = false;
  syncInventory();
}

function syncMute() {
  const label = audioState.muted ? "Ton aus" : "Ton an";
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
  return { x: state.playerX - 60, y: state.playerY - 196, w: 120, h: 204 };
}

function liveHotspot(id) {
  const list = sceneHotspots();
  const spot = { ...list.find((h) => h.id === id) };
  if (state.scene === "first" && id === "mara" && state.hatchOpen) {
    spot.x = (state.maraX ?? 708) - 54;
    spot.y = 228;
    spot.w = 108;
    spot.h = 168;
  }
  return spot;
}

function homeSpotActive(spot) {
  if (spot.id === "nix") return false;
  if (spot.id === "badge" && state.badgeTaken) return false;
  if (spot.id === "phone" && state.phoneTaken) return false;
  return true;
}

function hitTest(px, py) {
  const pb = playerBox();
  if (state.scene === "home") {
    const inside = (spot, pad = 6) =>
      px >= spot.x - pad && px <= spot.x + spot.w + pad && py >= spot.y - pad && py <= spot.y + spot.h + pad;
    const fox = { id: "nix", name: "Fox", x: state.playerX - 24, y: state.playerY - 190, w: 56, h: 192 };
    if (inside(fox, 0)) return { id: "nix", name: "Fox", ...pb, visible: true };
    for (const spot of homeHotspots) {
      if (!homeSpotActive(spot)) continue;
      if (inside(spot)) return { ...spot, visible: true };
    }
    return inside(pb) ? { id: "nix", name: "Fox", ...pb, visible: true } : null;
  }
  const ordered = sceneSpots();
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

function sceneSpots() {
  const pb = playerBox();
  if (state.scene === "home") {
    return [
      ...homeHotspots.filter(homeSpotActive).map((spot) => ({ ...spot, visible: true })),
      { id: "nix", name: "Fox", x: state.playerX - 24, y: state.playerY - 190, w: 56, h: 192, visible: true },
    ];
  }
  if (state.scene === "car") return [{ ...carButton(state), visible: true }, { ...DOOR_HANDLE, visible: true }];
  if (state.scene === "lot" || state.scene === "office" || state.scene === "garage" || state.scene === "hall" || state.scene === "reception" || state.scene === "corridor") {
    const spots = state.scene === "lot" ? [...LOT_SPOTS, ...LOT_FOLK] : state.scene === "office" ? OFFICE_SPOTS : state.scene === "reception" ? RECEPTION_SPOTS : state.scene === "corridor" ? CORRIDOR_SPOTS : state.scene === "garage" ? GARAGE_SPOTS : HALL_SPOTS;
    return [
      ...spots.map((spot) => ({ ...spot, visible: true })),
      { id: "nix", name: "Fox", x: state.playerX - 24, y: state.playerY - 190, w: 56, h: 192, visible: true },
    ];
  }
  return state.scene === "next"
      ? [
          { ...liveHotspot("door"), visible: true },
          { ...liveHotspot("clipboard"), visible: true },
          { ...liveHotspot("mara"), visible: true },
          { ...liveHotspot("plant"), visible: true },
          { ...liveHotspot("cooler"), visible: true },
          { id: "nix", name: "Fox", ...pb, visible: true },
        ]
      : state.scene === "third"
        ? [
            { ...liveHotspot("pallets"), visible: true },
            { ...liveHotspot("bin"), visible: true },
            { ...liveHotspot("pipe"), visible: true },
            { ...liveHotspot("drain"), visible: true },
            { id: "nix", name: "Fox", ...pb, visible: true },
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
          { id: "nix", name: "Fox", ...pb, visible: true },
        ];
}

const PROBE_RADIUS = 60;

function canProbe() {
  return gameStarted && !paused && !inCutscene() && !busyAnimating() && !dialogueActive() && inventoryView.hidden && moreMenu.hidden;
}

function updateNearby() {
  if (!state.probe || !canProbe()) {
    state.nearby = null;
    return;
  }
  const { x, y } = state.probe;
  const nearby = {};
  for (const spot of sceneSpots()) {
    if (!spot.visible) continue;
    const dx = Math.max(spot.x - x, 0, x - (spot.x + spot.w));
    const dy = Math.max(spot.y - y, 0, y - (spot.y + spot.h));
    const d = Math.hypot(dx, dy);
    if (d >= PROBE_RADIUS) continue;
    nearby[spot.id] = { k: 1 - d / PROBE_RADIUS, x: spot.x + spot.w / 2, y: spot.y + spot.h / 2, w: spot.w, h: spot.h };
  }
  state.nearby = nearby;
}

function probeFromPoint(p) {
  state.probe = canProbe() ? { x: p.x, y: p.y } : null;
  updateNearby();
}

function canvasContentRect() {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const width = W * scale;
  const height = H * scale;
  return {
    left: rect.left + (rect.width - width) / 2,
    top: rect.top + (rect.height - height) / 2,
    width,
    height,
    scale,
  };
}

function clampCam(x, y, z) {
  const hw = W / 2 / z;
  const hh = H / 2 / z;
  return {
    x,
    y,
    z,
    cx: Math.max(hw, Math.min(W - hw, x)),
    cy: Math.max(hh, Math.min(H - hh, y)),
  };
}

function dialogueCamera() {
  const talking = state.maraTalkingTo && maraPresent() && (dialogueActive() || !speechBubble.hidden || !choicesEl.hidden);
  if (!talking) return null;
  // Choices and every third beat pull back to the whole scene.
  if (!choicesEl.hidden || dialogueBeat % 3 === 0) return clampCam(480, 300, 1);
  const held = state.t - dialogueLineAt;
  const speaker = state.speaker === "mara" ? "mara" : "nix";
  const focus = held >= 70 ? (speaker === "mara" ? "nix" : "mara") : speaker;
  if (focus === "mara") return clampCam(maraWorldX(), 292, 1.9);
  return clampCam(state.playerX, state.playerY - 108, 1.9);
}

function mapWorld(x, y) {
  const cam = state.dialogueCam;
  if (!cam || cam.z <= 1.01) return { x, y };
  return {
    x: (x - cam.cx) * cam.z + W / 2,
    y: (y - cam.cy) * cam.z + H / 2,
  };
}

function canvasToFrame(cx, cy) {
  const content = canvasContentRect();
  const frame = frameEl.getBoundingClientRect();
  const mapped = mapWorld(cx, cy);
  return {
    x: content.left - frame.left + mapped.x * content.scale,
    y: content.top - frame.top + mapped.y * content.scale,
  };
}

function speakerAnchor(who) {
  if (who === "mara" && maraPresent()) {
    const x = state.scene === "next" ? 548 : (state.maraX ?? (state.hatchOpen ? 708 : 662));
    return canvasToFrame(x, 236);
  }
  if (who === "labor") return canvasToFrame(40, 220);
  return canvasToFrame(state.playerX, state.playerY - 196);
}

function safeInset(side) {
  return Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--safe-${side}`)) || 0;
}

function inventoryLayout() {
  const frame = frameEl.getBoundingClientRect();
  const content = canvasContentRect();
  const right = Math.round(Math.max(frame.right - (content.left + content.width) + 8, safeInset("right")));
  const bottom = Math.round(Math.max(frame.bottom - (content.top + content.height) + 8, safeInset("bottom")));
  const width = Math.round(Math.max(124, Math.min(156, content.width * 0.18)));
  return { frame, content, right, bottom, width };
}

function positionInventory() {
  const { frame, content, right, bottom, width } = inventoryLayout();
  inventoryBtn.style.right = `${right}px`;
  inventoryBtn.style.bottom = `${bottom}px`;
  inventoryView.style.right = `${right}px`;
  inventoryView.style.bottom = `${bottom + 54}px`;
  inventoryView.style.width = `${width}px`;
  const top = content.top - frame.top + 60;
  inventoryView.style.maxHeight = `${Math.max(60, Math.round(frame.height - bottom - 54 - top))}px`;
}

function positionNarration() {
  if (narrationEl.hidden) return;
  const frame = frameEl.getBoundingClientRect();
  const content = canvasContentRect();
  const inset = 8;
  const gap = 12;
  const gameLeft = content.left - frame.left;
  const gameTop = content.top - frame.top;
  const gameRight = gameLeft + content.width;
  const gameBottom = gameTop + content.height;
  const minLeft = Math.max(gameLeft + inset, safeInset("left"));
  const inv = inventoryLayout();
  const columnLeft = frame.width - inv.right - inv.width;
  const maxRight = Math.min(gameRight - inset, columnLeft - gap);
  const maxWidth = Math.max(140, maxRight - minLeft);
  narrationEl.style.width = "max-content";
  narrationEl.style.maxWidth = `${maxWidth}px`;
  const boxWidth = narrationEl.offsetWidth;
  const boxHeight = narrationEl.offsetHeight;
  let left = gameLeft + (content.width - boxWidth) / 2;
  left = Math.max(minLeft, Math.min(left, maxRight - boxWidth));
  const bottom = Math.min(gameBottom - inset, frame.height - safeInset("bottom"));
  narrationEl.style.left = `${Math.round(left)}px`;
  narrationEl.style.top = `${Math.round(Math.max(gameTop + inset, bottom - boxHeight))}px`;
}

function positionSpeechBubble() {
  if (speechBubble.hidden) return;
  const frame = frameEl.getBoundingClientRect();
  const content = canvasContentRect();
  const speaker = state.speaker === "mara" || state.speaker === "labor" ? state.speaker : "nix";
  const anchor = speakerAnchor(speaker);
  const maxWidth = Math.min(280, Math.min(frame.width, content.width) - 24);
  speechBubble.style.width = "max-content";
  speechBubble.style.maxWidth = `${maxWidth}px`;
  const width = Math.min(speechBubble.offsetWidth || 96, maxWidth);
  const height = speechBubble.offsetHeight || 64;
  const minLeft = content.left - frame.left + 8;
  const maxLeft = content.left - frame.left + content.width - width - 8;
  const minTop = content.top - frame.top + 8;
  let left = anchor.x - width / 2;
  let top = anchor.y - height - 18;
  let tailUp = false;
  left = Math.max(minLeft, Math.min(left, Math.max(minLeft, maxLeft)));
  if (top < minTop) {
    // A zoomed cut can put the speaker near the top. Keep the bubble above
    // the head instead of dropping it over the face.
    if (state.dialogueCam && state.dialogueCam.z > 1.01) {
      top = minTop;
    } else {
      top = anchor.y + 20;
      tailUp = true;
    }
  }
  speechBubble.classList.toggle("tail-up", tailUp);
  speechBubble.style.left = `${left}px`;
  speechBubble.style.top = `${top}px`;
  const tail = Math.max(18, Math.min(anchor.x - left, width - 18));
  speechBubble.style.setProperty("--tail-x", `${tail}px`);
}

function canvasPoint(event) {
  const content = canvasContentRect();
  let x = (event.clientX - content.left) / content.scale;
  let y = (event.clientY - content.top) / content.scale;
  const cam = state.scene === "car" ? cabinCamera() : state.dialogueCam;
  if (cam && cam.z > 1.01) {
    x = cam.cx + (x - W / 2) / cam.z;
    y = cam.cy + (y - H / 2) / cam.z;
  }
  return { x, y };
}

function walkTo(x) {
  if (foxReceivingCigarette(state)) {
    state.walking = false;
    state.targetX = state.playerX;
    return;
  }
  state.targetX = Math.max(WALK_MIN, Math.min(WALK_MAX, x));
  state.walking = Math.abs(state.targetX - state.playerX) > 2;
  if (state.walking) state.facing = state.targetX >= state.playerX ? 1 : -1;
  holdSceneChange = false;
}

function keepTalkFacing() {
  if (state.nixFacesPlayer) return;
  if (!dialogueActive() && !state.maraTalkingTo) return;
  if (!maraPresent()) return;
  state.maraFacing = state.playerX <= maraWorldX() ? -1 : 1;
  faceMara();
}

function nearSpot(spot) {
  if (!spot || spot.id === "nix") return true;
  return Math.abs(approachX(spot) - state.playerX) <= 10;
}

function spotById(id) {
  if (id === "nix") return { id: "nix", name: "Fox", ...playerBox() };
  return liveHotspot(id);
}

function clearPendingWalk() {
  pendingWalk = null;
}

function maraTalkX() {
  const maraX = maraWorldX();
  const gap = 118;
  const left = Math.max(WALK_MIN, maraX - gap);
  const right = Math.min(WALK_MAX, maraX + gap);
  return state.playerX >= maraX ? right : left;
}

function approachX(spot) {
  if (!spot) return state.playerX;
  if (spot.id === "nix") return state.playerX;
  if (spot.id === "mara") return maraTalkX();
  if (state.scene === "home" || state.scene === "lot" || state.scene === "office" || state.scene === "garage" || state.scene === "hall" || state.scene === "reception" || state.scene === "corridor") {
    return spot.approach ?? spot.x + spot.w / 2;
  }
  if (state.scene === "next") {
    if (spot.id === "door") return 140;
    if (spot.id === "clipboard") return 330;
    if (spot.id === "plant") return 640;
    if (spot.id === "cooler") return 720;
    return spot.x + spot.w / 2;
  }
  if (state.scene === "third") {
    if (spot.id === "pallets") return 250;
    if (spot.id === "bin") return 400;
    if (spot.id === "pipe") return 680;
    if (spot.id === "drain") return 640;
    return spot.x + spot.w / 2;
  }
  if (spot.id === "hatch") return state.hatchOpen ? 820 : 700;
  if (spot.id === "tag") return 270;
  if (spot.id === "crate") return 216;
  if (spot.id === "lamp") return 468;
  if (spot.id === "sign") return 130;
  if (spot.id === "puddle") return 520;
  return spot.x + spot.w / 2;
}

function clearSceneText() {
  hideChoices();
  hideSpeech();
  state.nixTalkingTo = false;
  state.nixFacesPlayer = false;
  state.nixTurnAt = -100;
  dialogueQueue = [];
  afterDialogue = null;
  setAction("");
}

function enterNextScene() {
  state.scene = "next";
  state.playerX = 180;
  state.targetX = 180;
  state.walking = false;
  state.facing = 1;
  state.maraFacing = 1;
  state.maraRestFacing = 1;
  state.maraTalkingTo = false;
  state.hover = null;
  state.hoverBox = null;
  clearPendingWalk();
  holdSceneChange = false;
  canvas.setAttribute("aria-label", "Die nächste Szene");
  setIndoors(true);
  playEffect("door");
  clearSceneText();
}

function enterThirdScene() {
  state.scene = "third";
  state.playerX = 790;
  state.targetX = 790;
  state.walking = false;
  state.facing = -1;
  state.maraTalkingTo = false;
  state.nixTalkingTo = false;
  state.hover = null;
  state.hoverBox = null;
  clearPendingWalk();
  holdSceneChange = false;
  canvas.setAttribute("aria-label", "Weiter draußen");
  setIndoors(false);
  clearSceneText();
}

function leaveThirdScene() {
  state.scene = "first";
  state.playerX = 160;
  state.targetX = 160;
  state.walking = false;
  state.facing = 1;
  state.maraTalkingTo = false;
  state.nixTalkingTo = false;
  state.hover = null;
  state.hoverBox = null;
  clearPendingWalk();
  holdSceneChange = false;
  canvas.setAttribute("aria-label", "Die erste Szene");
  setIndoors(false);
  clearSceneText();
}

function leaveNextScene() {
  state.scene = "first";
  state.playerX = 700;
  state.targetX = 700;
  state.walking = false;
  state.facing = -1;
  state.maraFacing = 1;
  state.maraRestFacing = 1;
  state.maraTalkingTo = false;
  state.hover = null;
  state.hoverBox = null;
  clearPendingWalk();
  holdSceneChange = false;
  canvas.setAttribute("aria-label", "Die erste Szene");
  setIndoors(false);
  playEffect("door");
  clearSceneText();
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
    beginMaraTalk();
    showChoices(maraChoices(state));
    return;
  }
  if (spot.id === "labor") {
    const choices = laborChoices(state);
    if (choices) showChoices(choices);
    else say(laborBusyLine(state), "labor");
    return;
  }
  say(talkLine(spot.id, state), spot.id === "nix" ? "nix" : "narrator");
}

function takeSpot(spot) {
  if (spot.id === "badge" && !state.badgeTaken) {
    state.badgeTaken = true;
    holdTag({ pickup: true, item: "badge" });
    state.hoverBox = null;
    syncInventory();
    playEffect("pickup");
    say(badgeTaken, "narrator");
    setAction(badgeTakenStatus);
    return;
  }
  if (spot.id === "phone" && !state.phoneTaken) {
    state.phoneTaken = true;
    holdTag({ pickup: true, item: "phone" });
    state.hoverBox = null;
    syncInventory();
    playEffect("pickup");
    say(phoneTaken, "narrator");
    setAction(phoneTakenStatus);
    return;
  }
  if (spot.id === "tag" && !state.tagTaken) {
    faceToward(spot.x + spot.w / 2);
    state.tagTaken = true;
    holdTag({ pickup: true });
    state.hoverBox = null;
    syncInventory();
    playEffect("pickup");
    say("Du hebst den Anhänger auf. Er ist feucht, wie alles andere in deinem Leben.", "narrator");
    setAction(tagTakenStatus);
    return;
  }
  playEffect("use");
  say(takeLine(spot.id, state), "narrator");
}

function openHatch() {
  state.hatchOpen = true;
  state.hasTag = false;
  clearHeldTag();
  syncInventory();
  playEffect("hatch");
  say("Das Schloss klickt, als hätte es sich an seinen Job erinnert. Die Luke knirscht auf. Mara tritt raus, als wäre das immer der Plan gewesen.", "narrator");
  setAction(hatchOpenStatus);
}

function useOn(spot) {
  if (state.scene === "next" && spot.id === "door") {
    leaveNextScene();
    return;
  }
  if (spot.id === "hatch") {
    if (!state.hatchOpen && holdingTag()) {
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

  const talk = useTalk(spot.id, state);
  playEffect(talk ? "talk" : "use");
  if (talk) {
    beginMaraTalk();
    startConversation(talk);
    return;
  }
  say(useLine(spot.id, state), "narrator");
}

function hoverLabel(spot) {
  if (!spot) return lastAction;
  if (state.scene === "car") {
    if (spot.id === "exit") return "Aus dem Auto aussteigen";
    return spot.id === "route" ? (state.carDest === "home" ? "Route nach Hause wählen" : "Route zur Arbeit wählen") : "Fahrt starten";
  }
  if (state.scene === "lot" && spot.id === "entrance") return "Durch den Haupteingang gehen";
  if (state.scene === "lot" && spot.id === "car") return "Ins Auto steigen";
  if (state.scene === "reception" && spot.id === "ausgang") return "Zurück auf den Parkplatz gehen";
  if (state.scene === "reception" && spot.id === "flur") return "In den Flur gehen";
  if (state.scene === "corridor" && spot.id === "buero") return "Ins Hausmeisterbüro gehen";
  if (state.scene === "corridor" && spot.id === "empfang") return "Zurück zum Empfang gehen";
  if (state.scene === "office" && spot.id === "door") return "Zurück in den Flur gehen";
  if (state.scene === "garage" && spot.id === "car") return "Ins Auto steigen";
  if (state.scene === "garage" && spot.id === "elevator") return "Mit dem Aufzug hochfahren";
  if (state.scene === "hall" && spot.id === "elevator") return "Mit dem Aufzug runterfahren";
  if (state.scene === "hall" && spot.id === "door") return "In die Wohnung gehen";
  if (state.scene === "home") {
    if (spot.id === "badge") return "Dienstausweis aufheben";
    if (spot.id === "mirror") return "In den Spiegel schauen";
    if (spot.id === "phone") return "Handy nehmen";
    if (spot.id === "cupboard" && !state.dressed) return "Für die Arbeit anziehen";
    if (spot.id === "coffee") return "Kaffee trinken";
    if (spot.id === "desklamp") return state.lampOn ? "Lampe ausmachen" : "Lampe anmachen";
    if (spot.id === "exit") return "Zur Arbeit gehen";
  }
  if (state.scene === "first" && spot.id === "hatch" && state.hatchOpen) return "Durch die Frachtluke gehen";
  if (state.scene === "next" && spot.id === "door") return "Nach draußen gehen";
  if (holdingTag() && spot.id === "hatch" && !state.hatchOpen) return "Frachtanhänger bei der Luke benutzen";
  if (spot.id === "nix" || spot.id === "mara" || spot.id === "labor") return `Mit ${spot.name} reden`;
  if (spot.id === "tag" && !state.tagTaken) return "Frachtanhänger aufheben";
  return `${spot.name} ansehen`;
}

function performHomeSpot(spot) {
  if (spot.id === "nix") {
    talkTo(spot);
    return;
  }
  faceToward(spot.x + spot.w / 2);
  if (spot.id === "badge" || spot.id === "phone") {
    takeSpot(spot);
    return;
  }
  if (spot.id === "coffee") {
    if (state.coffeeDrunk) {
      playEffect("look");
      say(coffeeAgain, "narrator");
      return;
    }
    state.facing = 1;
    state.walking = false;
    state.scratch = null;
    state.drink = 0;
    state.hover = null;
    state.hoverBox = null;
    hideSpeech();
    closeInventory();
    playEffect("use");
    return;
  }
  if (spot.id === "desklamp") {
    state.facing = LAMP.x >= state.playerX ? 1 : -1;
    state.nixFacesPlayer = false;
    state.nixTurnAt = -100;
    state.walking = false;
    state.scratch = null;
    idleFor = 0;
    state.lampReach = 0;
    clearHover();
    hideSpeech();
    closeInventory();
    return;
  }
  if (spot.id === "mirror") {
    state.mirrorUsed = true;
    state.mirrorLook = 0;
    state.scratch = null;
    idleFor = 0;
    state.facing = 1;
    hideSpeech();
    closeInventory();
    clearHover();
    inventoryBtn.hidden = true;
    playEffect("use");
    return;
  }
  if (spot.id === "cupboard") {
    if (state.dressed) {
      playEffect("look");
      say(cupboardAgain, "narrator");
      return;
    }
    state.facing = 1;
    state.walking = false;
    state.scratch = null;
    idleFor = 0;
    state.dress = 0;
    state.hover = null;
    state.hoverBox = null;
    hideSpeech();
    closeInventory();
    return;
  }
  if (spot.id === "exit") {
    if (state.coffeeDrunk && carriesBadge(state) && state.dressed) {
      startLeaving();
      return;
    }
    if (state.exitOpen) {
      playEffect("look");
      say(homeDoorAlready, "narrator");
      return;
    }
    if (!state.coffeeDrunk) {
      playEffect("use");
      say(homeDoorCoffee, "narrator");
      return;
    }
    if (!carriesBadge(state)) {
      playEffect("use");
      say(homeDoorLocked, "narrator");
      return;
    }
    state.exitOpen = true;
    playEffect("door");
    say(homeDoorOpen, "narrator");
    setAction(homeDoorOpen);
    return;
  }
  lookAt(spot);
}

function beginCommute(kind) {
  const held = state.heldItem || state.selectedItem;
  if (held) {
    clearHeldTag();
    state[STORED[held]] = true;
    syncInventory();
  }
  state.commute = { kind, t: 0 };
  state.walking = false;
  state.targetX = state.playerX;
  state.scratch = null;
  state.clickMark = null;
  idleFor = 0;
  clearPendingWalk();
  closeInventory();
  clearSceneText();
  clearHover();
  inventoryBtn.hidden = true;
}

function startLeaving() {
  if (!state.exitOpen) playEffect("door");
  state.exitOpen = true;
  beginCommute("out");
}

function pressCarButton(spot) {
  if (state.carPress != null) return;
  state.carPress = 0;
  state.carPressId = spot.id;
  clearHover();
}

function leaveCar() {
  const atLot = state.parkedAt === "lot";
  state.routeChosen = false;
  state.carPress = null;
  state.carPressId = null;
  state.walking = false;
  inventoryBtn.hidden = false;
  if (atLot) {
    state.scene = "lot";
    placeFox(LOT_START_X, 1);
    state.dressed = true;
    setIndoors(false);
    canvas.setAttribute("aria-label", "Parkplatz beim Konzern");
    return;
  }
  enterGarage();
}

function finishCarPress() {
  const id = state.carPressId;
  state.carPress = null;
  state.carPressId = null;
  if (id === "exit") {
    beginCarExit();
    return;
  }
  playEffect("chime");
  if (id === "route") {
    state.routeChosen = true;
    return;
  }
  const kind = state.carDest === "home" ? "return" : "drive";
  // Playtester lands at the destination so the trip does not have to be watched.
  if (playtesterMode) {
    arriveFromCarTrip(kind);
    return;
  }
  beginCommute(kind);
}

function updateCarPress(frames) {
  if (state.carPress == null) return;
  const before = state.carPress;
  const exiting = state.carPressId === "exit";
  const end = exiting ? PULL.end : PRESS.end;
  state.carPress = Math.min(end, before + frames);
  if (exiting) {
    if (before < PULL.reach && state.carPress >= PULL.reach) playEffect("click");
  } else if (before < PRESS.reach && state.carPress >= PRESS.reach) {
    playEffect("click");
  }
  if (state.carPress >= end) finishCarPress();
}

function updateCommute(frames) {
  const c = state.commute;
  const end = c.kind === "out" ? OUT.end : c.kind === "leave" ? LEAVE.end : c.kind === "drive" ? DRIVE.end : c.kind === "return" ? RETURN.end : c.kind === "up" ? UP.end : RIDE.end;
  const sounds = c.kind === "out" ? OUT_SOUNDS : c.kind === "leave" ? LEAVE_SOUNDS : c.kind === "drive" ? DRIVE_SOUNDS : c.kind === "return" ? RETURN_SOUNDS : c.kind === "up" ? UP_SOUNDS : RIDE_SOUNDS;
  const before = c.t;
  c.t = Math.min(end, before + frames);
  for (const [at, sound] of sounds) {
    if (before < at && c.t >= at) playEffect(sound);
  }
  if (c.t < end) return;
  // Hold the last frame so it can be drawn before controls come back.
  c.finished = true;
}

function arriveFromCarTrip(kind) {
  canvas.style.cursor = "crosshair";
  if (kind === "drive") {
    state.scene = "lot";
    state.playerX = LOT_START_X;
    state.targetX = LOT_START_X;
    state.playerY = FLOOR_Y;
    state.facing = 1;
    state.dressed = true;
    inventoryBtn.hidden = false;
    setIndoors(false);
    canvas.setAttribute("aria-label", "Parkplatz beim Konzern");
    return;
  }
  enterGarage();
}

function finishCommute() {
  const c = state.commute;
  if (!c?.finished) return;
  const kind = c.kind;
  state.commute = null;
  canvas.style.cursor = "crosshair";
  if (kind === "out") {
    enterHallFromHome();
    return;
  }
  if (kind === "leave") {
    state.scene = "car";
    state.carAt = state.t;
    state.carDest = "work";
    state.parkedAt = "garage";
    state.routeChosen = false;
    state.carPress = null;
    state.carPressId = null;
    canvas.setAttribute("aria-label", "Im Auto");
    return;
  }
  if (kind === "drive" || kind === "return") {
    arriveFromCarTrip(kind);
    return;
  }
  if (kind === "up") {
    enterHall();
    return;
  }
  enterGarageFromLift();
}

function placeFox(x, facing = 1) {
  state.playerX = x;
  state.targetX = x;
  state.playerY = FLOOR_Y;
  state.facing = facing;
  state.walking = false;
  state.hover = null;
  state.hoverBox = null;
  clearPendingWalk();
  holdSceneChange = false;
  clearSceneText();
}

function enterOffice() {
  state.scene = "office";
  placeFox(OFFICE_START_X, -1);
  setIndoors(true);
  canvas.setAttribute("aria-label", "Hausmeisterbüro");
}

function leaveOffice() {
  state.scene = "corridor";
  placeFox(CORRIDOR_OFFICE_X, -1);
  setIndoors(true);
  canvas.setAttribute("aria-label", "Flur im Konzern");
}

function enterReception() {
  state.scene = "reception";
  placeFox(RECEPTION_START_X, -1);
  setIndoors(true);
  canvas.setAttribute("aria-label", "Empfang");
}

function leaveReception() {
  state.scene = "lot";
  placeFox(LOT_EXIT_X, -1);
  setIndoors(false);
  canvas.setAttribute("aria-label", "Parkplatz beim Konzern");
}

function enterCorridor() {
  state.scene = "corridor";
  placeFox(CORRIDOR_START_X, 1);
  setIndoors(true);
  canvas.setAttribute("aria-label", "Flur im Konzern");
}

function enterReceptionFromCorridor() {
  state.scene = "reception";
  placeFox(180, 1);
  setIndoors(true);
  canvas.setAttribute("aria-label", "Empfang");
}

function enterCar(dest, parkedAt) {
  state.scene = "car";
  state.carDest = dest;
  state.parkedAt = parkedAt;
  state.routeChosen = false;
  state.carPress = null;
  state.carPressId = null;
  state.carAt = state.t;
  state.walking = false;
  inventoryBtn.hidden = true;
  setIndoors(true);
  clearSceneText();
  canvas.setAttribute("aria-label", "Im Auto");
}

function beginCarExit() {
  const atLot = state.parkedAt === "lot";
  state.routeChosen = false;
  state.carPress = null;
  state.carPressId = null;
  state.walking = false;
  state.doorAnim = { kind: atLot ? "lot-out" : "garage-out", t: 0 };
  playEffect("door");
  inventoryBtn.hidden = true;
  clearPendingWalk();
  closeInventory();
  clearSceneText();
  clearHover();
}

function beginDoorAnim(kind) {
  state.doorAnim = { kind, t: 0, fromX: state.playerX, fromY: state.playerY, facing: state.facing };
  if (kind !== "home-in") playEffect("door");
  state.walking = false;
  state.targetX = state.playerX;
  state.scratch = null;
  state.clickMark = null;
  clearPendingWalk();
  closeInventory();
  clearSceneText();
  clearHover();
  inventoryBtn.hidden = true;
}

function updateDoorAnim(frames) {
  const anim = state.doorAnim;
  const end = anim.kind === "home-in" ? HOME_IN.end : anim.kind === "board" ? BOARD.end : anim.kind === "lot-out" || anim.kind === "garage-out" ? EXIT.end : DOOR_PASS.end;
  const sounds = anim.kind === "home-in" ? HOME_IN_SOUNDS : anim.kind === "board" ? BOARD_SOUNDS : anim.kind === "lot-out" || anim.kind === "garage-out" ? EXIT_SOUNDS : DOOR_PASS_SOUNDS;
  const before = anim.t;
  anim.t = Math.min(end, before + frames);
  for (const [at, sound] of sounds) {
    if (before < at && anim.t >= at) playEffect(sound);
  }
  if (anim.t < end) return;
  // Hold the last frame so it can be drawn before controls come back.
  anim.finished = true;
}

function finishDoorAnim() {
  const anim = state.doorAnim;
  if (!anim?.finished) return;
  const kind = anim.kind;
  state.doorAnim = null;
  canvas.style.cursor = "crosshair";
  if (kind === "board") {
    enterCar("home", "lot");
    return;
  }
  if (kind === "lot-out" || kind === "garage-out") {
    leaveCar();
    return;
  }
  if (kind === "building-in") {
    enterReception();
    inventoryBtn.hidden = false;
    return;
  }
  if (kind === "building-out") {
    leaveReception();
    inventoryBtn.hidden = false;
    return;
  }
  if (kind === "office-in") {
    enterOffice();
    inventoryBtn.hidden = false;
    return;
  }
  if (kind === "home-in") {
    enterHomeFromHall(false);
    inventoryBtn.hidden = false;
    return;
  }
  leaveOffice();
  inventoryBtn.hidden = false;
}

function enterGarage() {
  state.scene = "garage";
  placeFox(GARAGE_START_X, -1);
  state.dressed = true;
  inventoryBtn.hidden = false;
  setIndoors(true);
  canvas.setAttribute("aria-label", "Tiefgarage");
}

function enterGarageFromLift() {
  state.scene = "garage";
  placeFox(GARAGE_LIFT_X, 1);
  state.dressed = true;
  inventoryBtn.hidden = false;
  setIndoors(true);
  canvas.setAttribute("aria-label", "Tiefgarage");
}

function enterHall() {
  state.scene = "hall";
  placeFox(HALL_START_X, -1);
  inventoryBtn.hidden = false;
  setIndoors(true);
  canvas.setAttribute("aria-label", "Hausflur");
}

function enterHallFromHome() {
  state.scene = "hall";
  state.exitOpen = false;
  placeFox(HALL_DOOR_X, 1);
  state.dressed = true;
  inventoryBtn.hidden = false;
  setIndoors(true);
  canvas.setAttribute("aria-label", "Hausflur");
}

function enterHomeFromHall(playDoor = true) {
  state.scene = "home";
  state.wake = null;
  state.exitOpen = false;
  placeFox(700, -1);
  inventoryBtn.hidden = false;
  setIndoors(true);
  if (playDoor) playEffect("door");
  canvas.setAttribute("aria-label", "Schlafzimmer");
}

function beginRide(dir) {
  state.walking = false;
  state.targetX = state.playerX;
  // The ride starts where Fox already stands, after the walk to the elevator.
  state.commute = { kind: dir, t: 0, fromX: state.playerX, fromY: state.playerY, facing: state.facing };
  inventoryBtn.hidden = true;
  clearPendingWalk();
  closeInventory();
  clearSceneText();
  clearHover();
}

function performSpot(spot) {
  if (!spot) return;
  if (state.scene === "home") {
    performHomeSpot(spot);
    return;
  }
  if (state.scene === "lot" && spot.id === "entrance") {
    beginDoorAnim("building-in");
    return;
  }
  if (state.scene === "lot" && spot.id === "car") {
    beginDoorAnim("board");
    return;
  }
  if (state.scene === "reception" && spot.id === "ausgang") {
    beginDoorAnim("building-out");
    return;
  }
  if (state.scene === "reception" && spot.id === "flur") {
    enterCorridor();
    return;
  }
  if (state.scene === "corridor" && spot.id === "empfang") {
    enterReceptionFromCorridor();
    return;
  }
  if (state.scene === "corridor" && spot.id === "buero") {
    beginDoorAnim("office-in");
    return;
  }
  if (state.scene === "office" && spot.id === "door") {
    beginDoorAnim("office-out");
    return;
  }
  if (state.scene === "garage" && spot.id === "car") {
    enterCar("work", "garage");
    playEffect("door");
    return;
  }
  if (state.scene === "garage" && spot.id === "elevator") {
    beginRide("up");
    return;
  }
  if (state.scene === "hall" && spot.id === "elevator") {
    beginRide("down");
    return;
  }
  if (state.scene === "hall" && spot.id === "door") {
    beginDoorAnim("home-in");
    return;
  }
  if (state.scene === "first" && spot.id === "hatch" && state.hatchOpen) {
    enterNextScene();
    return;
  }
  if (state.scene === "next" && spot.id === "door") {
    leaveNextScene();
    return;
  }
  holdSceneChange = true;
  if (holdingTag() && spot.id === "hatch" && !state.hatchOpen) {
    useOn(spot);
    return;
  }
  if (spot.id === "nix" || spot.id === "mara" || spot.id === "labor") {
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
    pendingWalk = { id: spot.id, useItem: holdingTag() && spot.id === "hatch" && !state.hatchOpen };
    if (spot.id === "mara") rememberNixFacing();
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
  if (job && job.id === "mara") {
    rememberNixFacing();
    faceMara();
  }
  if (!job) return;
  if (job.useItem && !holdingTag()) return;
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

function readGameSpeed() {
  try {
    return localStorage.getItem("game-speed") === "2" ? 2 : 1;
  } catch {
    return 1;
  }
}

function syncSpeedButtons() {
  for (const button of speedButtons) {
    const on = Number(button.dataset.speed) === gameSpeed;
    button.classList.toggle("selected", on);
    button.setAttribute("aria-pressed", on ? "true" : "false");
  }
}

function setGameSpeed(next) {
  gameSpeed = next === 2 ? 2 : 1;
  try {
    localStorage.setItem("game-speed", String(gameSpeed));
  } catch {
    // The chosen speed still applies for this page view.
  }
  setAudioSpeed(gameSpeed);
  syncSpeedButtons();
  if (!narrationEl.hidden && !inCutscene()) scheduleNarrationHide(narrationText.textContent);
}

function clearDesktopPlayfield() {
  canvas.style.width = "";
  canvas.style.height = "";
  canvas.style.left = "";
  canvas.style.top = "";
  canvas.style.position = "";
  cornerControls.style.top = "";
  cornerControls.style.right = "";
  choicesEl.style.bottom = "";
  inventoryView.style.bottom = "";
}

function fitDesktopPlayfield() {
  if (!document.documentElement.classList.contains("desktop-play") || frameEl.hidden) {
    clearDesktopPlayfield();
    return;
  }
  const { w, h } = viewportSize();
  const scale = Math.min(w / W, h / H);
  const cw = Math.round(W * scale);
  const ch = Math.round(H * scale);
  const left = Math.round((w - cw) / 2);
  const top = Math.round((h - ch) / 2);
  canvas.style.position = "absolute";
  canvas.style.width = `${cw}px`;
  canvas.style.height = `${ch}px`;
  canvas.style.left = `${left}px`;
  canvas.style.top = `${top}px`;
  cornerControls.style.top = `${top + 8}px`;
  cornerControls.style.right = `${w - (left + cw) + 8}px`;
  const stackBottom = `${h - (top + ch) + 58}px`;
  choicesEl.style.bottom = stackBottom;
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
    fitDesktopPlayfield();
    return;
  }
  clearDesktopPlayfield();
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
    fillHomeGuide("Safari braucht diese Tipps, bevor das Spiel den ganzen Bildschirm nutzen kann.", [
      { icon: "share", label: "Tippe auf Teilen" },
      { icon: "add", label: "Tippe auf Zum Home-Bildschirm" },
      { icon: "open", label: "Öffne das Spiel über dieses Symbol" },
    ]);
    return;
  }
  if (isAndroidDevice()) {
    fillHomeGuide("Der Browser braucht diese Tipps, bevor das Spiel den ganzen Bildschirm nutzen kann.", [
      { icon: "menu", label: "Öffne das Browsermenü" },
      { icon: "install", label: "Tippe auf Zum Startbildschirm oder App installieren" },
      { icon: "open", label: "Öffne das Spiel über dieses Symbol" },
    ]);
    return;
  }
  homeGuide.hidden = true;
}

function guideIsOpen() {
  return Boolean(homeGuide && !homeGuide.hidden);
}

function applyPlaytesterStart() {
  state.wake = null;
  state.coffeeDrunk = true;
  state.dressed = true;
  state.hasBadge = true;
  state.badgeTaken = true;
  state.hasPhone = true;
  state.phoneTaken = true;
  state.lampOn = true;
  state.lampOnAt = state.t;
  state.playerX = HOME_START_X;
  state.targetX = HOME_START_X;
  state.facing = 1;
  inventoryBtn.hidden = false;
  syncInventory();
  canvas.style.cursor = "crosshair";
  canvas.setAttribute("aria-label", "Schlafzimmer");
}

function chooseMode(playtester) {
  if (modeChosen) return;
  modeChosen = true;
  playtesterMode = Boolean(playtester);
  if (modeChoice) modeChoice.hidden = true;
  if (playtester) applyPlaytesterStart();
  else {
    state.wake = 0;
    inventoryBtn.hidden = true;
  }
  syncPhoneLayout();
}

function syncModeChoice() {
  if (!modeChoice) return;
  const show = !modeChosen && !startOutside && !guideIsOpen() && !phoneNeedsRotate();
  modeChoice.hidden = !show;
}

function syncPhoneLayout() {
  syncHomeGuide();
  const guideUp = guideIsOpen();
  const rotate = phoneNeedsRotate();
  const landscapePhone = isPhone() && !isPortrait();
  const desktop = !isPhone();
  document.documentElement.classList.toggle("phone-portrait", rotate && !guideUp);
  document.documentElement.classList.toggle("phone-landscape", landscapePhone && !guideUp);
  document.documentElement.classList.toggle("desktop-play", desktop && !guideUp);
  syncModeChoice();
  rotateEl.hidden = guideUp || !rotate;
  frameEl.hidden = guideUp || rotate;
  fitPhoneLandscape();
  positionInventory();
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
  if (statusEl.textContent === soundHint) setAction("");
}

function hoverBoxFor(spot) {
  if (!spot) return null;
  if (spot.id === "nix") return playerBox();
  if (spot.id === "mara") return liveHotspot("mara");
  return spot;
}

function setHoverFromPoint(p) {
  if (inCutscene() || busyAnimating()) return;
  const spot = hitTest(p.x, p.y);
  state.hover = spot;
  state.hoverBox = hoverBoxFor(spot);
  canvas.style.cursor = spot ? "pointer" : "crosshair";
  if (spot) setStatus(hoverLabel(spot));
  else setStatus(lastAction);
}

function clearHover() {
  state.hover = null;
  state.hoverBox = null;
  canvas.style.cursor = "crosshair";
  setStatus(lastAction);
}

function clearPointerSession() {
  if (pointerSession && pointerSession.holdTimer) {
    window.clearTimeout(pointerSession.holdTimer);
  }
  pointerSession = null;
  state.probe = null;
  state.nearby = null;
}

canvas.addEventListener("pointermove", (event) => {
  const p = canvasPoint(event);
  if (pointerSession && event.pointerId === pointerSession.id) {
    const dx = event.clientX - pointerSession.startX;
    const dy = event.clientY - pointerSession.startY;
    if (Math.hypot(dx, dy) > 10) pointerSession.dragging = true;
    pointerSession.x = event.clientX;
    pointerSession.y = event.clientY;
    if (event.pointerType === "mouse" || pointerSession.held || pointerSession.dragging) {
      setHoverFromPoint(p);
    }
    if (pointerSession.held || pointerSession.dragging) probeFromPoint(p);
    return;
  }
  if (event.pointerType === "mouse") setHoverFromPoint(p);
});

canvas.addEventListener("pointerleave", (event) => {
  if (pointerSession && event.pointerId === pointerSession.id) return;
  if (event.pointerType === "mouse") clearHover();
});

let lastCanvasTap = 0;

function onCanvasTap(event) {
  const now = performance.now();
  if (now - lastCanvasTap < 80) return;
  lastCanvasTap = now;
  if (paused || !gameStarted) return;
  if (inCutscene() || busyAnimating()) {
    closeMoreMenu();
    unlockAudio();
    return;
  }
  const p = canvasPoint(event);
  state.clickMark = { x: p.x, y: p.y, at: now };
  if (!inventoryView.hidden || !moreMenu.hidden) {
    closeInventory();
    closeMoreMenu();
    return;
  }
  if (!choicesEl.hidden) return;
  if (advanceDialogue()) return;
  if (foxReceivingCigarette(state)) {
    unlockAudio();
    return;
  }
  unlockAudio();
  playClick();
  const spot = hitTest(p.x, p.y);
  clearPendingWalk();
  if (state.scene === "car") {
    if (spot) pressCarButton(spot);
    return;
  }
  if (holdingTag()) {
    if (spot) {
      handleSpot(spot);
      return;
    }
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
    setAction(walkCopy());
    return;
  }
  setAction(emptyCopy());
}

canvas.addEventListener("pointerdown", (event) => {
  if (event.button && event.button !== 0) return;
  canvas.setPointerCapture(event.pointerId);
  clearPointerSession();
  pointerSession = {
    id: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    x: event.clientX,
    y: event.clientY,
    dragging: false,
    held: false,
    holdTimer: 0,
    carPress: false,
  };
  if (!paused && gameStarted && modeChosen && state.scene === "car" && !inCutscene() && !busyAnimating() && inventoryView.hidden && moreMenu.hidden) {
    const p = canvasPoint(event);
    const spot = hitTest(p.x, p.y);
    if (spot) {
      unlockAudio();
      pressCarButton(spot);
      pointerSession.carPress = true;
    }
  }
  if (event.pointerType !== "mouse") {
    pointerSession.holdTimer = window.setTimeout(() => {
      if (!pointerSession || pointerSession.id !== event.pointerId) return;
      pointerSession.held = true;
      const p = canvasPoint({ clientX: pointerSession.x, clientY: pointerSession.y });
      setHoverFromPoint(p);
      probeFromPoint(p);
    }, 180);
  }
});

canvas.addEventListener("pointerup", (event) => {
  if (!pointerSession || event.pointerId !== pointerSession.id) return;
  const release = {
    clientX: event.clientX,
    clientY: event.clientY,
  };
  const dragged = pointerSession.dragging;
  const pressedCar = pointerSession.carPress;
  clearPointerSession();
  if (event.pointerType !== "mouse") clearHover();
  else setHoverFromPoint(canvasPoint(release));
  if (pressedCar) return;
  onCanvasTap(release);
  if (dragged && event.pointerType !== "mouse") clearHover();
});

canvas.addEventListener("pointercancel", (event) => {
  if (!pointerSession || event.pointerId !== pointerSession.id) return;
  clearPointerSession();
  if (event.pointerType !== "mouse") clearHover();
});

inventoryBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted || dialogueActive() || inCutscene() || busyAnimating()) return;
  unlockAudio();
  if (inventoryView.hidden) openInventory();
  else closeInventory();
});

itemBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted) return;
  unlockAudio();
  const item = state.hasBadge ? "badge" : state.hasTag ? "tag" : null;
  if (!item) return;
  holdTag({ pull: true, item });
  closeInventory();
  syncInventory();
  playEffect("pickup");
  setAction(item === "badge" ? badgeSelected : tagSelected);
});

phoneBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted) return;
  unlockAudio();
  if (!state.hasPhone) return;
  holdTag({ pull: true, item: "phone" });
  closeInventory();
  syncInventory();
  playEffect("pickup");
  setAction(phoneSelected);
});

putTagBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  if (paused || !gameStarted) return;
  unlockAudio();
  const item = state.heldItem || state.selectedItem;
  if (!item) return;
  clearHeldTag();
  state[STORED[item]] = true;
  closeInventory();
  syncInventory();
  playEffect("pickup");
  setAction(item === "phone" ? phonePutAway : item === "badge" ? badgePutAway : tagPutAway);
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
    if (statusEl.textContent.includes(soundHint)) setAction("");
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

function updateWake(frames) {
  if (!modeChosen || state.wake == null) return;
  const before = state.wake;
  state.wake = Math.min(WAKE.end, state.wake + frames);
  const now = state.wake;
  if (now >= WAKE.phone && now < WAKE.sit && Math.floor(before / 30) !== Math.floor(now / 30)) {
    playEffect("alarm");
  }
  if (now >= WAKE.end) {
    state.wake = null;
    inventoryBtn.hidden = false;
    canvas.style.cursor = "crosshair";
  }
}

function updateDrink(frames) {
  const before = state.drink;
  state.drink = Math.min(DRINK.end, before + frames);
  const crossed = (at) => before < at && state.drink >= at;
  if (crossed(DRINK.grab)) playEffect("pickup");
  if (crossed(DRINK.land)) playEffect("footstep");
  if (state.drink >= DRINK.end) {
    state.drink = null;
    state.coffeeDrunk = true;
    say(coffeeDrunk, "narrator");
    setAction(coffeeDrunk);
  }
}

function updateDress(frames) {
  const before = state.dress;
  state.dress = Math.min(DRESS.end, before + frames);
  const crossed = (at) => before < at && state.dress >= at;
  if (crossed(DRESS.reach) || crossed(DRESS.closed)) playEffect("door");
  if (crossed(DRESS.grab)) playEffect("pickup");
  if (crossed(DRESS.up + 6)) playEffect("use");
  if (crossed(DRESS.shoe1) || crossed(DRESS.shoe2)) playEffect("footstep");
  if (state.dress >= DRESS.end) {
    state.dress = null;
    state.dressed = true;
    state.playerX = SHOE_X;
    state.targetX = SHOE_X;
    state.facing = 1;
    say(cupboardDressed, "narrator");
    setAction(cupboardDressed);
  }
}

function updateLampReach(frames) {
  const before = state.lampReach;
  state.lampReach = Math.min(REACH.end, before + frames);
  if (before < REACH.touch && state.lampReach >= REACH.touch) {
    state.lampOn = !state.lampOn;
    state.lampOnAt = state.t;
    playEffect("use");
    const line = state.lampOn ? lampTurnedOn : lampTurnedOff;
    say(line, "narrator");
    setAction(line);
  }
  if (state.lampReach >= REACH.end) state.lampReach = null;
}

let idleFor = 0;
let nextScratchAt = 150;
const IDLE_KINDS = ["belly", "butt", "yawn"];
let nextIdle = 0;

function updateScratch(frames) {
  const picking = (state.tagPickup != null && state.tagPickup < 1) || (state.tagPull != null && state.tagPull < 1);
  if (state.coffeeDrunk || state.scene !== "home" || state.walking || dialogueActive() || picking) {
    state.scratch = null;
    idleFor = 0;
    return;
  }
  if (state.scratch) {
    state.scratch.t += frames;
    if (state.scratch.t >= SCRATCH_LEN) {
      state.scratch = null;
      idleFor = 0;
      nextScratchAt = 240 + Math.random() * 180;
    }
    return;
  }
  idleFor += frames;
  if (idleFor >= nextScratchAt) {
    state.scratch = { kind: IDLE_KINDS[nextIdle], t: 0 };
    nextIdle = (nextIdle + 1) % IDLE_KINDS.length;
  }
}

function updateMirror(frames) {
  state.mirrorLook += frames;
  if (state.mirrorLook < MIRROR.end) return;
  state.mirrorLook = null;
  inventoryBtn.hidden = false;
  canvas.style.cursor = "crosshair";
  say(state.dressed ? mirrorDressed : mirrorDone, "narrator");
}

function update(frames) {
  if (state.commute?.finished) {
    finishCommute();
    return;
  }
  if (state.doorAnim?.finished) {
    finishDoorAnim();
    return;
  }
  if (state.carPress != null) {
    updateCarPress(frames);
    return;
  }
  if (state.commute) {
    updateCommute(frames);
    return;
  }
  if (state.doorAnim) {
    updateDoorAnim(frames);
    return;
  }
  if (state.mirrorLook != null) {
    updateMirror(frames);
    return;
  }
  if (inCutscene()) {
    updateWake(frames);
    return;
  }
  if (state.dress != null) {
    updateDress(frames);
    return;
  }
  if (state.lampReach != null) {
    updateLampReach(frames);
    return;
  }
  if (busyAnimating()) {
    updateDrink(frames);
    return;
  }
  updateScratch(frames);
  if (state.maraLeaving) {
    state.maraX += 3.2 * frames;
    if (state.maraX >= 848) {
      state.maraLeaving = false;
      state.maraGone = true;
    }
  }
  if (state.tagPickup != null && state.tagPickup < 1) {
    state.tagPickup = Math.min(1, state.tagPickup + frames / 36);
  }
  if (state.tagPull != null && state.tagPull < 1) {
    state.tagPull = Math.min(1, state.tagPull + frames / 42);
  }
  updateLotSmoker(state, frames);
  updateLotSmoke(state, frames);
  if (foxReceivingCigarette(state) && state.walking) {
    state.walking = false;
    state.targetX = state.playerX;
    pendingWalk = null;
  }
  if (state.walking) {
    const dx = state.targetX - state.playerX;
    const slow = tiredPace();
    const step = (slow ? 1.9 : 3.4) * frames;
    if (performance.now() >= nextStepAt) {
      playEffect("footstep");
      nextStepAt = performance.now() + (slow ? 460 : 260) / gameSpeed;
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
  } else if (state.scene === "first" && state.playerX <= 100) {
    enterThirdScene();
  } else if (state.scene === "third" && state.playerX >= 840) {
    leaveThirdScene();
  }
}

function loop(now) {
  const dt = lastFrameAt ? Math.min(0.05, (now - lastFrameAt) / 1000) : 1 / 60;
  lastFrameAt = now;
  if (!paused && gameStarted) {
    const frames = dt * 60 * gameSpeed;
    state.t += frames;
    state.frameScale = frames;
    update(frames);
    keepTalkFacing();
    state.dialogueCam = dialogueCamera();
    updateNearby();
    drawScene(ctx, W, H, state, FLOOR_Y);
    positionSpeechBubble();
    positionNarration();
  } else if (!paused) {
    drawScene(ctx, W, H, state, FLOOR_Y);
  }
  requestAnimationFrame(loop);
}

window.__firstSceneAudio = debugAudio;
window.__firstSceneState = () => ({
  nearby: state.nearby ? Object.keys(state.nearby) : [],
  scene: state.scene,
  wake: state.wake,
  hasBadge: state.hasBadge,
  badgeTaken: state.badgeTaken,
  mirrorUsed: state.mirrorUsed,
  mirrorLook: state.mirrorLook,
  hasPhone: state.hasPhone,
  phoneTaken: state.phoneTaken,
  dressed: state.dressed,
  coffeeDrunk: state.coffeeDrunk,
  drink: state.drink,
  dress: state.dress,
  scratch: state.scratch ? { ...state.scratch } : null,
  lampOn: state.lampOn,
  lampReach: state.lampReach,
  exitOpen: state.exitOpen,
  commute: state.commute ? { ...state.commute } : null,
  doorAnim: state.doorAnim ? { ...state.doorAnim } : null,
  routeChosen: state.routeChosen,
  carDest: state.carDest,
  parkedAt: state.parkedAt,
  carPress: state.carPress,
  carPressId: state.carPressId,
  selectedItem: state.selectedItem,
  heldItem: state.heldItem,
  inventoryOpen: !inventoryView.hidden,
  hasTag: state.hasTag,
  tagTaken: state.tagTaken,
  tagPull: state.tagPull,
  tagPickup: state.tagPickup,
  hatchOpen: state.hatchOpen,
  maraLeaving: state.maraLeaving,
  maraGone: state.maraGone,
  maraX: state.maraX,
  maraFacing: state.maraFacing,
  maraTalkingTo: state.maraTalkingTo,
  playerX: state.playerX,
  t: state.t,
  facing: state.facing,
  nixTalkingTo: state.nixTalkingTo,
  nixFacesPlayer: state.nixFacesPlayer,
  walking: state.walking,
  smoke: state.smoke ? { phase: state.smoke.phase, beat: state.smoke.beat || null, cig: state.smoke.cig || null, drags: state.smoke.drags, t: state.smoke.t, drag: state.smoke.drag, puff: state.smoke.puff || 0, glow: state.smoke.glow || 0, butt: state.smoke.butt, fly: state.smoke.fly ? { x: state.smoke.fly.x, y: state.smoke.fly.y } : null, hand: state.smoke.hand || null } : null,
  smoker: state.smoker ? { phase: state.smoker.phase, t: state.smoker.t, drags: state.smoker.drags, glow: state.smoker.glow, puff: state.smoker.puff, puffRise: state.smoker.puffRise || 0, fly: Boolean(state.smoker.fly), butt: Boolean(state.smoker.butt) } : null,
  pendingWalk: pendingWalk ? pendingWalk.id : null,
  speech: state.speech,
  speaker: state.speaker,
  talking: state.talking,
  choicesOpen: !choicesEl.hidden,
  dialogueCam: state.dialogueCam ? { ...state.dialogueCam } : null,
  dialogueBeat,
  narrationOpen: !narrationEl.hidden,
  speechOpen: !speechBubble.hidden,
  paused,
  gameStarted,
  modeChosen,
  playtesterMode,
  playtester: modeChosen && state.coffeeDrunk && state.dressed && state.wake == null && state.badgeTaken,
  phone: isPhone(),
  portrait: isPortrait(),
  gameSpeed,
  frameScale: state.frameScale,
  rainY: state.rain[0] ? state.rain[0].y : null,
  hoverId: state.hover ? state.hover.id : null,
  bubbleSpeaker: state.speaker,
  bubbleLeft: speechBubble.hidden ? null : speechBubble.style.left,
  bubbleTail: speechBubble.hidden ? null : speechBubble.style.getPropertyValue("--tail-x"),
  clickMark: Boolean(state.clickMark),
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
setAudioSpeed(gameSpeed);
syncSpeedButtons();
setAction(startOutside ? soundHint : "");
if (startOutside) {
  canvas.setAttribute("aria-label", "Die erste Szene");
} else {
  setIndoors(true);
  inventoryBtn.hidden = true;
}
syncPhoneLayout();
window.addEventListener("resize", syncPhoneLayout);
window.addEventListener("orientationchange", syncPhoneLayout);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", syncPhoneLayout);
  window.visualViewport.addEventListener("scroll", syncPhoneLayout);
}

modeNormal?.addEventListener("click", (event) => {
  event.stopPropagation();
  chooseMode(false);
});

modePlaytester?.addEventListener("click", (event) => {
  event.stopPropagation();
  chooseMode(true);
});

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

assetsLink.addEventListener("click", (event) => {
  event.stopPropagation();
  silenceAudio();
  window.location.href = "./inspector.html";
});

for (const button of speedButtons) {
  button.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setGameSpeed(Number(button.dataset.speed));
    closeMoreMenu();
  });
}

moreMenu.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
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
