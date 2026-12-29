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
const { steps: s, version } = JSON.parse(readFileSync("proof.json"));
const issue = s[1].result[0];
const rows = (i) => s[i].file.trimEnd().split("\n");
function cmd(i, u, col = W) {
  let line = "$ " + s[i].command;
  tx(
    line.slice(0, Math.ceil(line.length * clamp(u * 1.65))),
    104,
    151,
    75,
    col,
  );
}
function slip(x, y, a) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  box(-325, -418, 650, 824, W);
  for (let i = 0; i < 25; i++) {
    c.beginPath();
    c.moveTo(i * 26 - 325, 405);
    c.lineTo(i * 26 - 312, 422);
    c.lineTo(i * 26 - 299, 405);
    c.fill();
  }
  tx("CART   /   003", 0, -301, 56, B, "center");
  tx("3 × $12", -255, -113, 61, B);
  tx("$36", 244, -113, 61, B, "right");
  tx("Promo", -255, -25, 61, B);
  tx("$0", 244, -25, 61, B, "right");
  box(-254, 22, 508, 5);
  tx("$" + s[0].result, 0, 202, 175, B, "center");
  for (let i = 0; i < 63; i++) box(-252 + i * 8, 261, 1 + ((i * 7) % 5), 81);
  c.restore();
}
function lines(i, u, size = 74) {
  rows(i).forEach((str, k) => {
    tx(String(k + 1), 89, 334 + k * 111, 52, "#999");
    pop(str, 185, 334 + k * 111, size, u - 0.055 * k);
  });
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.23) {
    let f = e((t - 3.77) * 2.2);
    slip(
      1430,
      538 - 1100 * (1 - e(t * 1.9)) + 1300 * f,
      0.13 - 0.04 * t + f * 0.28,
    );
    pop("Where did", 94, 292, 147, t);
    pop("the $5", 94, 527, 218, t - 0.11);
    pop("discount", 94, 715, 169, t - 0.23);
    pop("go?", 94, 904, 169, t - 0.32);
  } else if (t < 8.45) {
    let u = t - 4.23;
    cmd(0, u);
    lines(0, u - 0.24);
    box(0, 865, 1920 * e((u - 1) * 1.9), 215, W);
    pop("Output", 106, 1012, 97, u - 1.22, B);
    pop(s[0].result, 1430, 1034, 172, u - 1.42, B);
  } else if (t < 12.52) {
    let u = t - 8.45;
    box(0, 0, 1920, 1080, W);
    cmd(1, u, B);
    for (let i = 0; i < 19; i++)
      box(
        106 + 91 * i,
        235,
        44,
        185 * e((u - 0.026 * i) * 2.7),
        i === 1 ? B : "#ddd",
      );
    pop("kujo lint", 94, 721, 259, u - 0.24, B);
    pop("1 warning", 110, 903, 98, u - 0.77, B);
    pop("exit " + s[1].exit, 1430, 903, 81, u - 1.13, B);
  } else if (t < 16.62) {
    let u = t - 12.52;
    pop("cart.kujo   /   " + issue.line + ":" + issue.column, 111, 155, 84, u);
    pop(issue.rule_id, 111, 373, 149, u - 0.12);
    box(0, 461, 1920 * e((u - 0.27) * 2), 206, W);
    pop("2    " + rows(0)[1].trim(), 110, 607, 115, u - 0.52, B);
    pop(issue.message, 110, 855, 58, u - 0.7);
  } else if (t < 20.72) {
    let u = t - 16.62;
    cmd(2, u);
    pop(issue.fix.replacement_line.trim(), 112, 405, 126, u - 0.15);
    box(407, 425, 74 * e((u - 0.6) * 3), 10, W);
    pop("Lint warnings", 110, 680, 80, u - 0.53);
    pop(String(s[3].result.length), 1440, 700, 137, u - 0.74);
    pop("Cart total", 110, 924, 80, u - 1);
    pop("$" + s[4].result, 1323, 955, 155, u - 1.22);
  } else if (t < 24.75) {
    let u = t - 20.72;
    pop("AGENT EDIT   /   cart.kujo", 102, 139, 67, u);
    let p = e((u - 0.39) * 1.4);
    pop(rows(5)[1].trim(), 100, 373, 86, u - 0.11);
    tx(rows(0)[2].trim(), 100, 555, 83);
    const x = 100 + c.measureText(rows(0)[2].trim()).width;
    clip(x, 411, 760 * p, 192, () => tx(" - discount", x, 555, 83));
    cmdBottom(u);
  } else if (t < 28.71) {
    let u = t - 24.75;
    c.drawImage(
      await loadImage(
        "frames/" + Math.min(87, Math.floor(29 + u * 19)) + ".png",
      ),
      0,
      0,
      1920,
      1080,
    );
    tx("cart.kujo", 960, 183, 86, B, "center");
    for (const [i, label] of [
      "Warnings",
      "3 × $12",
      "Discount",
      "Total",
    ].entries()) {
      let y = 325 + i * 140;
      pop(label, 450, y, 66, u - i * 0.54, B);
      tx(
        ["0", "$36", "−$5", "$" + s[6].result][i],
        1392,
        y,
        64 * e((u - 0.76 - i * 0.63) * 4),
        W,
        "center",
      );
    }
    pop(
      "$ " + s[6].command + "    →    " + s[6].result,
      335,
      947,
      62,
      u - 1.66,
      B,
    );
  } else {
    let u = t - 28.71;
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("lint", 960, 712, 88 * e((u - 0.28) * 2.4), B, "center");
    tx("kujolang.ai", 960, 845, 51 * e((u - 0.46) * 2.5), B, "center");
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    2.9, 6.7, 11, 15, 19.5, 23.4, 28.1, 29.7, 31,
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
function cmdBottom(u) {
  box(0, 712, 1920, 368, W);
  pop("$ " + s[5].command, 97, 858, 79, u - 1, B);
  pop(JSON.stringify(s[5].result), 100, 998, 94, u - 1.69, B);
}
