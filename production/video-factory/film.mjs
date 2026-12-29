import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const proof = JSON.parse(readFileSync("proof.json"));
const clamp = (x) => Math.max(0, Math.min(1, x)),
  e = (x) => 1 - (1 - clamp(x)) ** 4,
  s = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const [floor, review, hero] = await Promise.all(
  [
    "frames/floor.png",
    "frames/review.png",
    "../../assets/images/ecosystem/videoops-factory.webp",
  ].map((x) => loadImage(x)),
);
function box(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, color = B, align = "left", width = 1770) {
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
async function clip(type, f, x, y, w, r = 0, brackets = false) {
  const a = await loadImage(
    "frames/" + type + Math.floor(79 * clamp(f)) + ".jpg",
  );
  let h = (w * a.height) / a.width;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  box(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, B);
  c.drawImage(a, -w / 2, -h / 2, w, h);
  if (brackets)
    for (const sx of [-1, 1])
      for (const sy of [-1, 1]) {
        c.save();
        c.scale(sx, sy);
        box(w / 2 - 39, h / 2 + 17, 64, 8, B);
        box(w / 2 + 17, h / 2 - 39, 8, 64, B);
        c.restore();
      }
  c.restore();
}
async function draw(t) {
  box(0, 0, 1920, 1080, W);
  if (t < 4.12) {
    const p = e(t / 0.74),
      q = s((t - 1.35) / 0.83);
    const x = 960 - 275 * q;
    await clip(
      "wide",
      t / 4.1,
      x,
      1480 - 941 * p,
      1360 - 185 * q,
      (1 - p) * -0.15,
      true,
    );
    tag("16:9", x, 75, 43);
    await clip("tall", t / 4.1, 2510 - 929 * q, 538, 437, 0.7 * (1 - q), true);
    tag("9:16", 2510 - 929 * q, 75, 43);
  } else if (t < 8.05) {
    const u = t - 4.12,
      q = s((u - 1.45) / 0.66),
      p = e(u / 0.62);
    await clip(
      "first",
      0.7 + u * 0.055,
      1443 - 852 * q,
      530,
      440 + 20 * p,
      0.21 * (1 - p),
      true,
    );
    if (q < 0.9) {
      text("Too small", 76 - 1040 * q, 385, 150);
      text("to read?", 76 - 1040 * q, 558, 150);
    }
    if (q > 0.05)
      await clip(
        "tall",
        0.7 + u * 0.055,
        2190 - 861 * q,
        530,
        460,
        -0.22 * (1 - q),
        true,
      );
    tag("First cut", 1443 - 852 * q, 1010, 39);
    if (q > 0.05) tag("Portrait capture", 2190 - 861 * q, 1010, 39);
  } else if (t < 12.33) {
    const u = t - 8.05,
      p = e(u / 0.65);
    const dial = await loadImage(
      "frames/" + Math.floor(59 * clamp(u / 4.25)) + ".png",
    );
    c.drawImage(dial, 419, 17, 1810, 1018);
    const angle = u * 1.6;
    for (let j = 0; j < 4; j++) {
      const a = angle + (j * Math.PI) / 2;
      c.save();
      c.translate(1324 + 344 * Math.cos(a), 526 + 344 * Math.sin(a));
      c.rotate(a + 0.18);
      const w = j % 2 ? 108 : 64,
        h = j % 2 ? 64 : 108;
      box(-w / 2, -h / 2, w, h, B);
      box(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, W);
      c.restore();
    }
    logo(c, 82, 93, 123);
    text("Kujo", 245, 155, 93);
    text("VideoOps", 72 - 940 * (1 - p), 395, 141);
    text("Factory", 72 - 940 * (1 - e((u - 0.16) / 0.63)), 551, 141);
    tag("launch-brief.json", 367, 1230 - 464 * e((u - 1.4) / 0.6), 44);
    tag("social-brief.json", 367, 1230 - 341 * e((u - 1.8) / 0.6), 44);
  } else if (t < 16.42) {
    const u = t - 12.33,
      z = s((u - 0.6) / 3.35);
    box(0, 0, 1920, 1080, B);
    const w = 1740 + 440 * z;
    c.drawImage(
      floor,
      960 - w / 2,
      617 - w * 0.28125 + 83 * z + 1020 * (1 - e(u / 0.6)),
      w,
      w * 0.5625,
    );
    box(0, 0, 1920, 157, B);
    text("Factory Floor", 79, 84, 78, W);
    text("RECORDED RUN", 1840, 84, 39, W, "right");
    tag(
      "Shot plan   /   Asset checks",
      960,
      1270 - 331 * e((u - 1.42) / 0.56),
      47,
      true,
    );
  } else if (t < 20.37) {
    const u = t - 16.42;
    tag("HYPERFRAMES", 320, 119, 48);
    text("4 editable scenes", 73, 274, 81, B, "left", 930);
    for (const [j, path] of proof.wide.scenes.entries()) {
      const a = e((u - j * 0.17) / 0.68);
      box(82 - 1140 * (1 - a), 420 + j * 135, 929, 110, B);
      text(path, 114 - 1140 * (1 - a), 476 + j * 135, 52, W);
    }
    for (const [j, name] of [
      "Producer",
      "Creative Director",
      "Asset Scout",
      "Media Generator",
      "HyperFrames Editor",
      "Video Critic",
    ].entries()) {
      const a = e((u - 1.07 - j * 0.19) / 0.61);
      text(name, 1158 + 940 * (1 - a), 189 + j * 138, 55, B, "left", 690);
      if (j < 5) text("↓", 1162 + 940 * (1 - a), 259 + j * 138, 43);
    }
  } else if (t < 24.58) {
    const u = t - 20.37,
      f = clamp(u / 4.04),
      p = e(u / 0.43);
    await clip("wide", f, 685 - 1360 * (1 - p), 549, 1175, 0, true);
    await clip("tall", f, 1581 + 740 * (1 - p), 549, 437, 0, true);
    tag("1920 × 1080", 685, 83, 43);
    tag("1080 × 1920", 1581, 83, 43);
    text("12 seconds each   /   Excerpts", 685, 982, 47, B, "center");
  } else if (t < 28.38) {
    const u = t - 24.58;
    box(0, 0, 1920, 1080, B);
    const w = 1780 + 80 * u;
    c.drawImage(review, 960 - w / 2, 540 - w * 0.28125, w, w * 0.5625);
    box(0, 0, 1920, 1080, "rgba(0,0,0,.66)");
    for (const [j, label] of [
      "Technical checks",
      "Playback review",
    ].entries()) {
      const a = e((u - 0.23 - j * 1.3) / 0.65);
      c.save();
      c.translate(1940 * (1 - a) * (j ? 1 : -1), 0);
      box(88, 295 + j * 253, 1744, 213, W);
      text(label, 139, 406 + j * 253, 73);
      tag(j ? "INCOMPLETE" : "PASS", 1510, 405 + j * 253, 62);
      c.restore();
    }
  } else if (t < 30.28) {
    const u = t - 28.38,
      w = 2000 + 172 * u;
    c.drawImage(
      hero,
      1920 - w,
      540 - (w * hero.height) / hero.width / 2,
      w,
      (w * hero.height) / hero.width,
    );
    const g = c.createLinearGradient(890, 0, 1530, 0);
    g.addColorStop(0, W);
    g.addColorStop(1, "rgba(255,255,255,0)");
    box(0, 0, 1530, 1080, g);
    for (const [i, line] of ["Review both.", "You decide."].entries())
      text(
        line,
        70 - 1020 * (1 - e((u - i * 0.24) / 0.59)),
        413 + i * 161,
        113,
        B,
        "left",
        958,
      );
  } else {
    const p = e((t - 30.28) / 0.35);
    c.save();
    c.translate(625, 360);
    c.rotate((p - 1) * 1.57);
    logo(c, -125, -125, 250);
    c.restore();
    text("Kujo", 814 + 1120 * (1 - p), 360, 247);
    text("VideoOps Factory", 960, 670 + 650 * (1 - p), 79, B, "center");
    text(
      "kujolang.ai/ecosystem/videoops-factory/",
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
    1, 3.3, 5, 7.8, 11.5, 15.7, 19.56, 21.75, 23.92, 27.45, 29.78, 31.55,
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
