import { BG_INK, INK, curve, fillInk, flat, lerp, line, oval, shadow, shape, softShade, weather, withInk } from "./art.js?v=fox-miserable";
import { drawFoxHead, OVERALL } from "./fox.js?v=fox-miserable";

export const FOX_CAR = { body: "#6f9a8e", light: "#8db3a7", dark: "#567d73", worn: true };

const GLASS = "#3d4a5c";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wheel(ctx, x, spin) {
  oval(ctx, x, -30, 30, 30, "#24262a", 3);
  oval(ctx, x, -30, 19, 19, "#b9bec4", 2.2);
  ctx.save();
  ctx.translate(x, -30);
  ctx.rotate(spin);
  for (let i = 0; i < 5; i++) {
    ctx.rotate((Math.PI * 2) / 5);
    shape(ctx, [[-3, -5], [3, -5], [5, -16], [-5, -16]], "#6c727a", 0);
  }
  ctx.restore();
  oval(ctx, x, -30, 5, 5, "#d6dadf", 1.6);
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
  drawFoxHead(ctx, { glasses: false, blink: t % 150 < 8, tilt: 0.06 });
  ctx.restore();
}

function openDoor(ctx, open, { body, dark }) {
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
  if (open > 0.5) shape(ctx, quad([[-8, -90], [80, -90], [78, -42], [-8, -42]]), "#4a5058", 2);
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

    flat(ctx, () => cabinPath(ctx), body, 3.5, () => softShade(ctx, () => cabinPath(ctx), -100, -156, 60, -96, 0.12));
    flat(ctx, () => rearWindow(ctx), GLASS, 2.6, () => {
      line(ctx, [[-90, -100], [-60, -146]], "rgba(200,220,240,0.22)", 10);
    });

    flat(ctx, () => bodyPath(ctx), body, 3.5, () => {
      ctx.fillStyle = dark;
      ctx.fillRect(-180, -44, 360, 24);
      line(ctx, [[-160, -86], [160, -84]], light, 4);
      softShade(ctx, () => bodyPath(ctx), -100, -100, 80, -24, 0.14);
      weather(ctx, () => bodyPath(ctx), -176, -104, 352, 82, colors.worn ? 1 : 0.4);
      if (colors.worn) {
        curve(ctx, [-140, -62], [-128, -56], [-118, -60], "rgba(40,50,48,0.35)", 2.4);
        curve(ctx, [120, -50], [132, -54], [142, -50], "rgba(40,50,48,0.3)", 2);
        oval(ctx, -60, -40, 14, 3, "rgba(120,100,80,0.3)", 0);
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

    // Front door.
    if (door > 0.01) {
      flat(ctx, () => doorPath(ctx), "#2c3036", 3, () => {
        ctx.fillStyle = "#3e434b";
        ctx.fillRect(-20, -60, 120, 30);
        roundRect(ctx, -12, -136, 18, 80, 8);
        fillInk(ctx, "#555b64", 2);
        roundRect(ctx, -10, -66, 52, 14, 6);
        fillInk(ctx, "#555b64", 2);
        if (driver) withInk(INK, 1.3, () => drawSeatedFox(ctx, t));
      });
      if (!opts.deferDoor) openDoor(ctx, door, colors);
    } else {
      flat(ctx, () => frontWindow(ctx), GLASS, 2.6, () => {
        roundRect(ctx, -10, -138, 12, 40, 5);
        ctx.fillStyle = "#2a303a";
        ctx.fill();
        if (driver) withInk(INK, 1.3, () => drawSeatedFox(ctx, t));
        ctx.fillStyle = "rgba(60,74,92,0.28)";
        ctx.fillRect(-20, -150, 120, 60);
        line(ctx, [[10, -100], [40, -146]], "rgba(200,220,240,0.2)", 10);
      });
      line(ctx, [[98, -98], [92, -32]], null, 2.4);
      line(ctx, [[-6, -88], [8, -88]], "#2e3238", 4);
      oval(ctx, 84, -104, 9, 5, body, 2.2);
    }

    for (const wx of [-108, 108]) {
      ctx.beginPath();
      ctx.arc(wx, -30, 36, Math.PI, 0);
      ctx.fillStyle = "#1e2024";
      ctx.fill();
      wheel(ctx, wx, spin);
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
    });
    const shell = () => roundRect(ctx, -100, -104, 200, 84, 22);
    flat(ctx, shell, body, 3.5, () => {
      ctx.fillStyle = light;
      ctx.fillRect(-100, -104, 200, 10);
      ctx.fillStyle = dark;
      ctx.fillRect(-100, -46, 200, 30);
      weather(ctx, shell, -100, -104, 200, 84, colors.worn ? 1 : 0.4);
    });
    roundRect(ctx, -88, -86, 176, 8, 4);
    fillInk(ctx, "#ff5a4a", 1.8);
    roundRect(ctx, -24, -66, 48, 14, 2);
    fillInk(ctx, "#e8e8e2", 1.8);
    ctx.fillStyle = "#3a6ea8";
    ctx.fillRect(-23, -65, 6, 12);
    if (colors.worn) curve(ctx, [40, -56], [52, -50], [64, -54], "rgba(40,50,48,0.35)", 2.4);
    for (const s of [-1, 1]) oval(ctx, s * 96, -108, 10, 6, body, 2.2);
  });
  ctx.restore();
}
