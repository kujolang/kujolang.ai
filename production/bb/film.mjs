import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
import { readdirSync } from "node:fs";
const im = {};
for (const f of readdirSync("screens").filter((f) => f.endsWith(".png")))
  im[f.slice(0, -4)] = await loadImage("screens/" + f);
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
function view(name, z, x, y) {
  const a = im[name],
    w = a.width * z,
    h = a.height * z;
  c.drawImage(a, -(w - 1920) * x, -(h - 1080) * y, w, h);
}
function tag(s, t, x = 74, y = 935) {
  let w = s.length * 24 + 68;
  clip(x, y, w * e(t * 3), 85, () => {
    box(x, y, w, 85, W);
    tx(s, x + 32, y + 57, 39, B);
  });
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.25) {
    view("diff", 2.85 + 0.16 * t, 0.655, 0.78 - 0.048 * t);
    let w = 1020 * e(t * 3);
    box(0, 0, w, 1080);
    pop("AGENT REVIEW", 80, 201, 48, t);
    pop("See the", 72, 460, 165, t - 0.09);
    pop("changes", 72, 644, 165, t - 0.21);
    pop("up close.", 72, 822, 151, t - 0.34);
    for (let i = 0; i < 12; i++)
      box(160 * i, 1080 * (1 - e((t - 3.68 - i * 0.02) * 3)), 161, 1080, W);
  } else if (t < 8.46) {
    let u = t - 4.25;
    view("home", 1.32 + 0.06 * u, 0.78, 1);
    let a = 1 - e((u - 0.04) * 1.85);
    box(0, 0, 1920, 1080 * a, W);
    pop("Kujo", 95, 489, 283, u - 0.14);
    pop("for bb", 95, 765, 265, u - 0.27);
    tag("LIGHT  /  DARK  /  SYSTEM", u - 0.72, 105, 856);
    for (let i = 0; i < 7; i++) {
      let x = 1920 * (1 - e((u - 3.55 - i * 0.042) * 2.7));
      clip(x, i * 155, 1920, 156, () => view("editor-files", 1.2, 0.5, 0));
    }
  } else if (t < 12.48) {
    let u = t - 8.46;
    view(
      "editor-files",
      1.2 + 0.54 * e(u * 0.53) + 0.045 * u,
      0.6 + 0.22 * e((u - 1.45) * 0.58),
      0.25,
    );
    tag("THREAD  +  EDITOR", u);
  } else if (t < 16.58) {
    let u = t - 12.48;
    view(
      "diff",
      1.25 + 1.65 * e(u * 0.58),
      0.94,
      0.05 + (0.68 * (1 - Math.cos(Math.PI * clamp((u - 1.12) / 2.4)))) / 2,
    );
    tag("WORKING TREE", u);
  } else if (t < 20.68) {
    let u = t - 16.58;
    view("terminal", 1.28 + 1.53 * e(u * 0.55) + 0.03 * u, 1, 0);
    pop("Terminal", 260, 776, 162, u - 0.66);
    pop("ANSI output", 271, 893, 62, u - 1.05);
  } else if (t < 24.7) {
    let u = t - 20.68;
    let z = 1.58 - 0.085 * u;
    view("editor-files", z, 0.78, 0.32);
    let w =
      1920 * (e(u * 1.73) - e((u - 1.25) * 1.75) + 0.5 * e((u - 2.46) * 1.7));
    clip(0, 0, w, 1080, () => view("light-editor-files", z, 0.78, 0.32));
    let title = u < 1.37 ? "Light" : u < 2.61 ? "Dark" : "System";
    box(632, 412, 656, 256, B);
    tx(title, 960, 586, 142, W, "center");
  } else if (t < 28.71) {
    let u = t - 24.7;
    c.drawImage(
      await loadImage("frames/" + Math.min(47, Math.floor(u * 12)) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    box(0, 0, 1920, 1080, "#ffffffb8");
    pop("Included", 120, 423, 195, u, B);
    pop("in the theme", 120, 615, 174, u - 0.11, B);
    for (const [i, v] of [
      "Aa   Fonts",
      "K    Artwork",
      "0    Runtime requests",
    ].entries()) {
      let x = 130 + 200 * (1 - e((u - 0.2 - i * 0.12) * 2));
      pop(v, x, 744 + 90 * i, 62, u - 0.24 - i * 0.13, B);
    }
  } else {
    let u = t - 28.71;
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("for bb", 960, 712, 88 * e((u - 0.28) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/bb-kujo/",
      960,
      845,
      51 * e((u - 0.46) * 2.5),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [2.9, 6.7, 11, 15, 19.5, 23.4, 27, 29.7, 31].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
