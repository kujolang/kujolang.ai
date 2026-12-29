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
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function ticket(u, full) {
  const p = 1 - e(u * 1.65);
  c.save();
  c.translate(960 + p * 1920, 525 + Math.sin(u * 3) * 16);
  c.rotate(-0.05 + p * 0.35);
  box(-812, -285, 1624, 570, W);
  for (let j = -1; j <= 1; j += 2) {
    c.beginPath();
    c.fillStyle = B;
    c.arc(385, 285 * j, 47, 0, 7);
    c.fill();
  }
  for (let j = -215; j <= 215; j += 35) box(382, j, 6, 17);
  tx("186 SOLD  /  186 SEATS", -732, -146, 64, B);
  tx((full ? after : before).output.split("\n")[1].slice(4), -744, 178, 324, B);
  for (let k = 0; k < 26; k++) box(471 + k * 11, -193, 3 + ((k * 7) % 8), 292);
  mid("NO. 186", 607, 191, 58, B);
  c.restore();
}
function seats(t) {
  for (let j = 0; j < 6; j++)
    for (let k = 0; k < 31; k++) {
      let a = 7 + 5 * Math.sin(t * 4 - 0.5 * k - j);
      box(60 + 60 * k - a, 90 + 180 * j - a, a * 2, a * 2, "#282828");
    }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 29, 1920, 1200);
    box(0, 0, 1920, 1080, "#000c");
    badge("KUJO TEST", 100, 100, u + 0.1);
    pop("Catch overbooking", 92, 453, 149, u + 0.05);
    pop("before tickets", 92, 665, 149, u - 0.1);
    pop("go live.", 92, 877, 149, u - 0.26);
  } else if (i === 1) {
    c.drawImage(
      await loadImage("frames/" + Math.min(47, Math.floor(u * 14)) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    mid("186 seats", 960, 220, 126 * e(u * 2), B);
    mid("SOLD OUT", 960, 605, 94 * e((u - 2.43) * 4));
    mid("6 ROWS   ×   31 SEATS", 960, 937, 59 * e((u - 0.45) * 2), B);
  } else if (i === 2 || i === 7) {
    seats(t);
    ticket(u, i === 7);
    if (i === 7) {
      mid("$ " + data.command, 960, 127, 62 * e(u * 3));
      mid("Passed 1/1 tests", 960, 978, 87 * e((u - 0.97) * 2));
    } else mid("Booking status at capacity", 960, 975, 68 * e((u - 0.66) * 2));
  } else if (i === 3) {
    badge("AGENT  /  VM TEST", 100, 89, u);
    type("$ " + data.command, 102, 351, 105, u * 1.2);
    const a = data.test.split("\n");
    a.forEach((line, k) =>
      pop(line, 99, 551 + k * 104, 74, u - 0.62 - k * 0.13),
    );
    badge("FAILED  /  tests/seats.kujo", 100, 926, u - 1.82);
  } else if (i === 4) {
    box(0, 0, 1920, 1080, W);
    const rows = [data.expected, before.output];
    for (let j = 0; j < 2; j++) {
      const x = 519 + j * 884;
      mid(["Expected", "Got (vm)"][j], x, 194, 85 * e(u * 2), B);
      rows[j]
        .trim()
        .split("\n")
        .forEach((r, k) => {
          const y = 437 + 229 * k,
            v = e((u - 0.27 - k * 0.14 - j * 0.09) * 2);
          mid(r, x, y, 121 * v, B);
          if (k === 1)
            clip(
              x - 416,
              y - 147,
              832 * e((u - 1.3 - j * 0.12) * 2.3),
              199,
              () => {
                box(x - 416, y - 147, 832, 199);
                mid(r, x, y, 121);
              },
            );
        });
    }
  } else if (i === 5 || i === 6) {
    const fix = i === 6;
    badge(fix ? "SCRIPTED AGENT  /  booking.kujo" : "booking.kujo", 95, 94, u);
    const z = fix ? e((u - 0.7) * 2.2) : 0;
    const y = 528;
    tx("sold", 142, y, 182);
    mid(">", 800 - 53 * z, y, 188);
    mid("=", 865, y, 180 * z);
    tx("186", 1112, y, 182);
    const old = before.source.split("\n")[1].trim(),
      now = after.source.split("\n")[1].trim();
    pop(fix && u > 0.84 ? now : old, 106, 747, 74, u - 0.22);
    pop(
      fix ? "tests/seats.out unchanged" : "First FULL result at 187",
      106,
      958,
      69,
      u - 1.21,
    );
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("kujo test", 960, 710, 95 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i !== 5 && i < 8) {
    for (let k = 0; k < 31; k++)
      for (let j = 0; j < 6; j++) {
        const z = e((u - 3.59 - (0.14 * ((j + 3 * k) % 11)) / 10) * 3.75);
        if (z > 0)
          box(
            ((k + 0.5) * 1920) / 31 - 32 * z,
            (j + 0.5) * 180 - 91 * z,
            64 * z,
            182 * z,
            [0, 3, 7].includes(i) ? W : B,
          );
      }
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
