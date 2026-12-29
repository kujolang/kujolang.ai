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
const { old, current, replacement } = data;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function envelope(x, y, w, r, col = W) {
  const ink = col === W ? B : W;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(w / 500, w / 500);
  box(-250, -160, 500, 320, col);
  c.strokeStyle = ink;
  c.lineWidth = 14;
  c.beginPath();
  c.moveTo(-250, 160);
  c.lineTo(0, -45);
  c.lineTo(250, 160);
  c.stroke();
  c.beginPath();
  c.moveTo(-250, -160);
  c.lineTo(0, 48);
  c.lineTo(250, -160);
  c.fillStyle = col;
  c.fill();
  c.stroke();
  c.restore();
}
function hits(obj, u) {
  obj.matches.forEach((m, j) => {
    const x = 105 + 1890 * (1 - e((u - 0.22 - j * 0.26) * 2)),
      y = 358 + j * 205;
    box(x, y, 1710, 166, W);
    tx(m.path.text, x + 58, y + 111, 81, B);
    tx("LINE " + m.line_number, x + 1644, y + 110, 72, B, "right");
  });
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 30, 1920, 1200);
    box(0, 0, 1920, 1080, "#000d");
    badge("KUJO GREP  /  EXPERIMENTAL", 94, 99, u + 0.1);
    pop("Stop sending", 90, 442, 119, u + 0.05);
    pop("customers to a", 90, 626, 119, u - 0.1);
    pop("dead inbox.", 90, 810, 119, u - 0.23);
    envelope(
      1555 + 1000 * p,
      518 + Math.sin(u * 3) * 24,
      468,
      -0.18 + 0.05 * Math.sin(u * 2),
    );
    c.save();
    c.translate(1480, 705);
    c.rotate(0.12);
    if (u > 0.75) badge("BOUNCED", -151, 0, u - 0.75, B);
    c.restore();
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(59, Math.floor(u * 15)) + ".png"),
      354,
      30,
      1813,
      1020,
    );
    box(0, 0, 793, 1080, W);
    mid("240", 396, 529, 305 * e(u * 2), B);
    mid("sample pages", 392, 686, 78 * e((u - 0.22) * 2), B);
    for (let j = 0; j < 3; j++) {
      const a = [-0.72, 1.44, 3.18][j];
      envelope(
        1260 + 288 * Math.cos(a),
        540 + 288 * Math.sin(a),
        117 * e((u - 0.85 - j * 0.46) * 3),
        a * 0.09,
        B,
      );
    }
  } else if (i === 2 || i === 6) {
    badge(
      i === 2 ? "EXPERIMENTAL  /  FIXED STRING" : "RECHECK  /  OLD ADDRESS",
      95,
      97,
      u,
    );
    type("$ kujo grep --json -F \\", 91, 403, 106, u * 1.65);
    type("  " + old + " docs", 93, 572, 107, (u - 0.55) * 1.35);
    if (i === 2) pop("JSON Lines", 98, 885, 105, u - 1.5);
    else pop("0 matches", 98, 891, 154, u - 1.23);
  } else if (i === 3 || i === 7) {
    const obj = i === 3 ? before : replacement;
    if (i === 3) pop("3 matches", 86, 243, 171, u);
    else pop("3  /  " + current, 90, 230, 118, u);
    hits(obj, u);
  } else if (i === 4) {
    box(0, 0, 1920, 1080, W);
    badge("JSON  /  MATCH DATA", 94, 104, u, B);
    const m = before.matches[0];
    const arr = [
      '"path": {',
      '  "text": "' + m.path.text + '"',
      "},",
      '"line_number": ' + m.line_number,
    ];
    arr.forEach((s, k) =>
      pop(s, 92, 404 + k * 143, 94, u - 0.16 - k * 0.19, B),
    );
    envelope(1610 + 640 * p, 311, 295, 0.12, B);
  } else if (i === 5) {
    box(0, 0, 1920, 1080, W);
    badge("SCRIPTED AGENT  /  3 EDITS", 95, 100, u, B);
    for (let j = 0; j < 3; j++) {
      const y = 383 + j * 228,
        v = e((u - 0.5 - j * 0.48) * 1.58);
      tx(before.matches[j].path.text, 99, y + 45, 52, B);
      clip(730, y - 70, 1180, 153, () => {
        tx(old, 741, y + 44 - 185 * v, 109, B);
        tx(current, 741, y + 229 - 185 * v, 109, B);
      });
    }
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("kujo grep", 960, 710, 95 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 8) {
    const v = e((u - 3.64) * 2.8);
    c.fillStyle = [0, 3, 4, 7].includes(i) ? W : B;
    for (let j of [-1, 1]) {
      c.beginPath();
      c.moveTo(-10, 540 + j * 550);
      c.lineTo(1930, 540 + j * 550);
      c.lineTo(960, 540 + j * (550 - 1120 * v));
      c.fill();
    }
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
