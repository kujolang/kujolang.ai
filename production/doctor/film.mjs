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
const { setup, install, evaluation } = data;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
const missing = before.result.checks.filter((r) => r.status === "fail");
function ring(x, y, u, ok, scale = 1) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  const col = ok ? B : W;
  for (let k = 0; k < 11; k++) {
    const v = e((u - k * 0.042) * 2),
      a = (k * 2 * Math.PI) / 11 - 1.57 + (1 - v) * 1.36;
    c.save();
    c.rotate(a);
    c.translate(318 + (1 - v) * 520, 0);
    c.rotate(-a);
    c.strokeStyle = col;
    c.lineWidth = 7;
    c.beginPath();
    c.arc(0, 0, 61, 0, 7);
    c.stroke();
    if (!ok && before.result.checks[k].status === "fail") {
      c.rotate(0.785);
      box(-32, -5, 64, 10, col);
      box(-5, -32, 10, 64, col);
    } else {
      c.beginPath();
      c.moveTo(-28, 0);
      c.lineTo(-7, 19);
      c.lineTo(30, -22);
      c.lineWidth = 10;
      c.stroke();
    }
    c.restore();
  }
  mid(ok ? "11" : "8", 0, 66, 248 * e(u * 2), col);
  mid("PASS", 0, 159, 56 * e((u - 0.27) * 3), col);
  c.restore();
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 30, 1920, 1200);
    box(0, 0, 1920, 1080, "#000d");
    badge("KUJO DOCTOR", 92, 104, u + 0.12);
    pop("Find missing", 86, 435, 125, u + 0.05);
    pop("dependencies", 86, 605, 125, u - 0.11);
    pop("before launch.", 86, 775, 116, u - 0.27);
    ring(1507, 534, u, false, 0.82);
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    pop("New agent.", 95, 248, 154, u, B);
    type("$ kujo agent new triage \\", 99, 466, 83, u * 1.53, B);
    type(
      "  --provider fixture --no-git --json",
      99,
      593,
      72,
      (u - 0.56) * 1.11,
      B,
    );
    badge(
      "STATUS  /  " + setup.result.status.toUpperCase(),
      103,
      787,
      u - 1.55,
      B,
    );
  } else if (i === 2) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(83, Math.floor(u * 22)) + ".png"),
      805,
      143,
      1100,
      794,
    );
    box(0, 0, 1020, 1080, W);
    pop("Kujo Doctor", 90, 356, 124, u, B);
    type("$ " + before.command, 91, 552, 62, (u - 0.23) * 1.05, B);
    badge("AGENT PROJECT", 93, 728, u - 1.22, B);
  } else if (i === 3 || i === 6) {
    const ok = i === 6,
      col = ok ? B : W;
    if (ok) box(0, 0, 1920, 1080, W);
    ring(492, 522, u, ok);
    badge(ok ? "RECHECK" : "FIRST CHECK", 988, 183, u, col);
    pop("11 checks", 978, 496, 146, u - 0.12, col);
    pop(
      (ok ? after : before).result.summary.fail + " failed",
      978,
      685,
      146,
      u - 0.41,
      col,
    );
    type(
      ok ? "$ " + after.command : "$ " + before.command,
      988,
      863,
      49,
      (u - 0.9) * 1.3,
      col,
    );
  } else if (i === 4) {
    pop("Three missing packages.", 85, 218, 114, u);
    for (let j = 0; j < 3; j++) {
      const d = missing[j],
        x = 100 + 1900 * (1 - e((u - 0.28 - 0.22 * j) * 1.8)),
        y = 327 + j * 213;
      box(x, y, 1720, 181, W);
      tx(d.id, x + 42, y + 115, 64, B);
      tx(d.observed, x + 1669, y + 115, 65, B, "right");
    }
  } else if (i === 5) {
    box(0, 0, 1920, 1080, W);
    badge("SCRIPTED AGENT  /  triage", 100, 105, u, B);
    type("$ " + install.command, 92, 451, 152, u * 1.42, B);
    install.result
      .split("\n")
      .forEach((line, j) =>
        pop(line, 100, 623 + 107 * j, 48, u - 0.86 - 0.32 * j, B),
      );
  } else if (i === 7) {
    type("$ " + evaluation.command, 93, 212, 91, u * 1.24);
    pop("1 / 1", 78, 683, 352, u - 0.43);
    badge(evaluation.result.summary.status, 1315, 523, u - 1.05);
    pop(evaluation.result.summary.suite_name, 97, 901, 83, u - 1.34);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("Kujo Doctor", 960, 710, 95 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 8) {
    const v = e((u - 3.65) * 2.86);
    c.beginPath();
    c.arc(960, 540, 1110 * v, 0, 7);
    c.fillStyle = [0, 1, 4, 5, 7].includes(i) ? W : B;
    c.fill();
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
