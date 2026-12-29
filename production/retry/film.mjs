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
const { rows, received, completed } = data,
  err = rows[99];
function line(x, y, x2, y2, w, col) {
  c.lineWidth = w;
  c.strokeStyle = col;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x2, y2);
  c.stroke();
}
function disc(x, y, r, col) {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, PI * 2);
  c.fill();
}
function gear(x, y, r, n, a, ink, paper) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  for (let j = 0; j < n; j++) {
    c.rotate((PI * 2) / n);
    box((-r * 1.55) / n, -r, (r * 3.1) / n, r * 0.22, ink);
  }
  disc(0, 0, r * 0.9, ink);
  disc(0, 0, r * 0.69, paper);
  c.restore();
}
function jobs(x, y, t, scale) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  for (let j = 0; j < 99; j++) {
    const group = j < 21 ? 0 : j < 54 ? 1 : 2,
      count = [21, 33, 45][group],
      r = [225, 322, 424][group];
    const a = (j * PI * 2) / count + t * (group === 1 ? -0.28 : 0.28);
    c.save();
    c.rotate(a);
    c.translate(0, -r);
    box(-24, -30, 48, 60, W);
    box(-16, -15, 31, 6, B);
    box(-16, -2, 23, 6, B);
    box(-16, 11, 27, 6, B);
    c.restore();
  }
  mid("99", 0, 54, 164);
  c.restore();
}
function clock(t) {
  c.save();
  c.translate(1442, 539);
  for (let j = 0; j < 60; j++) {
    let a = (j * PI) / 30,
      r = j % 5 ? 363 : 322;
    line(387 * cos(a), 387 * sin(a), r * cos(a), r * sin(a), j % 5 ? 5 : 14, B);
  }
  const a = -PI / 2 + PI * 2 * t;
  line(0, 0, 286 * cos(a), 286 * sin(a), 16, B);
  disc(0, 0, 31, B);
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
    c.globalAlpha = 0.14;
    c.drawImage(hero, -u * 65, 0, 2240, 1260);
    c.globalAlpha = 1;
    jobs(1399, 527, u, 0.98 + 0.57 * p);
    badge("KUJO  /  CODE REVIEW", 78, 95, u);
    pop("Keep 99.", 74, 449, 156, u + 0.28);
    pop("Retry 1.", 74, 701, 156, u - 0.53);
    pop("LOCAL DEMO", 85, 913, 60, u - 1.03);
  } else if (i === 1) {
    badge("AGENT QUEUE", 78, 84, u, B);
    pop("100 diffs", 73, 418, 141, u, B);
    pop("ai_chat()", 82, 623, 122, u - 0.32, B);
    clip(977, 0, 943, 1080, () => {
      for (let j = 0; j < 9; j++) {
        let id = ((Math.floor(u * 6) + j) % 100) + 1,
          y = (j - ((u * 6) % 1)) * 184 - 132;
        box(997, y, 842, 167, B);
        tx("JOB " + id, 1036, y + 95, 47);
        tx("+ return n + " + id, 1255, y + 95, 51);
      }
    });
  } else if (i === 2) {
    badge("TEST SERVER  /  JOB 100", 87, 92, u);
    const v = e(u * 1.45);
    gear(1459, 476, 364, 25, -u * 0.77, W, B);
    gear(1054, 792, 184, 13, u * 1.48, W, B);
    box(23, 292, 868, 591, B);
    pop("HTTP", 81, 447, 95, u);
    pop(String(err.http_status), 45, 824, 414, u - 0.26);
    mid("LIMIT", 1459, 514, 102 * v);
  } else if (i === 3) {
    clock(u * 0.46);
    pop("Retry now?", 83, 426, 126, u, B);
    pop("Wait?", 83, 637, 151, u - 0.31, B);
    pop("For how long?", 83, 822, 91, u - 0.78, B);
  } else if (i === 4) {
    badge("KUJO  /  ai_chat", 80, 85, u);
    type("let options := {", 85, 363, 96, u * 1.46);
    box(80, 463, 1760 * e((u - 0.43) * 2), 171, W);
    pop('"structured_errors": true', 132, 584, 99, u - 0.59, B);
    pop("}", 83, 823, 104, u - 0.86);
  } else if (i === 5) {
    badge("HTTP RESPONSE", 78, 78, u, B);
    pop("Retry-After: 2", 77, 350, 135, u, B);
    box(0, 453, 1920, 627, B);
    pop("KUJO ERROR FIELDS", 83, 583, 58, u - 0.53);
    type('kind: "' + err.kind + '"', 84, 771, 96, (u - 0.71) * 1.44);
    type(
      "retry_after_ms: " + err.retry_after_ms,
      84,
      925,
      106,
      (u - 1.11) * 1.59,
    );
  } else if (i === 6) {
    badge("SCRIPT POLICY  /  ONE RETRY", 86, 82, u);
    const plate = await loadImage("frames/" + Math.floor(u * 17) + ".png");
    c.save();
    c.beginPath();
    c.rect(0, 244, 1920, 836);
    c.clip();
    c.drawImage(plate, 0, 64, 1920, 1080);
    c.restore();
    box(0, 244, 764, 836, W);
    pop("rate_limited", 66, 436, 78, u, B);
    pop("0 to 5000 ms", 66, 794, 78, u - 0.54, B);

    mid("kind", 1020, 427, 78 * e(u * 2), B);
    mid("delay", 1020, 785, 78 * e((u - 0.3) * 2), B);
    mid("MATCH", 1573, 427, 75 * e((u - 1.11) * 2));
    mid("PASS", 1573, 785, 75 * e((u - 1.6) * 2));
  } else if (i === 7) {
    const v = clamp((u - 0.05) * 0.5);
    clock(v);
    badge("JOB 100", 80, 89, u, B);
    pop("sleep(delay)", 82, 435, 107, u, B);
    if (v < 1) mid((2 - 2 * v).toFixed(1) + " s", 482, 747, 188, B);
    else {
      box(79, 556, 813, 239 * e((u - 2.05) * 3), B);
      pop("HTTP " + received.at(-1).status, 115, 717, 138, u - 2.12);
      pop("Attempt 2", 82, 942, 77, u - 2.26, B);
    }
  } else if (i === 8) {
    badge("SERVER LOG  /  VERIFIED", 80, 74, u);
    [
      [completed, "finished jobs"],
      [received.length, "requests"],
      [received.length - completed, "retry"],
    ].forEach(([n, label], j) => {
      let x = 80 + (1 - e((u - j * 0.24) * 1.35)) * 1880,
        y = 256 + j * 230;
      box(x, y, 1760, 209, W);
      tx(String(n), x + 54, y + 151, 148, B);
      tx(label, x + 622, y + 140, 106, B);
    });
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("Structured AI errors", 960, 710, 86 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.64) {
    let v = 1 - e((u - 3.64) * 3.2);
    gear(960, 540, 1720 * (1 - v), 32, u * 1.2, ink, ink);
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
