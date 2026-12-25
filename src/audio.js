import voiceMap from "./voice-map.js";

const listeners = new Set();

export const audioState = {
  started: false,
  muted: false,
  speaking: false,
  lastSpoken: "",
  lastKind: "",
  lastClip: "",
  rainOn: false,
};

let ctx = null;
let master = null;
let rainGain = null;
let buzzGain = null;
let indoors = false;
let dripTimer = 0;
let voiceSource = null;
const clipCache = new Map();

function notify() {
  for (const fn of listeners) fn(audioState);
}

export function onAudioChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function makeNoiseBuffer(seconds, color) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(1, len, rate);
  const data = buffer.getChannelData(0);
  let last = 0;
  let brown = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    if (color === "brown") {
      brown = (brown + 0.02 * white) / 1.02;
      data[i] = brown * 3.4;
    } else {
      last = last * 0.86 + white * 0.14;
      data[i] = last;
    }
  }
  return buffer;
}

function loopBuffer(buffer, filterType, freq, q, gainValue) {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.value = gainValue;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start();
  return gain;
}

function scheduleDrip() {
  if (!ctx || audioState.muted) {
    dripTimer = window.setTimeout(scheduleDrip, 900);
    return;
  }
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 680 + Math.random() * 520;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
  osc.connect(gain);
  gain.connect(master);
  osc.start();
  osc.stop(ctx.currentTime + 0.14);
  dripTimer = window.setTimeout(scheduleDrip, 700 + Math.random() * 1600);
}

export function startAudio() {
  if (audioState.started) {
    if (ctx && ctx.state === "suspended") ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = audioState.muted ? 0 : 1;
  master.connect(ctx.destination);

  rainGain = loopBuffer(makeNoiseBuffer(2.4, "brown"), "bandpass", 1400, 0.6, indoors ? 0.045 : 0.22);
  loopBuffer(makeNoiseBuffer(2.1, "pink"), "highpass", 2800, 0.7, 0.07);
  loopBuffer(makeNoiseBuffer(3.0, "brown"), "lowpass", 280, 0.8, 0.12);

  const buzz = ctx.createOscillator();
  buzz.type = "sawtooth";
  buzz.frequency.value = 92;
  const buzzFilter = ctx.createBiquadFilter();
  buzzFilter.type = "bandpass";
  buzzFilter.frequency.value = 180;
  buzzGain = ctx.createGain();
  buzzGain.gain.value = 0.018;
  buzz.connect(buzzFilter);
  buzzFilter.connect(buzzGain);
  buzzGain.connect(master);
  buzz.start();

  const hum = ctx.createOscillator();
  hum.type = "sine";
  hum.frequency.value = 54;
  const humGain = ctx.createGain();
  humGain.gain.value = 0.03;
  hum.connect(humGain);
  humGain.connect(master);
  hum.start();

  audioState.started = true;
  audioState.rainOn = !audioState.muted;
  scheduleDrip();
  if (ctx.state === "suspended") ctx.resume();
  notify();
}

export function setIndoors(on) {
  indoors = on;
  if (rainGain) rainGain.gain.value = indoors ? 0.045 : 0.22;
}

export function setMuted(muted) {
  audioState.muted = muted;
  if (master) master.gain.value = muted ? 0 : 1;
  audioState.rainOn = audioState.started && !muted;
  if (muted) stopVoice();
  notify();
}

function stopVoice() {
  if (voiceSource) {
    try {
      voiceSource.stop();
    } catch {
      // already stopped
    }
    voiceSource = null;
  }
  audioState.speaking = false;
}

function pageBase() {
  const href = window.location.href.split("#")[0].split("?")[0];
  if (href.endsWith("/")) return href;
  if (href.endsWith(".html")) return href.slice(0, href.lastIndexOf("/") + 1);
  return `${href}/`;
}

async function loadClip(path) {
  if (clipCache.has(path)) return clipCache.get(path);
  const url = new URL(path, pageBase()).href;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Missing voice clip ${path}`);
  const data = await res.arrayBuffer();
  const buffer = await ctx.decodeAudioData(data);
  clipCache.set(path, buffer);
  return buffer;
}

export function toggleMute() {
  if (!audioState.started) startAudio();
  setMuted(!audioState.muted);
  return audioState.muted;
}

export function speak(text, kind = "narrator") {
  audioState.lastSpoken = text;
  audioState.lastKind = kind;
  const clip = voiceMap[text] || "";
  audioState.lastClip = clip;
  notify();
  if (!audioState.started || audioState.muted || !ctx || !clip) return;
  stopVoice();
  loadClip(clip)
    .then((buffer) => {
      if (audioState.muted || !ctx) return;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(master);
      src.onended = () => {
        if (voiceSource === src) {
          voiceSource = null;
          audioState.speaking = false;
          notify();
        }
      };
      voiceSource = src;
      audioState.speaking = true;
      notify();
      src.start();
    })
    .catch(() => {
      audioState.speaking = false;
      notify();
    });
}

export function playClick() {
  if (!ctx || audioState.muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = 420;
  gain.gain.setValueAtTime(0.03, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
  osc.connect(gain);
  gain.connect(master);
  osc.start();
  osc.stop(ctx.currentTime + 0.07);
}

export function debugAudio() {
  return {
    ...audioState,
    clipCount: Object.keys(voiceMap).length,
    contextState: ctx ? ctx.state : "none",
    voicePlaying: Boolean(voiceSource) && audioState.speaking,
  };
}
