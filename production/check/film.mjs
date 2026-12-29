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
const { before, after } = data;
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
const { run } = data;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function load(x, y, w, h, t, fn) {
  const p = 1 - e(t * 1.48);
  c.save();
  c.translate(x + w / 2 + 210 * p, y - 1100 * p);
  c.rotate(0.105 * p + 0.013 * Math.sin(t * 5) * Math.exp(-t * 0.58));
  for (const k of [-1, 1]) box(k * w * 0.31, -1250, 7, 1260, W);
  c.translate(-w / 2, 0);
  box(0, 0, w, h, W);
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 2; k++) {
      c.fillStyle = B;
      c.beginPath();
      c.arc(30 + j * (w - 60), 30 + k * (h - 60), 9, 0, 7);
      c.fill();
    }
  fn();
  c.restore();
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 920 - 50 * u, 0, 1940, 1091);
    const g = c.createLinearGradient(920 - 50 * u, 0, 1900, 0);
    g.addColorStop(0, B);
    g.addColorStop(1, "#000a");
    box(920 - 50 * u, 0, 1250, 1080, g);
    badge("KUJO  /  CHECK", 99, 98, u + 0.12);
    pop("Check the code.", 90, 450, 147, u + 0.08);
    pop("Skip the run.", 90, 662, 147, u - 0.16);
    type("$ " + before.command, 102, 900, 67, (u - 0.66) * 0.72);
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(101, Math.floor(u * 23)) + ".png"),
      -45,
      137,
      1280,
      720,
    );
    badge("report.kujo", 1220, 285, u, B);
    pop("Write a", 1220, 579, 103, u - 0.24, B);
    pop("file.", 1220, 703, 103, u - 0.43, B);
  } else if (i === 2 || i === 4) {
    load(90, 209, 1740, 588, u, () => {
      tx(
        i === 2 ? "report.kujo" : "SCRIPTED AGENT  /  report.kujo",
        76,
        112,
        50,
        B,
      );
      const [a, b] = before.code.split("\n");
      tx(a, 78, 280, 76, B);
      tx(b, 78, 412, 76, B);
      const x = 78 + c.measureText(b).width;
      if (i === 2 || u < 1.23) {
        if (i === 2 || Math.sin(u * 11) > -0.35) box(x, 336, 9, 96);
      } else {
        box(x, 336, 62, 96);
        mid(")", x + 31, 411, 77);
      }
    });
    pop(
      i === 2 ? "Missing one character." : "One character added.",
      104,
      972,
      88,
      u - 1.18,
    );
    if (i === 4 && u < 1.23)
      mid(")", 1580, 156 + 340 * e((u - 0.68) * 1.8), 132);
  } else if (i === 3) {
    badge("EXIT " + before.exit, 100, 98, u);
    type("$ " + before.command, 96, 372, 83, u * 1.4);
    pop(before.stderr.split(" ")[0], 97, 594, 104, u - 0.76);
    pop("Expected ')' to close", 97, 761, 91, u - 0.97);
    pop("function call arguments", 97, 876, 91, u - 1.12);
  } else if (i === 5) {
    load(108, 331, 690, 610, u - 0.34, () => {
      mid("EXIT", 345, 155, 64, B);
      mid(String(after.exit), 345, 514, 386, B);
    });
    box(0, 0, 1920, 236);
    type("$ " + after.command, 93, 180, 78, u * 1.5);
    const rows = after.stdout.split("\n");
    [rows[0], rows[3], rows[4], rows[5], rows[6]].forEach((s, k) =>
      pop(s, 888, 423 + k * 111, 63, u - 0.69 - k * 0.125),
    );
  } else if (i === 6 || i === 7) {
    const active = i === 7,
      files = active ? run.files : after.files;
    for (const [j, name] of files.entries()) {
      const x = 113 + j * 900;
      load(x, 209, 783, 542, active && j === 0 ? 4 + u : u - j * 0.72, () => {
        for (let k = 0; k < 19; k++)
          box(66 + k * 35, 81, 9 + ((k * 7) % 17), 96, B);
        mid(name, 391, 337, 88, B);
        mid(j === 0 ? "SOURCE" : "OUTPUT  /  " + run.content, 391, 454, 54, B);
      });
    }
    if (!active) {
      pop("No report", 1030, 428, 122, u - 0.4);
      pop("on disk.", 1030, 577, 122, u - 0.56);
    }
    if (active) type("$ " + run.command, 108, 958, 96, u * 1.55);
    else badge("AFTER CHECK  /  1 FILE", 111, 848, u - 0.92);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("kujo check", 960, 710, 95 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i !== 6 && i < 8) {
    let z = e((u - 3.72) * 3.6);
    box(0, 0, 1920, 1080 * z, i === 0 || i === 7 ? W : B);
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 9; i++) {
    await draw(i * 4 + 2.8);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 864; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
