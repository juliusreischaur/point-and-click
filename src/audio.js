const listeners = new Set();

export const audioState = {
  started: false,
  muted: false,
  speaking: false,
  lastSpoken: "",
  lastKind: "",
  lastClip: "",
  lastEffect: "",
  rainOn: false,
};

let ctx = null;
let master = null;
let ambientGain = null;
let effectGain = null;
let rainGain = null;
let buzzGain = null;
let indoors = false;
let dripTimer = 0;
let held = false;
let ambientAudible = true;
let exclusiveSound = "";
let inspectorMode = false;
let audioSpeed = 1;
const effectLog = [];
const ambientVoices = [];
const effectVoices = [];
const dripVoices = [];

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
  src.playbackRate.value = audioSpeed;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.value = gainValue;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ambientGain || master);
  src.start();
  ambientVoices.push(src);
  return gain;
}

function stopVoices(list) {
  for (const node of list.splice(0)) {
    try {
      node.stop();
    } catch {
      // already stopped
    }
  }
}

function setAmbientAudible(on) {
  ambientAudible = on;
  if (ambientGain) ambientGain.gain.value = on ? 1 : 0;
  audioState.rainOn = audioState.started && !audioState.muted && !held && on && ambientVoices.length > 0;
}

function clearDripTimer() {
  if (dripTimer) {
    window.clearTimeout(dripTimer);
    dripTimer = 0;
  }
}

function scheduleDrip() {
  clearDripTimer();
  if (!ctx || audioState.muted || held || !ambientAudible) {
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
  gain.connect(ambientGain || master);
  osc.start();
  osc.stop(ctx.currentTime + 0.14);
  dripVoices.push(osc);
  osc.onended = () => {
    const index = dripVoices.indexOf(osc);
    if (index >= 0) dripVoices.splice(index, 1);
  };
  dripTimer = window.setTimeout(scheduleDrip, (700 + Math.random() * 1600) / audioSpeed);
}

function ensureGraph() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = audioState.muted ? 0 : 1;
  master.connect(ctx.destination);
  ambientGain = ctx.createGain();
  effectGain = ctx.createGain();
  ambientGain.gain.value = 0;
  effectGain.gain.value = 1;
  ambientGain.connect(master);
  effectGain.connect(master);
  return true;
}

function startAmbientBed() {
  if (!ctx || ambientVoices.length) return;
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
  buzzGain.connect(ambientGain);
  buzz.start();
  ambientVoices.push(buzz);

  const hum = ctx.createOscillator();
  hum.type = "sine";
  hum.frequency.value = 54;
  const humGain = ctx.createGain();
  humGain.gain.value = 0.03;
  hum.connect(humGain);
  humGain.connect(ambientGain);
  hum.start();
  ambientVoices.push(hum);
  if (ambientAudible) scheduleDrip();
  audioState.rainOn = audioState.started && !audioState.muted && !held && ambientAudible && ambientVoices.length > 0;
}

function stopAmbientBed() {
  stopVoices(ambientVoices);
  stopVoices(dripVoices);
  clearDripTimer();
  rainGain = null;
  buzzGain = null;
}

export function silenceAudio() {
  stopVoices(effectVoices);
  stopAmbientBed();
  exclusiveSound = "";
  setAmbientAudible(false);
  audioState.rainOn = false;
  if (ctx && ctx.state === "running") ctx.suspend();
  notify();
}

export function enterInspectorAudio() {
  inspectorMode = true;
  silenceAudio();
}

function resumeIfAllowed() {
  if (ctx && ctx.state === "suspended" && !held && !audioState.muted) ctx.resume();
}

export function startAudio(options = {}) {
  if (held) return;
  if (!ensureGraph()) return;
  const wantAmbient = options.ambient !== false && !inspectorMode;
  if (audioState.started) {
    if (wantAmbient) {
      setAmbientAudible(true);
      startAmbientBed();
    }
    resumeIfAllowed();
    audioState.rainOn = audioState.started && !audioState.muted && !held && ambientAudible && ambientVoices.length > 0;
    notify();
    return;
  }
  audioState.started = true;
  audioState.muted = false;
  master.gain.value = 1;
  if (wantAmbient) {
    setAmbientAudible(true);
    startAmbientBed();
  } else {
    setAmbientAudible(false);
  }
  audioState.rainOn = ambientAudible && ambientVoices.length > 0;
  resumeIfAllowed();
  notify();
}

export function setAudioSpeed(speed) {
  audioSpeed = speed === 2 ? 2 : 1;
  for (const voice of ambientVoices) {
    if (voice.playbackRate) voice.playbackRate.value = audioSpeed;
  }
  if (dripTimer) scheduleDrip();
}

export function setIndoors(on) {
  indoors = on;
  if (rainGain) rainGain.gain.value = indoors ? 0.045 : 0.22;
}

export function setMuted(muted) {
  audioState.muted = muted;
  if (master) master.gain.value = muted ? 0 : 1;
  audioState.rainOn = audioState.started && !muted && !held && ambientAudible && ambientVoices.length > 0;
  notify();
}

