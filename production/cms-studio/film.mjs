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
const { before, after } = JSON.parse(readFileSync("proof.json"));
const im = {};
for (const f of [
  "home",
  "library",
  "find",
  "seo",
  "before",
  "fields",
  "filled",
  "after",
])
  im[f] = await loadImage("screens/" + f + ".png");
const hero = await loadImage("hero.webp");
function view(name, z, x, y) {
  const w = 1920 * z,
    h = w * 0.62;
  c.drawImage(
    im[name],
    Math.min(0, Math.max(1920 - w, 960 - (x * w) / 540)),
    Math.min(0, Math.max(1080 - h, 540 - (y * w) / 540)),
    w,
    h,
  );
}
function label(s, t) {
  let w = 68 + s.length * 34;
  clip(78, 887, w * e(t * 2.5), 114, () => {
    box(78, 887, w, 114);
    tx(s, 104, 963, 54);
  });
}
function type(s, x, y, size, u) {
  tx(s.slice(0, Math.floor(clamp(u) * s.length)), x, y, size);
}
async function draw(t) {
  const n = Math.floor(t / 4),
    u = t % 4;
  box(0, 0, 1920, 1080);
  if (n === 0) {
    c.drawImage(hero, -u * 32, 0, 2130, 1199);
    box(0, 0, 860, 1080, W);
    pop("Ready", 83, 308, 190, u, B);
    pop("to", 83, 533, 204, u - 0.15, B);
    pop("share?", 83, 754, 194, u - 0.28, B);
    pop("KUJO CMS STUDIO", 90, 936, 62, u - 0.54, B);
    for (let i = 0; i < 10; i++)
      box(i * 192, 1080 * (1 - e((u - 3.45 - 0.022 * i) * 3)), 193, 1080);
  } else if (n === 1) {
    view("home", 1.92 - 0.56 * e(u * 0.5), 180, 95);
    label("CMS Studio", u - 0.2);
  } else if (n === 2) {
    let p = e((u - 0.45) * 0.52);
    view(
      u < 1.53 ? "library" : "find",
      1.01 + 1.48 * p,
      243 - 48 * p,
      135 - 74 * p,
    );
    if (u > 1.53) label(before.title, u - 1.6);
  } else if (n === 3) {
    if (u < 0.94) view("seo", 1.39 + u * 0.14, 150, 93);
    else {
      let p = e((u - 0.94) * 0.6);
      view("before", 1.85 + 0.8 * p, 292 + 57 * p, 218 + 46 * p);
      label("SEO score   " + before.score + " / 100", u - 1);
    }
  } else if (n === 4) {
    let p = e(u * 0.63);
    view("fields", 1.32 + 0.76 * p, 255, 120 + 55 * p);
    label("3 empty fields", u - 0.23);
  } else if (n === 5) {
    pop("Agent CLI", 98, 213, 154, u);
    type(
      "$ bash scripts/cms-seo.sh report q=designing",
      109,
      373,
      63,
      (u - 0.14) * 1.22,
    );
    for (const [i, v] of before.issues.entries()) {
      pop(v, 120, 561 + 124 * i, 88, u - 0.82 - 0.2 * i);
    }
    box(0, 890, 1920 * e((u - 1.55) * 1.8), 190, W);
    pop(
      "entry " + before.id + "   /   " + before.title,
      105,
      1010,
      55,
      u - 1.8,
      B,
    );
  } else if (n === 6) {
    if (u < 1.5) {
      c.drawImage(
        await loadImage("frames/" + Math.min(71, Math.floor(u * 47)) + ".png"),
        0,
        0,
        1920,
        1080,
      );
      pop("1 update", 100, 177, 123, u, B);
      pop("3 fields", 101, 943, 111, u - 0.24, B);
    } else {
      let p = e((u - 1.5) * 0.6);
      view("fields", 2.05, 258, 176);
      clip(0, 0, 1920, 1080 * e((u - 1.55) * 0.89), () =>
        view("filled", 2.05 + 0.03 * p, 258, 176),
      );
      label("PATCH  /v1/entries/3/seo", u - 1.64);
    }
  } else if (n === 7) {
    let p = e(u * 0.54);
    view("after", 2.55 + 0.45 * p, 336, 264);
    label("SEO score   " + before.score + " → " + after.score, u - 0.16);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("CMS Studio", 960, 710, 91 * e((u - 0.28) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/cms/",
      960,
      845,
      56 * e((u - 0.46) * 2.5),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    2.9, 6.7, 10.9, 15, 19, 23, 25.1, 27, 30, 34,
  ].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 864; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
