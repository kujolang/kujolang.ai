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
const n = data[0].baseline,
  seen = data.at(-1).delivered;
const pieces = data.slice(2, 5).map((r) => r.delta.trimEnd());
const path = pieces.join("");
function wire(x, y, a, b, w, col) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.stroke();
}
function stream(u) {
  for (let j = 0; j < n; j++) {
    const phase = (j / 64 + u * 0.09) % 1;
    const x = phase * 2760 - 440;
    const y = 548 + 258 * sin(phase * PI * 2.7 + u * 0.72);
    const s = 0.55 + 0.46 * cos(phase * PI * 2.7 + u * 0.72);
    c.save();
    c.translate(x, y);
    c.rotate(0.5 * cos(phase * PI * 2.7 + u * 0.72));
    c.scale(1, s);
    box(-19, -192, 38, 384, W);
    box(-12, -182, 24, 48, B);
    c.restore();
  }
}
function shards(u) {
  for (let j = 0; j < 60; j++) {
    let v = clamp((u - 0.016 * j) * 0.67);
    const a = j * 2.4,
      r = 96 + v * v * 1080;
    c.save();
    c.translate(1450 + r * cos(a), 530 + r * sin(a));
    c.rotate(a + v * 3);
    box(-64, -31, 128, 62, B);
    mid(String(j + 5), 0, 14, 43, W);
    c.restore();
  }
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
    stream(Math.min(u, 1.65));
    const v = e((u - 1.49) * 2.1);
    box(932, 0, 56, 1080 * v, B);
    box(949, 0, 22, 1080 * v, W);
    box(65, 73, 1050, 155, B);
    pop("Wrong file?", 94, 206, 144, u + 0.24);
    box(699, 806, 1186, 203, B);
    pop("Stop midstream.", 735, 949, 117, u - 1.04);
  } else if (i === 1) {
    let pic = await loadImage("frames/" + Math.floor(u * 14) + ".png");
    c.drawImage(pic, 526, 33, 1890, 1063);
    badge("AGENT INSTRUCTIONS", 82, 94, u, B);
    pop("Fix rounding in", 81, 406, 97, u, B);
    pop("src/total.kujo", 81, 547, 103, u - 0.18, B);
    box(84, 714, 1006 * e((u - 0.91) * 2), 158, B);
    pop("Leave tests alone.", 109, 821, 81, u - 0.98);
  } else if (i === 2) {
    badge("PATCH FIXTURE  /  REPLAY", 87, 87, u);
    mid(String(Math.round(n * e(u * 0.83))), 486, 644, 441);
    pop("chunks", 161, 843, 148, u - 0.56);
    for (let j = 0; j < n; j++) {
      let a = (j * PI) / 32 + u * 0.28,
        r = 322 + 13 * sin(j * 0.4 + u * 4);
      const f = e((u - j * 0.013) * 1.45);
      c.save();
      c.translate(1392, 532);
      c.rotate(a);
      box(-11, 147 + 560 * (1 - f), 22, r - 52, W);
      c.restore();
    }
  } else if (i === 3) {
    badge("BUILT INTO KUJO", 87, 82, u, B);
    pop("ai_stream_chat(", 84, 400, 136, u, B);
    type("  prompt, options,", 93, 546, 97, (u - 0.32) * 1.56, B);
    box(188, 612, 630 * e((u - 0.8) * 2), 152, B);
    pop("inspect", 226, 720, 111, u - 0.86);
    pop(")", 78, 880, 115, u - 1.2, B);
    pop("Your callback", 937, 718, 83, u - 1.25, B);
  } else if (i === 4) {
    badge("TARGET PATH  /  THREE CHUNKS", 90, 83, u);
    pieces.forEach((s, j) => {
      let y = 285 + j * 223,
        x = 91 + (j % 2 ? -1 : 1) * 2000 * (1 - e((u - 0.41 * j) * 1.59));
      box(x, y, 1739, 183, W);
      tx("0" + (j + 2), x + 54, y + 122, 84, B);
      box(x + 298, y, 12, 183, B);
      tx(s, x + 378, y + 125, 98, B);
    });
  } else if (i === 5) {
    badge("INSIDE inspect()", 90, 84, u, B);
    type("seen += delta", 88, 371, 105, u * 1.5, B);
    const f = e((u - 0.05) * 0.81);
    c.font = '111px "Departure Mono"';
    let x = 960 - c.measureText(path).width / 2;
    const start = x + c.measureText(pieces[0]).width,
      w = c.measureText("tests/").width;
    box(start, 465, w * e((u - 1.16) * 2), 170, B);
    pieces.forEach((s, j) => {
      let y = 584 + (j - 1) * 207 * (1 - f);
      tx(s, x, y, 111, B);
      clip(start, 465, w * e((u - 1.16) * 2), 170, () => tx(s, x, y, 111, W));
      c.font = '111px "Departure Mono"';
      x += c.measureText(s).width;
    });
    pop('contains(seen, "+++ b/tests/")', 90, 871, 83, u - 1.39, B);
  } else if (i === 6) {
    badge("CHUNK 04  /  MATCH", 88, 80, u);
    for (let j = 0; j < 28; j++) {
      let a = (j * PI) / 14,
        r = 275 + 620 * (1 - e((u - 0.01 * j) * 1.5));
      wire(
        960 + r * 2.48 * cos(a),
        546 + r * sin(a),
        960 + (r + 94) * 2.48 * cos(a),
        546 + (r + 94) * sin(a),
        10,
        W,
      );
    }
    mid("return false", 960, 605, 139 * e((u - 0.1) * 1.96));
    pop("Callback delivery stops.", 285, 1002, 87, u - 0.78);
  } else if (i === 7) {
    clip(886, 0, 1034, 1080, () => shards(u));
    badge("CALLBACK LOG", 88, 80, u, B);
    pop("04", 83, 599, 375, u, B);
    pop("delivered", 94, 757, 115, u - 0.18, B);
    let f = e((u - 1.17) * 1.6);
    box(942, 262, 890, 567 * f, W);
    mid(String(n - seen), 1360, 599, 375 * f, B);
    mid("skipped", 1360, 757, 115 * f, B);
  } else if (i === 8) {
    badge("OFFLINE  /  STRICT REPLAY", 87, 77, u);
    type("$ kujo run demo.kujo", 94, 369, 102, u * 1.36);
    for (let j = 0; j < 2; j++) {
      let x = 90 + (1 - e((u - 0.63 - j * 0.7) * 1.89)) * 1900,
        y = 477 + j * 213;
      box(x, y, 1740, 171, W);
      tx("RUN 0" + (j + 1), x + 40, y + 117, 81, B);
      tx("STOP AT 04", x + 980, y + 117, 91, B);
    }
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("ai_stream_chat", 960, 710, 98 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.62) {
    for (let j = 0; j < 32; j++) {
      let f = e((u - 3.62 - (j % 8) * 0.014) * 3.94);
      box(j * 60, 540 - 540 * f, 61, 1080 * f, ink);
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
