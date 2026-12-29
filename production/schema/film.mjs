import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const clamp = (x) => Math.min(1, Math.max(0, x)),
  e = (x) => 1 - (1 - clamp(x)) ** 4;
function box(x, y, w, h, col = B) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function tx(s, x, y, size, col = W, align = "left") {
  if (size < 1) return;
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.fillStyle = col;
  c.fillText(s, x, y);
}
function clip(x, y, w, h, fn) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  fn();
  c.restore();
}
function pop(s, x, y, size, t, col = W) {
  clip(x - 5, y - size, size * s.length, y + size * 0.24 - (y - size), () =>
    tx(s, x, y + size * 1.25 * (1 - e(t * 2.3)), size, col),
  );
}
const data = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage("hero.webp");
function type(s, x, y, size, t, color = W) {
  tx(s.slice(0, Math.floor(s.length * clamp(t))), x, y, size, color);
}
function badge(s, x, y, u, col = W) {
  c.font = '54px "Departure Mono"';
  let w = c.measureText(s).width + 60;
  clip(x, y, w * e(u * 3), 107, () => {
    box(x, y, w, 107, col);
    tx(s, x + 30, y + 72, 54, col === W ? B : W);
  });
}
const { sin, cos, PI } = Math;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
const [bad, good] = data;
function code(x, y, w, h, seed = 1, col = B) {
  for (let k = 0; k < 65; k++) {
    const unit = w / 65;
    box(
      x + unit * k,
      y,
      unit * (0.23 + 0.17 * ((k * 7 + seed + k * k) % 4)),
      h,
      col,
    );
  }
}
function label(x, y, s, angle, id) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(s, s);
  box(-177, -105, 354, 210, B);
  box(-171, -99, 342, 198, W);
  code(-139, -67, 278, 79, id);
  mid("LABEL-" + id, 0, 71, 48, B);
  c.restore();
}
function storm(t) {
  for (let j = 0; j < 53; j++) {
    let x = ((j * 347 + t * (530 + (j % 7) * 60)) % 2600) - 340;
    let y = 540 + 630 * sin(4 * j + t * 1.3);
    label(x, y, 0.26 + 0.12 * (j % 6), j * 4 + t * ((j % 5) - 2) * 1.45, j + 1);
  }
}
function seal(x, y, text, u) {
  if (u < 0) return;
  const z = 1 + 1.7 * (1 - e(u * 4));
  c.save();
  c.translate(x, y);
  c.rotate(-0.16);
  c.scale(z, z);
  box(-305, -108, 610, 216, W);
  box(-292, -95, 584, 190, B);
  mid(text, 0, 38, 102);
  c.restore();
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 26, 1920, 1200);
    box(0, 0, 1920, 1080, "#000d");
    badge("KUJO  /  AI TOOL CALLS", 90, 90, u + 0.1);
    pop("You asked for 5.", 85, 437, 106, u + 0.13);
    pop("Agent output", 95, 685, 84, u - 0.65);
    mid("5", 280, 994, 325 * e((u - 0.85) * 2));
    for (let k = 0; k < 2; k++)
      mid("0", 493 + k * 212, 994, 325 * e((u - 1.59 - k * 0.18) * 3));
    for (let j = 4; j >= 0; j--)
      label(
        1570 + 910 * (1 - e((u - 0.1 * j) * 1.5)) + 24 * sin(t * 3 + j),
        260 + j * 140,
        1.36,
        (j - 2) * 0.09 + 0.07 * sin(t * 2 + j),
        j + 1,
      );
  } else if (i === 1) {
    storm(u);
    box(0, 0, 1920, 1080, "#0007");
    box(142, 274, 1636, 523);
    pop("Stop the job", 225, 497, 146, u);
    pop("before it prints.", 226, 680, 136, u - 0.18);
  } else if (i === 2) {
    box(0, 0, 1920, 1080, W);
    badge("BOTH PARSE AS JSON", 92, 86, u, B);
    for (const [j, obj] of [good, bad].entries()) {
      let x = 100 + 1970 * (1 - e((u - 0.44 * j) * 1.68)),
        y = 312 + j * 343;
      box(x, y, 1720, 271, B);
      tx(JSON.stringify(obj.input), x + 62, y + 179, 118);
      tx("VALID", x + 1647, y + 166, 73, W, "right");
    }
  } else if (i === 3) {
    c.drawImage(
      await loadImage("frames/" + Math.min(59, Math.floor(u * 18)) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    pop("Set a limit.", 98, 200, 130, u, B);
    mid("AGENT", 277, 762, 67 * e((u - 0.21) * 2), B);
    mid("QUEUE", 1660, 762, 67 * e((u - 0.57) * 2), B);
  } else if (i === 4) {
    badge("SCHEMA  /  copies", 99, 93, u);
    mid("1", 348, 662, 420 * e(u * 2));
    mid("to", 852, 567, 165 * e((u - 0.16) * 2));
    mid("50", 1425, 662, 420 * e((u - 0.32) * 2));
    type('"type": "integer"', 97, 869, 77, (u - 0.81) * 2);
    type('"minimum": 1, "maximum": 50', 97, 981, 76, (u - 1.22) * 1.69);
  } else if (i === 5) {
    for (let k = 0; k < 11; k++) {
      const a = (k / 11) * 2 * PI + u * 0.82;
      label(
        960 + 925 * cos(a),
        541 + 466 * sin(a),
        0.59 + 0.18 * sin(a),
        a + 1.57,
        k + 1,
      );
    }
    box(0, 330, 1920, 420);
    mid("BUILT INTO KUJO", 960, 441, 57 * e(u * 2));
    mid("json_schema_validate", 960, 599, 124 * e((u - 0.07) * 2.63));
    mid("(candidate, schema)", 960, 702, 72 * e((u - 0.32) * 2.2));
  } else if (i === 6) {
    box(0, 0, 1920, 1080, W);
    pop("/copies", 88, 280, 167, u, B);
    pop("500 > 50", 77, 632, 229, u - 0.18, B);
    seal(1465, 330, "BLOCKED", u - 0.75);
    pop(bad.check.errors[0].message, 101, 826, 80, u - 0.53, B);
    badge("0 QUEUED", 98, 910, u - 1.22, B);
  } else if (i === 7) {
    badge("SCRIPTED AGENT  /  RETRY", 95, 90, u);
    pop("Use the original count.", 88, 398, 108, u);
    const v = e((u - 0.64) * 1.22);
    clip(86, 513, 1740, 275, () => {
      tx(JSON.stringify(bad.input), 99, 703 - 320 * v, 141);
      tx(JSON.stringify(good.input), 99, 1023 - 320 * v, 141);
    });
    pop("valid: true", 97, 943, 87, u - 1.54);
  } else if (i === 8) {
    badge("DEMO QUEUE", 100, 83, u);
    mid("5 labels", 960, 470, 202 * e(u * 2));
    for (let j = 0; j < 5; j++) {
      let v = 1 - e((u - 0.42 - j * 0.225) * 1.73);
      label(
        247 + j * 357 + 90 * v,
        751 - 1170 * v + 14 * sin(t * 4 + j),
        0.92,
        v * 2.3 + 0.056 * sin(j + u * 2),
        j + 1,
      );
    }
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("json_schema_validate", 960, 710, 89 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9) {
    const col = [1, 2, 5, 8].includes(i) ? W : B;
    for (let k = 0; k < 65; k++) {
      let v = e((u - 3.63 - (0.097 * ((k * 17) % 11)) / 10) * 3.8);
      box(k * 29.54, 0, 31, 1080 * v, col);
    }
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 10; i++) {
    await draw(i * 4 + 2.8);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 960; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
