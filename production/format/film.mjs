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
const { steps: s, version } = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage("hero.webp");
const rows = (i) => s[i].file.trimEnd().split("\n");
function code(p, y, col, size = 94) {
  const cw = size * 0.6;
  rows(0).forEach((line, i) => {
    const after = rows(3)[i];
    let j = 0;
    for (const [k, ch] of [...line].entries()) {
      j = after.indexOf(ch, j);
      tx(ch, 120 + cw * (k + (j - k) * p), y + i * size * 1.34, size, col);
      j++;
    }
  });
}
function cmd(i, u, col = W) {
  const str = s[i].command;
  tx(
    "$ " + str.slice(0, Math.ceil(str.length * clamp(u * 1.6))),
    112,
    158,
    68,
    col,
  );
}
function stamp(str, u, x, y, w) {
  let h = 125;
  clip(x, y, w * e(u * 2.8), h, () => {
    box(x, y, w, h, W);
    tx(str, x + 32, y + 86, 67, B);
  });
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.23) {
    for (let i = 0; i < 18; i++) {
      const z = i % 2 ? 1 : -1;
      tx(
        (i % 2 ? rows(0)[0] + "   " : rows(3)[1] + "   ").repeat(6),
        -1480 + z * (90 * t + 800 * e(t * 0.9)),
        78 * i,
        64,
        "#323232",
      );
    }
    box(0, 205, 1920, 667);
    pop("Review logic.", 100, 510, 208, t);
    pop("Skip the spacing.", 100, 740, 162, t - 0.32);
    for (let i = 0; i < 16; i++)
      box(i * 120, 1080 * (1 - e((t - 3.55 - i * 0.018) * 2.6)), 121, 1080, W);
  } else if (t < 8.45) {
    let u = t - 4.23;
    box(0, 0, 1920, 1080, W);
    c.drawImage(hero, 80 - 32 * u, -30, 2080, 1170);
    box(0, 230, 940, 620, W);
    pop("kujo", 92, 480, 210, u, B);
    pop("format", 92, 712, 210, u - 0.16, B);
    tx(version, 104, 808, 47, B);
    for (let i = 0; i < 8; i++)
      box(0, i * 135, 1920 * e((u - 3.57 - i * 0.04) * 3), 136);
  } else if (t < 12.52 || (t >= 20.72 && t < 24.75)) {
    const ok = t > 20,
      i = ok ? 4 : 1,
      u = t - (ok ? 20.72 : 8.45);
    cmd(i, u);
    code(+ok, 380, W, 86);
    stamp("exit " + s[i].exit, u - 0.87, 112, 854, 312);
    pop(s[i].result.status, 481, 948, 101, u - 1.05);
  } else if (t < 16.62) {
    let u = t - 12.52;
    box(0, 0, 1920, 1080, W);
    cmd(2, u, B);
    pop("JSON  /  formatted_source", 117, 307, 54, u - 0.23, B);
    clip(0, 345, 1920, 515 * e((u - 0.45) * 1.3), () => code(1, 470, B));
    pop("cart.kujo     /     unchanged on disk", 117, 979, 59, u - 1.43, B);
  } else if (t < 20.72) {
    let u = t - 16.62;
    cmd(3, u);
    let p = e((u - 1.13) * 0.83);
    code(p, 409, W);
    if (p > 0 && p < 1) {
      c.globalAlpha = Math.sin(p * Math.PI);
      for (let i = 0; i < 4; i++) box(124 + 56.4 * i, 479, 42, 65, "#aaa");
      c.globalAlpha = 1;
    }
    stamp(s[3].result.status, u - 2.06, 119, 876, 359);
  } else if (t < 28.71) {
    let u = t - 24.75;
    c.drawImage(
      await loadImage(
        "frames/" + Math.min(68, Math.floor(12 + u * 19)) + ".png",
      ),
      0,
      0,
      1920,
      1080,
    );
    cmd(5, u, B);
    for (let i = 0; i < 2; i++) {
      let y = 336 + 357 * i;
      tx(
        i ? "After" : "Before",
        1019,
        y + 25,
        64 * e((u - 0.27 - i * 0.21) * 2),
        B,
        "center",
      );
      tx(
        s[i ? 5 : 0].result,
        1580,
        y + 51,
        141 * e((u - 1.03 - i * 0.7) * 2.6),
        W,
        "center",
      );
    }
    pop("12 × 3", 94, 975, 126, u - 0.68, B);
  } else {
    let u = t - 28.71;
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("format", 960, 712, 88 * e((u - 0.28) * 2.4), B, "center");
    tx("kujolang.ai", 960, 845, 51 * e((u - 0.46) * 2.5), B, "center");
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    2.9, 6.7, 11, 15, 19.5, 23.4, 28.1, 29.7, 31,
  ].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
