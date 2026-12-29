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
function doc(x, y, a, label, col) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  if (col === W) box(-365, -142, 730, 284, B);
  box(-360, -137, 720, 274, col);
  let ink = col === W ? B : W;
  tx(label, -309, -5, 73, ink);
  for (let i = 0; i < 2; i++) box(-305, 43 + 32 * i, 595 - i * 179, 11, ink);
  c.restore();
}
async function draw(t) {
  const n = Math.floor(t / 4),
    u = t % 4;
  box(0, 0, 1920, 1080);
  if (n === 0) {
    c.drawImage(hero, 0, -40, 2070 + u * 20, 1165 + u * 11);
    pop("Where did", 80, 331, 158, u, B);
    pop("Spanish", 80, 575, 163, u - 0.33, B);
    pop("go?", 80, 783, 175, u - 0.49, B);
    doc(1420, 302 - 540 * (1 - e(u * 2)), 0.08 + 0.02 * u, "en.json", B);
    doc(
      1430,
      732 + 610 * (1 - e((u - 0.53) * 2.2)),
      -0.13 + 0.014 * u,
      "es.json",
      W,
    );
  } else if (n === 1) {
    badge("locales/en.json", 102, 116, u);
    pop("− " + data.old, 89, 530, 148, u - 0.08, "#aaa");
    let p = e((u - 0.64) * 1.5);
    box(0, 630, 1920 * p, 268, W);
    clip(0, 630, 1920 * p, 270, () => tx("+ " + data.fixed, 89, 813, 148, B));
  } else if (n === 2) {
    box(0, 0, 1920, 1080, W);
    badge("locales/es.json", 98, 124, u, B);
    for (const [i, v] of ["Guardar", "Cancelar", "Cerrar"].entries()) {
      let y = 444 + i * 183,
        k = e((u - 0.62 - i * 0.2) * 1.35);
      tx(v, 100 - 1350 * k, y, 136, B);
    }
    pop("File deleted", 125, 671, 197, u - 1.58, B);
  } else if (n === 3) {
    pop("Agent rule", 92, 269, 161, u);
    pop("No file deletions.", 101, 465, 100, u - 0.13);
    box(95, 574, 1730, 3, "#555");
    type(
      "$ changebucket check " + String.fromCharCode(92),
      105,
      746,
      95,
      (u - 0.45) * 1.4,
    );
    type("  --no-deletes --json", 105, 902, 78, (u - 1.12) * 1.3);
  } else if (n === 4) {
    c.drawImage(
      await loadImage("frames/" + Math.min(59, Math.floor(u * 15)) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    pop("ChangeBucket", 92, 190, 129, u, B);
    badge("locales/es.json", 108, 729, u - 0.52, B);
    pop("1 deleted file", 108, 961, 80, u - 0.74, B);
  } else if (n === 5) {
    badge("EXIT " + before.exit, 106, 104, u);
    pop("Check failed", 100, 445, 191, u - 0.12);
    type('"passed": false', 112, 645, 96, (u - 0.45) * 1.42);
    pop('"status": "deleted"', 110, 808, 75, u - 0.86, "#aaa");
    pop(
      before.result.files.find((f) => f.status === "deleted").path,
      106,
      976,
      138,
      u - 1.09,
    );
  } else if (n === 6) {
    box(0, 0, 1920, 1080, W);
    pop("Agent revision", 90, 200, 127, u, B);
    const p = e((u - 0.8) * 0.87);
    for (let i = 0; i < 2; i++) {
      c.save();
      c.translate(i * 2020 * p, -125 * p);
      let y = 375 + i * 301;
      box(90, y, 1740, 226, i ? "#ddd" : B);
      tx(before.result.files[i].path, 145, y + 148, 102, i ? B : W);
      tx(i ? "RESTORE" : "KEEP", 1710, y + 135, 67, i ? B : W, "right");
      c.restore();
    }
    pop("$ git restore -- locales/es.json", 100, 717, 76, u - 1.68, B);
  } else if (n === 7) {
    type("$ " + data.command, 97, 168, 53, u * 1.7);
    badge("EXIT " + after.exit, 99, 292, u - 0.53);
    pop("Check passed", 91, 652, 194, u - 0.73);
    pop(
      after.result.summary.files_changed +
        " file   /   " +
        after.result.files[0].path,
      105,
      873,
      91,
      u - 1.14,
    );
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("ChangeBucket", 960, 710, 95 * e((u - 0.28) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/changebucket/",
      960,
      845,
      52 * e((u - 0.46) * 2.5),
      B,
      "center",
    );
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
