import { BG_INK, INK, curve, fillInk, flat, lerp, line, oval, seeded, shadow, shape, softShade, weather, withInk } from "./art.js?v=live-check";
import { drawFoxHead, OVERALL } from "./fox.js?v=smoker-fingers-down";

export const FOX_CAR = { body: "#7d9a90", light: "#9aafa6", dark: "#647d75", worn: true };

const DIRT = "rgba(96,78,58,0.42)";
const DIRT_DARK = "rgba(74,60,46,0.5)";
const RUST = "rgba(140,84,52,0.6)";
const SCUFF = "rgba(236,232,220,0.55)";
const CREASE = "rgba(40,50,48,0.5)";

function dent(ctx, x, y, rx, ry) {
  oval(ctx, x, y, rx, ry, "rgba(40,52,50,0.28)", 0, -0.2);
  oval(ctx, x + rx * 0.25, y + ry * 0.3, rx * 0.6, ry * 0.5, "rgba(220,230,224,0.22)", 0, -0.2);
  curve(ctx, [x - rx, y], [x - rx * 0.3, y - ry * 1.3], [x + rx * 0.7, y - ry * 0.6], CREASE, 2.6);
}

function grime(ctx, x0, x1, y0, y1, seed) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, "rgba(96,78,58,0)");
  g.addColorStop(1, "rgba(96,78,58,0.6)");
  ctx.fillStyle = g;
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const rnd = seeded(seed);
  for (let i = 0; i < 46; i++) {
    const x = lerp(x0, x1, rnd());
    const y = lerp(y0, y1, Math.sqrt(rnd()));
    const r = 1 + rnd() * 3.2;
    oval(ctx, x, y, r * 1.4, r, rnd() > 0.5 ? DIRT : DIRT_DARK, 0);
  }
}

function scuffs(ctx, x, y, len, n = 3) {
  for (let i = 0; i < n; i++) {
    const o = i * 3.5;
    curve(ctx, [x + i * 3, y + o], [x + len / 2, y + o - 2], [x + len - i * 4, y + o + 1], i % 2 ? CREASE : SCUFF, 2.2);
  }
}

function trashCup(ctx, x, y, s = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  shape(ctx, [[-6, -14], [6, -14], [4.5, 0], [-4.5, 0]], "#e6e0d2", 2);
  shape(ctx, [[-5.5, -10], [5.5, -10], [5, -5], [-5, -5]], "#a07a58", 0);
  shape(ctx, [[-7, -17], [7, -17], [7, -14], [-7, -14]], "#f2eee6", 1.8);
  ctx.restore();
}

function crumpled(ctx, x, y, r, color) {
  shape(ctx, [[x - r, y], [x - r * 0.5, y - r * 0.8], [x + r * 0.3, y - r], [x + r, y - r * 0.2], [x + r * 0.6, y + r * 0.6], [x - r * 0.4, y + r * 0.7]], color, 1.8);
  line(ctx, [[x - r * 0.4, y - r * 0.3], [x + r * 0.1, y + r * 0.1], [x + r * 0.5, y - r * 0.2]], "rgba(60,50,40,0.35)", 1.4);
}

const GLASS = "#3d4a5c";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wheel(ctx, x, spin, worn = false) {
  oval(ctx, x, -30, 30, 30, "#24262a", 3);
  oval(ctx, x, -30, 19, 19, worn ? "#9c9a94" : "#b9bec4", 2.2);
  ctx.save();
  ctx.translate(x, -30);
  ctx.rotate(spin);
  for (let i = 0; i < 5; i++) {
    ctx.rotate((Math.PI * 2) / 5);
    shape(ctx, [[-3, -5], [3, -5], [5, -16], [-5, -16]], "#6c727a", 0);
  }
  ctx.restore();
  oval(ctx, x, -30, 5, 5, "#d6dadf", 1.6);
  if (worn) {
    oval(ctx, x - 8, -24, 7, 4, DIRT, 0, 0.4);
    oval(ctx, x + 9, -38, 5, 3, DIRT, 0, -0.3);
    curve(ctx, [x - 16, -36], [x - 14, -44], [x - 6, -47], SCUFF, 2.2);
  }
}

function cabinPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(-128, -92);
  ctx.quadraticCurveTo(-112, -150, -70, -156);
  ctx.lineTo(28, -156);
  ctx.quadraticCurveTo(62, -152, 104, -96);
  ctx.closePath();
}

function frontWindow(ctx) {
  ctx.beginPath();
  ctx.moveTo(-14, -100);
  ctx.lineTo(-14, -146);
  ctx.lineTo(26, -146);
  ctx.quadraticCurveTo(54, -142, 88, -100);
  ctx.closePath();
}

function rearWindow(ctx) {
  ctx.beginPath();
  ctx.moveTo(-110, -100);
  ctx.quadraticCurveTo(-98, -140, -66, -146);
  ctx.lineTo(-24, -146);
  ctx.lineTo(-24, -100);
  ctx.closePath();
}

function bodyPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(-168, -34);
  ctx.quadraticCurveTo(-176, -70, -158, -90);
  ctx.quadraticCurveTo(-150, -98, -128, -100);
  ctx.lineTo(104, -102);
  ctx.quadraticCurveTo(150, -96, 166, -78);
  ctx.quadraticCurveTo(176, -60, 170, -34);
  ctx.quadraticCurveTo(166, -24, 150, -24);
  ctx.lineTo(-154, -24);
  ctx.quadraticCurveTo(-166, -24, -168, -34);
  ctx.closePath();
}

function doorPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(-19, -151);
  ctx.lineTo(28, -151);
  ctx.quadraticCurveTo(60, -147, 98, -98);
  ctx.lineTo(92, -32);
  ctx.lineTo(-19, -32);
  ctx.closePath();
}

function drawSeatedFox(ctx, t) {
  ctx.save();
  ctx.translate(-2, -112);
  ctx.scale(0.62, 0.62);
  ctx.beginPath();
  ctx.roundRect(-16, 14, 30, 40, 8);
  fillInk(ctx, OVERALL, 3);
  drawFoxHead(ctx, { glasses: false, blink: t % 150 < 8, tilt: 0, mood: "alert" });
  ctx.restore();
}

function openDoor(ctx, open, { body, dark, worn }) {
  // Hinged at the front, swinging out toward the viewer.
  const hinge = 96;
  const free = lerp(-19, 140, open);
  const drop = 20 * open;
  const lift = 4 * open;
  const map = (x, y) => {
    const u = (hinge - x) / (hinge + 19);
    return [lerp(hinge, free, u), y + u * lerp(-lift, drop, (y + 151) / 119)];
  };
  const quad = (pts) => pts.map(([x, y]) => map(x, y));
  shape(ctx, quad([[-19, -151], [28, -151], [62, -132], [96, -98], [92, -32], [-19, -32]]), open > 0.5 ? dark : body, 3.5);
  shape(ctx, quad([[-14, -100], [-14, -146], [26, -146], [58, -128], [88, -100]]), "rgba(110,128,150,0.75)", 2.4);
  if (open > 0.5) {
    shape(ctx, quad([[-8, -90], [80, -90], [78, -42], [-8, -42]]), "#4a5058", 2);
    if (worn) {
      shape(ctx, quad([[4, -66], [70, -66], [68, -48], [6, -48]]), "#353a42", 1.8);
      shape(ctx, quad([[14, -76], [30, -74], [28, -60], [14, -60]]), "#d8d0bc", 1.6);
      shape(ctx, quad([[40, -80], [52, -80], [52, -60], [40, -60]]), "#b85a4a", 1.6);
      shape(ctx, quad([[0, -86], [30, -84], [24, -76], [4, -78]]), "rgba(90,64,44,0.45)", 0);
    }
  }
}

