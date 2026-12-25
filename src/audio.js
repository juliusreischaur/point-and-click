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
let rainGain = null;
let buzzGain = null;
let indoors = false;
let dripTimer = 0;
let held = false;
const effectLog = [];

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
  if (!ctx || audioState.muted || held) {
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
  if (held) return;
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
  audioState.muted = false;
  master.gain.value = 1;
  audioState.rainOn = true;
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
  audioState.rainOn = audioState.started && !muted && !held;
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
    audioState.rainOn = true;
  }
  notify();
}

function noteEffect(name) {
  audioState.lastEffect = name;
  effectLog.push(name);
  notify();
}

function tone(freq, dur, type, gainValue, slideTo) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start();
  osc.stop(ctx.currentTime + dur + 0.02);
}

function noiseHit(dur, freq, gainValue) {
  const buffer = makeNoiseBuffer(dur, "pink");
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = 0.8;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start();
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
    noiseHit(0.08, 180, 0.16);
    tone(90, 0.07, "sine", 0.05);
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
    effects: effectLog.slice(),
  };
}
