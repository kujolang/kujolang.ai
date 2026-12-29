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
const [{ titles, vectors }, two, one, four, deploy] = data;
const num = (n) => String(n).padStart(2, "0");
function line(x, y, a, b, w, col) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.stroke();
}
function dial(x, y, r, t, col) {
  c.save();
  c.translate(x, y);
  for (let j = 0; j < 120; j++) {
    const a = (j * PI) / 60 + t * 0.35;
    let h = r - (j % 10 ? 14 : 62) - 16 * sin(j * 0.52 + t * 5);
    line(r * cos(a), r * sin(a), h * cos(a), h * sin(a), j % 10 ? 3 : 9, col);
  }
  c.restore();
}
function list(row, y, u, ink, paper) {
  row.hits.forEach(({ score, index }, j) => {
    let v = e((u - 0.13 * j) * 1.55);
    let x = 97 + 2020 * (1 - v);
    box(x, y + j * 157, 1726, 140, ink);
    tx(num(j + 1), x + 38, y + 94 + j * 157, 65, paper);
    tx(titles[index], x + 260, y + 94 + j * 157, 72, paper);
    tx((score * v).toFixed(3), x + 1410, y + 94 + j * 157, 69, paper);
  });
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [2, 3, 5, 7, 9].includes(i),
    ink = light ? B : W,
    paper = light ? W : B;
  box(0, 0, 1920, 1080, paper);
  if (i === 0) {
    c.globalAlpha = 0.14;
    c.drawImage(hero, -90 * u, 0, 2300, 1250);
    c.globalAlpha = 1;
    badge("KUJO  /  AGENT RETRIEVAL", 90, 80, u);
    pop("12 runbooks.", 90, 452, 133, u + 0.3);
    pop("2 leads.", 90, 707, 175, u - 0.8);
    for (let j = 11; j >= 0; j--) {
      c.save();
      let a = (j * PI) / 6 + t * 0.84,
        b = e((u - 0.84 - j * 0.047) * 1.18),
        out = j > 1 ? b : 0;
      c.translate(
        1490 + 205 * cos(a) * (1 - b) + out * 1090,
        538 + 291 * sin(a) * (1 - b) + (j ? 117 : -117) * b,
      );
      c.rotate(a * (1 - b) + 0.07 * sin(u * 3 + j));
      let s = 0.64 + 0.4 * b;
      c.scale(s, s);
      box(-194, -99, 388, 198, W);
      box(-186, -91, 372, 182, B);
      mid(num(j + 1), 0, 42, 125);
      c.restore();
    }
  } else if (i === 1) {
    dial(1420, 542, 405, u, W);
    for (let j = 0; j < 3; j++) {
      let a = u * (j ? 1 : 4) + j * 2;
      line(
        1420,
        542,
        1420 + cos(a) * (304 - 54 * j),
        542 + sin(a) * (304 - 54 * j),
        11 - j * 3,
        ["white", "#aaa", "#666"][j],
      );
    }
    badge("SUPPORT TICKET", 90, 99, u);
    type("Login timed", 90, 482, 122, u * 1.35);
    type("out again.", 90, 648, 122, (u - 0.57) * 1.4);
    pop("query = [1, 1, 0]", 90, 888, 70, u - 1.4);
  } else if (i === 2) {
    badge("WHICH TWO FIRST?", 85, 64, u, B);
    titles.forEach((name, j) => {
      const a = 1 - e((u - j * 0.045) * 1.2),
        x = 85 + (j % 3) * 589,
        y = 215 + Math.floor(j / 3) * 191 + 1020 * a;
      box(x, y, 562, 164, B);
      tx(num(j + 1), x + 26, y + 60, 37);
      tx(name, x + 26, y + 124, 42);
      let q = ((u * 6) | 0) % 12;
      if (q === j) box(x + 490, y + 28, 39, 39, W);
    });
  } else if (i === 3) {
    badge("DEMO  /  MANUAL WEIGHTS", 85, 66, u, B);
    ["login", "timeout", "deploy"].forEach((s, j) =>
      mid(s, 1030 + j * 324, 287, 55, B),
    );
    [
      ["Ticket", two.query],
      ...[2, 6, 0].map((j) => [titles[j], vectors[j]]),
    ].forEach(([s, v], j) => {
      let y = 404 + j * 151;
      pop(s, 90, y + 24, 61, u - j * 0.15, B);
      v.forEach((n, k) => {
        let b = e((u - j * 0.17 - k * 0.11) * 1.3);
        box(892 + k * 324, y - 65, 276, 129 * b, B);
        mid(
          b < 1 ? Math.floor(u * 14) % 5 : n + "",
          1030 + k * 324,
          y + 25,
          83 * b,
        );
      });
    });
  } else if (i === 4) {
    let mat = await loadImage(
      "frames/" + Math.min(47, Math.floor(u * 12)) + ".png",
    );
    c.globalAlpha = 0.42;
    c.drawImage(mat, 0, 0, 1920, 1080);
    c.globalAlpha = 1;
    for (let j = 0; j < 24; j++)
      for (let k = 0; k < 14; k++) {
        let a = 38 + 36 * cos(0.5 * j + 0.6 * k - 5 * u);
        box(j * 80 + 40 - a / 2, k * 80 + 40 - a / 2, a, a, B);
      }
    box(0, 277, 1920, 530, B);
    mid("BUILT INTO KUJO", 960, 399, 57 * e(3 * u));
    mid("vec_top_k", 960, 611, 212 * e(2.3 * u));
    type("(query, vectors, 2)", 502, 744, 77, (u - 0.45) * 1.1);
  } else if (i === 5) {
    badge("COSINE SIMILARITY", 85, 65, u, B);
    const x = 155,
      y = 914;
    for (let j = 0; j <= 90; j++) {
      let a = (j * PI) / 180;
      line(
        x + 649 * cos(a),
        y - 649 * sin(a),
        x + 664 * cos(a),
        y - 664 * sin(a),
        3,
        B,
      );
    }
    for (const [j, target] of [Math.atan2(2, 1), PI / 4].entries()) {
      let a = target * e((u - 0.23 * j) * 0.86),
        r = 607;
      line(x, y, x + r * cos(a), y - r * sin(a), 11, j ? B : "#888");
      box(x + r * cos(a) - 15, y - r * sin(a) - 15, 30, 30, B);
    }
    pop("Query + slow sign-in", 929, 332, 66, u - 0.4, B);
    pop("1.000", 921, 526, 175, u - 0.7, B);
    pop("Query + session timeout", 929, 725, 61, u - 1, B);
    pop("0.949", 921, 916, 175, u - 1.3, B);
  } else if (i < 9) {
    let r = i === 6 ? two : i === 7 ? four : deploy;
    badge(
      i === 8 ? "DEPLOY  /  [0, 0, 1]" : "LOGIN TIMEOUT  /  [1, 1, 0]",
      97,
      65,
      u,
      ink,
    );
    pop(
      i === 6
        ? "Top two"
        : i === 7
          ? "Expand to four"
          : "New query. New leads.",
      92,
      330,
      111,
      u + 0.2,
      ink,
    );
    list(r, 394, u - 0.14, ink, paper);
    if (i !== 7)
      type(
        'context = push(context, titles[hit["index"]])',
        97,
        890,
        60,
        (u - 1) * 0.92,
        ink,
      );
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("vec_top_k", 960, 710, 101 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.58)
    for (let j = 0; j < 15; j++)
      for (let k = 0; k < 9; k++) {
        let b = e((u - 3.58 - 0.012 * (i % 2 ? 14 - j : j) - 0.01 * k) * 6);
        box(
          j * 128 + 64 * (1 - b),
          k * 120 + 60 * (1 - b),
          129 * b,
          121 * b,
          ink,
        );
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