export function drawCarDoor(ctx, x, y, { scale = 1, facing = 1, colors = FOX_CAR, door = 0, tilt = 0 } = {}) {
  if (door <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  ctx.rotate(tilt);
  withInk(BG_INK, 0.55, () => openDoor(ctx, door, colors));
  ctx.restore();
}

// A compact self-driving hatchback seen from the side, facing right.
// The origin sits on the ground under the middle of the car.
export function drawCar(ctx, x, y, opts = {}) {
  const {
    scale = 1,
    facing = 1,
    colors = FOX_CAR,
    door = 0,
    driver = false,
    spin = 0,
    lights = false,
    t = 0,
    tilt = 0,
    pale = false,
    sensor = true,
  } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  shadow(ctx, 0, 0, 180, 14, 0.24);
  ctx.rotate(tilt);
  withInk(BG_INK, pale ? 0.4 : 0.55, () => {
    const { body, light, dark } = colors;
    // Far side of the roof and hood, for a little depth.
    shape(ctx, [[-70, -156], [-56, -166], [40, -166], [28, -156]], light, 3);
    shape(ctx, [[28, -156], [40, -166], [116, -106], [104, -96]], GLASS, 3);
    shape(ctx, [[104, -102], [116, -112], [172, -88], [160, -82]], light, 3);
    shape(ctx, [[-158, -90], [-146, -100], [-118, -108], [-128, -100]], light, 3);

    if (sensor) {
      roundRect(ctx, -40, -176, 44, 12, 6);
      fillInk(ctx, "#3c4248", 2.6);
      ctx.fillStyle = lights ? "#7fe0d0" : "#4f8a82";
      ctx.fillRect(-32, -171, 28, 2.5);
    }

    flat(ctx, () => cabinPath(ctx), body, 3.5, () => {
      softShade(ctx, () => cabinPath(ctx), -100, -156, 60, -96, 0.12);
      if (colors.worn) {
        oval(ctx, -40, -152, 40, 5, "rgba(230,230,220,0.25)", 0);
        oval(ctx, -118, -104, 8, 4, RUST, 0);
      }
    });
    flat(ctx, () => rearWindow(ctx), GLASS, 2.6, () => {
      if (colors.worn) {
        // Clutter piled on the back seat.
        shape(ctx, [[-104, -98], [-100, -118], [-74, -122], [-70, -98]], "#b8946c", 2);
        shape(ctx, [[-72, -98], [-68, -112], [-40, -110], [-36, -98]], "#7a8a9a", 2);
        crumpled(ctx, -58, -114, 7, "#e0d8c4");
        crumpled(ctx, -86, -122, 5, "#c86a5a");
        trashCup(ctx, -34, -100, 0.9, 0.3);
        ctx.fillStyle = "rgba(60,74,92,0.35)";
        ctx.fillRect(-120, -150, 100, 60);
        ctx.fillStyle = "rgba(120,104,84,0.25)";
        ctx.fillRect(-120, -108, 100, 10);
      }
      line(ctx, [[-90, -100], [-60, -146]], "rgba(200,220,240,0.22)", 10);
    });

    flat(ctx, () => bodyPath(ctx), body, 3.5, () => {
      ctx.fillStyle = dark;
      ctx.fillRect(-180, -44, 360, 24);
      line(ctx, [[-160, -86], [160, -84]], light, 4);
      softShade(ctx, () => bodyPath(ctx), -100, -100, 80, -24, 0.14);
      weather(ctx, () => bodyPath(ctx), -176, -104, 352, 82, colors.worn ? 1 : 0.4);
      if (colors.worn) {
        // Faded, mismatched paint.
        oval(ctx, -60, -78, 46, 12, "rgba(225,228,218,0.2)", 0);
        oval(ctx, 40, -70, 36, 14, "rgba(225,228,218,0.16)", 0);
        shape(ctx, [[104, -96], [150, -90], [160, -60], [112, -62]], "rgba(150,150,146,0.55)", 0);
        line(ctx, [[104, -96], [112, -62], [160, -60]], "rgba(60,60,60,0.25)", 2);
        dent(ctx, -58, -64, 16, 9);
        dent(ctx, 30, -58, 12, 7);
        dent(ctx, -150, -60, 9, 6);
        scuffs(ctx, -90, -50, 40);
        scuffs(ctx, 0, -74, 34, 2);
        scuffs(ctx, 120, -70, 30);
        curve(ctx, [-140, -62], [-128, -56], [-118, -60], CREASE, 2.6);
        curve(ctx, [120, -50], [132, -54], [142, -50], CREASE, 2.4);
        for (const [x, y, r] of [[-80, -36, 7], [-150, -40, 6], [70, -38, 6], [150, -42, 5], [-30, -40, 4]]) {
          oval(ctx, x, y, r * 1.5, r * 0.7, RUST, 0);
          oval(ctx, x + 2, y + 1, r * 0.7, r * 0.35, "rgba(100,58,36,0.6)", 0);
        }
        grime(ctx, -180, 180, -70, -22, 7);
        for (const [x, len] of [[-70, 18], [-40, 12], [20, 16], [60, 10]]) line(ctx, [[x, -98], [x + 1, -98 + len]], "rgba(96,78,58,0.3)", 3);
      }
    });

    // Rear door seam and handle.
    line(ctx, [[-19, -100], [-19, -32]], null, 2.4);
    line(ctx, [[-112, -100], [-100, -62]], null, 2.2);
    line(ctx, [[-96, -88], [-82, -88]], "#2e3238", 4);

    // Lights.
    shape(ctx, [[140, -84], [166, -76], [168, -70], [138, -78]], lights ? "#fff6d8" : "#dfe6ea", 2);
    shape(ctx, [[-170, -80], [-150, -84], [-150, -76], [-171, -72]], lights ? "#ff5a4a" : "#b84a42", 2);
    line(ctx, [[-150, -30], [150, -30]], "#2e3238", 5);
    if (colors.worn) {
      // Duct tape holding the rear bumper.
      shape(ctx, [[-170, -50], [-146, -56], [-144, -48], [-168, -42]], "#a8acb0", 1.8);
      shape(ctx, [[-168, -42], [-150, -54], [-146, -50], [-164, -38]], "#9a9ea2", 1.6);
      line(ctx, [[150, -80], [156, -74], [152, -70]], CREASE, 1.8);
    }

    // Front door.
    if (door > 0.01) {
      flat(ctx, () => doorPath(ctx), "#2c3036", 3, () => {
        ctx.fillStyle = "#3e434b";
        ctx.fillRect(-20, -60, 120, 30);
        roundRect(ctx, -12, -136, 18, 80, 8);
        fillInk(ctx, "#555b64", 2);
        roundRect(ctx, -10, -66, 52, 14, 6);
        fillInk(ctx, "#555b64", 2);
        if (colors.worn) {
          oval(ctx, 18, -60, 9, 3, "rgba(90,64,44,0.5)", 0);
          shape(ctx, [[62, -84], [96, -84], [94, -34], [66, -34]], "#3a3f46", 2);
          trashCup(ctx, 72, -84, 0.8, -0.1);
          trashCup(ctx, 60, -36, 1, 1.3);
          crumpled(ctx, 44, -40, 6, "#e0d8c4");
          crumpled(ctx, 76, -42, 5, "#d0a040");
        }
        if (driver) withInk(INK, 1.3, () => drawSeatedFox(ctx, t));
      });
      if (!opts.deferDoor) openDoor(ctx, door, colors);
    } else {
      flat(ctx, () => frontWindow(ctx), GLASS, 2.6, () => {
        roundRect(ctx, -10, -138, 12, 40, 5);
        ctx.fillStyle = "#2a303a";
        ctx.fill();
        if (driver) withInk(INK, 1.3, () => drawSeatedFox(ctx, t));
        if (colors.worn) {
          shape(ctx, [[50, -98], [56, -108], [92, -108], [92, -98]], "#2a2e34", 0);
          trashCup(ctx, 62, -106, 0.8, 0.15);
          crumpled(ctx, 74, -108, 4.5, "#e0d8c4");
        }
        ctx.fillStyle = "rgba(60,74,92,0.28)";
        ctx.fillRect(-20, -150, 120, 60);
        line(ctx, [[10, -100], [40, -146]], "rgba(200,220,240,0.2)", 10);
      });
      line(ctx, [[98, -98], [92, -32]], null, 2.4);
      line(ctx, [[-6, -88], [8, -88]], "#2e3238", 4);
      oval(ctx, 84, -104, 9, 5, colors.worn ? "#8e9092" : body, 2.2, colors.worn ? 0.25 : 0);
    }

    for (const wx of [-108, 108]) {
      ctx.beginPath();
      ctx.arc(wx, -30, 36, Math.PI, 0);
      ctx.fillStyle = "#1e2024";
      ctx.fill();
      wheel(ctx, wx, spin, colors.worn);
    }
  });
  if (lights) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.translate(170, -74);
    ctx.scale(1, 0.4);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 120);
    g.addColorStop(0, "rgba(255,240,200,0.4)");
    g.addColorStop(1, "rgba(255,240,200,0)");
    ctx.fillStyle = g;
    ctx.fillRect(-120, -120, 240, 240);
    ctx.restore();
  }
  ctx.restore();
}

