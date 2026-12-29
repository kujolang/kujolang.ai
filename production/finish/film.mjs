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
const [cut, full, missing] = data;
function sheet(x, y, angle, label, dim = false) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  box(-317, -348, 634, 696, B);
  box(-310, -341, 620, 682, W);
  if (dim) c.globalAlpha = 0.28;
  tx(label, -262, -212, 71, B);
  box(-262, -158, 524, 7, B);
  for (let j = 0; j < 7; j++) {
    tx(j % 2 ? "+" : "-", -263, -86 + j * 61, 54, B);
    box(-198, -112 + j * 61, 358 + 86 * cos(j * 7), 17, B);
  }
  c.restore();
}
function rip(part, t) {
  c.save();
  let v = part ? e((t - 0.86) * 0.64) : 0;
  c.translate(1400 + 202 * v, 513 + 975 * v);
  c.rotate(-0.09 + 0.48 * v);
  c.beginPath();
  c.moveTo(-345, part ? 412 : -412);
  c.lineTo(345, part ? 412 : -412);
  for (let j = 0; j <= 46; j++)
    c.lineTo(
      345 - 15 * j,
      9 * sin(j * 14) + 8 * cos(j * 8) + 12 * (part ? 1 : -1),
    );
  c.closePath();
  c.clip();
  sheet(0, 0, 0, "total.kujo");
  sheet(0, part ? 344 : 0, 0, part ? "test.kujo" : "total.kujo");
  c.restore();
}
function roll(x, y, n, t) {
  clip(x, y - 248, 283, 306, () => {
    for (let j = 0; j <= n; j++)
      mid(String(j), x + 141, y + 364 * (j - n * e(t * 1.14)), 351);
  });
}
function band(label, t) {
  let v = e(t * 2.93);
  c.save();
  c.translate(1434, 731);
  c.rotate(-0.16 + (1 - v) * 0.3);
  c.globalAlpha = v;
  c.scale(2 - v, 2 - v);
  box(-407, -144, 814, 288, B);
  box(-398, -135, 796, 270, W);
  box(-378, -115, 756, 230, B);
  mid(label, 0, 60, 167, W);
  c.restore();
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
    c.globalAlpha = 0.16;
    c.drawImage(hero, -u * 60, 0, 2220, 1260);
    c.globalAlpha = 1;
    badge("KUJO  /  PATCH REVIEW", 80, 85, u);
    pop("Clean diff.", 77, 415, 128, u + 0.3);
    pop("Half a job.", 77, 631, 132, u - 0.65);
    rip(0, u);
    rip(1, u);
    pop("1 of 2 files", 1124, 751, 84, u - 1.55);
  } else if (i === 1) {
    badge("REQUEST  /  TWO FILES", 83, 66, u, B);
    for (let j = 0; j < 2; j++) {
      const v = 1 - e((u - 0.23 * j) * 1.36);
      sheet(
        542 + 842 * j,
        605 + 1070 * v,
        (j ? 1 : -1) * (0.06 + 0.48 * v),
        full.files[j],
      );
    }
  } else if (i === 2) {
    badge("LOCAL AI FIXTURE", 87, 84, u);
    pop("HTTP", 81, 481, 204, u);
    for (let k = 0; k < 3; k++)
      roll(726 + k * 313, 493, Number(String(cut.status)[k]), u - 0.12 * k);
    box(0, 654, 1920, 426, W);
    type(cut.patch.split("\n")[6], 83, 882, 102, (u - 0.43) * 0.92, B);
  } else if (i === 3) {
    badge("REAL GIT CHECK", 85, 76, u, B);
    type("$ git apply --check change.diff", 86, 356, 85, u * 1.25, B);
    box(83, 476, 1744, 173, B);
    pop("total.kujo", 128, 596, 91, u - 0.48);
    pop("PASS", 1479, 596, 91, u - 0.75);
    for (let j = 0; j < 40; j++) {
      box(86 + j * 44, 735, 24, 6, B);
      box(86 + j * 44, 906, 24, 6, B);
    }
    pop("test.kujo", 128, 850, 91, u - 1.07, B);
    pop("MISSING", 1300, 850, 91, u - 1.29, B);
  } else if (i === 4) {
    c.globalAlpha = 0.12;
    c.drawImage(hero, -u * 55, 0, 2190, 1200);
    c.globalAlpha = 1;
    badge("BUILT INTO KUJO  /  ai_chat", 81, 77, u);
    pop("Why did it stop?", 79, 463, 148, u);
    box(0, 587, 1920 * e((u - 0.26) * 1.26), 252, W);
    type('reply["finish_reason"]', 78, 765, 122, (u - 0.55) * 1.04, B);
  } else if (i === 5) {
    badge("RESPONSE 01  /  HTTP 200", 85, 79, u, B);
    pop("finish_reason", 80, 412, 118, u, B);
    box(0, 506, 1920, 300, B);
    mid('"' + cut.finish_reason + '"', 960, 732, 227 * e((u - 0.16) * 2));
    pop("Output limit reached", 85, 964, 88, u - 0.81, B);
  } else if (i === 6) {
    badge("SCRIPT POLICY", 87, 81, u);
    pop("Default to", 82, 463, 147, u);
    pop("hold.", 81, 704, 205, u - 0.28);
    sheet(1424 + 950 * p, 512, 0.08 + 0.04 * sin(t * 3), cut.files[0]);
    band(cut.decision, u - 0.75);
  } else if (i === 7) {
    badge("MISSING METADATA", 86, 74, u, B);
    type(
      "finish_reason: " + String(missing.finish_reason),
      84,
      425,
      125,
      u * 1.15,
      B,
    );
    box(0, 580, 1920, 500, B);
    pop("2 files", 88, 884, 144, u - 0.57);
    mid(missing.decision, 1442, 900, 218 * e((u - 0.86) * 2.6));
  } else if (i === 8) {
    const pic = await loadImage(
      "frames/" + Math.min(23, Math.floor(u * 9)) + ".png",
    );
    c.drawImage(pic, 0, 0, 960, 540, 605, 90, 1610, 906);
    box(0, 0, 853, 1080, B);
    badge("NORMAL STOP", 70, 94, u);
    type('"' + full.finish_reason + '"', 64, 434, 169, u * 1.61);
    full.files.forEach((s, j) =>
      pop(s, 72, 599 + j * 110, 78, u - 0.4 - j * 0.21),
    );
    pop(full.decision, 72, 929, 142, u - 1.21);
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("finish_reason", 960, 710, 101 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.59) {
    for (let j = 0; j < 60; j++) {
      const v = e((u - 3.59 - 0.0016 * j - 0.025 * sin(j * 7)) * 3.6);
      box(j * 32, 0, 33, 1080 * v, ink);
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
