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
const { attempts, received, allowedPrefix } = data;
function stroke(pts, w, color, dash = [], offset = 0) {
  c.beginPath();
  for (let [x, y] of pts) c.lineTo(x, y);
  c.lineWidth = w;
  c.strokeStyle = color;
  c.setLineDash(dash);
  c.lineDashOffset = offset;
  c.stroke();
  c.setLineDash([]);
}
function node(x, y, r, ink, paper) {
  c.fillStyle = ink;
  c.beginPath();
  c.arc(x, y, r, 0, 2 * PI);
  c.fill();
  c.fillStyle = paper;
  c.beginPath();
  c.arc(x, y, r * 0.54, 0, 2 * PI);
  c.fill();
}
function mail(x, y, a, s, ink, paper) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, s);
  box(-85, -61, 170, 122, paper);
  box(-77, -53, 154, 106, ink);
  stroke(
    [
      [-77, -48],
      [0, 11],
      [77, -48],
    ],
    10,
    paper,
  );
  c.restore();
}
function jet(path, t, ink, paper) {
  let j = Math.min(path.length - 2, Math.floor(t)),
    v = t - j;
  let [x, y] = path[j],
    [a, b] = path[j + 1];
  mail(x + (a - x) * v, y + (b - y) * v, 0.09 * sin(6 * t), 0.85, ink, paper);
}
function map(t) {
  c.save();
  c.translate(1400, 522);
  c.rotate(-0.38 + 0.1 * sin(t * 2));
  const s = 1.4 - 0.4 * e(t * 0.75);
  c.scale(s, s);
  for (let j = -5; j <= 5; j++) {
    let y = j * 122;
    let path = [
      [-396, y],
      [-109, y],
      [87, y - 170],
      [866, y - 170],
    ];
    stroke(path, j === 0 ? 17 : 6, j === 0 ? W : "#626262");
    stroke(path, 7, B, [20, 24], -t * 140);
    if (j % 2 === 0) jet(path, (t * 0.73 + 4 + j * 0.28) % 3, W, B);
  }
  c.restore();
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [1, 3, 5, 7, 9].includes(i),
    ink = light ? B : W,
    paper = light ? W : B;
  box(0, 0, 1920, 1080, paper);
  c.lineJoin = "round";
  if (i === 0) {
    c.globalAlpha = 0.14;
    c.drawImage(hero, -u * 71, 0, 2240, 1260);
    c.globalAlpha = 1;
    clip(1000, 0, 920, 1080, () => map(u));
    badge("KUJO  /  AI REQUESTS", 83, 97, u);
    pop("Choose where", 83, 420, 110, u + 0.25);
    pop("your prompt", 83, 588, 114, u - 0.19);
    pop("goes.", 76, 831, 211, u - 0.51);
  } else if (i === 1) {
    const dial = await loadImage("frames/" + Math.floor(u * 14) + ".png");
    c.drawImage(dial, 468, 32, 1792, 1008);
    badge("HTTP 307", 86, 114, u, B);
    pop("Even after", 83, 440, 123, u, B);
    pop("a redirect.", 83, 611, 114, u - 0.22, B);
    let path = [
      [90, 833],
      [513, 833],
      [622, 724],
      [904, 724],
    ];
    stroke(path, 13, B);
    node(904, 724, 31, B, W);
    jet(path, 3 * clamp((u - 0.4) * 0.42), B, W);
  } else if (i === 2) {
    badge("LOCAL SERVER  /  THREE CALLS", 90, 84, u);
    pop("ai_chat", 84, 390, 181, u);
    attempts.forEach(({ path }, j) => {
      let y = 467 + j * 153,
        x = 90 - 1880 * (1 - e((u - 0.21 - j * 0.19) * 1.39));
      box(x, y, 1740, 133, W);
      tx("0" + (j + 1), x + 40, y + 93, 74, B);
      tx(path, x + 400, y + 93, 82, B);
      mail(x + 1616, y + 67, 0, 0.68, B, W);
    });
  } else if (i === 3) {
    badge("SET THE ALLOWLIST", 88, 89, u, B);
    type("KUJO_AI_ALLOWED_ENDPOINTS", 92, 376, 101, u * 1.35, B);
    box(0, 472, 1920, 300, B);
    let x = 84 + 1900 * (1 - e((u - 0.59) * 1.55));
    tx("http://127.0.0.1:PORT", x, 665, 95);
    box(x + 1291, 524, 459, 200, W);
    tx(allowedPrefix, x + 1321, 665, 101, B);
    pop("PORT = local test server port", 91, 932, 68, u - 1.22, B);
  } else if (i === 4 || i === 5 || i === 7) {
    const isOK = i === 4,
      redirect = i === 7;
    badge(
      isOK
        ? "01  /  ALLOWED"
        : redirect
          ? "03  /  REDIRECT TARGET"
          : "02  /  DIRECT CALL",
      90,
      84,
      u,
      ink,
    );
    pop(isOK ? attempts[0].path : attempts[1].path, 80, 411, 159, u, ink);
    let y = 630,
      gate = 948;
    stroke(
      [
        [150, y],
        [1762, y],
      ],
      10,
      ink,
      [24, 17],
      -u * 94,
    );
    node(150, y, 49, ink, paper);
    node(1762, y, 49, ink, paper);
    c.save();
    c.translate(gate, y + 104);
    c.rotate(isOK ? 1.55 * e((u - 0.33) * 2.28) : 0);
    box(-25, -218, 50, 224, ink);
    node(0, 0, 33, ink, paper);
    c.restore();
    const v = clamp((u - 0.25) / (isOK ? 1.6 : 1.08));
    mail(150 + v * (isOK ? 1612 : 675), y, 0, 1, ink, paper);
    pop(
      isOK ? attempts[0].message : attempts[redirect ? 2 : 1].kind,
      85,
      931,
      107,
      u - (isOK ? 1.65 : 1.22),
      ink,
    );
    if (!isOK)
      for (let j = -3; j <= 3; j++) {
        let q = clamp((u - 1.32) * 1.6);
        box(
          968 + (1 - Math.abs(j) * 0.17) * 240 * q,
          y + 54 * j * q,
          22 * (1 - q),
          22 * (1 - q),
          ink,
        );
      }
  } else if (i === 6) {
    badge("03  /  ALLOWED FIRST HOP", 89, 83, u);
    pop(attempts[2].path, 82, 380, 141, u);
    let path = [
      [123, 529],
      [1560, 529],
      [1708, 684],
      [1708, 811],
      [1550, 811],
    ];
    stroke(path, 14, W);
    node(123, 529, 41, W, B);
    let z = clamp((u - 0.09) * 0.95) + 3 * clamp((u - 1.25) * 0.65);
    jet(path, z, W, B);
    pop("307", 89, 874, 190, u - 0.89);
    type("Location: /other/chat", 521, 857, 63, (u - 1.28) * 0.9);
  } else if (i === 8) {
    badge("SERVER LOG  /  RECEIVED", 87, 79, u);
    received.forEach(({ method, path, bytes }, j) => {
      const y = 345 + j * 143;
      pop(method + "  " + path, 91, y, 90, u - 0.2 * j);
      pop(bytes + " bytes", 1375, y, 78, u - 0.2 * j - 0.14);
    });
    box(0, 592, 1920, 488, W);
    pop("/other/chat", 91, 842, 119, u - 0.64, B);
    const n = received.filter((r) => r.path === attempts[1].path).length;
    mid(String(n), 1510, 899, 313 * e((u - 0.88) * 2), B);
    mid("requests", 1510, 991, 66 * e((u - 1) * 2), B);
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("AI endpoint controls", 960, 710, 88 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.62) {
    c.save();
    c.translate(960, 540);
    c.rotate(-0.42);
    let b = e((u - 3.62) * 2.74);
    box(-1400, -1200, 2800 * b, 2400, ink);
    c.restore();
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
