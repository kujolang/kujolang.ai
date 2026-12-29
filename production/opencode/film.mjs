import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const { specialists, runs, tool } = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/opencode-approval-workbench.webp",
);
const e = (x) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 4;
function rect(x, y, w, h, color = B) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, color = W, align = "left", max = 1720) {
  c.fillStyle = color;
  c.textAlign = align;
  c.font = size + 'px "Departure Mono"';
  c.fillText(str, x, y, max);
}
function pop(str, x, y, size, u, color = W) {
  let k = e(u * 2);
  c.save();
  c.globalAlpha = k;
  text(str, x + 135 * (1 - k), y, size, color);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.26;
  c.drawImage(hero, -350 + 180 * Math.sin(t * 0.68), -135, 2450, 1378);
  c.globalAlpha = 1;
}
function badge(x, y, r, s, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
  text(s, x, y + r * 0.43, r * 1.25, color === W ? B : W, "center");
}
function checks(u, run) {
  runs[run].checks.forEach(({ name, severity, passed }, i) => {
    let k = e((u - i * 0.046) * 1.65),
      x = 94 + (i % 4) * 440,
      y = 254 + Math.floor(i / 4) * 162 + (1 - k) * 460;
    c.save();
    c.globalAlpha = k;
    let error = severity === "error";
    rect(x, y, 412, 140, error ? W : "#242424");
    text(name, x + 23, y + 55, 36, error ? B : W, "left", 367);
    text(
      passed ? "PASS" : error ? "ERROR" : "WARN",
      x + 23,
      y + 114,
      35,
      error ? B : passed ? W : "#ccc",
    );
    c.restore();
  });
}
async function draw(t) {
  rect(0, 0, 1920, 1080);
  if (t < 4.15) {
    bg(t);
    pop("ShipCheck   /   OpenCode", 96, 135, 50, t + 0.15);
    badge(240, 371, 126 * e((t + 0.04) * 2.5), "+", W);
    pop("Scan succeeded.", 447, 418, 137, t);
    let y = 1080 - 515 * e((t - 1.39) * 2);
    rect(0, y, 1920, 520, W);
    badge(240, y + 225, 126, "×", B);
    text("Gate failed.", 447, y + 273, 151, B);
  } else if (t < 8.52) {
    let u = t - 4.15;
    rect(0, 0, 1920, 1080, W);
    const im = await loadImage("frames/" + Math.floor(u * 12) + ".png");
    c.drawImage(im, -35, 166, 1310, 737);
    specialists.forEach((id, i) => {
      let a = (i * Math.PI) / 3 - Math.PI / 2 + Math.PI * 2 * (1 - e(u * 0.61)),
        x = 620 + 395 * Math.cos(a),
        y = 534 + 390 * Math.sin(a);
      let k = e((u - 0.06 * i) * 2.8);
      let label = id.slice(5).toUpperCase();
      let on = i === 5 && u > 1.48;
      rect(x - 140, y - 44, 280, 88, on ? B : W);
      text(label, x, y + 16, 43 * k, on ? W : B, "center", 269);
    });
    rect(1238, 0, 682, 1080);
    pop("/kujo", 1310, 198, 100, u);
    pop("OpenCode", 1310, 341, 74, u - 0.21);
    pop("Ship", 1310, 632, 135, u - 1.2);
    pop("What blocks", 1310, 808, 64, u - 1.58);
    pop("release?", 1310, 894, 64, u - 1.72);
  } else if (t < 16.45) {
    let u = t - 8.52;
    pop(tool, 94, 158, 87, u);
    text('path   "."', 1813, 145, 53, W, "right");
    checks(u - 0.38, 0);
    if (u > 3.86) {
      let k = e((u - 3.86) * 2);
      rect(0, 1080 - 1080 * k, 1920, 1080, W);
      if (k > 0.98) {
        for (const [i, [n, label, delay]] of [
          [16, "checks", 0],
          [11, "warnings", 1.01],
          [1, "error", 2.43],
        ].entries()) {
          let q = e((u - 4.13 - delay) * 2.45);
          if (q > 0) {
            let x = 352 + i * 602;
            text(String(n), x, 621, 397 * q, B, "center");
            text(label, x, 777, 82 * q, B, "center");
          }
        }
      }
    }
  } else if (t < 20.5) {
    let u = t - 16.45;
    bg(t);
    pop("ShipCheck   /   error", 94, 164, 64, u);
    pop(
      runs[0].checks.find((c) => c.name === "changelog").message,
      89,
      441,
      129,
      u - 0.34,
    );
    let y = 1090 - 465 * e((u - 1.06) * 2);
    rect(88, y, 1744, 282, W);
    text("Missing file", 146, y + 83, 49, B);
    text("CHANGELOG.md", 140, y + 221, 127, B);
  } else if (t < 24.55) {
    let u = t - 20.5;
    rect(0, 0, 1920, 1080, W);
    pop("+ CHANGELOG.md", 100, 175, 104, u, B);
    let x = 1960 - 1860 * e((u - 0.15) * 1.7);
    rect(x, 248, 1718, 502);
    ["# Changelog", "## 1.0.0", "Initial conversion support."].forEach(
      (line, i) =>
        text(
          line.slice(
            0,
            Math.ceil(line.length * e((u - 0.46 - 0.26 * i) * 1.42)),
          ),
          x + 76,
          383 + i * 140,
          78,
        ),
    );
    pop(tool + '  {"path":"."}', 100, 935, 74, u - 1.99, B);
  } else if (t < 28.75) {
    let u = t - 24.55;
    pop("Gate passed.", 95, 166, 125, u);
    text("11 warnings", 1820, 143, 70, W, "right");
    checks(u, 1);
    pop(
      "5 passed   /   0 errors   /   Review warnings before release",
      96,
      984,
      43,
      u - 1.12,
    );
  } else {
    const u = t - 28.75;
    rect(0, 0, 1920, 1080, W);
    logo(c, 480, 256 - 580 * (1 - e(u * 2.55)), 310);
    pop("Kujo", 851, 504, 212, u - 0.07, B);
    text("for OpenCode", 960, 707, 90 * e((u - 0.25) * 2.3), B, "center");
    text(
      "kujolang.ai/ecosystem/kujo-opencode/",
      960,
      843,
      53 * e((u - 0.44) * 2.6),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [2.8, 7, 11, 15.9, 19, 23, 26.8, 29.5, 31].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
