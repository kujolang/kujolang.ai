import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const { scenarios: s, receipts } = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/kiro-specification-inspection-bench.webp",
);
const e = (x) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 4;
function box(x, y, w, h, color = B) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function type(str, x, y, size, color = W, align = "left", max = 1730) {
  c.fillStyle = color;
  c.textAlign = align;
  c.font = size + 'px "Departure Mono"';
  c.fillText(str, x, y, max);
}
function enter(str, x, y, size, u, color = W) {
  let k = e(u * 2);
  c.save();
  c.globalAlpha = k;
  type(str, x + 185 * (1 - k), y, size, color);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.24;
  c.drawImage(hero, -330 + 180 * Math.sin(t * 0.65), -180, 2500, 1420);
  c.globalAlpha = 1;
}
function price(x, y, n, u, scale = 1) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  Array.from("$" + n).forEach((digit, i) => {
    let dx = i * 280,
      k = e((u - i * 0.085) * 1.27);
    c.save();
    c.translate(dx, 0);
    c.beginPath();
    c.roundRect(0, 0, 261, 369, 19);
    c.clip();
    box(0, 0, 261, 369, W);
    for (let j = 0; j < 4; j++)
      type(
        j === 0 ? digit : String((n + j + i) % 10),
        130,
        297 + (1 - k) * 1110 - 370 * j,
        315,
        B,
        "center",
      );
    box(0, 179, 261, 8);
    c.restore();
  });
  c.restore();
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.1) {
    bg(t);
    enter("TASKS.MD", 96, 174, 53, t + 0.15);
    enter("[x] Done.", 96, 409, 132, t);
    enter("Wrong", 96, 665, 161, t - 1.4);
    enter("price.", 96, 837, 161, t - 1.53);
    price(927, 305, 75, t - 0.94, 1.07);
    enter("Approved   $60", 980, 826, 71, t - 1.8);
  } else if (t < 7.82) {
    let u = t - 4.1;
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.floor(u * 26) + ".png"),
      0,
      5,
      1920,
      956,
    );
    box(0, 0, 1920, 173, W);
    enter("Kujo for Kiro", 90, 127, 100, u, B);
    type("PRICING   /   1.1", 1814, 114, 51, B, "right");
    box(0, 879, 1920, 201);
    enter("output/price.txt", 94, 1001, 66, u - 0.4);
    enter("Approved   USD 60", 1120, 1001, 64, u - 0.85);
  } else if (t < 16.65) {
    let u = t - 7.82,
      v = t - 12.42;
    bg(t);
    enter(
      v < 0 ? "kujo_spec_verify" : "output/price.txt",
      101,
      160,
      84,
      v < 0 ? u : v,
    );
    type("pricing   /   1.1", 1812, 146, 46, W, "right");
    price(95, 298, v < 0 ? 60 : 75, v < 0 ? u - 0.34 : v - 0.14, 1.08);
    enter("Approved", 1122, 384, 68, u - 0.35);
    type("$60", 1094, 648, 244);
    if (v < 0) {
      enter("file_sha256", 101, 830, 56, u - 0.65);
      enter(s.passed.status, 101, 962, 112, u - 1.77);
      enter(
        receipts[0].record.checks[0].observed_sha256.slice(0, 16) + "…",
        860,
        935,
        65,
        u - 1.77,
      );
    } else {
      enter("[x] 1. Implement the price artifact", 96, 903, 72, v - 0.77);
    }
  } else if (t < 24.46) {
    let fail = t >= 20.6,
      u = t - (fail ? 20.6 : 16.65),
      state = fail ? s.failed : s.changed_artifact;
    box(0, 0, 1920, 1080, W);
    enter(fail ? "kujo_spec_verify" : "kujo_spec_status", 90, 169, 101, u, B);
    type("pricing   /   1.1", 1815, 150, 45, B, "right");
    for (const [i, label] of ["APPROVED", "OBSERVED"].entries()) {
      let x = 100 + 898 * i;
      type(label, x, 335, 57, B);
      type(i ? "USD 75" : "USD 60", x, 528, 158, B);
    }
    let y = 618 + 520 * (1 - e((u - 0.38) * 1.7));
    box(0, y, 1920, 530);
    type(state.status, 91, y + 165, 119);
    type(fail ? "New receipt" : "Prior receipt", 99, y + 301, 53);
    type(state.receipt_id, 99, y + 388, 51);
  } else if (t < 28.7) {
    let u = t - 24.46;
    bg(t);
    enter("Revised spec   /   1.1", 91, 160, 79, u);
    price(97, 289, 60, u - 0.3, 1.01);
    enter("Restore price", 1010, 389, 85, u - 0.51);
    enter("Renew approval", 1010, 545, 85, u - 1.25);
    enter("Verify again", 1010, 701, 85, u - 1.87);
    let y = 788 + 350 * (1 - e((u - 2.54) * 2));
    box(0, y, 1920, 300, W);
    type(s.reverified.status, 98, y + 192, 153, B);
    type("Requirement 1", 1141, y + 166, 69, B);
  } else {
    let u = t - 28.7;
    box(0, 0, 1920, 1080, W);
    logo(c, 478, 253 - 600 * (1 - e(u * 2.8)), 315);
    enter("Kujo", 866, 500, 212, u - 0.05, B);
    type("for Kiro", 960, 715, 94 * e((u - 0.22) * 2.4), B, "center");
    type(
      "kujolang.ai/ecosystem/kujo-kiro/",
      960,
      843,
      54 * e((u - 0.39) * 2.6),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [2.8, 6.8, 11, 15, 19, 23, 26.7, 28, 30].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
