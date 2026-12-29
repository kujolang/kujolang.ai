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
const { repair, diff } = data;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function version(x, y, size, progress, col) {
  const w = size * 0.6;
  for (let j = 0; j < 5; j++) {
    const a = x + (j - 2) * w;
    if (j !== 2) {
      mid("1.2.0"[j], a, y, size, col);
      continue;
    }
    clip(a - w / 2, y - size, w, size * 1.16, () => {
      mid("2", a, y - size * 1.25 * progress, size, col);
      mid("3", a, y + size * 1.25 * (1 - progress), size, col);
    });
  }
}
function lattice(u, col) {
  for (let j = 0; j < 12; j++)
    for (let k = 0; k < 7; k++) {
      const x = 80 + j * 160,
        y = 64 + k * 160,
        z = 4 + 3 * Math.sin(u * 4 - j * 0.8 - k);
      box(x - z, y - z, z * 2, z * 2, col);
    }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 26, 1920, 1200);
    box(0, 0, 1920, 1080, "#000c");
    badge("KUJO  /  PACKAGE INSTALL", 95, 99, u + 0.14);
    pop("Catch a stale", 86, 466, 165, u + 0.05);
    pop("lockfile before", 86, 675, 165, u - 0.09);
    pop("you merge.", 86, 884, 165, u - 0.26);
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(68, Math.floor(u * 19)) + ".png"),
      706,
      153,
      1200,
      675,
    );
    pop("One change.", 87, 448, 93, u, B);
    pop("Two files.", 87, 608, 93, u - 0.2, B);
    badge("receipts", 89, 736, u - 0.63, B);
  } else if (i === 2 || i === 7) {
    const done = i === 7;
    box(960 + 960 * p, 0, 960, 1080, W);
    for (const j of [0, 1]) {
      const col = j ? B : W,
        x = 480 + 960 * j;
      clip(j * 960, 0, 960, 1080, () => {
        mid(j ? "kujo.lock" : "kujo.toml", x, 203 - 500 * p, 92, col);
        mid("receipts", x, 389, 56, col);
        version(
          x,
          685,
          261,
          done ? (j ? e((u - 0.5) * 1.7) : 1) : j ? 0 : e((u - 0.57) * 1.7),
          col,
        );
        mid(
          done
            ? j
              ? "EXIT 0"
              : "lockfile verified"
            : j
              ? "LOCKED"
              : "REQUESTED",
          x,
          905,
          61 * e((u - 1.16) * 2),
          col,
        );
      });
    }
  } else if (i === 3 || i === 5) {
    const edit = i === 5,
      col = edit ? B : W;
    if (edit) box(0, 0, 1920, 1080, W);
    lattice(u, edit ? "#eee" : "#1c1c1c");
    badge(edit ? "INTENTIONAL UPGRADE" : "SCRIPTED AGENT", 100, 95, u, col);
    pop(
      edit ? "Update the lock." : "Check both files.",
      92,
      436,
      147,
      u - 0.09,
      col,
    );
    type(
      "$ " + (edit ? repair : before).command,
      101,
      677,
      88,
      (u - 0.48) * 0.81,
      col,
    );
    if (edit)
      pop(
        repair.stdout.split("\n")[0].replace("\t", "  "),
        101,
        889,
        65,
        u - 1.77,
        col,
      );
    else pop("Read only  /  --frozen", 101, 889, 65, u - 1.77, col);
  } else if (i === 4) {
    box(0, 0, 740, 1080, W);
    mid("EXIT", 370, 237, 99, B);
    mid(String(before.exit), 370, 875, 675 * e(u * 1.9), B);
    pop("kujo.lock", 825, 317, 116, u - 0.19);
    pop("dependencies", 825, 479, 114, u - 0.32);
    pop("are out of date", 825, 625, 105, u - 0.45);
    badge("0 FILES CHANGED", 831, 777, u - 1.3);
  } else if (i === 6) {
    pop("Review kujo.lock", 97, 226, 136, u);
    for (const [j, line] of diff.entries()) {
      const v = e((u - 0.35 - j * 0.53) * 2);
      const x = (j ? -1 : 1) * 2000 * (1 - v),
        y = 357 + j * 313;
      if (j) box(x, y, 1920, 313, W);
      tx(line[0] + " " + line.slice(1), x + 102, y + 206, 124, j ? B : W);
    }
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("package-install --frozen", 960, 710, 82 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 8) {
    const z = e((u - 3.69) * 3.22),
      color = [0, 4, 7].includes(i) ? W : B;
    box(0, 0, 960 * z, 1080, color);
    box(1920 - 960 * z, 0, 960 * z, 1080, color);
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