export function holdAudio(on) {
  held = on;
  if (!ctx) {
    audioState.rainOn = false;
    notify();
    return;
  }
  if (held) {
    if (ctx.state === "running") ctx.suspend();
    audioState.rainOn = false;
  } else if (audioState.started && !audioState.muted) {
    if (ctx.state === "suspended") ctx.resume();
    audioState.rainOn = ambientAudible && ambientVoices.length > 0;
  }
  notify();
}

function noteEffect(name) {
  audioState.lastEffect = name;
  effectLog.push(name);
  notify();
}

function tone(freq, dur, type, gainValue, slideTo) {
  const length = dur / audioSpeed;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + length);
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + length);
  osc.connect(gain);
  gain.connect(effectGain || master);
  osc.start();
  osc.stop(ctx.currentTime + length + 0.02);
  effectVoices.push(osc);
  osc.onended = () => {
    const index = effectVoices.indexOf(osc);
    if (index >= 0) effectVoices.splice(index, 1);
  };
}

function noiseHit(dur, freq, gainValue) {
  const length = dur / audioSpeed;
  const buffer = makeNoiseBuffer(length, "pink");
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = 1;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = 0.8;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + length);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(effectGain || master);
  src.start();
  effectVoices.push(src);
  src.onended = () => {
    const index = effectVoices.indexOf(src);
    if (index >= 0) effectVoices.splice(index, 1);
  };
}

export function stopPlayback() {
  stopVoices(effectVoices);
  stopAmbientBed();
  exclusiveSound = "";
  setAmbientAudible(false);
  notify();
}

export function playExclusiveAmbient(indoorsOn) {
  inspectorMode = true;
  startAudio({ ambient: false });
  if (!ctx || audioState.muted || held) return;
  stopVoices(effectVoices);
  stopAmbientBed();
  setIndoors(Boolean(indoorsOn));
  setAmbientAudible(true);
  startAmbientBed();
  resumeIfAllowed();
  exclusiveSound = indoorsOn ? "ambient-inside" : "ambient-outside";
  notify();
}

export function playExclusiveEffect(name) {
  inspectorMode = true;
  startAudio({ ambient: false });
  if (!ctx || audioState.muted || held) return;
  stopVoices(effectVoices);
  stopAmbientBed();
  setAmbientAudible(false);
  resumeIfAllowed();
  exclusiveSound = name;
  playEffect(name);
}

export function toggleMute() {
  if (held) return audioState.muted;
  if (!audioState.started) {
    startAudio();
    setMuted(false);
    return audioState.muted;
  }
  setMuted(!audioState.muted);
  return audioState.muted;
}

export function playEffect(name) {
  if (!ctx || audioState.muted || held) return;
  noteEffect(name);
  if (name === "footstep") {
    noiseHit(0.05, 1900, 0.48);
    noiseHit(0.11, 480, 0.34);
    tone(170, 0.12, "triangle", 0.26, 72);
    tone(88, 0.14, "sine", 0.2, 46);
    return;
  }
  if (name === "pickup") {
    tone(520, 0.08, "triangle", 0.06, 780);
    noiseHit(0.06, 900, 0.05);
    return;
  }
  if (name === "hatch") {
    tone(140, 0.18, "sawtooth", 0.05, 70);
    noiseHit(0.28, 240, 0.12);
    tone(320, 0.12, "square", 0.03, 180);
    return;
  }
  if (name === "door") {
    tone(180, 0.16, "triangle", 0.05, 90);
    noiseHit(0.18, 320, 0.08);
    return;
  }
  if (name === "alarm") {
    tone(880, 0.12, "sine", 0.06);
    tone(1320, 0.16, "triangle", 0.035);
    tone(1760, 0.1, "sine", 0.02);
    return;
  }
  if (name === "elevator") {
    tone(1046, 0.5, "sine", 0.06);
    tone(784, 0.7, "sine", 0.04);
    return;
  }
  if (name === "chime") {
    tone(660, 0.14, "sine", 0.05);
    tone(990, 0.22, "sine", 0.035);
    return;
  }
  if (name === "motor") {
    tone(90, 1.6, "sine", 0.08, 180);
    tone(240, 1.4, "triangle", 0.02, 420);
    noiseHit(1.2, 300, 0.06);
    return;
  }
  if (name === "use") {
    tone(260, 0.09, "square", 0.035, 160);
    noiseHit(0.07, 500, 0.05);
    return;
  }
  if (name === "look") {
    tone(640, 0.06, "sine", 0.03);
    return;
  }
  if (name === "talk") {
    tone(300, 0.07, "triangle", 0.035, 420);
    return;
  }
  tone(420, 0.05, "square", 0.025);
}

export function playClick() {
  playEffect("click");
}

export function debugAudio() {
  return {
    ...audioState,
    contextState: ctx ? ctx.state : "none",
    voicePlaying: false,
    held,
    ambientAudible,
    exclusiveSound,
    audioSpeed,
    ambientVoices: ambientVoices.length,
    effectVoices: effectVoices.length,
    dripVoices: dripVoices.length,
    inspectorMode,
    effects: effectLog.slice(),
  };
}
