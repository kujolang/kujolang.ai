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
const { original, missing } = data;
const entries = (x) => x.agent.skills.entries;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function paper(x, y, w, h, angle, fn) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  box(0, 0, w, h, W);
  for (let k = 44; k < h - 22; k += 56)
    for (const a of [32, w - 32]) box(a - 10, k - 10, 20, 20);
  fn();
  c.restore();
}
function stamp(s, x, y, u) {
  if (u <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(-0.13);
  const z =
    1 + 2 * (1 - e(u * 5)) + 0.055 * Math.sin(u * 35) * Math.exp(-u * 6);
  c.scale(z, z);
  c.globalAlpha = e(u * 6);
  box(-302, -95, 604, 190, W);
  box(-290, -83, 580, 166);
  mid(s, 0, 32, 86);
  c.restore();
}
function list(x, label, obj, u) {
  paper(x, 250 + 1000 * (1 - e(u * 2)), 823, 690, 0, () => {
    tx(label, 88, 102, 56, B);
    for (let j = 0; j < 4; j++) {
      const y = 236 + 122 * j;
      const skill = entries(obj)[j];
      if (skill) {
        box(89, y - 45, 40, 40);
        pop(skill, 167, y, 62, u - 0.28 - j * 0.14, B);
      } else if (u > 1.05) {
        box(78, y - 78, 661, 104);
        tx("MISSING", 160, y, 62, W);
      }
    }
  });
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 29, 1920, 1200);
    box(0, 0, 1920, 1080, "#000d");
    badge("KUJO  /  AGENT INSPECT", 94, 94, u + 0.1);
    pop("Catch a missing", 85, 432, 142, u + 0.1);
    pop("agent skill", 85, 631, 142, u - 0.07);
    pop("before you ship.", 85, 830, 142, u - 0.23);
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(104, Math.floor(u * 28)) + ".png"),
      728,
      206,
      1140,
      642,
    );
    mid("4", 353, 644, 540 * e(u * 2), B);
    mid("skills on file", 357, 827, 59 * e((u - 0.32) * 2), B);
    badge("intake", 120, 85, u, B);
  } else if (i === 2) {
    for (let k = 3; k >= 0; k--) {
      let v = 1 - e((u - (3 - k) * 0.14) * 1.55);
      paper(
        305 + 80 * k + 1710 * v,
        299 - 47 * k,
        1124,
        636,
        0.039 * (k - 1) + v * 0.2,
        () => {
          if (k) box(62, 0, 1000, 636, "#dedede");
          else {
            tx("RELEASE COPY", 108, 138, 91, B);
            tx("intake", 104, 363, 150, B);
            tx("agent/skills/", 112, 514, 69, B);
          }
        },
      );
    }
    stamp("READY?", 1458, 772, u - 1.32);
  } else if (i === 3) {
    badge("TERMINAL", 102, 101, u);
    for (const [j, name] of ["intake", "release"].entries()) {
      const v = u - j * 1.24;
      pop(name + " /", 99, 379 + j * 342, 66, v);
      type("$ " + data.command, 96, 520 + j * 342, 100, (v - 0.17) * 1.33);
    }
  } else if (i === 4 || i === 7) {
    const done = i === 7;
    pop(done ? "4 of 4 names match." : "agent.skills.entries", 91, 165, 100, u);
    list(94, "ORIGINAL", original, u);
    list(1004, done ? "RESTORED" : "RELEASE", done ? after : before, u - 0.16);
  } else if (i === 5) {
    box(0, 0, 1920, 1080, W);
    badge("SCRIPTED REVIEW  /  RELEASE", 97, 95, u, B);
    mid("3 / 4", 579, 666, 308 * e(u * 2), B);
    stamp("MISSING", 1495, 500, u - 0.7);
    pop(missing[0], 95, 931, 141, u - 1.08, B);
  } else if (i === 6) {
    badge("SCRIPTED AGENT  /  RESTORE", 95, 98, u);
    pop("From intake to release", 93, 409, 110, u);
    type(data.path + "/", 96, 612, 96, (u - 0.42) * 1.05);
    paper(
      105 + 1920 * (1 - e((u - 1.1) * 1.5)),
      745,
      1708,
      207,
      0.008 * Math.sin(3 * u),
      () => {
        tx("SKILL.md", 113, 136, 81, B);
        tx("COPY VERIFIED", 1590, 133, 64, B, "right");
      },
    );
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("agent inspect", 960, 710, 92 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 8) {
    const z = e((u - 3.69) * 3.3),
      col = [0, 4, 7].includes(i) ? W : B;
    for (let j = 0; j < 14; j++)
      box(0, j * 78, 1920 * clamp(z * 1.35 - (j % 3) * 0.16), 79, col);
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
