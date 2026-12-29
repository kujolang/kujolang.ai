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
const { rows, stats, received } = data;
const num = (j) => String(j).padStart(3, "0");
const short = (j) => rows[j].key.slice(0, 12);
function scramble(str, x, y, size, t, col) {
  let v = Math.floor(clamp(t) * str.length);
  let s = str.slice(0, v);
  for (let j = v; j < str.length; j++)
    s += "0123456789abcdef"[Math.floor(t * 24 + j * 7 + 32 * str.length) % 16];
  tx(s, x, y, size, col);
}
function holes(x, y, w, h, col) {
  for (let j = 0; j < 16; j++)
    for (let xx of [x + 20, x + w - 44])
      box(xx, y + 13 + (j * h) / 16, 23, 23, col);
}
function ticket(x, y, k, angle, scale) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(scale, scale);
  box(-348, -191, 696, 382, B);
  box(-342, -185, 684, 370, W);
  holes(-341, -185, 682, 361, B);
  tx("JOB " + num(k + 1), -263, -72, 71, B);
  tx("diff " + num((k % 10) + 1), -259, 21, 48, B);
  tx(short(k), -259, 119, 64, B);
  c.restore();
}
function grid(u, mode) {
  for (let k = 99; k >= 0; k--) {
    const x = k % 10,
      y = Math.floor(k / 10);
    const v = mode === 0 ? e((u - 1.13 - x * 0.043 - y * 0.034) * 1.58) : 0;
    const d = mode === 1 ? e((u - 0.13 - y * 0.09 - x * 0.04) * 2) : 1;
    let cx = 1006 + x * 82,
      cy = 112 + y * 85 + 1020 * (1 - d);
    if (mode === 0) cy += (4.5 - y) * 85 * v;
    c.save();
    c.translate(cx, cy);
    c.rotate((1 - d) * 1.6 + v * 2 * PI);
    const dark = mode === 2 ? y === 0 || u < y * 0.15 + x * 0.05 : true;
    box(-36, -36, 72, 72, W);
    if (!dark) box(-32, -32, 64, 64, B);
    mid(String(k + 1), 0, 10, 29, dark ? B : W);
    c.restore();
  }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [1, 3, 5, 7, 9].includes(i),
    ink = light ? B : W,
    paper = light ? W : B;
  box(0, 0, 1920, 1080, paper);
  if (i === 0) {
    c.globalAlpha = 0.15;
    c.drawImage(hero, -u * 60, 0, 2230, 1250);
    c.globalAlpha = 1;
    badge("KUJO  /  LOCAL DEMO", 83, 88, u);
    pop("100 review", 79, 385, 125, u + 0.16);
    pop("jobs.", 79, 533, 129, u - 0.11);
    pop("10", 69, 874, 343, u - 1.12);
    pop("POSTs", 530, 866, 112, u - 1.27);
    grid(u, 0);
  } else if (i === 1) {
    badge("SAMPLE QUEUE", 90, 71, u, B);
    pop("10 diffs.", 85, 407, 134, u, B);
    pop("10 runs each.", 85, 599, 106, u - 0.44, B);
    pop("1 project.", 88, 837, 80, u - 1.3, B);
    for (let k = 9; k >= 0; k--) {
      let f = e((u - 0.072 * (9 - k)) * 1.51);
      ticket(
        1360 + 19 * k + 1030 * (1 - f),
        691 - 50 * k,
        10 * k,
        0.035 * (k - 5) + 0.036 * sin(t * 3 + k),
        0.91,
      );
    }
  } else if (i === 2) {
    badge("REQUEST HEADERS", 87, 80, u);
    pop("X-Request-Id", 73, 395, 154, u);
    for (let j = 0; j < 6; j++) {
      let id = 1 + 10 * j;
      let x = 91 + j * 292,
        y = 518 + 651 * (1 - e((u - j * 0.116) * 1.48));
      box(x, y, 266, 241, W);
      mid(String(id), x + 133, y + 162, 113, B);
    }
    type("Same diff. Six different IDs.", 90, 944, 77, (u - 1.11) * 0.96);
  } else if (i === 3) {
    let tape = await loadImage("frames/" + Math.floor(u * 25) + ".png");
    for (let x of [0, 1810]) c.drawImage(tape, 62, 0, 70, 540, x, 0, 110, 1080);
    mid("BUILT INTO KUJO", 960, 238, 63 * e(u * 2.4), B);
    mid("ai_request_hash", 960, 505, 155 * e((u - 0.11) * 2.14), B);
    mid("(prompt, options)", 960, 640, 82 * e((u - 0.33) * 2.3), B);
    for (let j = 0; j < 2; j++)
      scramble(
        rows[0].key.slice(j * 32, j * 32 + 32),
        283,
        806 + j * 81,
        69,
        (u - 0.73 - j * 0.16) * 0.82,
        B,
      );
  } else if (i === 4) {
    badge("SAME REQUEST KEY  /  FIRST 12 HEX", 90, 85, u);
    for (let j = 0; j < 2; j++) {
      let x = 84 + j * 897,
        y = 295 + 605 * (1 - e((u - 0.23 * j) * 1.47));
      box(x, y, 851, 530, W);
      tx("ID " + rows[j * 10].job, x + 48, y + 115, 74, B);
      tx(rows[j * 10].diff.split("\n")[1], x + 44, y + 253, 62, B);
      box(x + 34, y + 316, 783, 155, B);
      scramble(
        short(j * 10),
        x + 72,
        y + 421,
        91,
        (u - 0.42 - j * 0.21) * 1.03,
        W,
      );
    }
    mid("MATCH", 960, 969, 80 * e((u - 1.6) * 3));
  } else if (i === 5) {
    badge("SCRIPT EXCERPT", 89, 86, u, B);
    pop("Save the first reply.", 84, 379, 117, u, B);
    const code = [
      "if reused == 0 {",
      "  match ai_chat(prompt, options) {",
      "    case Ok(response): {",
      '      cache[key] = response["message"]',
      "    }",
    ];
    code.forEach((s, j) => {
      const y = 526 + j * 99;
      if (j === 3) box(70, y - 74, 1770 * e((u - 1.48) * 2), 97, B);
      type(
        s,
        96,
        y,
        69,
        (u - 0.3 - j * 0.244) * 2.27,
        j === 3 && u > 1.48 ? W : B,
      );
    });
  } else if (i === 6) {
    badge("FIRST 100 JOBS", 83, 86, u);
    mid(String(Math.floor(stats.reused * e(u * 0.51))), 454, 579, 431);
    pop("cache hits", 79, 801, 126, u - 0.74);
    grid(u, 2);
  } else if (i === 7) {
    badge("JOB 101  /  EDIT ONE LINE", 86, 77, u, B);
    pop("Change the cutoff.", 84, 370, 123, u, B);
    const v = e((u - 1.01) * 1.67);
    for (let j = 0; j < 2; j++) {
      let y = 490 + 223 * j;
      box(85, y, 1750, 190, j ? B : "#e5e5e5");
      const col = j ? W : B;
      tx(
        j ? "+ return age >= 21" : "- return age >= 18",
        129 + (j ? 1850 * (1 - v) : 0),
        y + 125,
        100,
        col,
      );
    }
  } else if (i === 8) {
    badge("LOCAL SERVER LOG", 85, 78, u);
    pop("New key.", 78, 349, 156, u);
    scramble(short(100), 85, 538, 117, u * 1.11, W);
    box(0, 653, 1920, 427, W);
    pop("POST #" + received.length, 80, 934, 222, u - 1.04, B);
    pop("Job 101", 1370, 911, 85, u - 1.36, B);
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("ai_request_hash", 960, 710, 98 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.65) {
    let y = 1080 * (1 - e((u - 3.65) * 3.1));
    box(0, y, 1920, 1080, ink);
    for (let j = 0; j < 48; j++) box(j * 40, y - 15, 20, 17, ink);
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