// A car seen from behind, used in traffic.
export function drawCarRear(ctx, x, y, scale, colors, opts = {}) {
  const { driver = false, sensor = true, pale = false, lean = 0 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  shadow(ctx, 0, 0, 110, 12, 0.26);
  ctx.rotate(lean);
  withInk(BG_INK, pale ? 0.4 : 0.55, () => {
    const { body, light, dark } = colors;
    for (const s of [-1, 1]) {
      roundRect(ctx, s * 78 - 16, -40, 32, 40, 6);
      fillInk(ctx, "#24262a", 3);
    }
    const cabin = () => {
      ctx.beginPath();
      ctx.moveTo(-84, -96);
      ctx.quadraticCurveTo(-74, -160, -50, -164);
      ctx.lineTo(50, -164);
      ctx.quadraticCurveTo(74, -160, 84, -96);
      ctx.closePath();
    };
    if (sensor) {
      roundRect(ctx, -24, -178, 48, 14, 7);
      fillInk(ctx, "#3c4248", 2.6);
      ctx.fillStyle = "#7fe0d0";
      ctx.fillRect(-16, -172, 32, 2.5);
    }
    flat(ctx, cabin, body, 3.5);
    const glass = () => {
      ctx.beginPath();
      ctx.moveTo(-70, -104);
      ctx.quadraticCurveTo(-62, -150, -44, -154);
      ctx.lineTo(44, -154);
      ctx.quadraticCurveTo(62, -150, 70, -104);
      ctx.closePath();
    };
    flat(ctx, glass, GLASS, 2.6, () => {
      if (colors.worn) {
        shape(ctx, [[-70, -102], [-66, -116], [-10, -112], [10, -118], [70, -114], [72, -102]], "#4a4e56", 0);
        crumpled(ctx, 30, -116, 8, "#e0d8c4");
        crumpled(ctx, 50, -114, 6, "#c86a5a");
        trashCup(ctx, 8, -112, 1, -0.4);
        shape(ctx, [[-68, -104], [-64, -124], [-50, -126], [-48, -104]], "#b8946c", 1.8);
      }
      if (driver) {
        withInk(INK, 1.2, () => {
          ctx.save();
          ctx.translate(-30, -118);
          roundRect(ctx, -13, 8, 26, 20, 6);
          fillInk(ctx, OVERALL, 2.5);
          shape(ctx, [[-11, -6], [-10, -24], [-1, -10]], "#e2813a", 2.5);
          shape(ctx, [[11, -6], [10, -24], [1, -10]], "#e2813a", 2.5);
          oval(ctx, 0, -2, 12, 11, "#e2813a", 2.5);
          ctx.restore();
        });
        ctx.fillStyle = "rgba(60,74,92,0.35)";
        ctx.fillRect(-80, -160, 160, 60);
      }
      line(ctx, [[10, -104], [40, -154]], "rgba(200,220,240,0.2)", 10);
      if (colors.worn) {
        ctx.fillStyle = "rgba(120,104,84,0.3)";
        ctx.fillRect(-80, -112, 160, 10);
        line(ctx, [[-60, -140], [-48, -132], [-52, -124]], "rgba(220,230,240,0.4)", 1.6);
      }
    });
    const shell = () => roundRect(ctx, -100, -104, 200, 84, 22);
    flat(ctx, shell, body, 3.5, () => {
      ctx.fillStyle = light;
      ctx.fillRect(-100, -104, 200, 10);
      ctx.fillStyle = dark;
      ctx.fillRect(-100, -46, 200, 30);
      weather(ctx, shell, -100, -104, 200, 84, colors.worn ? 1 : 0.4);
      if (colors.worn) {
        oval(ctx, -50, -66, 34, 10, "rgba(225,228,218,0.2)", 0);
        shape(ctx, [[40, -76], [100, -76], [100, -46], [46, -48]], "rgba(150,150,146,0.5)", 0);
        dent(ctx, -56, -62, 14, 8);
        dent(ctx, 66, -60, 10, 6);
        scuffs(ctx, -80, -50, 36);
        scuffs(ctx, 36, -70, 40, 2);
        for (const [x, y, r] of [[-84, -40, 6], [-30, -36, 5], [40, -38, 6], [86, -44, 5]]) oval(ctx, x, y, r * 1.5, r * 0.7, RUST, 0);
        grime(ctx, -100, 100, -64, -20, 19);
      }
    });
    roundRect(ctx, -88, -86, 176, 8, 4);
    fillInk(ctx, "#ff5a4a", 1.8);
    roundRect(ctx, -24, -66, 48, 14, 2);
    fillInk(ctx, "#e8e8e2", 1.8);
    ctx.fillStyle = "#3a6ea8";
    ctx.fillRect(-23, -65, 6, 12);
    if (colors.worn) {
      curve(ctx, [40, -56], [52, -50], [64, -54], CREASE, 2.6);
      oval(ctx, 6, -56, 12, 3, DIRT, 0);
      shape(ctx, [[-98, -40], [-70, -46], [-68, -38], [-96, -32]], "#a8acb0", 1.8);
      line(ctx, [[60, -86], [66, -82], [62, -78]], CREASE, 1.8);
    }
    for (const s of [-1, 1]) oval(ctx, s * 96, -108, 10, 6, body, 2.2);
  });
  ctx.restore();
}

// A car seen from the front, used when it rolls out of the home garage.
export function drawCarFront(ctx, x, y, scale, colors, opts = {}) {
  const { driver = false, sensor = true, pale = false, lean = 0, lights = false, t = 0 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  shadow(ctx, 0, 0, 110, 12, 0.26);
  ctx.rotate(lean);
  withInk(BG_INK, pale ? 0.4 : 0.55, () => {
    const { body, light, dark } = colors;
    for (const s of [-1, 1]) {
      roundRect(ctx, s * 78 - 16, -40, 32, 40, 6);
      fillInk(ctx, "#24262a", 3);
    }
    const cabin = () => {
      ctx.beginPath();
      ctx.moveTo(-84, -96);
      ctx.quadraticCurveTo(-74, -160, -50, -164);
      ctx.lineTo(50, -164);
      ctx.quadraticCurveTo(74, -160, 84, -96);
      ctx.closePath();
    };
    if (sensor) {
      roundRect(ctx, -24, -178, 48, 14, 7);
      fillInk(ctx, "#3c4248", 2.6);
      ctx.fillStyle = lights ? "#7fe0d0" : "#4f8a82";
      ctx.fillRect(-16, -172, 32, 2.5);
    }
    flat(ctx, cabin, body, 3.5);
    const glass = () => {
      ctx.beginPath();
      ctx.moveTo(-70, -104);
      ctx.quadraticCurveTo(-62, -150, -44, -154);
      ctx.lineTo(44, -154);
      ctx.quadraticCurveTo(62, -150, 70, -104);
      ctx.closePath();
    };
    flat(ctx, glass, GLASS, 2.6, () => {
      if (driver) {
        withInk(INK, 1.2, () => {
          ctx.save();
          // Driver sits on the car's left, which is the viewer's right from the front.
          ctx.translate(28, -118);
          ctx.scale(0.72, 0.72);
          roundRect(ctx, -16, 16, 32, 22, 7);
          fillInk(ctx, OVERALL, 2.5);
          drawFoxHead(ctx, { glasses: false, blink: t % 150 < 8, tilt: 0, mood: "alert" });
          ctx.restore();
        });
        ctx.fillStyle = "rgba(60,74,92,0.28)";
        ctx.fillRect(-80, -160, 160, 58);
      }
      line(ctx, [[-36, -108], [-8, -152]], "rgba(200,220,240,0.22)", 10);
      if (colors.worn) {
        line(ctx, [[42, -142], [54, -134], [50, -126]], "rgba(220,230,240,0.4)", 1.6);
        ctx.fillStyle = "rgba(120,104,84,0.28)";
        ctx.fillRect(-70, -112, 140, 8);
      }
    });
    const hood = () => {
      ctx.beginPath();
      ctx.moveTo(-92, -104);
      ctx.lineTo(92, -104);
      ctx.quadraticCurveTo(104, -92, 100, -78);
      ctx.lineTo(-100, -78);
      ctx.quadraticCurveTo(-104, -92, -92, -104);
      ctx.closePath();
    };
    flat(ctx, hood, light, 2.8, () => {
      if (colors.worn) {
        oval(ctx, -20, -92, 28, 6, "rgba(225,228,218,0.22)", 0);
        dent(ctx, 36, -90, 12, 5);
      }
    });
    const shell = () => roundRect(ctx, -100, -86, 200, 70, 20);
    flat(ctx, shell, body, 3.5, () => {
      ctx.fillStyle = dark;
      ctx.fillRect(-100, -42, 200, 26);
      weather(ctx, shell, -100, -86, 200, 70, colors.worn ? 1 : 0.4);
      if (colors.worn) {
        oval(ctx, -48, -64, 30, 9, "rgba(225,228,218,0.2)", 0);
        shape(ctx, [[28, -74], [96, -72], [96, -44], [34, -46]], "rgba(150,150,146,0.5)", 0);
        dent(ctx, -58, -58, 14, 7);
        dent(ctx, 62, -56, 10, 6);
        scuffs(ctx, -78, -50, 34);
        scuffs(ctx, 30, -66, 36, 2);
        for (const [hx, hy, r] of [[-84, -36, 6], [-28, -32, 5], [42, -34, 6], [84, -40, 5]]) {
          oval(ctx, hx, hy, r * 1.5, r * 0.7, RUST, 0);
        }
        grime(ctx, -100, 100, -58, -16, 23);
      }
    });
    for (const s of [-1, 1]) {
      shape(ctx, [[s * 52, -78], [s * 86, -76], [s * 88, -62], [s * 50, -64]], lights ? "#fff6d8" : "#dfe6ea", 2.2);
    }
    roundRect(ctx, -28, -72, 56, 16, 4);
    fillInk(ctx, "#2e3238", 2);
    for (let i = 0; i < 4; i++) line(ctx, [[-20, -68 + i * 3], [20, -68 + i * 3]], "#4a5058", 1.4);
    roundRect(ctx, -24, -50, 48, 14, 2);
    fillInk(ctx, "#e8e8e2", 1.8);
    ctx.fillStyle = "#3a6ea8";
    ctx.fillRect(-23, -49, 6, 12);
    roundRect(ctx, -92, -36, 184, 12, 4);
    fillInk(ctx, dark, 2);
    if (colors.worn) {
      shape(ctx, [[-96, -40], [-68, -46], [-66, -36], [-94, -30]], "#a8acb0", 1.8);
      shape(ctx, [[62, -34], [90, -40], [92, -32], [64, -28]], "#9a9ea2", 1.6);
      curve(ctx, [18, -58], [30, -52], [42, -56], CREASE, 2.4);
      oval(ctx, -8, -54, 12, 3, DIRT, 0);
    }
    for (const s of [-1, 1]) oval(ctx, s * 96, -108, 10, 6, body, 2.2);
  });
  if (lights) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(s * 68, -70);
      ctx.scale(1, 0.45);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 70);
      g.addColorStop(0, "rgba(255,240,200,0.45)");
      g.addColorStop(1, "rgba(255,240,200,0)");
      ctx.fillStyle = g;
      ctx.fillRect(-70, -70, 140, 140);
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
}
