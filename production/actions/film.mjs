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
const { files, fixes } = data;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
const keys = ["]", ")", "}"];
function key(x, y, w, s, v) {
  const h = w * 0.16 * (1 - v);
  function rect(y, col, inset = 0) {
    c.beginPath();
    c.roundRect(
      x - w / 2 + inset,
      y - w / 2 + inset,
      w - 2 * inset,
      w - 2 * inset,
      w * 0.118,
    );
    c.fillStyle = col;
    c.fill();
  }
  rect(y, "#858585");
  rect(y - h, W);
  rect(y - h, B, w * 0.032);
  rect(y - h, W, w * 0.049);
  mid(s, x, y - h + w * 0.208, w * 0.64, B);
}
function grid(u) {
  for (let k = 0; k < 71; k++) {
    const col = k % 12,
      row = Math.floor(k / 12),
      x = 145 + 148 * col,
      y = 355 + 114 * row;
    const hit = files[k].initial !== 0;
    const v = e((u - 0.02 * col - 0.035 * row) * 3);
    box(x - 56 * v, y - 46 * v, 112 * v, 92 * v, hit ? W : "#242424");
    mid(
      hit ? "×" : String(k + 1).padStart(2, "0"),
      x,
      y + 18,
      54 * v,
      hit ? B : W,
    );
  }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 28, 1920, 1200);
    box(0, 0, 1920, 1080, "#000c");
    badge("KUJO  /  CODE ACTIONS", 96, 91, u + 0.15);
    pop("3 broken scripts.", 87, 460, 144, u + 0.08);
    pop("Three tiny edits.", 87, 657, 147, u - 0.16);
    keys.forEach((s, j) =>
      key(
        191 + j * 224,
        881 + 389 * (1 - e((u - 0.44 - 0.16 * j) * 2)),
        170,
        s,
        Math.exp(-(((u - 1.22 - j * 0.2) * 9) ** 2)),
      ),
    );
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(59, Math.floor(u * 17)) + ".png"),
      -21,
      -95,
      1860,
      1046,
    );
    box(0, 0, 735, 1080, W);
    mid("71", 356, 600, 362 * e(u * 2), B);
    mid("sample scripts", 359, 755, 65 * e((u - 0.22) * 2), B);
    badge("INVOICE TOTALS", 80, 87, u, B);
  } else if (i === 2) {
    pop("3 failed to compile.", 97, 177, 114, u);
    grid(u);
  } else if (i === 3) {
    badge("SCRIPTED AGENT", 98, 110, u);
    type("$ kujo lsp-code-actions \\", 94, 431, 106, u * 1.65);
    type("  bill12.kujo --json", 93, 597, 106, (u - 0.54) * 1.49);
    pop("Insert missing closing bracket", 97, 861, 78, u - 1.32);
  } else if (i === 4) {
    box(0, 0, 1920, 1080, W);
    badge("JSON  /  PROPOSED EDITS", 98, 87, u, B);
    for (const [j, { file, action: a }] of fixes.entries()) {
      const y = 289 + j * 234;
      const x = 95 + 1970 * (1 - e((u - 0.15 - j * 0.23) * 2));
      box(x, y, 1730, 185, B);
      tx(file, x + 56, y + 120, 74);
      tx(
        "line " + a.line + "   column " + String(a.column).padStart(2, "0"),
        x + 765,
        y + 120,
        69,
      );
    }
  } else if (i === 5) {
    keys.forEach((s, j) => {
      const phase = u - [0.04, 1.04, 2.23][j],
        x = 381 + 579 * j;
      const push = Math.exp(-(((phase - 0.54) * 6) ** 2));
      key(x, 506 + 1040 * (1 - e(phase * 2.6)), 430, s, push);
      if (phase > 0.4)
        mid(j === 2 ? "REMOVE" : "INSERT", x, 872, 77 * e((phase - 0.4) * 4));
    });
  } else if (i === 6) {
    badge("APPLIED  /  3 FILES", 98, 87, u);
    for (let j = 0; j < 3; j++) {
      const r = fixes[j],
        y = 383 + j * 254,
        v = e((u - 0.53 - j * 0.65) * 3);
      pop(r.file, 99, y - 72, 42, u - 0.1 - j * 0.11);
      const x = 99;
      const start = j === 2 ? "" : r.before;
      tx(start, x, y + 40, 72);
      const a = x + c.measureText(start).width;
      if (j === 2) {
        if (v < 1) tx("}", a, y + 40, 72 * (1 - v));
        else tx("line cleared", a, y + 40, 55, "#bbb");
      } else {
        box(a, y - 34, 65 * v, 96, W);
        mid(keys[j], a + 32, y + 39, 72 * v, B);
      }
    }
  } else if (i === 7) {
    mid("71 / 71", 960, 525, 312 * e(u * 2));
    mid("compiled", 960, 703, 93 * e((u - 0.21) * 2));
    badge("71 TOTALS VERIFIED", 614, 833, u - 1.21);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("lsp-code-actions", 960, 710, 92 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 8) {
    for (let j = 0; j < 12; j++)
      for (let k = 0; k < 7; k++) {
        const v = e((u - 3.63 - (0.105 * ((j + k) % 4)) / 3) * 3.9);
        if (v > 0)
          box(
            j * 160,
            k * 160,
            161 * v,
            161 * v,
            [0, 3, 7].includes(i) ? W : B,
          );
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
