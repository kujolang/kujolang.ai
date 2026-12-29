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
const fit = data.find((r) => r.budget === 512),
  min = data[0];
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
const { sin, cos, PI } = Math;
function tile(x, y, scale, rot, k, col = W) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(scale, scale);
  const ink = col === B ? W : B;
  box(-49, -29, 98, 58, col);
  box(-38, -17, 10, 10, ink);
  for (let j = 0; j < 3; j++)
    box(-20, -17 + j * 14, 31 + ((k * 7 + j * 29) % 29), 6, ink);
  c.restore();
}
function swarm(t, x, y, col = W, fade = 1) {
  const layers = [];
  for (let k = 0; k < 128; k++) {
    const theta = k * 2.4 + t * 0.57,
      depth = (k * 0.618 + t * 0.41) % 1;
    const zoom = 1 / (1.16 - depth);
    layers.push({ zoom, theta, k });
  }
  for (const { zoom: z, theta: a, k } of layers.sort(
    (l, r) => l.zoom - r.zoom,
  )) {
    const radius = (242 + 70 * sin(k * 3.72)) * z;
    c.globalAlpha = clamp((z - 0.85) * 2.3) * fade;
    tile(
      x + radius * 1.32 * cos(a),
      y + radius * sin(a),
      z * 0.58,
      a + 0.4 * sin(k + t),
      k,
      col,
    );
  }
  c.globalAlpha = 1;
}
function digits(s, x, y, size, u, ink = W) {
  const step = size * 0.637;
  for (let j = 0; j < s.length; j++) {
    const cx = x + step * (j - (s.length - 1) / 2),
      v = e((u - 0.065 * j) * 1.13);
    clip(cx - step / 2, y - size * 0.92, step, size * 1.04, () => {
      for (let k = 0; k <= 6; k++)
        mid(
          k ? String((j * 7 + k) % 10) : s[j],
          cx,
          y + (6 * (1 - v) - k) * size * 1.12,
          size,
          ink,
        );
    });
  }
}
function cards(u) {
  const list = [
    ["SYSTEM", fit.first.content],
    ["LATEST USER", fit.last.content],
  ];
  for (let k = 0; k < 2; k++) {
    const v = e((u - k * 0.34) * 1.84),
      y = 267 + k * 338;
    c.save();
    c.translate(
      960 + (1 - v) * (k ? 1 : -1) * 1760,
      y + 134 + 8 * sin(3 * u + k),
    );
    c.rotate((1 - v) * 0.25 * (k ? 1 : -1));
    box(-847, -134, 1694, 268, W);
    tx(list[k][0], -788, -39, 44, B);
    tx(list[k][1], -788, 72, 77, B);
    c.restore();
  }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -26 * u, 1920, 1190);
    box(0, 0, 1920, 1080, "#000e");
    swarm(t, 1510, 512, W, 0.9);
    const g = c.createLinearGradient(930, 0, 1480, 0);
    g.addColorStop(0, "#070707");
    g.addColorStop(1, "#07070700");
    box(0, 0, 1500, 1080, g);
    badge("KUJO  /  TOKEN ESTIMATE", 91, 88, u + 0.15);
    digits("80%", 503, 585, 387, u + 0.42);
    pop("less context.", 91, 763, 116, u - 0.1);
    pop("Approval rule kept.", 96, 929, 72, u - 0.55);
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    for (let k = 0; k < 128; k++) {
      const a = k * 2.4 + u,
        v = e((u - 0.004 * k) * 1.13);
      tile(
        155 + (k % 16) * 107 + (1 - v) * 1300 * cos(a),
        306 + Math.floor(k / 16) * 84 + (1 - v) * 840 * sin(a),
        0.87 + (1 - v) * 2,
        (1 - v) * a * 0.07,
        k,
        B,
      );
    }
    pop("128 messages", 97, 176, 124, u, B);
    badge("RELEASE AGENT  /  SAMPLE HISTORY", 683, 934, u - 0.81, B);
  } else if (i === 2 || i === 5) {
    const done = i === 5;
    swarm(t, 960, 507, W, 0.36);
    box(182, 139, 1556, 799, "#070707ef");
    mid(
      done ? "AFTER FITTING" : "ai_count_tokens(history)",
      960,
      294,
      76 * e(u * 2),
    );
    digits(done ? String(fit.after) : String(fit.before), 960, 711, 452, u);
    mid("estimated tokens", 960, 846, 69 * e((u - 0.3) * 2));
  } else if (i === 3) {
    box(0, 0, 1920, 1080, W);
    badge("KUJO  /  BUILT IN", 97, 112, u, B);
    type("ai_fit_context(history, 512)", 95, 462, 95, u * 0.95, B);
    digits("512", 587, 892, 342, u - 0.66, B);
    pop("token budget", 1005, 817, 96, u - 1.07, B);
  } else if (i === 4) {
    for (let k = 0; k < 128; k++) {
      const out = k > 0 && k < 103,
        j = k === 0 ? 0 : k - 102,
        ang = k * 0.86 + u;
      const v = e((u - 0.007 * k) * 0.78);
      let x = 155 + (k % 16) * 107,
        y = 306 + Math.floor(k / 16) * 84;
      if (out) {
        x -= v * (x + 580);
        y += sin(ang) * v * 650;
      } else {
        x += v * (190 + (j % 13) * 127 - x);
        y += v * (460 + Math.floor(j / 13) * 170 - y);
      }
      tile(x, y, out ? 0.87 : 0.87 + 0.24 * v, out ? v * sin(k) * 2 : 0, k);
    }
    pop("Oldest first.", 94, 168, 115, u);
    badge("102 DROPPED", 101, 811, u - 1.25);
    badge("26 KEPT", 1440, 811, u - 1.55);
  } else if (i === 6) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(95, Math.floor(u * 24)) + ".png"),
      144,
      67,
      1650,
      928,
    );
    badge("32 TOKEN BUDGET", 73, 77, u, B);
    digits("23", 470, 623, 317, u - 0.23, B);
    mid("estimated tokens", 475, 762, 60 * e((u - 0.55) * 2), B);
    mid("2 messages kept", 960, 998, 76 * e((u - 1.21) * 2), B);
  } else if (i === 7) {
    pop("What stays?", 102, 181, 124, u);
    cards(u);
  } else if (i === 8) {
    box(0, 0, 1920, 1080, W);
    badge("16 TOKEN BUDGET", 96, 91, u, B);
    digits("23", 441, 634, 355, u, B);
    pop("needed", 749, 582, 140, u - 0.37, B);
    pop("fits: false", 95, 906, 122, u - 0.68, B);
    if (u > 1.31) {
      c.save();
      c.translate(1440, 837);
      c.rotate(-0.125);
      const s = 1 + 2 * (1 - e((u - 1.31) * 4));
      c.scale(s, s);
      box(-310, -114, 620, 228);
      mid(min.decision, 0, 60, 155);
      c.restore();
    }
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("ai_fit_context", 960, 710, 92 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9) {
    const v = e((u - 3.61) * 2.6);
    for (let j = 0; j < 14; j++) {
      const h = 1540 * clamp(v * 1.41 - (j % 5) * 0.1);
      box(
        j * 138,
        j % 2 ? 1080 - h : 0,
        139,
        h,
        [0, 2, 5, 7, 8].includes(i) ? W : B,
      );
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
