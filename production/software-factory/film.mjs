import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const proof = JSON.parse(readFileSync("proof.json")),
  data = proof.captures;
const clamp = (x) => Math.max(0, Math.min(1, x)),
  e = (x) => 1 - (1 - clamp(x)) ** 4,
  s = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const hero = await loadImage(
  "../../assets/images/ecosystem/software-factory.webp",
);
const shots = {};
for (const name of [
  "seedZero",
  "mathZero",
  "mathNew",
  "mathPending",
  "mathLate",
  "fixedNew",
  "fixedLate",
  "fixedPending",
])
  shots[name] = await loadImage("frames/" + name + ".png");
function box(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, color = B, align = "left", width = 1750) {
  c.fillStyle = color;
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(str, x, y, width);
}
function tag(str, x, y, size = 43, inv = false) {
  c.font = size + 'px "Departure Mono"';
  let w = c.measureText(str).width + 58;
  box(x - w / 2, y - size * 0.5 - 20, w, size + 40, inv ? W : B);
  text(str, x, y, size, inv ? B : W, "center");
}
function card(name, x, y, w, r = 0) {
  const a = shots[name],
    h = (w * a.height) / a.width;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  box(-w / 2 + 14, -h / 2 + 15, w, h, "#c9c9c9");
  box(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, B);
  c.drawImage(a, -w / 2, -h / 2, w, h);
  c.restore();
}
function stamp(str, x, y, a) {
  if (!a) return;
  c.save();
  c.translate(x, y);
  c.rotate(-0.105);
  c.scale(1 + 2 * (1 - a), 1 + 2 * (1 - a));
  c.globalAlpha = a;
  c.font = '67px "Departure Mono"';
  const w = c.measureText(str).width + 85;
  box(-w / 2, -74, w, 148, B);
  box(-w / 2 + 9, -65, w - 18, 130, W);
  text(str, 0, 0, 67, B, "center");
  c.restore();
}
function dial(u, pass) {
  c.save();
  c.translate(1460, 524);
  const theta = (pass ? 0.78 : 2.26) * e(u / 0.9);
  for (let i = -30; i <= 30; i++) {
    c.save();
    c.rotate(i * 0.08);
    box(-3, -408, 6, i % 5 ? 19 : 46, B);
    c.restore();
  }
  c.save();
  c.rotate(theta);
  box(-7, -360, 14, 94, B);
  c.restore();
  text(pass ? "32°" : "99°", 0, 0, 177, B, "center");
  text("FAHRENHEIT", 0, 143, 43, B, "center");
  c.restore();
}
async function draw(t) {
  box(0, 0, 1920, 1080, W);
  if (t < 3.8) {
    const p = e(t / 0.54);
    box(0, 0, 1920, 1080, B);
    const a = await loadImage(
      "frames/" + Math.floor(104 * clamp(t / 3.78)) + ".png",
    );
    c.drawImage(a, 816 + 1320 * (1 - p), 186, 1190, 688);
    box(0, 0, 913, 1080, B);
    tag("KUJO  /  SOFTWARE FACTORY", 402, 164, 36, true);
    text("Tests passed.", 70 - 950 * (1 - p), 416, 103, W, "left", 819);
    text("Ship it?", 70 - 940 * (1 - e((t - 0.81) / 0.57)), 585, 139, W);
    if (t > 1.87) stamp("RELEASE BLOCKED", 1413, 535, e((t - 1.87) / 0.36));
  } else if (t < 11.63) {
    const fixed = t >= 8.24,
      u = t - (fixed ? 8.24 : 3.8);
    tag("ISSUE #1   /   CONVERTER DEMO", 464, 115, 40);
    const p = e(u / 0.65);
    text(fixed ? "Math fixed." : "Freezing?", 79, 289, 106);
    card(
      fixed ? "mathZero" : "seedZero",
      535 - (fixed ? 0 : 1170 * (1 - p)),
      607,
      940,
      (fixed ? 0 : -0.11) * (1 - p),
    );
    dial(u, fixed);
    const a = e((u - 0.55) / 0.65);
    tag(fixed ? "n * 9 / 5 + 32" : "n * 9 / 5 + 99", 538, 1210 - 276 * a, 57);
    if (t >= 7.9 && t < 8.58) {
      const w = 1920 * s((t - 7.9) / 0.34),
        x = 1920 * s((t - 8.24) / 0.34);
      box(x, 0, w - x, 1080, B);
    }
  } else if (t < 15.88) {
    const u = t - 11.63,
      w = 1930 + 115 * u;
    c.drawImage(
      hero,
      1920 - w,
      540 - (w * hero.height) / hero.width / 2,
      w,
      (w * hero.height) / hero.width,
    );
    const g = c.createLinearGradient(912, 0, 1480, 0);
    g.addColorStop(0, W);
    g.addColorStop(1, "rgba(255,255,255,0)");
    box(0, 0, 1480, 1080, g);
    tag("SOFTWARE FACTORY", 352, 127, 46);
    for (const [j, str] of [
      "What if replies",
      "arrive out",
      "of order?",
    ].entries())
      text(
        str,
        74 - 1120 * (1 - e((u - j * 0.23) / 0.65)),
        360 + 146 * j,
        112,
        B,
        "left",
        970,
      );
    text(
      "Reviewer agent   /   Issue #1",
      79,
      1220 - 322 * e((u - 1.73) / 0.52),
      49,
    );
  } else if (t < 27.1) {
    const fixed = t >= 23.88,
      u = (t - (fixed ? 23.88 : 15.88)) * (fixed ? 1.95 : 1);
    const late = u >= 4.65,
      newer = u >= 2.1;
    const stage = fixed ? "fixed" : "math";
    tag(
      fixed ? "AFTER   /   LATEST REQUEST WINS" : "BEFORE   /   MATH FIX ONLY",
      960,
      102,
      47,
    );
    card(
      stage + (late ? "Late" : newer ? "New" : "Pending"),
      650 - 1400 * (1 - e(u / 0.48)),
      500,
      1170,
    );
    for (const j of [0, 1]) {
      const y = 362 + j * 248,
        a = e((u - j * 1.17) / 0.53),
        landed = j ? newer : late;
      c.save();
      c.translate(735 * (1 - a), 0);
      box(1322, y - 95, 507, 190, landed ? B : "#eee");
      text(j ? "02    100°C" : "01      0°C", 1360, y - 39, 50, landed ? W : B);
      text(
        landed ? (j ? "212°F returned" : "32°F returned") : "Waiting…",
        1360,
        y + 34,
        41,
        landed ? W : B,
      );
      c.restore();
    }
    // Animate the order in which the two real server responses arrived.
    for (const j of [0, 1]) {
      const delta = u - (j ? 1.57 : 4.12);
      if (delta < 0 || delta > 0.59) continue;
      const p = s(delta / 0.59);
      tag(
        j ? "212°F" : "32°F",
        1450 - 1070 * p,
        362 + j * 248 + (208 - j * 248) * p - 180 * Math.sin(p * Math.PI),
        55,
      );
    }
    if (late) {
      const a = e((u - 4.65) / 0.47);
      tag(
        fixed ? "Late reply ignored" : "Late reply overwrote the result",
        960,
        1210 - 318 * a,
        60,
      );
    } else
      text(
        newer
          ? "Newest answer arrives first"
          : "Two requests. One result field.",
        960,
        887,
        61,
        B,
        "center",
      );
  } else if (t < 30.21) {
    const u = t - 27.1;
    for (let j = 0; j < 2; j++) {
      const x = 497 + j * 928,
        p = e((u - 0.14 * j) / 0.5);
      tag(j ? "AFTER" : "BEFORE", x, 154, 48);
      card(j ? "fixedLate" : "mathLate", x, 1170 - 716 * p, 851);
      text(
        j ? data.fixed.afterLateReply : data.math.afterLateReply,
        x,
        805,
        145,
        B,
        "center",
      );
    }
    text("Same input   /   100°C", 960, 977, 44, B, "center");
  } else {
    const p = e((t - 30.21) / 0.35);
    c.save();
    c.translate(625, 360);
    c.rotate((p - 1) * 1.57);
    logo(c, -125, -125, 250);
    c.restore();
    text("Kujo", 814 + 1120 * (1 - p), 360, 247);
    text("Software Factory", 960, 670 + 650 * (1 - p), 79, B, "center");
    text(
      "kujolang.ai/ecosystem/software-factory/",
      960,
      820 + 750 * (1 - p),
      50,
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    1.65, 2.93, 6.4, 10.4, 14.6, 16.9, 18.9, 21.9, 26.9, 28.7, 31.55,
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
