import { BG_INK, INK, box, clamp01, curve, ease, fillInk, flat, grain, lerp, line, noodle, oval, poly, rect, seeded, shadow, shape, softShade, weather, woodGrain, withInk } from "./art.js?v=live-check";
import { drawFox } from "./fox.js?v=smoker-fingers-down";

const W = 960, H = 540;
const FONT = "Trebuchet MS, sans-serif";

export const RECEPTION_START_X = 700;
export const CORRIDOR_START_X = 180;
export const CORRIDOR_OFFICE_X = 760;
export const LOT_EXIT_X = 760;

// Left of the parked car. The rear bumper sits near x 100, so she and the cigarette stay left of that.
export const SMOKER_X = 36;
export const SMOKER_Y = 392;
export const SMOKE_APPROACH = 176;

export const LOT_FOLK = [
  { id: "labor", name: "Laborantin", x: 2, y: 196, w: 78, h: 204, approach: SMOKE_APPROACH },
];

export const RECEPTION_SPOTS = [
  { id: "empfang", name: "Empfang", x: 330, y: 118, w: 280, h: 230, approach: 470 },
  { id: "flur", name: "Flur", x: 168, y: 118, w: 128, h: 200, approach: 250 },
  { id: "ausgang", name: "Ausgang", x: 748, y: 118, w: 168, h: 200, approach: 800 },
];

export const CORRIDOR_SPOTS = [
  { id: "empfang", name: "Empfang", x: 40, y: 130, w: 110, h: 200, approach: 120 },
  { id: "buero", name: "Hausmeisterbüro", x: 700, y: 118, w: 130, h: 210, approach: CORRIDOR_OFFICE_X },
];

