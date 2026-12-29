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
const { config, error, cassette, matched, checks } = data;
const fake = "SYNTHETIC-DEMO-42";
function paper(x, y, s, a, t) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, s);
  box(-322, -402, 644, 804, B);
  box(-315, -395, 630, 790, W);
  tx("REVIEW / 42", -257, -276, 63, B);
  for (let j = 0; j < 11; j++) {
    let y = -202 + j * 49;
    box(-249, y, 354 + 115 * sin(j * 7 + 5), 10, "#777");
    box(
      -260,
      y - 11,
      (372 + 114 * sin(j * 7 + 5)) * e((t - 0.054 * j) * 2.5),
      35,
      B,
    );
  }
  c.restore();
}
function stamp(s, x, y, u) {
  const v = 1 - e(u * 4);
  if (v === 1) return;
  c.save();
  c.translate(x, y);
  c.scale(1 + v, 1 + v);
  c.rotate(-0.09 + 0.36 * v);
  c.globalAlpha = 1 - v;
  box(-375, -109, 750, 218, W);
  box(-366, -100, 732, 200, B);
  box(-352, -86, 704, 172, W);
  mid(s, 0, 41, 112, B);
  c.restore();
}
function line(x, y, a, b, w, ink) {
  c.beginPath();
  c.strokeStyle = ink;
  c.lineWidth = w;
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.stroke();
}
function asterisk(x, y, t) {
  const v = e(t * 2.6);
  c.save();
  c.translate(x, y);
  c.rotate((1 - v) * PI);
  for (let i = 0; i < 3; i++) {
    c.rotate(PI / 3);
    box(-20 * v, -134 * v, 40 * v, 268 * v, W);
  }
  c.restore();
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [1, 3, 5, 8, 9].includes(i),
    ink = light ? B : W,
    paperColor = light ? W : B;
  box(0, 0, 1920, 1080, paperColor);
  if (i === 0) {
    c.globalAlpha = 0.17;
    c.drawImage(hero, -u * 72, 0, 2240, 1260);
    c.globalAlpha = 1;
    badge("KUJO  /  AGENT LOGS", 82, 85, u);
    pop("See the bug.", 78, 426, 116, u + 0.21);
    pop("Hide the key.", 78, 644, 113, u - 0.32);
    for (let j = 2; j >= 0; j--)
      paper(
        1441 + 35 * j + 950 * p,
        538 + 13 * sin(u * 3 + j),
        0.95,
        0.15 * j - 0.14 + 0.034 * sin(u * 2 + j),
        u - 0.36,
      );
    stamp("HTTP 503", 1383, 756, u - 1.44);
  } else if (i === 1) {
    badge("LOCAL TEST SERVER", 88, 83, u, B);
    pop("What if it echoes", 80, 399, 127, u, B);
    pop("your API key?", 80, 566, 124, u - 0.21, B);
    for (let j = 0; j < 9; j++) {
      let v = (j / 9 + u * 0.64) % 1;
      c.save();
      c.translate(55 + 1750 * v, 819 + 58 * sin(PI * 2 * v + u));
      c.rotate(0.19 * cos(PI * 2 * v + u));
      box(-77, -68, 154, 136, B);
      mid("*", 0, 64, 126);
      c.restore();
    }
  } else if (i === 2) {
    badge("DEMO  /  FAKE KEY", 86, 84, u);
    pop("secret()", 78, 415, 211, u);
    type("let key := secret(", 92, 643, 94, (u - 0.21) * 1.22);
    type('  env_required("DEMO_MARKER")', 92, 781, 83, (u - 0.71) * 1.11);
    pop(")", 89, 910, 91, u - 1.38);
  } else if (i === 3) {
    badge("CONFIG  /  to_json", 89, 81, u, B);
    type('{"agent":{"api_key":"***"},', 89, 384, 97, u * 1.24, B);
    type(' "job":"review-42"}', 89, 507, 97, (u - 0.51) * 1.28, B);
    box(0, 610, 1920, 470, B);
    for (let j = 0; j < config.agent.api_key.length; j++)
      asterisk(529 + j * 430, 841, u - 0.78 - j * 0.16);
  } else if (i === 4) {
    badge("ai_chat  /  REQUEST", 84, 82, u);
    pop('"api_key": key', 84, 385, 138, u);
    const v = e((u - 0.23) * 0.75);
    for (let j = 0; j < 40; j++)
      box((u * 138 + j * 49) % 1910, 617, 27, 8, "#999");
    let x = 88 + 1030 * v;
    box(x, 523, 715, 196, W);
    mid("Authorization", x + 358, 648, 75, B);
    pop("Local receiver", 87, 878, 85, u - 1.02);
    if (matched) stamp("MATCH", 1431, 885, u - 1.48);
  } else if (i === 5) {
    badge("RAW TEST RESPONSE  /  FAKE KEY", 83, 76, u, B);
    pop("HTTP 503", 72, 453, 235, u, B);
    pop("Review unavailable for", 85, 671, 102, u - 0.21, B);
    box(0, 755, 1920, 325, B);
    type(fake, 89, 976, 146, (u - 0.68) * 1.41);
  } else if (i === 6) {
    badge("KUJO  /  STRUCTURED ERROR", 89, 78, u);
    const rows = [
      "http_status: " + error.http_status,
      "provider_code: " + error.provider_code,
      "Review unavailable for",
    ];
    rows.forEach((s, j) => pop(s, 88, 333 + j * 151, 97, u - 0.21 * j));
    let v = e((u - 0.77) * 2.1);
    box(82, 718, 1750 * v, 235, W);
    clip(82, 718, 1750 * v, 235, () =>
      tx(
        JSON.parse(error.body_excerpt).error.message.split(" ").at(-1),
        124,
        888,
        151,
        B,
      ),
    );
  } else if (i === 7) {
    badge("REPLAY CASSETTE", 85, 83, u);
    type("response.body", 78, 386, 142, u * 1.21);
    const m = JSON.parse(cassette.response.body).error;
    pop("Review unavailable for", 85, 600, 105, u - 0.49);
    pop(m.message.slice(m.message.indexOf("[")), 78, 839, 139, u - 0.73);
    stamp(m.code, 1482, 819, u - 1.39);
  } else if (i === 8) {
    let f = await loadImage("frames/" + Math.floor(16 * u) + ".png");
    c.drawImage(f, 0, 55, 1920, 1080);
    mid(
      "3 outputs. " + checks.filter(Boolean).length + " key matches.",
      960,
      161,
      108 * e(u * 2.71),
      B,
    );
    ["Config", "Error", "Cassette"].forEach((s, j) => {
      let x = 379 + 580 * j;
      mid(s, x, 965, 70 * e((u - 0.17 * j) * 1.75), B);
    });
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("AI key redaction", 960, 710, 88 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.62) {
    for (let j = 0; j < 12; j++) {
      let v = e((u - 3.62 - 0.01 * j) * 3.8);
      box(j % 2 ? 1920 * (1 - v) : 0, j * 90, 1920 * v, 91, ink);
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
