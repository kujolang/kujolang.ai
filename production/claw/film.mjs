import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const {
  original,
  revised,
  results: [errors, , fixed, checked],
} = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/openclaw-receipt-check.webp",
);
const e = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 4;
function box(x, y, w, h, color = B) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function type(str, x, y, size, color = W, align = "left", max = 1720) {
  c.fillStyle = color;
  c.textAlign = align;
  c.font = size + 'px "Departure Mono"';
  c.fillText(str, x, y, max);
}
function pop(str, x, y, size, u, color = W) {
  let k = e(u * 2);
  c.save();
  c.globalAlpha = k;
  type(str, x, y + 110 * (1 - k), size, color);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.21;
  c.drawImage(hero, -270 + 150 * Math.cos(t * 0.69), -171, 2440, 1372);
  c.globalAlpha = 1;
}
function source(u) {
  original
    .trimEnd()
    .split("\n")
    .forEach((line, i) => {
      let y = 451 + 154 * i;
      type(String(i + 1), 131, y, 65, "#bbb");
      type(
        line.slice(0, Math.ceil(line.length * e((u - 0.3 * i) * 1.15))),
        301,
        y,
        105,
      );
    });
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.15) {
    bg(t);
    for (let i = 0; i < 2; i++) {
      c.save();
      c.translate(960 + (i ? 1 : -1) * (767 + 430 * (1 - e(t * 1.6))), 540);
      if (i) {
        let k = e((t - 1.65) * 0.73);
        c.translate(270 * k, 970 * k);
        c.rotate(0.85 * k);
      }
      type(i ? ")" : "(", 0, 297, 855, W, "center");
      c.restore();
    }
    pop("Catch the bug", 367, 448, 140, t + 0.05);
    pop("before you run.", 367, 626, 126, t - 0.32);
    pop("Kujo for OpenClaw", 375, 788, 59, t - 1.12);
  } else if (t < 8.32) {
    let u = t - 4.15;
    bg(t);
    pop("kujo_source_inspect", 98, 168, 91, u);
    source(u - 0.41);
    pop('operation   "diagnostics"', 103, 956, 55, u - 1.8);
  } else if (t < 12.53) {
    let u = t - 8.32;
    box(0, 0, 1920, 1080, W);
    pop(errors.finding_count + " errors", 94, 212, 159, u, B);
    errors.findings.forEach(({ line, column, code }, i) => {
      let x = 98 + (i ? -1 : 1) * 1900 * (1 - e((u - 0.16 - 0.35 * i) * 1.75)),
        y = 323 + i * 314;
      box(x, y, 1724, 257);
      type(code, x + 60, y + 157, 91);
      type("Line " + line + "   Col " + column, x + 1040, y + 151, 68);
    });
  } else if (t < 20.6) {
    let u = t - 12.53,
      v = t - 16.47;
    bg(t);
    pop("Line 3", 104, 180, 94, u);
    let size = 136,
      x = 126,
      y = 591;
    let line = original.trimEnd().split("\n")[2];
    c.font = size + 'px "Departure Mono"';
    let cell = c.measureText("p").width;
    for (let i = 0; i < line.length; i++) {
      let dx = x + cell * i,
        k = e((u - i * 0.024) * 2);
      if (i === 5 && u > 0.65) box(dx - 3, y - 151, cell + 5, 209, W);
      type(line[i], dx, y + 700 * (1 - k), size, i === 5 && u > 0.65 ? B : W);
    }
    let target = x + line.length * cell;
    if (v < 0) {
      pop("Column 6", x + cell * 5, 801, 63, u - 0.91);
      if (u > 1.62 && Math.floor(t * 3) % 2 === 0)
        box(target, y + 37, cell, 10, W);
    } else {
      let k = e(v * 1.08);
      c.save();
      c.translate(target + cell / 2, 540 - 680 * (1 - k));
      c.rotate((1 - k) * 1.38);
      box(-cell / 2 - 3, -100, cell + 5, 209, W);
      type(revised.trimEnd().slice(-1), 0, 51, size, B, "center");
      c.restore();
      pop("Recheck the revised script", 107, 874, 76, v - 1.07);
    }
  } else if (t < 25.2) {
    let u = t - 20.6;
    box(0, 0, 1920, 1080, W);
    const image = await loadImage(
      "frames/" + Math.min(59, Math.floor(u * 13)) + ".png",
    );
    c.drawImage(image, 205, 0, 550, 540, 901, 21, 1056, 1036);
    [
      [fixed.finding_count, "errors"],
      [checked.statements, "statements"],
      [checked.instructions, "instructions"],
    ].forEach(([n, label], i) => {
      let k = e((u - i * 0.94) * 2.1),
        y = 298 + i * 263;
      type(String(n), 321, y, 195 * k, B, "right");
      pop(label, 376, y - 31, 72, u - 0.94 * i, B);
    });
  } else if (t < 28.68) {
    let u = t - 25.2;
    bg(t);
    pop("kujo_source_inspect", 102, 174, 76, u);
    pop("valid: true", 105, 433, 126, u - 0.12);
    let x = 1920 - 1820 * e((u - 0.42) * 1.9);
    box(x, 535, 1720, 242, W);
    type("source_executed: false", x + 60, 692, 111, B);
    pop("Kujo " + checked.runtime + "   /   check", 103, 923, 57, u - 1.12);
  } else {
    let u = t - 28.68;
    box(0, 0, 1920, 1080, W);
    logo(c, 476, 253 - 600 * (1 - e(u * 2.65)), 310);
    pop("Kujo", 852, 501, 212, u - 0.06, B);
    type("for OpenClaw", 960, 714, 93 * e((u - 0.23) * 2.4), B, "center");
    type(
      "kujolang.ai/ecosystem/kujo-openclaw/",
      960,
      843,
      52 * e((u - 0.43) * 2.6),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [1.6, 6.9, 11, 15, 18, 23.4, 26, 29.6, 31].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