function text(ctx, str, x, y, size, color, align = "left") {
  ctx.save();
  ctx.font = `bold ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
  ctx.restore();
}

function prop(fn) {
  withInk(INK, 0.72, fn);
}

function bg(fn) {
  withInk(BG_INK, 0.38, fn);
}

let filmLayer = null;
function film(ctx) {
  if (!filmLayer) {
    filmLayer = document.createElement("canvas");
    filmLayer.width = W * 2;
    filmLayer.height = H * 2;
    const g = filmLayer.getContext("2d");
    g.scale(2, 2);
    const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62);
    v.addColorStop(0, "rgba(40, 30, 20, 0)");
    v.addColorStop(1, "rgba(40, 30, 20, 0.16)");
    g.fillStyle = v;
    g.fillRect(0, 0, W, H);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 0.045;
    g.fillStyle = grain(g);
    g.fillRect(0, 0, W * 2, H * 2);
  }
  ctx.drawImage(filmLayer, 0, 0, W, H);
}

function fox(ctx, state, x, y, extra = {}) {
  drawFox(ctx, {
    t: state.t,
    scene: "lot",
    dressed: true,
    coffeeDrunk: Boolean(state.coffeeDrunk),
    playerX: x,
    playerY: y,
    facing: 1,
    walking: false,
    talking: false,
    ...extra,
  }, null, () => {});
}

const MOUSE = "#c4b6aa";
const MOUSE_DARK = "#a8988c";
const MOUSE_CREAM = "#efe4d6";
const COAT = "#e7eef2";
const COAT_DARK = "#c5d0d8";
const PANTS = "#4a5564";
const PANTS_DARK = "#3b4552";
// 60 frames is one second. Timing follows the approved playback: chill, raise, drag, lower, wait, puff.
const SMOKER_HOLD = {
  chill: 132,
  raise: 28,
  drag: 108,
  lower: 26,
  wait: 34,
  puff: 132,
  finish: 54,
  rest: 168,
  pocket: 32,
  // Relight beats, quicker than the last pass: seat the cig, lower the arm, draw, light, put away.
  fetch: 54,
  lips: 36,
  drop: 42,
  draw: 42,
  light: 80,
  stow: 50,
  phoneback: 32,
};
// The smoker lingers longer between drags than Fox. The drag itself stays on SMOKER_HOLD.drag.
const SMOKER_GAP = { chill: 280, wait: 110 };
const WAIST = [-2, -72];
const FLING_HAND = [54, -92];

function mix(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

const HANDOFF = {
  offer: 120,
  take: 96,
  mouth: 84,
  lean: 72,
  light: 150,
};

function foxNearSmoker(state) {
  return Math.abs(state.playerX - SMOKE_APPROACH) <= 42;
}

export function foxSmokeView(state) {
  const smoke = state.smoke;
  if (!smoke || state.scene !== "lot") return null;
  const phase = smoke.phase;
  const u = smoke.t;
  let cig = "none";
  let hand = null;
  let drag = smoke.drag || 0;
  let lean = 0;
  let puff = smoke.puff || 0;
  if (phase === "take") {
    const k = ease(Math.min(1, u / 70));
    hand = mix([22, -78], [74, -114], k);
    cig = u > 48 ? "hand" : "none";
  } else if (phase === "mouth") {
    const k = ease(Math.min(1, u / 56));
    hand = mix([74, -114], [30, -138], k);
    cig = k > 0.78 ? "mouth" : "hand";
  } else if (phase === "lean" || phase === "light") {
    cig = "mouth";
    lean = phase === "lean" ? ease(Math.min(1, u / 36)) : 1;
    hand = [20, -78];
  } else if (phase === "smoking") {
    cig = smoke.cig || "hand";
    hand = smoke.hand || [22, -68];
    puff = smoke.puff || 0;
  } else if (phase === "toss") {
    hand = foxTossHand(u);
    cig = u < 34 ? "hand" : "none";
  }
  return { cig, hand, drag, lean, puff, lit: cig !== "none" && phase !== "mouth" && !(phase === "take") };
}

export function beginCigaretteHandoff(state) {
  state.smoke = {
    phase: "offer",
    t: 0,
    drags: 0,
    drag: 0,
    dragT: 0,
    puff: 0,
    wait: 200,
    lean: 0,
    butt: state.smoke?.butt || null,
    fly: null,
  };
}

export function updateLotSmoke(state, frames) {
  const smoke = state.smoke;
  if (!smoke) return;
  if (state.scene !== "lot" || state.commute || state.doorAnim) return;

  if (smoke.phase === "offer" || smoke.phase === "take" || smoke.phase === "mouth" || smoke.phase === "lean" || smoke.phase === "light") {
    if (!foxNearSmoker(state)) {
      smoke.lean = 0;
      return;
    }
    smoke.t += frames;
    const view = foxSmokeView(state);
    smoke.lean = view?.lean || 0;
    if (smoke.t >= HANDOFF[smoke.phase]) {
      const order = ["offer", "take", "mouth", "lean", "light", "smoking"];
      smoke.phase = order[order.indexOf(smoke.phase) + 1];
      smoke.t = 0;
      if (smoke.phase === "smoking") {
        beginFoxSmoking(smoke);
        // The cigarette he just handed over is gone. He lights another only after chilling.
        if (state.smoker) {
          state.smoker.phase = "rest";
          state.smoker.t = 0;
          state.smoker.drags = 0;
          state.smoker.glow = 0;
          state.smoker.puff = 0;
          state.smoker.puffRise = 0;
        }
      }
    }
    return;
  }

  if (smoke.phase === "smoking") {
    smoke.lean = 0;
    advanceFoxBeat(state, frames);
    return;
  }

  if (smoke.phase === "toss") {
    smoke.t += frames;
    smoke.hand = foxTossHand(smoke.t);
    smoke.cig = smoke.t < 34 ? "hand" : "none";
    if (!smoke.fly && smoke.t >= 34) releaseFoxCigarette(state);
    if (smoke.fly) {
      smoke.fly.x += smoke.fly.vx * frames;
      smoke.fly.y += smoke.fly.vy * frames;
      smoke.fly.vy += 0.22 * frames;
      smoke.fly.rot += 0.16 * frames;
      if (smoke.fly.y >= smoke.fly.ground) {
        smoke.butt = { x: smoke.fly.x, y: smoke.fly.ground };
        smoke.fly = null;
      }
    }
    if (!smoke.fly && smoke.t >= 52) {
      // That cigarette is finished. He does not pull or light another one himself.
      smoke.phase = "done";
      smoke.beat = "done";
      smoke.t = 0;
      smoke.drags = 0;
      smoke.cig = "none";
      smoke.drag = 0;
      smoke.glow = 0;
      smoke.puff = 0;
      smoke.puffRise = 0;
      smoke.flame = 0;
      smoke.lit = 0;
      smoke.lean = 0;
      smoke.hand = null;
    }
  }
}

function puffAmount(t, hold) {
  const appear = clamp01(t / 16);
  const fade = 1 - clamp01((t - (hold - 40)) / 40);
  return appear * fade;
}

function puffRise(t, hold) {
  return clamp01(t / hold);
}

function freshSmoker() {
  return { phase: "chill", t: 0, drags: 0, glow: 0, puff: 0, puffRise: 0, fly: null, butt: null };
}

const FOX_WAIST = [22, -68];
const FOX_MOUTH = [34, -128];

function foxSmokePose(smoke) {
  const beat = smoke.beat || "chill";
  const u = smoke.t || 0;
  let cig = "hand";
  let hand = FOX_WAIST;
  if (beat === "raise") {
    const k = ease(Math.min(1, u / SMOKER_HOLD.raise));
    hand = mix(FOX_WAIST, FOX_MOUTH, k);
    cig = k > 0.82 ? "mouth" : "hand";
  } else if (beat === "drag") {
    cig = "mouth";
    hand = FOX_MOUTH;
  } else if (beat === "lower") {
    const k = ease(Math.min(1, u / SMOKER_HOLD.lower));
    if (k < 0.38) {
      cig = "mouth";
      hand = FOX_MOUTH;
    } else {
      cig = "hand";
      hand = mix(FOX_MOUTH, FOX_WAIST, (k - 0.38) / 0.62);
    }
  } else if (beat === "rest" || beat === "fling" || beat === "done") {
    cig = "none";
    hand = FOX_WAIST;
  }
  smoke.cig = cig;
  smoke.hand = hand;
  smoke.drag = cig === "mouth" ? 1 : 0;
}

function beginFoxSmoking(smoke) {
  smoke.phase = "smoking";
  smoke.beat = "chill";
  smoke.t = 0;
  smoke.drags = 0;
  smoke.drag = 0;
  smoke.glow = 0;
  smoke.puff = 0;
  smoke.puffRise = 0;
  smoke.lean = 0;
  smoke.lit = 1;
  smoke.flame = 0;
  foxSmokePose(smoke);
}

function advanceFoxBeat(state, frames) {
  const smoke = state.smoke;
  if (smoke.beat === "done") return;
  smoke.t += frames;
  smoke.glow = smoke.beat === "drag" ? 1 : 0;
  smoke.flame = smoke.beat === "light" && smoke.t >= 28 && smoke.t < 70 ? 1 : 0;
  smoke.lit = smoke.beat === "rest" || (smoke.beat === "light" && smoke.t < 62) ? 0 : 1;
  if (smoke.beat === "puff") {
    smoke.puff = puffAmount(smoke.t, SMOKER_HOLD.puff);
    smoke.puffRise = puffRise(smoke.t, SMOKER_HOLD.puff);
  } else {
    smoke.puff = 0;
    smoke.puffRise = 0;
  }
  foxSmokePose(smoke);
  const hold = SMOKER_HOLD[smoke.beat];
  if (!hold || smoke.t < hold) return;
  smoke.t = 0;
  if (smoke.beat === "chill") smoke.beat = "raise";
  else if (smoke.beat === "raise") smoke.beat = "drag";
  else if (smoke.beat === "drag") {
    smoke.drags += 1;
    smoke.glow = 0;
    smoke.beat = "lower";
  } else if (smoke.beat === "lower") smoke.beat = "wait";
  else if (smoke.beat === "wait") smoke.beat = "puff";
  else if (smoke.beat === "puff") smoke.beat = smoke.drags >= 4 ? "finish" : "chill";
  else if (smoke.beat === "finish") startFoxToss(state);
  if (smoke.phase === "smoking") foxSmokePose(smoke);
}

function handoffBusy(state) {
  const phase = state.smoke?.phase;
  return phase === "offer" || phase === "take" || phase === "mouth" || phase === "lean" || phase === "light";
}

export function foxReceivingCigarette(state) {
  return Boolean(state && state.scene === "lot" && handoffBusy(state));
}

function startSmokerFling(smoker) {
  const dir = Math.random() * Math.PI * 2;
  const speed = 2.6 + Math.random() * 3.1;
  smoker.phase = "fling";
  smoker.t = 0;
  smoker.glow = 0;
  smoker.puff = 0;
  smoker.fly = {
    x: SMOKER_X + 30,
    y: SMOKER_Y - 72,
    vx: Math.cos(dir) * speed,
    vy: -2.4 - Math.random() * 3.2,
    rot: dir,
    ground: 456 + Math.random() * 40,
  };
}

export function updateLotSmoker(state, frames) {
  if (state.scene !== "lot") {
    state.smoker = null;
    return;
  }
  if (!state.smoker) state.smoker = freshSmoker();
  if (state.commute || state.doorAnim) return;
  const smoker = state.smoker;
  if (smoker.phase === "fling" && smoker.fly) {
    smoker.t += frames;
    smoker.fly.x += smoker.fly.vx * frames;
    smoker.fly.y += smoker.fly.vy * frames;
    smoker.fly.vy += 0.28 * frames;
    smoker.fly.rot += 0.18 * frames;
    if (smoker.fly.y >= smoker.fly.ground) {
      smoker.butt = { x: smoker.fly.x, y: smoker.fly.ground, rot: smoker.fly.rot };
      smoker.fly = null;
      smoker.phase = "rest";
      smoker.t = 0;
      smoker.drags = 0;
    }
    return;
  }
  // Keep the cigarette where it is while he offers one, lights Fox, or talks.
  if (handoffBusy(state) || lotTalkOpen(state)) return;

  smoker.t += frames;
  smoker.glow = smoker.phase === "drag" ? 1 : 0;
  if (smoker.phase === "puff") {
    smoker.puff = puffAmount(smoker.t, SMOKER_HOLD.puff);
    smoker.puffRise = puffRise(smoker.t, SMOKER_HOLD.puff);
  } else {
    smoker.puff = 0;
    smoker.puffRise = 0;
  }

  const hold = SMOKER_GAP[smoker.phase] || SMOKER_HOLD[smoker.phase];
  if (!hold || smoker.t < hold) return;
  smoker.t = 0;
  if (smoker.phase === "chill") smoker.phase = "raise";
  else if (smoker.phase === "raise") smoker.phase = "drag";
  else if (smoker.phase === "drag") {
    smoker.drags += 1;
    smoker.glow = 0;
    smoker.phase = "lower";
  } else if (smoker.phase === "lower") smoker.phase = "wait";
  else if (smoker.phase === "wait") smoker.phase = "puff";
  else if (smoker.phase === "puff") smoker.phase = smoker.drags >= 4 ? "finish" : "chill";
  else if (smoker.phase === "finish") startSmokerFling(smoker);
  else if (smoker.phase === "rest") smoker.phase = "fetch";
  else if (smoker.phase === "fetch") smoker.phase = "lips";
  else if (smoker.phase === "lips") smoker.phase = "drop";
  else if (smoker.phase === "drop") smoker.phase = "draw";
  else if (smoker.phase === "draw") smoker.phase = "light";
  else if (smoker.phase === "light") smoker.phase = "stow";
  else if (smoker.phase === "stow") {
    smoker.phase = "chill";
    smoker.drags = 0;
  }
}

function foxTossHand(u) {
  const waist = [22, -68];
  // Back swing carries the hand behind the hip. The forward swing releases at waist height.
  const back = [-36, -78];
  const release = [50, -74];
  const follow = [56, -66];
  if (u < 22) return mix(waist, back, ease(Math.min(1, u / 22)));
  if (u < 34) return mix(back, release, ease(Math.min(1, (u - 22) / 12)));
  return mix(release, follow, ease(Math.min(1, (u - 34) / 16)));
}

function startFoxToss(state) {
  const smoke = state.smoke;
  const spots = [
    [210, 448],
    [340, 470],
    [520, 456],
    [610, 482],
    [700, 450],
    [430, 500],
    [780, 468],
  ];
  smoke.phase = "toss";
  smoke.t = 0;
  smoke.drag = 0;
  smoke.puff = 0;
  smoke.cig = "hand";
  smoke.hand = foxTossHand(0);
  smoke.fly = null;
  smoke.tossTarget = spots[Math.floor(Math.random() * spots.length)];
}

function releaseFoxCigarette(state) {
  const smoke = state.smoke;
  const facing = state.facing || 1;
  const dir = facing < 0 ? -1 : 1;
  const picked = smoke.tossTarget || [state.playerX + dir * 120, 470];
  // Keep the toss in front of him. A spot behind his back sends the cigarette the wrong way.
  const ahead = (picked[0] - state.playerX) * dir > 36 ? picked[0] : state.playerX + dir * 120;
  const hand = foxTossHand(34);
  const fromX = state.playerX + facing * hand[0];
  const fromY = state.playerY + hand[1];
  smoke.cig = "none";
  smoke.fly = {
    x: fromX,
    y: fromY,
    vx: (ahead - fromX) / 52,
    vy: -2.6,
    rot: facing > 0 ? 0.2 : Math.PI - 0.2,
    ground: picked[1],
  };
}

function lotTalkOpen(state) {
  if (!state || state.scene !== "lot") return false;
  if (Math.abs((state.playerX ?? 999) - SMOKE_APPROACH) > 52) return false;
  if (state.talking || state.speaker === "labor" || state.speaker === "nix") return true;
  if (typeof document === "undefined") return false;
  const choices = document.getElementById("choices");
  const speech = document.getElementById("speech-bubble");
  return Boolean((choices && !choices.hidden) || (speech && !speech.hidden));
}

function smokerHeadTilt(look) {
  // Chill and the exhale bow the head toward the phone. Every other beat looks straight ahead.
  return look * 0.92;
}

const SMOKER_EYES = [
  { x: 5, y: -5.6, rx: 5.2, ry: 5.8, px: 1.9, py: 2.1, ahead: [6.3, -4.6] },
  { x: 17.2, y: -6.6, rx: 4.7, ry: 5.3, px: 1.8, py: 2, ahead: [18.2, -5.6] },
];

function smokerPupils(headTilt, look, phoneHand) {
  // Straight ahead keeps the old idle pupils. Looking at the phone aims both eyes at the screen.
  if (!(look > 0.4)) return SMOKER_EYES.map((eye) => eye.ahead);
  const phone = phoneHand || [30, -90];
  const dx = phone[0] - 6;
  const dy = phone[1] - -152;
  const c = Math.cos(headTilt);
  const s = Math.sin(headTilt);
  // Phone position in head space, so the pupils follow the screen after the head bows.
  const lx = dx * c + dy * s;
  const ly = -dx * s + dy * c;
  return SMOKER_EYES.map((eye) => {
    let vx = lx - eye.x;
    let vy = ly - eye.y;
    const len = Math.hypot(vx, vy) || 1;
    vx /= len;
    vy /= len;
    const maxX = eye.rx - eye.px - 0.45;
    const maxY = eye.ry - eye.py - 0.4;
    let ox = vx * maxX;
    let oy = vy * maxY;
    const n = (ox / maxX) ** 2 + (oy / maxY) ** 2;
    if (n > 1) {
      const k = 1 / Math.sqrt(n);
      ox *= k;
      oy *= k;
    }
    return [eye.x + ox, eye.y + oy];
  });
}

function smokerMouthFilter(tilt) {
  const lx = 36.6;
  const ly = 13.8;
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  return [6 + lx * c - ly * s, -152 + lx * s + ly * c];
}

function foxCigaretteTip(state) {
  const smoke = state?.smoke;
  const lean = smoke?.lean || 0;
  const facing = state.facing || 1;
  const bob = state.walking ? 0 : Math.sin((state.t || 0) / 36) * 0.8;
  const px = (state.playerX || 0) - lean * 26;
  const py = (state.playerY || SMOKER_Y) + bob;
  const body = (state.coffeeDrunk ? -0.02 : 0.15) + lean * 0.22;
  const headTilt = (state.headTilt || 0) + (state.coffeeDrunk ? -0.06 : 0.12) + lean * 0.06 + lean * 0.08;
  const headY = state.coffeeDrunk ? -152 : -146;
  // Far lit end, past the filter seated in the lips.
  const cigA = headTilt + 0.38;
  const tipX = 30.5 + Math.cos(0.38) * 29;
  const tipY = 14.4 + Math.sin(0.38) * 29;
  const hc = Math.cos(headTilt);
  const hs = Math.sin(headTilt);
  let x = 8 + tipX * hc - tipY * hs;
  let y = headY + tipX * hs + tipY * hc;
  const bc = Math.cos(body);
  const bs = Math.sin(body);
  const y1 = y + 72;
  const xr = x * bc - y1 * bs;
  const yr = x * bs + y1 * bc;
  x = xr;
  y = yr - 70;
  return { x: px + facing * x, y: py + y };
}

function smokeBeat(t, state) {
  const smoke = state?.smoke;
  const phase = smoke?.phase;
  // Left hand holds the phone out in front of the chest, screen toward his face.
  const phone = [30, -90];
  const rest = [18, -96];
  const pocket = [8, -82];
  const offer = [58, -118];
  let dragHand = rest;
  let phoneHand = phone;
  let pack = 0;
  let packOut = 0;
  let stick = 0;
  let lighter = 0;
  let flame = 0;
  let drag = 0;
  let puff = 0;
  let look = 1;
  let offerPack = 0;
  let cigOut = 0;
  let tiltBack = 0;
  let hold = 0;
  let lighterAt = null;

  const watchingFox = lotTalkOpen(state);

  if (phase === "offer" || phase === "take") {
    look = 0;
    const taken = phase === "take" && (smoke.t || 0) > 48;
    const pull = phase === "offer" ? ease(Math.min(1, (smoke.t || 0) / 50)) : 1;
    phoneHand = mix(phone, [8, -108], pull * 0.25);
    dragHand = mix(pocket, offer, pull);
    pack = 1;
    packOut = pull;
    stick = taken ? 0 : pull;
    offerPack = pull;
  } else if (phase === "mouth" || phase === "lean") {
    look = 0;
    const away = phase === "mouth" ? ease(Math.min(1, (smoke.t || 0) / 40)) : 1;
    dragHand = mix(offer, pocket, away);
    pack = 1 - away;
    packOut = 1 - away;
    phoneHand = mix(phone, [8, -108], 0.25);
  } else if (phase === "light") {
    look = 0;
    const up = ease(Math.min(1, (smoke.t || 0) / 28));
    const down = ease(Math.max(0, ((smoke.t || 0) - 104) / 22));
    const tip = foxCigaretteTip(state);
    const bob = Math.sin((state.t || 0) / 36) * 0.8;
    // Flame sits on the far lit end. The lighter body hangs just below that tip.
    lighterAt = [(tip.x - SMOKER_X) / 1.06 + 3.2, (tip.y - SMOKER_Y - bob) / 1.06 + 19.2 - 5.5];
    dragHand = mix(pocket, [lighterAt[0] - 1, lighterAt[1] + 8], up * (1 - down));
    lighter = up * (1 - down);
    flame = (smoke.t || 0) >= 40 && (smoke.t || 0) < 112 ? 1 : 0;
    phoneHand = mix(phone, [8, -108], 0.25);
  } else {
    // Chill and phone time keep the cigarette at the waist in the right hand. A drag brings it to the lips.
    const smoker = state?.smoker;
    const beatPhase = smoker?.phase || "chill";
    const beatT = smoker?.t || 0;
    let mouthCig = 0;
    let handCig = beatPhase === "fling" || beatPhase === "rest" ? 0 : 1;
    let phoneAway = 0;
    let lit = 1;
    // Look into the phone only while chilling and while exhaling. Idle holds and drags stay straight ahead.
    look = !watchingFox && (beatPhase === "chill" || beatPhase === "puff") ? 1 : 0;
    tiltBack = 0;
    const tilt = smokerHeadTilt(look);
    const lips = smokerMouthFilter(tilt);
    const holdAt = [lips[0] + 6, lips[1] + 5];
    const pocketAt = [-6, -90];
    const lighterReady = [14, -86];
    if (beatPhase === "fetch") {
      // Pull a new cigarette and bring it up to the lips. The lighter stays away.
      const k = ease(Math.min(1, beatT / SMOKER_HOLD.fetch));
      lit = 0;
      lighter = 0;
      if (k < 0.28) {
        dragHand = mix(WAIST, pocketAt, k / 0.28);
        handCig = 0;
      } else if (k < 0.78) {
        dragHand = mix(pocketAt, holdAt, (k - 0.28) / 0.5);
        handCig = 1;
        mouthCig = 0;
      } else {
        dragHand = holdAt;
        handCig = 0;
        mouthCig = 1;
      }
    } else if (beatPhase === "lips") {
      // Cigarette stays between the lips. The hand is still up, and the lighter is not out yet.
      mouthCig = 1;
      handCig = 0;
      dragHand = holdAt;
      lit = 0;
    } else if (beatPhase === "drop") {
      // Lower the cigarette arm again before reaching for the lighter.
      const k = ease(Math.min(1, beatT / SMOKER_HOLD.drop));
      mouthCig = 1;
      handCig = 0;
      dragHand = mix(holdAt, WAIST, k);
      lit = 0;
    } else if (beatPhase === "draw") {
      // Pull the lighter out. The cigarette stays unlit between the lips.
      const k = ease(Math.min(1, beatT / SMOKER_HOLD.draw));
      mouthCig = 1;
      handCig = 0;
      lit = 0;
      if (k < 0.45) {
        dragHand = mix(WAIST, pocketAt, k / 0.45);
        lighter = 0;
      } else {
        const out = (k - 0.45) / 0.55;
        dragHand = mix(pocketAt, lighterReady, out);
        lighter = out;
        lighterAt = [dragHand[0] + 2, dragHand[1] - 8];
      }
    } else if (beatPhase === "light") {
      // Raise the lighter to the cigarette and light it. The phone stays out, and the lighter stays up.
      const up = ease(Math.min(1, beatT / 28));
      mouthCig = 1;
      handCig = 0;
      dragHand = mix(lighterReady, holdAt, up);
      lighter = 1;
      flame = beatT >= 30 && beatT < 60 ? 1 : 0;
      lighterAt = [holdAt[0] + 10, holdAt[1] + 8];
      if (up < 1) lighterAt = [dragHand[0] + 4, dragHand[1] - 6];
      lit = beatT >= 54 ? 1 : 0;
    } else if (beatPhase === "stow") {
      // Put the lighter away, then take the lit cigarette back into the hand.
      const k = ease(Math.min(1, beatT / SMOKER_HOLD.stow));
      lit = 1;
      if (k < 0.42) {
        mouthCig = 1;
        handCig = 0;
        dragHand = mix(holdAt, pocketAt, k / 0.42);
        lighter = 1 - k / 0.42;
        lighterAt = [dragHand[0] + 2, dragHand[1] - 8];
      } else if (k < 0.7) {
        mouthCig = 1;
        handCig = 0;
        dragHand = mix(pocketAt, WAIST, (k - 0.42) / 0.28);
        lighter = 0;
      } else {
        const take = (k - 0.7) / 0.3;
        mouthCig = take < 0.35 ? 1 : 0;
        handCig = mouthCig ? 0 : 1;
        dragHand = mouthCig ? mix(WAIST, holdAt, take / 0.35) : mix(holdAt, WAIST, (take - 0.35) / 0.65);
        lighter = 0;
      }
    } else if (beatPhase === "raise") {
      const k = ease(Math.min(1, beatT / SMOKER_HOLD.raise));
      drag = k;
      dragHand = mix(WAIST, holdAt, k);
      if (k > 0.82) {
        mouthCig = 1;
        handCig = 0;
        dragHand = holdAt;
      }
    } else if (beatPhase === "drag") {
      // Cigarette stays between the lips. The right hand stays at the mouth for the drag.
      drag = 1;
      mouthCig = 1;
      handCig = 0;
      hold = 1;
      dragHand = holdAt;
    } else if (beatPhase === "lower") {
      const k = ease(Math.min(1, beatT / SMOKER_HOLD.lower));
      drag = 1 - k;
      if (k < 0.38) {
        mouthCig = 1;
        handCig = 0;
        dragHand = holdAt;
      } else {
        mouthCig = 0;
        handCig = 1;
        dragHand = mix(holdAt, WAIST, (k - 0.38) / 0.62);
      }
    } else if (beatPhase === "fling") {
      const k = ease(Math.min(1, beatT / 16));
      dragHand = mix(WAIST, FLING_HAND, k);
      handCig = 0;
    } else {
      dragHand = WAIST;
      cigOut = handCig;
    }
    puff = smoker?.puff || 0;
    phoneHand = phone;
    return {
      dragHand, phoneHand, pack, packOut, stick, lighter, flame, drag, puff, puffRise: smoker?.puffRise || 0, look, offerPack,
      cigOut: handCig, mouthCig, handCig, glow: smoker?.glow || 0, tiltBack, hold, headTilt: tilt,
      lighterAt, lit, phoneAway,
    };
  }

  if (watchingFox) look = 0;
  const headTilt = smokerHeadTilt(phase ? 0 : look);
  return { dragHand, phoneHand, pack, packOut, stick, lighter, flame, drag, puff, puffRise: 0, look, offerPack, cigOut, mouthCig: cigOut < 0.28 ? 1 : 0, handCig: cigOut > 0.2 ? 1 : 0, glow: 0, tiltBack, hold, headTilt, lighterAt, lit: 1, phoneAway: 0 };
}

function mouseHand(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3.2, -3.2);
  ctx.quadraticCurveTo(6.2, -5.4, 8.4, -0.2);
  ctx.lineTo(11.4, 0.8);
  ctx.lineTo(7.6, 2.1);
  ctx.lineTo(9.6, 5.2);
  ctx.lineTo(4.4, 4.2);
  ctx.quadraticCurveTo(-2.2, 5.2, -3.4, 2.8);
  ctx.closePath();
  fillInk(ctx, MOUSE_DARK, 1.8);
  ctx.restore();
}

function mouseArm(ctx, sx, sy, hx, hy, back) {
  const bend = back ? -6 : 7;
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2 + 1;
  mouseLimb(ctx, [sx, sy], [cx, cy], [hx, hy], back);
  mouseHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
}

function mouseLimb(ctx, shoulder, elbow, hand, back) {
  noodle(ctx, shoulder, elbow, hand, back ? MOUSE_DARK : MOUSE, 4.1, 2.1);
  const sleeve = [
    shoulder[0] + (elbow[0] - shoulder[0]) * 0.72,
    shoulder[1] + (elbow[1] - shoulder[1]) * 0.72,
  ];
  noodle(ctx, shoulder, sleeve, elbow, back ? COAT_DARK : COAT, 7.1, 2.1);
  oval(ctx, elbow[0], elbow[1], 3.4, 3.2, back ? COAT_DARK : COAT, 1.4);
}

function mouseBoot(ctx, footX, back) {
  ctx.save();
  ctx.translate(footX, -3);
  const boot = () => {
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(5, -11);
    ctx.lineTo(6, -4);
    ctx.quadraticCurveTo(16, -3, 18, 2);
    ctx.lineTo(18, 6);
    ctx.lineTo(-7, 6);
    ctx.closePath();
  };
  flat(ctx, boot, back ? "#161618" : "#1f1f22", 2.2, () => {
    ctx.fillStyle = "#3a3a3e";
    ctx.fillRect(-8, 3.2, 28, 4);
    line(ctx, [[-8, 3.2], [20, 3.2]], "#55555a", 1);
    curve(ctx, [11, -2.5], [9.5, 0.5], [11, 3], "#4a4a50", 1.2);
    for (const y of [-8.5, -6, -3.5]) line(ctx, [[1.5, y], [5.5, y + 0.6]], "#6a6a70", 1.1);
    line(ctx, [[-4, -8], [-3, -1]], "rgba(255,255,255,0.12)", 1.6);
  });
  ctx.restore();
}

function mouseLeg(ctx, hipX, footX, back) {
  const kx = (hipX + footX) / 2 + 3;
  noodle(ctx, [hipX, -72], [kx, -38], [footX, -10], back ? PANTS_DARK : PANTS, 7.4, 2.2);
  if (!back) {
    oval(ctx, kx, -40, 3.2, 4.2, PANTS_DARK, 0);
    line(ctx, [[footX - 3.8, -16], [footX + 3.8, -16]], "#2d3644", 1.3);
  }
  mouseBoot(ctx, footX, back);
}

function drawMouseHead(ctx, blink, beat) {
  ctx.save();
  ctx.translate(6, -152);
  ctx.rotate(beat.headTilt || 0);
  oval(ctx, -9, -19, 13, 14.5, MOUSE, 2.3);
  oval(ctx, 13, -21, 14, 15.5, MOUSE, 2.3);
  oval(ctx, -9, -19, 7.4, 8.6, "#e2b8b0", 0);
  oval(ctx, 13, -21, 8, 9.2, "#e2b8b0", 0);
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-19, 7);
    ctx.bezierCurveTo(-23, -12, -11, -25, 4, -24);
    ctx.bezierCurveTo(17, -23, 23, -13, 23, -2);
    ctx.bezierCurveTo(32, 0, 41, 4, 43, 9);
    ctx.bezierCurveTo(41, 16, 30, 19, 17, 20);
    ctx.bezierCurveTo(4, 22, -11, 19, -17, 13);
    ctx.closePath();
  };
  flat(ctx, skull, MOUSE, 2.4, () => {
    ctx.fillStyle = MOUSE_CREAM;
    ctx.beginPath();
    ctx.moveTo(-15, 8);
    ctx.quadraticCurveTo(6, 17, 19, 9);
    ctx.quadraticCurveTo(32, 8, 45, 11);
    ctx.lineTo(45, 28);
    ctx.lineTo(-17, 28);
    ctx.fill();
    softShade(ctx, skull, 18, -20, -14, 18, 0.16);
  });
  oval(ctx, 42, 9, 3.6, 2.9, "#3a2a28", 1.6);
  const squint = beat.flame > 0;
  const pupils = smokerPupils(beat.headTilt || 0, squint ? 0 : beat.look || 0, beat.phoneHand);
  if (blink || squint) {
    line(ctx, [[0.5, -5], [9.5, -5]], INK, 1.8);
    line(ctx, [[13, -6], [21, -6]], INK, 1.8);
  } else {
    oval(ctx, 5, -5.6, 5.2, 5.8, "#f4f0e8", 1.5);
    oval(ctx, 17.2, -6.6, 4.7, 5.3, "#f4f0e8", 1.5);
    oval(ctx, pupils[0][0], pupils[0][1], 1.9, 2.1, INK, 0);
    oval(ctx, pupils[1][0], pupils[1][1], 1.8, 2, INK, 0);
    curve(ctx, [0.2, -12.2], [5.4, -14.6], [10.8, -12.4], INK, 1.35);
    curve(ctx, [12.4, -13.2], [16.8, -14.8], [21.2, -12.8], INK, 1.35);
  }
  curve(ctx, [20, 14], [28, (beat.mouthCig || 0) > 0.45 ? 12.6 : 15.2], [35, 13.2], INK, 1.8);
  line(ctx, [[37, 9.2], [50, 4.6]], INK, 1.15);
  line(ctx, [[37, 11.2], [51, 12.2]], INK, 1.15);
  line(ctx, [[36, 14], [48, 18]], INK, 1.15);
  // Filter seated in the lips, cigarette sticking out at a downward angle.
  if ((beat.mouthCig || 0) > 0.45) drawCigarette(ctx, 36.6, 13.8, beat.lit == null ? 1 : beat.lit, 0.26, beat.glow || 0);
  ctx.restore();
}

function drawCigarette(ctx, x, y, lit, angle, glow = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  rect(ctx, 0, -2.1, 24, 4.2, "#f4efe4", 1.25);
  rect(ctx, 0, -2.1, 5.6, 4.2, "#d8b07a", 0);
  line(ctx, [[5.6, -2.1], [5.6, 2.1]], "#b08958", 0.9);
  if (lit) {
    if (glow > 0.2) {
      ctx.globalAlpha = 0.28 + glow * 0.42;
      oval(ctx, 25.6, 0, 4.4 + glow * 2.4, 4.2 + glow * 2.2, "#f0a24a", 0);
      ctx.globalAlpha = 1;
    }
    oval(ctx, 24.6, 0, 2.1 + glow * 1.3, 2.1 + glow * 1.3, glow > 0.2 ? "#ff8a3a" : "#c45a32", 0);
    oval(ctx, 25.2, 0, 0.9 + glow * 0.8, 0.9 + glow * 0.8, glow > 0.2 ? "#ffe08a" : "#d8a24a", 0);
  }
  ctx.restore();
}

function drawLighter(ctx, x, y, flame) {
  ctx.save();
  ctx.translate(x, y);
  rect(ctx, -5, -10, 10, 14, "#c45a3a", 1.5);
  rect(ctx, -3.4, -13.6, 6.8, 4.6, "#d8dce0", 1.2);
  oval(ctx, 0, -12.4, 1.3, 1.3, "#8a9096", 0);
  if (flame) {
    oval(ctx, 0, -19.2, 3.3, 5.6, "#f0c14a", 0);
    oval(ctx, 0, -17.6, 1.6, 3, "#fff4c8", 0);
  }
  ctx.restore();
}

function drawPack(ctx, x, y, stick) {
  ctx.save();
  ctx.translate(x, y);
  if (stick) {
    rect(ctx, 1.2, -16, 3.4, 10, "#f4efe4", 1);
    rect(ctx, 1.2, -16, 3.4, 2.4, "#d8b07a", 0);
  }
  rect(ctx, -5.4, -7.2, 10.8, 13.4, "#c45a3a", 1.2);
  rect(ctx, -4.2, -6, 8.4, 3.2, "#f4efe4", 0);
  line(ctx, [[-3.4, -1.4], [3.4, -1.4]], "#f0d2c4", 1);
  ctx.restore();
}

function drawPhone(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  // Held out in front of the chest. The lit screen faces back toward his bowed head.
  ctx.rotate(0.72);
  rect(ctx, -6.2, -13.2, 12.4, 24.8, "#2a3138", 1.4);
  rect(ctx, -4.8, -11.8, 9.6, 21.8, "#24505c", 0);
  rect(ctx, -3.8, -10.6, 7.6, 17.4, "#3d7380", 0);
  const pulse = 0.45 + 0.16 * Math.sin(t / 18);
  ctx.globalAlpha = pulse;
  rect(ctx, -2.8, -8.8, 5.6, 1.8, "#d5eef2", 0);
  rect(ctx, -2.8, -5.8, 4.2, 1.4, "#c5e4ea", 0);
  rect(ctx, -2.8, -3.4, 5, 1.4, "#c5e4ea", 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(230, 246, 248, 0.35)";
  ctx.fillRect(-3.4, -10.2, 1.6, 16.4);
  ctx.restore();
}

function drawButt(ctx, x, y, rot = 0.4) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  rect(ctx, 0, -2.2, 18, 4.4, "#efe6d4", 1.15);
  rect(ctx, 0, -2.2, 5, 4.4, "#c4a06a", 0);
  oval(ctx, 18.4, 0, 2, 2, "#6a4030", 0);
  ctx.restore();
}

function drawMouse(ctx, state) {
  const blink = state.t % 156 < 7;
  const beat = smokeBeat(state.t, state);
  const bob = Math.sin(state.t / 36) * 0.8;
  ctx.save();
  ctx.translate(SMOKER_X, SMOKER_Y + bob);
  ctx.scale(1.06, 1.06);
  shadow(ctx, 2, 4, 28, 5.2, 0.2);
  prop(() => {
    const tail = () => {
      ctx.beginPath();
      ctx.moveTo(-8, -74);
      ctx.bezierCurveTo(-18, -78, -30, -72, -34, -58);
      ctx.bezierCurveTo(-30, -50, -20, -56, -12, -64);
      ctx.closePath();
    };
    flat(ctx, tail, MOUSE_DARK, 2, () => {
      softShade(ctx, tail, -12, -74, -42, -52, 0.16);
    });
    mouseLeg(ctx, -6, -10, true);
    mouseLeg(ctx, 7, 12, false);
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-12, -128);
      ctx.quadraticCurveTo(2, -133, 14, -127);
      ctx.bezierCurveTo(20, -108, 20, -84, 16, -58);
      ctx.quadraticCurveTo(2, -52, -14, -58);
      ctx.bezierCurveTo(-19, -86, -18, -108, -12, -128);
      ctx.closePath();
    };
    flat(ctx, body, COAT, 2.4, () => {
      ctx.fillStyle = "#d5dee6";
      ctx.fillRect(-18, -78, 38, 7);
      line(ctx, [[4, -126], [5, -58]], INK, 1.25);
      ctx.beginPath();
      ctx.rect(-9, -108, 10, 9);
      fillInk(ctx, COAT_DARK, 1.15);
      ctx.beginPath();
      ctx.rect(8, -116, 8, 6.5);
      fillInk(ctx, "#f4f7fa", 1.05);
      line(ctx, [[9.4, -112.8], [14.2, -112.8]], "#8a3030", 1.15);
      ctx.beginPath();
      ctx.rect(-11, -96, 9, 8);
      fillInk(ctx, "#dfe7ee", 1.05);
      if (beat.pack < 0.2) drawPack(ctx, -6.4, -91, false);
      softShade(ctx, body, 14, -122, -16, -60, 0.18);
    });
    shape(ctx, [[-8, -129], [3, -126], [0, -119], [-10, -125]], COAT_DARK, 1.55);
    shape(ctx, [[13, -128], [5, -126], [10, -119], [14, -125]], COAT_DARK, 1.55);
    oval(ctx, 4, -132, 6.2, 5.2, MOUSE, 1.8);
    const drawCigaretteArm = () => {
      const hx = beat.dragHand[0];
      const hy = beat.dragHand[1];
      const shoulder = [-7, -116];
      const hanging = hy > -86 && hx < 8;
      const elbow = hanging
        ? [-12, -94]
        : [(shoulder[0] + hx) / 2 - 2, (shoulder[1] + hy) / 2];
      mouseLimb(ctx, shoulder, elbow, [hx, hy], false);
    };
    const drawPhoneArm = () => {
      const hx = beat.phoneHand[0] - 6;
      const hy = beat.phoneHand[1] + 8;
      mouseLimb(ctx, [10, -116], [16, -98], [hx, hy], false);
      if ((beat.phoneAway || 0) < 0.85) {
        drawPhone(ctx, beat.phoneHand[0], beat.phoneHand[1], state.t);
        mouseHand(ctx, beat.phoneHand[0] - 6, beat.phoneHand[1] + 8, -0.15);
      } else {
        mouseHand(ctx, beat.phoneHand[0] - 2, beat.phoneHand[1] + 4, 0.4);
      }
    };
    // During a drag or the throw, the cigarette arm and hand sit in front of the phone arm and phone hand.
    const throwing = state.smoker?.phase === "fling";
    const cigInFront = throwing || (beat.mouthCig || 0) > 0.45 || beat.hold || beat.dragHand[1] < -100;
    if (!cigInFront) drawCigaretteArm();
    drawPhoneArm();
    drawMouseHead(ctx, blink, beat);
    if (cigInFront) drawCigaretteArm();
    if ((beat.handCig || 0) > 0.2) {
      // Held down at his side, the cigarette points down and slightly forward, the way he faces.
      const heldDown = beat.dragHand[1] > -88;
      drawCigarette(
        ctx,
        beat.dragHand[0] + (heldDown ? 1 : 3),
        beat.dragHand[1],
        beat.lit == null ? 1 : beat.lit,
        heldDown ? 1.18 : -0.42,
        beat.glow || 0,
      );
    }
    if ((beat.handCig || 0) > 0.2 || (beat.mouthCig || 0) > 0.45 || beat.hold || state.smoker?.phase === "fling" || state.smoker?.phase === "done") {
      // Held down at his side, the fingers point down with the cigarette.
      const heldDown = beat.dragHand[1] > -88;
      mouseHand(ctx, beat.dragHand[0], beat.dragHand[1], beat.hold ? -0.55 : heldDown ? 1.22 : -0.15);
    }
    if ((beat.mouthCig || 0) > 0.45) {
      // Keep the seated cigarette and glowing tip visible over the right hand.
      const lips = smokerMouthFilter(beat.headTilt || 0);
      drawCigarette(ctx, lips[0], lips[1], beat.lit == null ? 1 : beat.lit, 0.26 + (beat.headTilt || 0), beat.glow || 0);
    }
    if (beat.packOut > 0.2 && beat.offerPack < 0.55) drawPack(ctx, beat.dragHand[0] + 4, beat.dragHand[1] - 2, beat.stick > 0.4);
    if (beat.lighter > 0.15 && beat.lighterAt) drawLighter(ctx, beat.lighterAt[0], beat.lighterAt[1], beat.flame);
    if (beat.puff > 0) {
      const rise = beat.puffRise || 0;
      const lips = smokerMouthFilter(beat.headTilt || 0);
      ctx.globalAlpha = 0.58 * beat.puff;
      oval(ctx, lips[0] + 8 + rise * 16, lips[1] - 10 - rise * 42, 9 + rise * 7, 6.5 + rise * 5, "#d8dde2", 0);
      oval(ctx, lips[0] + 18 + rise * 22, lips[1] - 22 - rise * 50, 7 + rise * 5, 5 + rise * 3.6, "#e4e8ec", 0);
      oval(ctx, lips[0] + 12 + rise * 14, lips[1] - 34 - rise * 58, 5 + rise * 3.4, 3.8 + rise * 2.6, "#eef1f4", 0);
      ctx.globalAlpha = 1;
    }
  });
  ctx.restore();
}

export function drawLotFolk(ctx, state) {
  drawMouse(ctx, state);
}

function drawTossedCigarette(ctx, state) {
  const smoke = state.smoke;
  if (smoke?.fly) {
    ctx.save();
    ctx.translate(smoke.fly.x, smoke.fly.y);
    ctx.rotate(smoke.fly.rot);
    rect(ctx, 0, -2.2, 22, 4.4, "#f4efe4", 1.2);
    rect(ctx, 0, -2.2, 5.2, 4.4, "#d8b07a", 0);
    oval(ctx, 22.4, 0, 2.2, 2.2, "#e07040", 0);
    ctx.restore();
  } else if (smoke?.butt) drawButt(ctx, smoke.butt.x, smoke.butt.y, 0.5);
  const smoker = state.smoker;
  if (smoker?.fly) {
    ctx.save();
    ctx.translate(smoker.fly.x, smoker.fly.y);
    ctx.rotate(smoker.fly.rot);
    rect(ctx, 0, -2.2, 22, 4.4, "#f4efe4", 1.2);
    rect(ctx, 0, -2.2, 5.2, 4.4, "#d8b07a", 0);
    oval(ctx, 22.4, 0, 2.2, 2.2, "#e07040", 0);
    ctx.restore();
  } else if (smoker?.butt) drawButt(ctx, smoker.butt.x, smoker.butt.y, smoker.butt.rot || 0.5);
}

export function drawLotHandoff(ctx, state) {
  const beat = smokeBeat(state.t, state);
  drawTossedCigarette(ctx, state);
  if (beat.offerPack < 0.55 && beat.lighter < 0.2) return;
  const bob = Math.sin((state.t || 0) / 36) * 0.8;
  ctx.save();
  ctx.translate(SMOKER_X, SMOKER_Y + bob);
  ctx.scale(1.06, 1.06);
  prop(() => {
    if (beat.offerPack >= 0.55) drawPack(ctx, beat.dragHand[0] + 6, beat.dragHand[1] - 4, beat.stick > 0.4);
    if (beat.lighter > 0.15 && beat.lighterAt) drawLighter(ctx, beat.lighterAt[0], beat.lighterAt[1], beat.flame);
  });
  ctx.restore();
}

const WALL = { l: 150, r: 820, t: 48, b: 318 };
const CAT = { fur: "#b7b1a8", dark: "#8d8780", cream: "#efe8dc", shirt: "#4f6f8c", shirtDark: "#3f5c76", paw: "#6a645c" };
const RECEPTION_WEAR = (() => {
  const rnd = seeded(2041);
  return Array.from({ length: 24 }, () => {
    const y = 330 + rnd() * 200;
    const k = (y - 180) / 360;
    return [rnd() * 960, y, (10 + rnd() * 24) * k, (3 + rnd() * 5) * k];
  });
})();
const CORRIDOR_WEAR = (() => {
  const rnd = seeded(2042);
  return Array.from({ length: 22 }, () => {
    const y = 332 + rnd() * 198;
    const k = (y - 180) / 360;
    return [rnd() * 960, y, (9 + rnd() * 22) * k, (3 + rnd() * 5) * k];
  });
})();

function catBeat(t) {
  const cycle = 780;
  const u = ((t % cycle) + cycle) % cycle;
  const blink = t % 148 < 7;
  let mode = "idle";
  let type = 0;
  let nod = 0;
  let mouth = 0;
  let phone = 0;
  let ring = 0;
  let words = "";
  let look = 0.12;
  let screen = 0;
  let read = 0;
  if (u < 156) {
    mode = "type";
    type = 1;
    screen = u;
    look = 0.28;
  } else if (u < 248) {
    mode = "idle";
    look = 0.16 + 0.06 * Math.sin(t / 34);
  } else if (u < 478) {
    const p = u - 248;
    if (p < 34) {
      mode = "ring";
      ring = 1;
      look = -0.2;
    } else if (p < 62) {
      mode = "pickup";
      phone = ease((p - 34) / 28);
      look = -0.28;
    } else if (p < 90) {
      mode = "nod";
      phone = 1;
      nod = Math.sin(((p - 62) / 28) * Math.PI);
      look = -0.22;
    } else if (p < 176) {
      mode = "talk";
      phone = 1;
      nod = 0.28 * Math.sin(t / 11);
      look = -0.18;
      const w = p - 90;
      words = w < 42 ? "Ja, Empfang." : w < 86 ? "Einen Moment." : "";
      mouth = words ? 1 : Math.floor(t / 5) % 2;
    } else if (p < 208) {
      mode = "hang";
      phone = 1 - ease((p - 176) / 32);
      look = -0.12;
    } else {
      mode = "idle";
    }
  } else if (u < 628) {
    mode = "read";
    read = 1;
    screen = u;
    look = 0.34;
  } else {
    mode = "idle";
    look = 0.1 + 0.07 * Math.sin(t / 38);
  }
  return { mode, type, nod, mouth, phone, ring, words, look, screen, read, blink, u };
}

function catHand(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3.2, -3.2);
  ctx.quadraticCurveTo(6.2, -5.4, 8.4, -0.2);
  ctx.lineTo(11.4, 0.8);
  ctx.lineTo(7.6, 2.1);
  ctx.lineTo(9.6, 5.2);
  ctx.lineTo(4.4, 4.2);
  ctx.quadraticCurveTo(-2.2, 5.2, -3.4, 2.8);
  ctx.closePath();
  fillInk(ctx, CAT.paw, 1.8);
  ctx.restore();
}

function catArm(ctx, sx, sy, hx, hy, back) {
  const bend = back ? -6 : 7;
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2 + 1;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back ? CAT.dark : CAT.fur, 4.1, 2.1);
  const sleeveEnd = 0.72;
  const qx = sx + (cx - sx) * sleeveEnd;
  const qy = sy + (cy - sy) * sleeveEnd;
  const ex = (1 - sleeveEnd) * (1 - sleeveEnd) * sx + 2 * (1 - sleeveEnd) * sleeveEnd * cx + sleeveEnd * sleeveEnd * hx;
  const ey = (1 - sleeveEnd) * (1 - sleeveEnd) * sy + 2 * (1 - sleeveEnd) * sleeveEnd * cy + sleeveEnd * sleeveEnd * hy;
  noodle(ctx, [sx, sy], [qx, qy], [ex, ey], back ? CAT.shirtDark : CAT.shirt, 7.1, 2.1);
  oval(ctx, ex, ey, 3.4, 3.2, back ? CAT.shirtDark : CAT.shirt, 1.4);
  if (!back) oval(ctx, (sx + ex) / 2, (sy + ey) / 2, 2.4, 3.2, CAT.shirtDark, 0);
  catHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx));
}

function typingArm(ctx, sx, sy, ex, ey, hx, hy, back) {
  // The sleeve continues to the hidden hand. No cuff or paw stops above the desk.
  noodle(ctx, [sx, sy], [ex, ey], [hx, hy], back ? CAT.shirtDark : CAT.shirt, 7.2, 3.2);
  if (!back) oval(ctx, (sx + ex) / 2, (sy + ey) / 2, 2.5, 3.3, CAT.shirtDark, 0);
}

function drawCatEye(ctx, x, y, r, blink) {
  curve(ctx, [x - r * 0.7, y + r * 1.05], [x, y + r * 1.45], [x + r * 0.7, y + r * 1.05], "#8a7468", 1.3);
  if (blink) {
    curve(ctx, [x - r, y + 0.4], [x, y + r * 0.7], [x + r, y + 0.4], INK, 1.9);
    return;
  }
  const eye = () => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
  };
  flat(ctx, eye, "#f4f0e8", 1.6, () => {
    oval(ctx, x + r * 0.18, y + r * 0.12, r * 0.34, r * 0.38, INK, 0);
    oval(ctx, x + r * 0.32, y - r * 0.18, r * 0.16, r * 0.16, "#f7f4ee", 0);
    ctx.fillStyle = CAT.fur;
    ctx.beginPath();
    ctx.moveTo(x - r - 1, y - r - 1);
    ctx.lineTo(x + r + 1, y - r - 1);
    ctx.lineTo(x + r + 1, y - r * 0.28);
    ctx.lineTo(x - r - 1, y - r * 0.18);
    ctx.closePath();
    ctx.fill();
    line(ctx, [[x - r, y - r * 0.18], [x + r, y - r * 0.28]], INK, 1.5);
  });
}

function drawCatHead(ctx, beat) {
  ctx.save();
  ctx.translate(3, -118);
  ctx.rotate(beat.look * 0.16 + beat.nod * 0.46);
  ctx.translate(0, beat.nod * 5);
  const ear = (x, tilt) => {
    ctx.save();
    ctx.translate(x, -16);
    ctx.rotate(tilt);
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(-10, 6);
      ctx.quadraticCurveTo(-8, -16, 1, -30);
      ctx.quadraticCurveTo(10, -14, 9, 6);
      ctx.closePath();
    };
    flat(ctx, path, CAT.fur, 2.2, () => {
      ctx.fillStyle = CAT.dark;
      ctx.fillRect(-12, -8, 24, 8);
      ctx.fillStyle = "#e4b8ac";
      ctx.beginPath();
      ctx.moveTo(-4, 4);
      ctx.quadraticCurveTo(-2.4, -10, 1, -20);
      ctx.quadraticCurveTo(4.6, -9, 4.4, 4);
      ctx.fill();
      softShade(ctx, path, 6, -24, -6, 6, 0.16);
    });
    ctx.restore();
  };
  ear(-14, -0.28);
  ear(12, 0.32);
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-22, 8);
    ctx.bezierCurveTo(-26, -12, -12, -26, 3, -25);
    ctx.bezierCurveTo(18, -24, 26, -13, 26, -2);
    ctx.bezierCurveTo(34, 0, 42, 4, 43, 10);
    ctx.bezierCurveTo(41, 17, 30, 20, 17, 21);
    ctx.bezierCurveTo(4, 23, -12, 20, -20, 13);
    ctx.closePath();
  };
  flat(ctx, skull, CAT.fur, 2.4, () => {
    ctx.fillStyle = CAT.cream;
    ctx.beginPath();
    ctx.moveTo(-16, 9);
    ctx.quadraticCurveTo(6, 18, 20, 10);
    ctx.quadraticCurveTo(32, 9, 44, 12);
    ctx.lineTo(44, 28);
    ctx.lineTo(-18, 28);
    ctx.fill();
    curve(ctx, [-12, -11], [-7, -4], [-12, 3], CAT.dark, 1.4);
    curve(ctx, [-18, -6], [-13, 1], [-18, 7], CAT.dark, 1.3);
    curve(ctx, [1, -19], [6, -12], [1, -5], CAT.dark, 1.25);
    curve(ctx, [10, -17], [15, -10], [10, -3], CAT.dark, 1.2);
    curve(ctx, [-8, 2], [-4, 6], [-7, 10], CAT.dark, 1.2);
    softShade(ctx, skull, 18, -20, -14, 18, 0.18);
  });
  oval(ctx, 41, 10, 3.8, 3, "#3a2a28", 1.6);
  oval(ctx, 40.2, 8.8, 1.1, 0.8, "#6a5850", 0);
  drawCatEye(ctx, 5.2, -5.4, 5.6, beat.blink);
  drawCatEye(ctx, 17.4, -6.2, 5.1, beat.blink);
  const lift = beat.read ? -0.8 : 0;
  curve(ctx, [-0.6, -12.4 + lift], [5.2, -14.8 + lift], [11, -12.6 + lift], INK, 1.35);
  curve(ctx, [12.2, -13.4 + lift], [17, -15.2 + lift], [21.6, -13 + lift], INK, 1.35);
  if (beat.mouth) {
    oval(ctx, 27, 14.4, 4.6, 2.6, "#6a2e34", 1.6);
    oval(ctx, 27, 15.1, 2.4, 1.1, "#c46a6a", 0);
  } else {
    curve(ctx, [18, 14.2], [26, 12.2], [34, 13.8], INK, 1.8);
  }
  line(ctx, [[34, 9.2], [52, 4.4]], INK, 1.15);
  line(ctx, [[34, 11.6], [53, 12.4]], INK, 1.15);
  line(ctx, [[33, 14.6], [50, 19]], INK, 1.15);
  line(ctx, [[32, 9], [14, 3.8]], INK, 1.1);
  line(ctx, [[32, 11.4], [13, 12.2]], INK, 1.1);
  curve(ctx, [-8, -24], [8, -33], [22, -22], "#2e3238", 2.3);
  oval(ctx, -10, -17, 5, 6.2, "#3c4248", 1.6);
  oval(ctx, 20, -19, 4.8, 6, "#3c4248", 1.6);
  oval(ctx, -10, -17, 2.2, 2.8, "#5a626a", 0);
  oval(ctx, 20, -19, 2.1, 2.6, "#5a626a", 0);
  curve(ctx, [20, -14], [28, -4], [30, 10], "#2e3238", 1.6);
  oval(ctx, 30, 11, 2.6, 2.1, "#3c4248", 1.3);
  ctx.restore();
}

function drawReceiver(ctx, x, y, held) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(held ? -0.85 : -0.15);
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-13, -4.6);
    ctx.quadraticCurveTo(0, -7, 13, -4.6);
    ctx.lineTo(15, 4.6);
    ctx.quadraticCurveTo(0, 7, -15, 4.6);
    ctx.closePath();
  };
  flat(ctx, body, "#2a3036", 1.7, () => {
    softShade(ctx, body, 10, -5, -10, 5, 0.22);
  });
  oval(ctx, -13, 0, 5, 6.2, "#454c54", 1.5);
  oval(ctx, 13, 0, 5, 6.2, "#454c54", 1.5);
  oval(ctx, -13, 0, 2, 2.4, "#1c2024", 0);
  oval(ctx, 13, 0, 2, 2.4, "#1c2024", 0);
  ctx.restore();
}

function catHands(state, beat) {
  const restL = [-18, -46];
  const restR = [22, -44];
  const mouse = [66, -44];
  const paper = [-8, -58];
  const phoneHold = [-16, -128];
  const phoneRest = [-62, -54];
  let left = restL;
  let right = restR;
  if (beat.read) {
    right = [mouse[0] + Math.sin(state.t / 16) * 3.4, mouse[1]];
    left = [paper[0], paper[1] + Math.sin(state.t / 22) * 1.2];
  }
  if (beat.phone > 0.05) left = mix(phoneRest, phoneHold, beat.phone);
  return { left, right };
}

function withCat(ctx, state, fn) {
  const bob = Math.sin(state.t / 38) * 0.7;
  ctx.save();
  ctx.translate(468, 312 + bob);
  ctx.scale(1.22, 1.22);
  prop(fn);
  ctx.restore();
}

function drawCatBody(ctx, state, beat) {
  withCat(ctx, state, () => {
    shape(ctx, [[-26, -92], [28, -92], [26, -4], [-24, -4]], "#8a9098", 2.3);
    shape(ctx, [[-20, -84], [22, -84], [20, -14], [-18, -14]], "#6e7680", 0);
    line(ctx, [[-18, -70], [20, -70]], "#5c646c", 1.4);
    const tail = () => {
      ctx.beginPath();
      ctx.moveTo(-16, -24);
      ctx.bezierCurveTo(-40, -34, -52, -12, -42, 4);
      ctx.bezierCurveTo(-30, -2, -22, -12, -14, -16);
      ctx.closePath();
    };
    flat(ctx, tail, CAT.dark, 2, () => {
      ctx.fillStyle = CAT.cream;
      ctx.beginPath();
      ctx.moveTo(-40, -12);
      ctx.quadraticCurveTo(-36, -2, -40, 4);
      ctx.lineTo(-48, 4);
      ctx.lineTo(-48, -12);
      ctx.fill();
      curve(ctx, [-28, -22], [-34, -14], [-30, -6], CAT.fur, 1.3);
      softShade(ctx, tail, -16, -28, -46, 4, 0.16);
    });
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-14, -84);
      ctx.quadraticCurveTo(2, -89, 16, -83);
      ctx.bezierCurveTo(23, -64, 23, -42, 17, -16);
      ctx.quadraticCurveTo(2, -10, -16, -16);
      ctx.bezierCurveTo(-21, -44, -20, -66, -14, -84);
      ctx.closePath();
    };
    flat(ctx, body, CAT.shirt, 2.4, () => {
      ctx.fillStyle = "#e8eef4";
      ctx.fillRect(-9, -82, 20, 11);
      line(ctx, [[4, -82], [5, -18]], INK, 1.25);
      line(ctx, [[5.6, -80], [6.6, -20]], "#8aa6c0", 0.9);
      ctx.beginPath();
      ctx.rect(7, -68, 8.5, 6.5);
      fillInk(ctx, CAT.shirtDark, 1.1);
      ctx.beginPath();
      ctx.rect(-11, -66, 9, 5.5);
      fillInk(ctx, "#f4f0e6", 1.05);
      line(ctx, [[-9.2, -63.4], [-4.2, -63.4]], "#8a3030", 1.15);
      oval(ctx, -6, -48, 4.2, 6, "rgba(90,120,150,0.28)", 0);
      oval(ctx, 10, -34, 3.4, 2.4, "rgba(40,40,40,0.22)", 0);
      softShade(ctx, body, 16, -80, -16, -18, 0.18);
    });
    shape(ctx, [[-9, -86], [4, -82], [0, -75], [-11, -80]], CAT.shirtDark, 1.5);
    shape(ctx, [[15, -85], [6, -82], [11, -75], [16, -81]], CAT.shirtDark, 1.5);
    oval(ctx, 3, -90, 6.4, 5.2, CAT.fur, 1.7);
    oval(ctx, 3, -88, 3.2, 2.2, CAT.cream, 0);
    drawCatHead(ctx, beat);
  });
}

function drawCatArms(ctx, state, beat) {
  const hands = catHands(state, beat);
  withCat(ctx, state, () => {
    if (beat.phone > 0.15) {
      curve(ctx, [-62, -50], [-48, -70], [hands.left[0] - 4, hands.left[1] + 6], "#2a2e32", 1.6);
    }
    catArm(ctx, -11, -72, hands.left[0], hands.left[1], true);
    if (beat.read) {
      ctx.save();
      ctx.translate(hands.left[0] + 2, hands.left[1] - 8);
      ctx.rotate(-0.18);
      shape(ctx, [[-8, -12], [10, -14], [12, 10], [-7, 12]], "#f4f0e6", 1.4);
      line(ctx, [[-4, -6], [6, -7]], "#8a8478", 1);
      line(ctx, [[-4, -1], [7, -2]], "#8a8478", 1);
      line(ctx, [[-4, 4], [5, 3]], "#8a8478", 1);
      ctx.restore();
    }
    catArm(ctx, 14, -72, hands.right[0], hands.right[1], false);
    if (beat.phone > 0.2) drawReceiver(ctx, hands.left[0] - 2, hands.left[1] - 6, true);
  });
}

function drawTypingArms(ctx, state) {
  const tap = Math.sin(state.t / 2.4);
  withCat(ctx, state, () => {
    // Elbows stay above the desk. Hands drop behind the desk front, onto the hidden keyboard.
    typingArm(ctx, -11, -72, -18 + tap * 4.6, -54 + tap * 3.4, -4 + tap * 4.2, -4.5, true);
    typingArm(ctx, 14, -72, 22 - tap * 4.6, -52 - tap * 3.4, 10 - tap * 4.2, -3.8, false);
  });
}

function drawCallWords(ctx, words) {
  if (!words) return;
  ctx.save();
  ctx.font = `bold 15px ${FONT}`;
  const w = Math.max(92, ctx.measureText(words).width + 22);
  const x = 468 - w / 2;
  const y = 96;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 28, 8);
  fillInk(ctx, "#f4efe4", 2);
  ctx.beginPath();
  ctx.moveTo(460, y + 28);
  ctx.lineTo(468, y + 38);
  ctx.lineTo(476, y + 28);
  ctx.closePath();
  fillInk(ctx, "#f4efe4", 1.6);
  text(ctx, words, 468, y + 14, 14, "#2a2420", "center");
  ctx.restore();
}

function drawReceptionRoom(ctx) {
  bg(() => {
    const { l, r, t, b } = WALL;
    shape(ctx, [[0, 0], [W, 0], [r, t], [l, t]], "#e6e2d8", 0);
    shape(ctx, [[0, 0], [l, t], [l, b], [0, 430]], "#d4d2c8", 0);
    shape(ctx, [[W, 0], [r, t], [r, b], [W, 430]], "#cac8be", 0);
    ctx.fillStyle = "#dfdbd0";
    ctx.fillRect(l, t, r - l, b - t);
    ctx.fillStyle = "#c8cbc4";
    ctx.fillRect(l, t, r - l, 26);
    const floor = [[0, 430], [l, b], [r, b], [W, 430], [W, H], [0, H]];
    shape(ctx, floor, "#b9b5ab", 0);
    ctx.save();
    poly(ctx, floor);
    ctx.clip();
    for (let i = -14; i <= 14; i++) {
      const bx = 480 + i * 46;
      line(ctx, [[bx, b], [480 + i * 120, H]], "rgba(80,76,70,0.22)", 1.5);
    }
    for (const y of [348, 388, 436, 494]) line(ctx, [[0, y], [W, y]], "rgba(80,76,70,0.18)", 1.4);
    for (const [x, y, rx, ry] of RECEPTION_WEAR) oval(ctx, x, y, rx, ry, "rgba(90,80,70,0.16)", 0);
    ctx.restore();
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, 1.05);
    softShade(ctx, () => poly(ctx, [[l, t], [r, t], [r, b], [l, b]]), l, t, l, b, 0.08);
    softShade(ctx, () => poly(ctx, floor), 480, H, 480, b, 0.12);
    shape(ctx, [[l, b - 10], [r, b - 10], [r, b], [l, b]], "#ece7dc", 2.4);
    line(ctx, [[0, 0], [l, t], [l, b]], null, 3.2);
    line(ctx, [[W, 0], [r, t], [r, b]], null, 3.2);
    line(ctx, [[l, t], [r, t]], null, 3.2);
    rect(ctx, 390, 14, 180, 14, "#eef3f4", 2.4);
    rect(ctx, 404, 17, 152, 8, "#f7fbe8", 0);
    line(ctx, [[l + 10, t + 7], [r - 10, t + 7]], "#cfcac0", 3);
    rect(ctx, 392, 84, 74, 54, "#c4b49a", 2.3);
    rect(ctx, 400, 92, 26, 20, "#f4f0e6", 1.3);
    rect(ctx, 432, 98, 24, 26, "#e8d8a8", 1.3);
    rect(ctx, 478, 82, 46, 60, "#efe6d2", 2.2);
    text(ctx, "2030", 501, 96, 9, "#6a6258", "center");
    line(ctx, [[486, 108], [516, 108]], "#c0503e", 2);
    ctx.beginPath();
    ctx.roundRect(628, 92, 54, 36, 4);
    fillInk(ctx, "#d8d4ca", 2);
    rect(ctx, 634, 98, 42, 22, "#8fd0c8", 0);
    line(ctx, [[640, 106], [668, 106]], "#3a6a64", 1.2);
    for (const [x, y, len] of [[250, 150, 16], [560, 200, 18], [180, 250, 14], [700, 248, 20]]) {
      curve(ctx, [x, y], [x + len / 2, y - 2], [x + len, y + 2], "rgba(90,70,50,0.2)", 2);
    }
    oval(ctx, 340, 468, 18, 6, "rgba(70,60,50,0.16)", 0);
  });
}

function drawFlurDoor(ctx) {
  prop(() => {
    const x = 168, y = 118, w = 128, h = 200;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.2);
    const door = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
    flat(ctx, door, "#8a9098", 3, () => {
      softShade(ctx, door, x, y, x + w, y + h, 0.16);
      weather(ctx, door, x, y, w, h, 0.75);
      rect(ctx, x + 16, y + 16, w - 32, 40, "#6e7680", 1.8);
      text(ctx, "FLUR", x + w / 2, y + 36, 12, "#efeae0", "center");
    });
    ctx.beginPath();
    ctx.roundRect(x + w - 26, y + 92, 11, 26, 3);
    fillInk(ctx, "#3c4248", 2);
    line(ctx, [[x + w - 20, y + 108], [x + w - 36, y + 108]], "#9aa2aa", 2.6);
  });
}

function drawExitDoors(ctx, state) {
  prop(() => {
    const x = 748, y = 118, w = 168, h = 200;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d4d0c6", 3.2);
    rect(ctx, x, y, w, h, "#5e6874", 2.6);
    const open = state.doorOpen || 0;
    rect(ctx, x + 12, y + 14, w - 24, h - 14, "#2a333c", 0);
    const shift = open * 52;
    const pane = (px, pw) => {
      const glass = () => { ctx.beginPath(); ctx.rect(px, y + 18, pw, h - 22); };
      flat(ctx, glass, "#8aa4b6", 2.1, () => {
        weather(ctx, glass, px, y + 18, pw, h - 22, 0.45);
        line(ctx, [[px + 8, y + 28], [px + pw - 10, y + h - 28]], "rgba(255,255,255,0.28)", 2);
      });
    };
    pane(x + 16 - shift * 0.15, 62 - shift * 0.2);
    pane(x + 86 + shift, 62 - shift * 0.2);
    text(ctx, "AUSGANG", x + w / 2, y + 8, 11, "#eef2f4", "center");
    ctx.beginPath();
    ctx.roundRect(x + w + 10, y + 86, 16, 28, 3);
    fillInk(ctx, "#2e3238", 2);
    oval(ctx, x + w + 18, y + 98, 3, 3, state.t % 70 < 35 ? "#7fe0d0" : "#4f8a82", 0);
  });
}

function drawReceptionProps(ctx) {
  prop(() => {
    shadow(ctx, 328, 292, 22, 5, 0.16);
    rect(ctx, 316, 250, 24, 30, "#8a6a4e", 2);
    woodGrain(ctx, () => poly(ctx, [[316, 250], [340, 250], [340, 280], [316, 280]]), 316, 250, 24, 30, 7);
    oval(ctx, 328, 236, 16, 12, "#6f8a62", 2);
    oval(ctx, 316, 228, 11, 8, "#7d9a6e", 1.8);
    oval(ctx, 338, 226, 10, 8, "#86a274", 1.7);
    shadow(ctx, 214, 360, 48, 8, 0.16);
    box(ctx, 176, 292, 78, 18, 10, -8, ["#b7b0a4", "#cdc6ba", "#9a948a"], 2.4);
    shape(ctx, [[186, 310], [198, 310], [196, 348], [184, 348]], "#8e8a80", 2);
    shape(ctx, [[236, 310], [248, 310], [250, 348], [238, 348]], "#8e8a80", 2);
    shadow(ctx, 708, 356, 16, 4, 0.16);
    ctx.beginPath();
    ctx.roundRect(696, 304, 24, 42, 4);
    fillInk(ctx, "#8a9098", 2.1);
    rect(ctx, 700, 310, 16, 8, "#6e7680", 0);
    shape(ctx, [[742, 348], [820, 348], [836, 372], [728, 372]], "#7a6a58", 2);
  });
}

function drawDesk(ctx, state, beat) {
  prop(() => {
    shadow(ctx, 468, 356, 130, 12, 0.2);
    const top = () => poly(ctx, [[332, 268], [604, 268], [628, 292], [308, 292]]);
    shape(ctx, [[332, 268], [604, 268], [628, 292], [308, 292]], "#c4a07a", 2.6);
    woodGrain(ctx, top, 308, 268, 320, 24, 11, "rgba(90,60,35,0.18)");
    weather(ctx, top, 308, 268, 320, 24, 0.55);
    shape(ctx, [[318, 292], [620, 292], [636, 348], [304, 348]], "#8a6a4e", 2.8);
    woodGrain(ctx, () => poly(ctx, [[318, 292], [620, 292], [636, 348], [304, 348]]), 304, 292, 332, 56, 12);
    weather(ctx, () => poly(ctx, [[318, 292], [620, 292], [636, 348], [304, 348]]), 304, 292, 332, 56, 0.7);
    rect(ctx, 408, 308, 112, 26, "#e7e2d6", 2);
    text(ctx, "EMPFANG", 464, 321, 12, "#3a3e48", "center");
    const glow = beat.mode === "type" || beat.mode === "read" ? "rgba(159, 224, 212, 0.82)" : "rgba(126, 184, 176, 0.48)";
    // Rear casing faces the room; the lit screen faces the receptionist.
    shape(ctx, [[505, 211], [561, 213], [559, 218], [507, 216]], glow, 0);
    const back = () => poly(ctx, [[504, 216], [562, 218], [567, 255], [499, 253]]);
    shape(ctx, [[504, 216], [562, 218], [567, 255], [499, 253]], "#3a424a", 2);
    softShade(ctx, back, 562, 218, 499, 253, 0.2);
    weather(ctx, back, 499, 216, 68, 40, 0.35);
    for (let i = 0; i < 5; i++) {
      line(ctx, [[512, 226 + i * 4.2], [552, 227 + i * 4.2]], "#2a3036", 1.15);
    }
    oval(ctx, 533, 247, 3.4, 3.4, "#4c565e", 1.2);
    oval(ctx, 533, 247, 1.3, 1.3, "#6a727a", 0);
    rect(ctx, 527, 253, 12, 13, "#3c4248", 1.6);
    shape(ctx, [[510, 266], [558, 267], [562, 274], [506, 273]], "#3c4248", 1.6);
    rect(ctx, 366, 242, 42, 24, "#2e3238", 1.8);
    rect(ctx, 372, 248, 12, 8, "#4a5258", 0);
    oval(ctx, 396, 252, 2.2, 2.2, beat.ring ? "#e0b450" : "#6a7278", 0);
    if (beat.phone < 0.25) drawReceiver(ctx, 388, 240, false);
    if (beat.ring) {
      const shake = Math.sin(state.t / 1.6) * 2.2;
      ctx.save();
      ctx.translate(shake, 0);
      oval(ctx, 386, 236, 10, 4, "rgba(224, 180, 80, 0.55)", 0);
      ctx.restore();
    }
    shape(ctx, [[418, 252], [468, 248], [472, 264], [422, 268]], "#f4f0e6", 1.6);
    shape(ctx, [[436, 250], [486, 254], [482, 268], [432, 264]], "#e6d8b0", 1.5);
    oval(ctx, 500, 260, 9, 3.4, "rgba(90,60,40,0.28)", 0);
  });
}

export function drawReception(ctx, state, layer, drawPlayer) {
  const beat = catBeat(state.t);
  drawReceptionRoom(ctx);
  layer(ctx, state, "flur", (c = ctx) => drawFlurDoor(c));
  layer(ctx, state, "ausgang", (c = ctx) => drawExitDoors(c, state));
  drawReceptionProps(ctx);
  layer(ctx, state, "empfang", (c = ctx) => {
    drawCatBody(c, state, beat);
    if (beat.type) {
      // Arms move in front of him, then the desk covers the hands and the keyboard.
      drawTypingArms(c, state);
      drawDesk(c, state, beat);
    } else {
      drawDesk(c, state, beat);
      drawCatArms(c, state, beat);
    }
  });
  drawPlayer();
  drawCallWords(ctx, beat.words);
  film(ctx);
}

const SIDE_DOORS = [
  { x: 250, y: 112, w: 78, h: 196 },
  { x: 430, y: 112, w: 78, h: 196 },
  { x: 610, y: 112, w: 78, h: 196 },
];

const CAST = {
  hare: { fur: "#cfc0a8", dark: "#b3a48c", cream: "#f0e6d4", shirt: "#6a8aaa", shirtDark: "#587898", pants: "#4a5560", shoe: "#2a2a2e", kind: "hare" },
  dog: { fur: "#a07a52", dark: "#86643f", cream: "#e8d2b0", shirt: "#b85a42", shirtDark: "#9a4a36", pants: "#3f4a58", shoe: "#1f1f22", kind: "dog" },
  bird: { fur: "#8aa0b4", dark: "#6e8498", cream: "#e8eef2", shirt: "#c8b46a", shirtDark: "#b09a52", pants: "#4a5564", shoe: "#2c3034", kind: "bird" },
  pig: { fur: "#d4a8a0", dark: "#b88880", cream: "#f0d4cc", shirt: "#5a7a62", shirtDark: "#4a6852", pants: "#3d4550", shoe: "#222226", kind: "pig" },
};

function walkerHand(ctx, x, y, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-3, -3);
  ctx.quadraticCurveTo(6, -5, 8, 0);
  ctx.lineTo(11, 1);
  ctx.lineTo(7.2, 2);
  ctx.lineTo(9.2, 5);
  ctx.lineTo(4, 4);
  ctx.quadraticCurveTo(-2, 5, -3.2, 2.6);
  ctx.closePath();
  fillInk(ctx, color, 1.7);
  ctx.restore();
}

function walkerArm(ctx, look, sx, sy, hx, hy, back) {
  const bend = back ? -5 : 6;
  const cx = (sx + hx) / 2 + bend;
  const cy = (sy + hy) / 2;
  noodle(ctx, [sx, sy], [cx, cy], [hx, hy], back ? look.dark : look.fur, 3.8, 2);
  const t = 0.74;
  const qx = sx + (cx - sx) * t;
  const qy = sy + (cy - sy) * t;
  const ex = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * hx;
  const ey = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * hy;
  noodle(ctx, [sx, sy], [qx, qy], [ex, ey], back ? look.shirtDark : look.shirt, 6.4, 2);
  walkerHand(ctx, hx, hy, Math.atan2(hy - cy, hx - cx), look.dark);
}

function walkerBoot(ctx, footX, fy, look, back) {
  ctx.save();
  ctx.translate(footX, fy);
  const boot = () => {
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(5, -11);
    ctx.lineTo(6, -4);
    ctx.quadraticCurveTo(16, -3, 18, 2);
    ctx.lineTo(18, 6);
    ctx.lineTo(-7, 6);
    ctx.closePath();
  };
  flat(ctx, boot, back ? "#161618" : look.shoe, 2.2, () => {
    ctx.fillStyle = "#3a3a3e";
    ctx.fillRect(-8, 3.2, 28, 4);
    line(ctx, [[-8, 3.2], [20, 3.2]], "#55555a", 1);
    curve(ctx, [11, -2.5], [9.5, 0.5], [11, 3], "#4a4a50", 1.2);
    for (const y of [-8.5, -6, -3.5]) line(ctx, [[1.5, y], [5.5, y + 0.6]], "#6a6a70", 1.1);
    line(ctx, [[-4, -8], [-3, -1]], "rgba(255,255,255,0.12)", 1.6);
  });
  ctx.restore();
}

function walkerLeg(ctx, look, hipX, footX, lift, back) {
  const fy = -4 - lift;
  const kx = (hipX + footX) / 2 + 3;
  const ky = -36 - lift / 2;
  noodle(ctx, [hipX, -72], [kx, ky], [footX, fy - 8], back ? look.pants : look.pants, 7.2, 2.2);
  if (!back) {
    oval(ctx, kx, ky, 3, 4, "rgba(30,36,44,0.35)", 0);
    line(ctx, [[footX - 3.6, fy - 12], [footX + 3.6, fy - 12]], "#2a3340", 1.3);
  }
  walkerBoot(ctx, footX, fy, look, back);
}

function drawWalkerHead(ctx, look, blink) {
  ctx.save();
  ctx.translate(4, -152);
  if (look.kind === "hare") {
    const ear = (x, y, tilt, tall) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(-6, 8);
        ctx.quadraticCurveTo(-7, -tall * 0.45, 0, -tall);
        ctx.quadraticCurveTo(7, -tall * 0.4, 6, 8);
        ctx.closePath();
      };
      flat(ctx, path, look.fur, 2, () => {
        ctx.fillStyle = "#e8c8c0";
        ctx.beginPath();
        ctx.moveTo(-2.4, 6);
        ctx.quadraticCurveTo(-2, -tall * 0.35, 0, -tall + 6);
        ctx.quadraticCurveTo(2.4, -tall * 0.3, 2.2, 6);
        ctx.fill();
      });
      ctx.restore();
    };
    ear(-8, -18, -0.12, 28);
    ear(8, -20, 0.16, 30);
  } else if (look.kind === "dog") {
    ctx.save();
    ctx.translate(-10, -8);
    ctx.rotate(-0.55);
    const flap = () => {
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.quadraticCurveTo(-10, 10, -4, 22);
      ctx.quadraticCurveTo(6, 18, 7, 4);
      ctx.closePath();
    };
    flat(ctx, flap, look.dark, 2, () => softShade(ctx, flap, 4, -2, -6, 18, 0.16));
    ctx.restore();
    ctx.save();
    ctx.translate(9, -12);
    ctx.rotate(0.4);
    oval(ctx, 0, 10, 6.6, 14, look.fur, 2);
    oval(ctx, 0.4, 11, 3, 8, "#e0b898", 0);
    ctx.restore();
  } else if (look.kind === "bird") {
    shape(ctx, [[-6, -20], [1, -36], [10, -18]], look.dark, 1.8);
    shape(ctx, [[-2, -20], [3, -30], [7, -18]], look.fur, 1.2);
  } else {
    oval(ctx, -11, -16, 9, 10, look.fur, 2);
    oval(ctx, 11, -18, 9.4, 10.4, look.fur, 2);
    oval(ctx, -11, -16, 4.4, 5, "#e8b8b0", 0);
    oval(ctx, 11, -18, 4.6, 5.2, "#e8b8b0", 0);
  }
  const skull = () => {
    ctx.beginPath();
    ctx.moveTo(-19, 7);
    ctx.bezierCurveTo(-23, -12, -11, -25, 4, -24);
    ctx.bezierCurveTo(17, -23, 23, -13, 23, -2);
    if (look.kind === "bird") {
      ctx.lineTo(32, 2);
      ctx.lineTo(50, 8);
      ctx.lineTo(32, 15);
    } else if (look.kind === "pig") {
      ctx.bezierCurveTo(34, 2, 44, 6, 42, 13);
      ctx.bezierCurveTo(36, 19, 24, 19, 16, 19);
    } else {
      ctx.bezierCurveTo(33, 0, 45, 4, 47, 9);
      ctx.bezierCurveTo(45, 16, 31, 19, 17, 20);
    }
    ctx.bezierCurveTo(3, 22, -12, 19, -18, 13);
    ctx.closePath();
  };
  flat(ctx, skull, look.fur, 2.4, () => {
    ctx.fillStyle = look.cream;
    ctx.beginPath();
    ctx.moveTo(-15, 8);
    ctx.quadraticCurveTo(8, 17, 20, 9);
    ctx.quadraticCurveTo(34, 8, 46, 12);
    ctx.lineTo(46, 28);
    ctx.lineTo(-17, 28);
    ctx.fill();
    if (look.kind === "dog") curve(ctx, [-8, -8], [-4, -2], [-8, 4], look.dark, 1.3);
    softShade(ctx, skull, 18, -20, -14, 18, 0.16);
  });
  if (look.kind === "bird") {
    shape(ctx, [[30, 4], [50, 8], [30, 13]], "#d8a24a", 1.6);
    line(ctx, [[34, 8], [46, 8.4]], "#a87830", 1);
  } else if (look.kind === "pig") {
    oval(ctx, 39, 10, 7.4, 5.6, look.dark, 1.6);
    oval(ctx, 36.6, 9.2, 1.3, 1.5, INK, 0);
    oval(ctx, 42, 9.6, 1.3, 1.5, INK, 0);
  } else {
    oval(ctx, look.kind === "hare" ? 43 : 46, 9, 3.6, 2.9, "#3a2a28", 1.6);
  }
  if (blink) {
    curve(ctx, [0, -5], [5, -2.4], [10, -5], INK, 1.8);
    curve(ctx, [12.4, -6], [17, -3.4], [21.4, -6], INK, 1.8);
  } else {
    oval(ctx, 5.2, -5.6, 5.2, 5.8, "#f4f0e8", 1.5);
    oval(ctx, 17.2, -6.4, 4.7, 5.3, "#f4f0e8", 1.5);
    oval(ctx, 6.4, -4.6, 1.9, 2.1, INK, 0);
    oval(ctx, 18.2, -5.4, 1.8, 2, INK, 0);
    oval(ctx, 7.1, -5.4, 0.7, 0.7, "#f7f4ee", 0);
    curve(ctx, [0.2, -12.2], [5.4, -14.6], [10.8, -12.4], INK, 1.35);
    curve(ctx, [12.4, -13.2], [16.8, -14.8], [21.2, -12.8], INK, 1.35);
  }
  if (look.kind === "hare") {
    line(ctx, [[34, 14], [34, 18.5]], INK, 1.25);
    line(ctx, [[38.4, 14], [38.4, 18.5]], INK, 1.25);
    line(ctx, [[36, 8], [52, 3]], INK, 1.05);
    line(ctx, [[36, 11], [53, 12]], INK, 1.05);
  } else if (look.kind !== "bird") {
    curve(ctx, [20, 14], [28, 12.2], [36, 13.6], INK, 1.7);
  }
  ctx.restore();
}

function drawWalker(ctx, actor) {
  const look = CAST[actor.kind];
  const phase = actor.t / 3.8;
  const walk = actor.walking ? Math.sin(phase) : 0;
  const bob = actor.walking ? -Math.abs(Math.cos(phase)) * 2 : Math.sin(actor.t / 36) * 0.6;
  const stride = 10;
  ctx.save();
  ctx.globalAlpha = actor.alpha;
  ctx.translate(actor.x, actor.y + bob);
  ctx.scale(actor.facing * actor.scale, actor.scale);
  shadow(ctx, 2, 4, 24, 5, 0.18 * actor.alpha);
  prop(() => {
    walkerLeg(ctx, look, -5, -8 - walk * stride, Math.max(0, -walk) * 3.4, true);
    walkerLeg(ctx, look, 6, 9 + walk * stride, Math.max(0, walk) * 3.4, false);
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-11, -126);
      ctx.quadraticCurveTo(2, -130, 13, -125);
      ctx.bezierCurveTo(18, -106, 18, -84, 14, -62);
      ctx.quadraticCurveTo(1, -56, -13, -62);
      ctx.bezierCurveTo(-17, -86, -16, -108, -11, -126);
      ctx.closePath();
    };
    flat(ctx, body, look.shirt, 2.4, () => {
      line(ctx, [[4, -124], [5, -62]], INK, 1.25);
      line(ctx, [[5.6, -122], [6.6, -64]], "rgba(255,255,255,0.22)", 0.9);
      ctx.beginPath();
      ctx.rect(6, -112, 8, 6);
      fillInk(ctx, look.shirtDark, 1.05);
      ctx.beginPath();
      ctx.rect(-9, -110, 8, 5);
      fillInk(ctx, "#f4f0e6", 1);
      line(ctx, [[-7.4, -107.6], [-3, -107.6]], "#8a3030", 1.05);
      oval(ctx, -5, -92, 4, 6, "rgba(255,255,255,0.12)", 0);
      oval(ctx, 9, -78, 3.2, 2.2, "rgba(30,30,30,0.18)", 0);
      softShade(ctx, body, 14, -122, -14, -64, 0.18);
    });
    shape(ctx, [[-8, -127], [3, -124], [0, -118], [-10, -122]], look.shirtDark, 1.4);
    shape(ctx, [[12, -126], [4, -124], [9, -118], [13, -123]], look.shirtDark, 1.4);
    oval(ctx, 3, -130, 5.8, 4.8, look.fur, 1.6);
    const swing = actor.walking ? walk * 10 : 0;
    walkerArm(ctx, look, -9, -116, -8 - swing, -78, true);
    drawWalkerHead(ctx, look, actor.t % 150 < 7);
    walkerArm(ctx, look, 12, -116, 16 + swing, -76, false);
  });
  ctx.restore();
}

function addPass(list, t, start, dur, kind, from, to, y, facing) {
  if (t < start || t > start + dur) return;
  const k = (t - start) / dur;
  list.push({
    kind,
    x: lerp(from, to, k),
    y,
    facing,
    walking: true,
    scale: 1,
    alpha: 1,
    t,
    door: -1,
    doorOpen: 0,
  });
}

function addDoorTrip(list, t, start, kind, door, fromX, y, goingIn) {
  const walk = 90;
  const slip = 36;
  const doorX = SIDE_DOORS[door].x + SIDE_DOORS[door].w / 2;
  const end = start + walk + slip;
  if (t < start || t > end) return;
  const facing = goingIn ? (doorX >= fromX ? 1 : -1) : (fromX >= doorX ? 1 : -1);
  let x = doorX;
  let scale = 1;
  let alpha = 1;
  let ay = y;
  let doorOpen = 0;
  let walking = true;
  if (goingIn) {
    if (t < start + walk) {
      const k = (t - start) / walk;
      x = lerp(fromX, doorX, k);
    } else {
      const k = (t - start - walk) / slip;
      x = doorX;
      scale = lerp(1, 0.78, k);
      alpha = k < 0.78 ? 1 : 1 - (k - 0.78) / 0.22;
      ay = lerp(y, y - 16, k);
      doorOpen = k < 0.78 ? 1 : 1 - (k - 0.78) / 0.22;
      walking = k < 0.7;
    }
  } else if (t < start + slip) {
    const k = (t - start) / slip;
    x = doorX;
    scale = lerp(0.78, 1, k);
    alpha = k < 0.18 ? k / 0.18 : 1;
    ay = lerp(y - 16, y, k);
    doorOpen = k < 0.4 ? k / 0.4 : 1;
    walking = k > 0.25;
  } else {
    const k = (t - start - slip) / walk;
    x = lerp(doorX, fromX, k);
    doorOpen = k < 0.2 ? 1 - k / 0.2 : 0;
  }
  list.push({ kind, x, y: ay, facing, walking, scale, alpha, t, door, doorOpen });
}

function corridorActors(t) {
  const period = 1080;
  const u = ((t % period) + period) % period;
  const list = [];
  addPass(list, u, 0, 250, "hare", -60, 1020, 386, 1);
  addPass(list, u, 36, 250, "dog", 1020, -60, 402, -1);
  addDoorTrip(list, u, 280, "bird", 1, 900, 390, true);
  addDoorTrip(list, u, 470, "pig", 0, 80, 394, false);
  addPass(list, u, 620, 230, "hare", 1020, -60, 400, -1);
  addPass(list, u, 660, 240, "dog", -60, 1020, 386, 1);
  addDoorTrip(list, u, 860, "bird", 2, 200, 392, true);
  return list;
}

function drawCorridorRoom(ctx) {
  bg(() => {
    ctx.fillStyle = "#d5dbe2";
    ctx.fillRect(0, 0, W, 330);
    shape(ctx, [[0, 0], [W, 0], [840, 56], [120, 56]], "#e4e8ec", 0);
    shape(ctx, [[0, 0], [120, 56], [120, 318], [0, 430]], "#c8ced6", 0);
    shape(ctx, [[W, 0], [840, 56], [840, 318], [W, 430]], "#bec4cc", 0);
    shape(ctx, [[120, 56], [840, 56], [840, 318], [120, 318]], "#dfe4ea", 2.4);
    const floor = [[0, 430], [120, 318], [840, 318], [960, 430], [960, 540], [0, 540]];
    shape(ctx, floor, "#b6b2a8", 0);
    ctx.save();
    poly(ctx, floor);
    ctx.clip();
    for (let i = -14; i <= 14; i++) line(ctx, [[480 + i * 48, 318], [480 + i * 124, 540]], "rgba(80,76,70,0.22)", 1.5);
    for (const y of [348, 388, 436, 494]) line(ctx, [[0, y], [W, y]], "rgba(80,76,70,0.18)", 1.4);
    for (const [x, y, rx, ry] of CORRIDOR_WEAR) oval(ctx, x, y, rx, ry, "rgba(90,80,70,0.16)", 0);
    ctx.restore();
    weather(ctx, () => poly(ctx, [[0, 0], [W, 0], [W, H], [0, H]]), 0, 0, W, H, 1.02);
    softShade(ctx, () => poly(ctx, [[120, 56], [840, 56], [840, 318], [120, 318]]), 120, 56, 120, 318, 0.08);
    softShade(ctx, () => poly(ctx, floor), 480, H, 480, 318, 0.16);
    softShade(ctx, () => poly(ctx, [[0, 0], [120, 56], [120, 318], [0, 430]]), 0, 200, 120, 240, 0.1);
    softShade(ctx, () => poly(ctx, [[W, 0], [840, 56], [840, 318], [W, 430]]), W, 200, 840, 240, 0.12);
    shape(ctx, [[120, 308], [840, 308], [840, 318], [120, 318]], "#ece7dc", 2.3);
    line(ctx, [[0, 0], [120, 56], [120, 318]], null, 3.1);
    line(ctx, [[W, 0], [840, 56], [840, 318]], null, 3.1);
    line(ctx, [[120, 56], [840, 56]], null, 3.1);
    rect(ctx, 300, 18, 360, 12, "#eef3f4", 2.3);
    rect(ctx, 314, 21, 332, 6, "#f7fbe8", 0);
    rect(ctx, 360, 78, 70, 52, "#c4b49a", 2.2);
    rect(ctx, 368, 86, 24, 20, "#f4f0e6", 1.3);
    rect(ctx, 398, 92, 22, 24, "#e8d8a8", 1.3);
    for (const [x, y, len] of [[200, 150, 16], [540, 190, 18], [760, 250, 14]]) {
      curve(ctx, [x, y], [x + len / 2, y - 2], [x + len, y + 2], "rgba(90,70,50,0.2)", 2);
    }
    ctx.beginPath();
    ctx.roundRect(668, 214, 16, 40, 5);
    fillInk(ctx, "#c0503e", 2);
    rect(ctx, 672, 206, 8, 8, "#3c4248", 1.5);
    oval(ctx, 300, 470, 16, 5, "rgba(70,60,50,0.16)", 0);
  });
}

function drawPaleDoor(ctx, door, open) {
  withInk(BG_INK, 0.5, () => {
    const { x, y, w, h } = door;
    shape(ctx, [[x - 6, y - 6], [x + w + 6, y - 6], [x + w + 6, y + h], [x - 6, y + h]], "#d8d4cc", 2.6);
    if (open > 0.02) {
      ctx.fillStyle = "#2a3038";
      ctx.fillRect(x, y, w, h);
      const swing = open * 36;
      shape(ctx, [[x, y], [x + w - swing, y + open * 6], [x + w - swing * 0.92, y + h - open * 2], [x, y + h]], "#b0b4ba", 2.2);
    } else {
      const leaf = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
      flat(ctx, leaf, "#b4b8be", 2.3, () => {
        weather(ctx, leaf, x, y, w, h, 0.55);
      });
      oval(ctx, x + w - 12, y + h * 0.52, 2.6, 2.6, "#d8dce0", 0);
    }
  });
}

function drawCorridorExit(ctx) {
  prop(() => {
    const x = 40, y = 130, w = 110, h = 200;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.1);
    const door = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
    flat(ctx, door, "#7d858e", 2.8, () => {
      softShade(ctx, door, x, y, x + w, y + h, 0.16);
      weather(ctx, door, x, y, w, h, 0.75);
      text(ctx, "EMPFANG", x + w / 2, y + 28, 11, "#eef2f4", "center");
    });
  });
}

function drawOfficeDoor(ctx, open) {
  prop(() => {
    const x = 700, y = 108, w = 132, h = 214;
    shape(ctx, [[x - 8, y - 8], [x + w + 8, y - 8], [x + w + 8, y + h], [x - 8, y + h]], "#d8d2c6", 3.2);
    if (open > 0.02) {
      rect(ctx, x + 14, y + 14, w - 28, h - 14, "#1c2228", 0);
      const swing = open * 58;
      const leaf = () => poly(ctx, [[x + 14, y + 14], [x + w - 14 - swing, y + 20 + open * 6], [x + w - 14 - swing, y + h - 6], [x + 14, y + h]]);
      flat(ctx, leaf, "#6e7680", 2.5, () => {
        weather(ctx, leaf, x, y, w, h, 0.75);
      });
    } else {
      const door = () => { ctx.beginPath(); ctx.rect(x + 14, y + 14, w - 28, h - 14); };
      flat(ctx, door, "#6e7680", 2.6, () => {
        softShade(ctx, door, x, y, x + w, y + h, 0.16);
        weather(ctx, door, x, y, w, h, 0.75);
        text(ctx, "HAUSMEISTER", x + w / 2, y + 48, 11, "#eef2f4", "center");
      });
      line(ctx, [[x + w - 32, y + 112], [x + w - 32, y + 138]], "#d8dce0", 3);
    }
    ctx.beginPath();
    ctx.roundRect(x + w + 8, y + 92, 16, 30, 3);
    fillInk(ctx, "#2e3238", 2);
    oval(ctx, x + w + 16, y + 104, 3, 3, "#7fe0d0", 0);
  });
}

export function drawCorridor(ctx, state, layer, drawPlayer) {
  const actors = corridorActors(state.t);
  const opens = [0, 0, 0];
  for (const actor of actors) {
    if (actor.door >= 0) opens[actor.door] = Math.max(opens[actor.door], actor.doorOpen);
  }
  drawCorridorRoom(ctx);
  layer(ctx, state, "empfang", (c = ctx) => drawCorridorExit(c));
  SIDE_DOORS.forEach((door, i) => {
    shadow(ctx, door.x + door.w / 2, door.y + door.h + 8, door.w * 0.55, 7, 0.16);
    drawPaleDoor(ctx, door, opens[i]);
  });
  layer(ctx, state, "buero", (c = ctx) => drawOfficeDoor(c, state.doorOpen || 0));
  const ordered = [...actors].sort((a, b) => a.y - b.y);
  for (const actor of ordered) drawWalker(ctx, actor);
  drawPlayer();
  film(ctx);
}

export function drawBuildingPass(ctx, state, t, outward, drawPlayer) {
  const open = Math.min(1, t / 10) * (1 - Math.min(1, Math.max(0, (t - 28) / 12)));
  const step = Math.min(1, Math.max(0, (t - 10) / 16));
  if (!outward) {
    // Drawn by the lot caller. This helper only exposes the timing.
  }
  return { open, step };
}

export function drawReceptionPass(ctx, state, t, drawPlayer) {
  const open = Math.min(1, t / 10) * (1 - Math.min(1, Math.max(0, (t - 28) / 12)));
  const step = Math.min(1, Math.max(0, (t - 10) / 16));
  drawReception(ctx, { ...state, doorOpen: open }, (c, s, id, fn) => fn(c), () => {
    if (step > 0.8) return;
    fox(ctx, state, state.playerX + (830 - state.playerX) * step, 392 - 16 * step, { facing: 1, walking: step < 1 });
  });
}
