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
const before = await loadImage("before.png"),
  after = await loadImage("after.png");
const [a, b] = [data.blocks[1], data.blocks[3]];
function picture(pic, x, y, h, angle = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  let w = h * 0.78;
  box(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, W);
  box(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, B);
  c.drawImage(pic, -w / 2, -h / 2, w, h);
  c.restore();
}
function cross(x, y, l, color) {
  box(x - l, y - 3, l * 2, 6, color);
  box(x - 3, y - l, 6, l * 2, color);
}
function corners(x, y, w, h, size, ink) {
  for (let j of [-1, 1])
    for (let k of [-1, 1]) {
      const xx = x + (j * w) / 2,
        yy = y + (k * h) / 2;
      box(xx, yy, -j * size, -k * 9, ink);
      box(xx, yy, -j * 9, -k * size, ink);
    }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [1, 2, 4, 6, 8, 9].includes(i),
    ink = light ? B : W,
    paper = light ? W : B;
  box(0, 0, 1920, 1080, paper);
  if (i === 0) {
    c.globalAlpha = 0.15;
    c.drawImage(hero, -u * 70, 0, 2220, 1260);
    c.globalAlpha = 1;
    badge("KUJO  /  VISUAL REVIEW", 84, 89, u);
    pop("Show your", 82, 418, 146, u + 0.21);
    pop("agent what", 82, 611, 138, u - 0.14);
    pop("broke.", 76, 836, 183, u - 0.36);
    let q = e((u - 0.31) * 1.25);
    picture(after, 1467 + 683 * p, 519, 720, 0.24 * q);
    picture(before, 1394 + 841 * p, 560 + 11 * sin(t * 3), 754, -0.11 * q);
    corners(1420, 540, 806 - 65 * q, 951 - 34 * q, 62, W);
  } else if (i === 1) {
    badge("BEFORE  /  390px", 83, 83, u, B);
    pop("Where is", 80, 433, 146, u, B);
    pop("Merge?", 74, 690, 205, u - 0.26, B);
    let f = e((u - 1.03) * 0.85);
    clip(956, 0, 964, 1080, () =>
      picture(before, 1425, 545 - 193 * f, 913 + 190 * f),
    );
    corners(1662, 804 + 115 * (1 - f), 267 + 176 * p, 134, 52, B);
  } else if (i === 2) {
    const plate = await loadImage("frames/" + Math.floor(u * 19) + ".png");
    c.drawImage(plate, 0, 0, 1920, 1080);
    badge("FOOTER WIDTH", 86, 40, u, B);
    mid(Math.round(390 + 130 * e((u - 0.81) * 1.22)) + "px", 764, 536, 132, B);
    mid("390px screen", 748, 860, 65, B);
    mid("+130px", 1288, 860, 66 * e((u - 2.29) * 2), B);
  } else if (i === 3) {
    badge("CSS  /  FOOTER", 80, 86, u);
    type("- width: 520px;", 82, 429, 103, u * 1.47);
    type("+ width: 100%;", 82, 615, 103, (u - 0.62) * 1.68);
    let f = e((u - 1.16) * 2);
    picture(before, 1472, 540, 864);
    clip(1100, 990 - 935 * f, 747, 935 * f, () =>
      picture(after, 1472, 540, 864),
    );
    pop("Merge is visible.", 84, 872, 82, u - 1.45);
  } else if (i === 4) {
    for (let j = 0; j < 2; j++) {
      let x =
        508 + j * 907 + (j ? 1 : -1) * 910 * (1 - e((u - j * 0.16) * 1.42));
      mid(j ? "AFTER" : "BEFORE", x, 122, 73, B);
      picture(j ? after : before, x, 575, 787);
      corners(x + 176, 898, 200, 107, 23 + 12 * sin(t * 5), B);
    }
  } else if (i === 5) {
    badge("BUILT INTO KUJO", 80, 70, u);
    pop("ai_image_url", 74, 371, 170, u);
    for (let j = 0; j < 2; j++) {
      let y = 461 + j * 251;
      let x = 83 + 1960 * (1 - e((u - 0.17 - j * 0.31) * 1.27));
      box(x, y, 1748, 219, W);
      picture(j ? after : before, x + 128, y + 109, 184);
      tx(j ? "after.png" : "before.png", x + 289, y + 143, 91, B);
      tx('detail = "high"', x + 1045, y + 132, 67, B);
    }
  } else if (i === 6) {
    badge("ai_text", 88, 74, u, B);
    data.blocks[4].text.split("\n").forEach((s, j) => {
      if (j < 4) type(s, 91, 328 + j * 124, 105, (u - j * 0.18) * 2, B);
    });
    box(0, 788, 1920, 292, B);
    type("Is Merge visible at 390px", 83, 906, 85, (u - 0.76) * 1.29);
    type("after this change?", 83, 1011, 85, (u - 1.45) * 1.7);
  } else if (i === 7) {
    pop('ai_message("user", blocks)', 85, 192, 96, u);
    let f = e((u - 1.17) * 0.84);
    for (let j = 0; j < 5; j++) {
      let x = 246 + 357 * j + (2 - j) * 80 * f,
        y = 560 - 830 * (1 - e((u - j * 0.12) * 1.22));
      c.save();
      c.translate(x, y);
      c.rotate((1 - f) * 0.12 * sin(t * 3 + j));
      if (j === 1 || j === 3) picture(j === 1 ? before : after, 0, 0, 320);
      else {
        box(-122, -160, 244, 320, W);
        mid(j === 0 ? "Before" : j === 2 ? "After" : "Diff", 0, -72, 48, B);
        for (let k = 0; k < 5; k++)
          box(-89, k * 36 - 24, 181 - (k % 3) * 32, 13, B);
      }
      c.restore();
    }
    corners(960, 560, 1484 + 391 * (1 - f), 441, 70 * f, W);
    mid("5 blocks. 1 message.", 960, 955, 88 * e((u - 1.39) * 2));
  } else if (i === 8) {
    badge("LOCAL RECEIVER  /  1 POST", 86, 70, u, B);
    pop("Byte-for-byte check", 85, 378, 128, u, B);
    [a, b].forEach((r, j) => {
      let y = 488 + j * 230;
      picture(j ? after : before, 184, y + 90, 180);
      tx(r.file, 334, y + 125, 95, B);
      let x = 1174 + 800 * (1 - e((u - 0.5 - j * 0.63) * 1.4));
      box(x, y, 649, 180, B);
      mid("MATCH", x + 324, y + 125, 98);
    });
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("Multimodal messages", 960, 710, 88 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.65) {
    const v = e((u - 3.65) * 3.1);
    box(0, 0, 960 * v, 1080, ink);
    box(1920 - 960 * v, 0, 960 * v, 1080, ink);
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
