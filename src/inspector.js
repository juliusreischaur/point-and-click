import { drawInspectable } from "./draw.js?v=reception-hands-behind";
import { debugAudio, enterInspectorAudio, playExclusiveAmbient, playExclusiveEffect } from "./audio.js";
import { assetCatalog } from "./asset-catalog.js";
import { gameIcons } from "./game-icons.js";

enterInspectorAudio();
try {
  new BroadcastChannel("point-and-click-audio").postMessage("silence");
} catch {
  // BroadcastChannel is optional; the inspector still starts silent.
}

const rain = Array.from({ length: 90 }, () => ({
  x: Math.random() * 960,
  y: Math.random() * 540,
  s: 6 + Math.random() * 8,
}));

const state = {
  t: 0,
  walking: false,
  facing: 1,
  playerX: 372,
  playerY: 392,
  hatchOpen: false,
  tagTaken: false,
  maraX: 662,
  maraLeaving: false,
  maraGone: false,
  maraFacing: 1,
  hoverBox: null,
  rain,
  scene: "first",
};

const canvases = [];

function card(item, animate) {
  const wrap = document.createElement("article");
  wrap.className = "card";
  const canvas = document.createElement("canvas");
  const wide = item.id.startsWith("shot-") || item.id.startsWith("frame-cup-") || item.id === "fox-wake" || item.id === "fox-coffee" || item.id === "fox-dress" || item.id.startsWith("commute-") || item.id === "car-screen";
  const fullScene = item.id === "scene-home" || item.id === "scene-first" || item.id === "scene-next" || item.id === "scene-third" || item.id === "scene-car" || item.id === "scene-lot" || item.id === "scene-office" || item.id === "scene-garage" || item.id === "scene-hall";
  canvas.width = fullScene ? 960 : wide ? 480 : 320;
  canvas.height = fullScene ? 540 : wide ? 270 : 220;
  canvas.setAttribute("aria-label", item.name);
  const title = document.createElement("h3");
  title.textContent = item.name;
  const detail = document.createElement("p");
  detail.textContent = item.detail;
  wrap.append(canvas, title, detail);
  canvases.push({ canvas, id: item.id, animate });
  return wrap;
}

function fillGroup(name, animate) {
  const host = document.querySelector(`[data-group="${name}"]`);
  for (const item of assetCatalog[name]) host.append(card(item, animate));
}

function fillIcons() {
  const host = document.querySelector('[data-group="icons"]');
  for (const item of gameIcons) {
    const wrap = document.createElement("article");
    wrap.className = "card icon-card";
    const preview = document.createElement("div");
    preview.className = "icon-preview";
    preview.innerHTML = item.svg;
    preview.setAttribute("aria-label", item.name);
    const title = document.createElement("h3");
    title.textContent = item.name;
    const detail = document.createElement("p");
    detail.textContent = item.detail;
    wrap.append(preview, title, detail);
    host.append(wrap);
  }
}

function fillSounds() {
  const host = document.querySelector('[data-group="sounds"]');
  for (const item of assetCatalog.sounds) {
    const row = document.createElement("article");
    row.className = "sound";
    const text = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.name;
    const detail = document.createElement("p");
    detail.textContent = item.detail;
    text.append(title, detail);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Abspielen";
    button.addEventListener("click", () => {
      if (item.kind === "ambient") {
        playExclusiveAmbient(Boolean(item.indoors));
        return;
      }
      playExclusiveEffect(item.id);
    });
    row.append(text, button);
    host.append(row);
  }
}

function drawAll() {
  for (const item of canvases) {
    const ctx = item.canvas.getContext("2d");
    const shot = { ...state, rain: state.rain.map((drop) => ({ ...drop })) };
    if (item.id === "hatch-open") shot.hatchOpen = state.t % 120 >= 60;
    if (item.id === "nix-walk") shot.walking = true;
    drawInspectable(ctx, item.canvas.width, item.canvas.height, item.id, shot);
  }
}

function loop() {
  state.t += 1;
  drawAll();
  requestAnimationFrame(loop);
}

fillGroup("characters", false);
fillGroup("homeScene", false);
fillGroup("cutscene", false);
fillGroup("morning", false);
fillGroup("commute", false);
fillGroup("officeScene", false);
fillGroup("firstScene", false);
fillGroup("nextScene", false);
fillGroup("thirdScene", false);
fillIcons();
fillGroup("animations", true);
fillSounds();
requestAnimationFrame(loop);

window.__assetInspector = () => ({
  characters: assetCatalog.characters.map((item) => item.id),
  cutscene: assetCatalog.cutscene.map((item) => item.id),
  morning: assetCatalog.morning.map((item) => item.id),
  commute: assetCatalog.commute.map((item) => item.id),
  officeScene: assetCatalog.officeScene.map((item) => item.id),
  homeScene: assetCatalog.homeScene.map((item) => item.id),
  firstScene: assetCatalog.firstScene.map((item) => item.id),
  nextScene: assetCatalog.nextScene.map((item) => item.id),
  thirdScene: assetCatalog.thirdScene.map((item) => item.id),
  icons: gameIcons.map((item) => item.id),
  animations: assetCatalog.animations.map((item) => item.id),
  sounds: assetCatalog.sounds.map((item) => item.id),
  canvases: canvases.length,
  audio: debugAudio(),
});
