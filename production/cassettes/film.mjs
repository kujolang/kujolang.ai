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
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function disk(x, y, r, col) {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
}
function rect(x, y, w, h, r, col) {
  c.fillStyle = col;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function tape(x, y, s, a, t, title) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, s);
  rect(-500, -315, 1000, 630, 42, "#818181");
  rect(-500, -330, 1000, 630, 42, W);
  rect(-489, -319, 978, 608, 34, B);
  for (let j = -1; j < 2; j += 2)
    for (let k = -1; k < 2; k += 2) {
      disk(j * 454, k * 265 - 15, 16, "#aaa");
      box(j * 454 - 10, k * 265 - 18, 20, 6);
    }
  rect(-415, -261, 830, 426, 30, W);
  mid(title, 0, -173, 57, B);
  for (let j = 0; j < 6; j++) box(-415, -142 + j * 30, 830, 11);
  rect(-345, -139, 690, 232, 109, B);
  const f = (t % 40) / 40;
  for (let j of [-1, 1]) {
    const r = Math.sqrt(66 ** 2 + (103 ** 2 - 66 ** 2) * (j === 1 ? f : 1 - f));
    c.save();
    c.translate(j * 223, -24);
    disk(0, 0, r, "#606060");
    disk(0, 0, r - 5, "#252525");
    disk(0, 0, 61, W);
    disk(0, 0, 49, B);
    c.rotate(t * 3.8 * (85 / r));
    for (let z = 0; z < 6; z++) {
      c.rotate(Math.PI / 3);
      box(-8, 32, 16, 20, W);
    }
    c.restore();
  }
  rect(-97, -58, 194, 68, 9, "#999");
  for (let k = -4; k <= 4; k++) box(19 * k, -56, 3, k % 2 ? 16 : 26);
  mid("KUJO   /   AI CHAT", 0, 142, 38, B);
  c.beginPath();
  c.moveTo(-297, 292);
  c.lineTo(-255, 199);
  c.lineTo(255, 199);
  c.lineTo(297, 292);
  c.fillStyle = "#444";
  c.fill();
  for (let i of [-204, -120, 120, 204]) disk(i, 256, 16, B);
  c.restore();
}
const id = data.file.slice(0, 12);
const line = (s) =>
  s
    .split("\n")
    .find((l) => l.includes("let total"))
    .trim();
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 26, 1920, 1200);
    box(0, 0, 1920, 1080, "#000d");
    badge("KUJO  /  AI CASSETTES", 98, 92, u + 0.1);
    pop("100 reruns.", 84, 468, 131, u + 0.1);
    pop("0 new", 84, 670, 148, u - 0.12);
    pop("model calls.", 84, 860, 118, u - 0.24);
    tape(
      1472 + 920 * p,
      543 + 24 * Math.sin(2 * u),
      0.74,
      -0.16 + 0.038 * Math.sin(u * 1.75),
      t,
      "STRICT REPLAY",
    );
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    badge("ORDER  /  3 BOXES OF 8 PENS", 97, 85, u, B);
    for (let j = 0; j < 3; j++) {
      let x = 103 + j * 333,
        y = 352 + 860 * (1 - e((u - 0.18 * j) * 1.8));
      for (let k = 0; k < 8; k++) {
        box(x + 36 * k, y, 21, 354);
        box(x + 36 * k, y + 48, 21, 9, W);
      }
      box(x - 13, y + 168, 296, 196);
      mid("8", x + 135, y + 322, 154);
    }
    pop("Expected 24", 1144, 457, 99, u - 0.56, B);
    pop("Got " + data.recorded, 1144, 691, 151, u - 1.05, B);
  } else if (i === 2 || i === 4) {
    const record = i === 2;
    badge(record ? "LOCAL TEST SERVER" : "SERVER OFFLINE", 100, 86, u);
    tape(
      1505 + 950 * p,
      289,
      0.56,
      0.085 * Math.sin(u * 2),
      t,
      record ? "RECORD" : "REPLAY",
    );
    pop("ai_chat()", 95, 415, 123, u - 0.07);
    const rows = record
      ? [
          "KUJO_AI_RECORD=tapes \\",
          "kujo run order.kujo",
          '{"boxes":3,"each":8}',
        ]
      : [
          "KUJO_AI_REPLAY=tapes \\",
          "KUJO_AI_REPLAY_MODE=strict \\",
          "kujo run order.kujo",
        ];
    rows.forEach((r, j) =>
      type(r, 99, 623 + 137 * j, 81, (u - 0.45 - j * 0.52) * 1.65),
    );
  } else if (i === 3) {
    box(0, 0, 1920, 1080, "#ccc");
    c.drawImage(
      await loadImage("frames/" + Math.min(23, Math.floor(u * 7)) + ".png"),
      -331,
      108,
      1536,
      864,
    );
    box(875, 0, 1045, 1080, W);
    badge("REQUEST HASH", 932, 201, u, B);
    type(id + "…", 934, 458, 106, (u - 0.23) * 1.3, B);
    pop("tapes/", 934, 676, 86, u - 0.72, B);
    pop(id + "….json", 934, 793, 77, u - 0.91, B);
  } else if (i === 5) {
    tape(960, 365 - 830 * p, 0.83, -0.05 * Math.sin(u * 1.6), t, id);
    mid('{"boxes":3,"each":8}', 960, 799, 90 * e((u - 0.25) * 2));
    mid("Result: 8 pens", 960, 946, 81 * e((u - 0.88) * 2));
  } else if (i === 6) {
    box(0, 0, 1920, 1080, W);
    badge("order.kujo  /  BEFORE", 93, 110, u, B);
    pop(line(data.broken), 95, 370, 78, u - 0.18, B);
    badge("AFTER", 93, 529, u - 0.59, B);
    type(line(data.fixed), 95, 811, 60, (u - 0.72) * 0.92, B);
  } else if (i === 7) {
    badge("STRICT REPLAY  /  OFFLINE", 96, 78, u);
    for (let j = 0; j < 100; j++) {
      let v = e((u - 0.012 * j) * 4);
      mid(
        String(data.totals[j]),
        136 + (j % 10) * 83,
        306 + Math.floor(j / 10) * 74,
        50 * v,
      );
    }
    mid("100", 1412, 578, 332 * e((u - 0.43) * 2));
    mid("identical totals", 1412, 731, 76 * e((u - 0.95) * 2));
  } else if (i === 8) {
    box(0, 0, 1920, 1080, W);
    badge("CHANGED PROMPT", 95, 102, u, B);
    pop("4 boxes of 8 pens", 95, 421, 142, u - 0.15, B);
    type(
      data.miss.split("/")[1].slice(0, 12) + "….json",
      99,
      594,
      83,
      (u - 0.55) * 1.5,
      B,
    );
    pop("replay_miss", 90, 829, 150, u - 0.92, B);
    pop("No network fallback", 98, 969, 70, u - 1.31, B);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("AI Cassettes", 960, 710, 95 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9) {
    const v = e((u - 3.68) * 3.2),
      col = [0, 2, 5, 7, 8].includes(i) ? W : B;
    for (let j = 0; j < 12; j++) {
      const w = 1920 * clamp(v * 1.35 - (j % 3) * 0.17);
      box(j % 2 ? 1920 - w : 0, j * 90, w, 91, col);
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
