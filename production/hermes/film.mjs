import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const proof = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/hermes-verification-console.webp",
);
const e = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 4;
function box(x, y, w, h, color = B) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function tx(str, x, y, size, color = W, align = "left", max = 1720) {
  c.fillStyle = color;
  c.textAlign = align;
  c.font = size + 'px "Departure Mono"';
  c.fillText(str, x, y, max);
}
function pop(str, x, y, size, u, color = W) {
  let k = e(u * 2);
  c.save();
  c.globalAlpha = k;
  tx(str, x, y + 90 * (1 - k), size, color);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.24;
  c.drawImage(hero, -290 + 170 * Math.sin(t * 0.71), -178, 2420, 1361);
  c.globalAlpha = 1;
}
function sheet(i, u, change) {
  const x = i ? 1397 : 523,
    k = e((u - 0.25 * i) * 1.53);
  c.save();
  c.translate(x, 513 + (1 - k) * (i ? 1250 : -1250));
  c.rotate((1 - k) * (i ? 0.44 : -0.44) + 0.025 * (i ? 1 : -1));
  for (let j = 3; j >= 0; j--)
    box(-396 + j * 8, -353 + j * 10, 792, 708, j ? "#aaa" : W);
  tx(i ? "package.json" : "CHANGELOG.md", 0, -212, 68, B, "center");
  const z = change && i ? e((u - 0.66) * 1.25) : 0;
  c.save();
  c.beginPath();
  c.rect(-365, -126, 730, 239);
  c.clip();
  for (let j = 0; j < (change && i ? 2 : 1); j++)
    tx(
      i ? proof[j].package_version : proof[0].changelog_version,
      0,
      69 + (j - z) * 265,
      212,
      B,
      "center",
    );
  c.restore();
  for (let j = 0; j < 3; j++) box(-311, 182 + j * 40, [597, 494, 552][j], 15);
  c.restore();
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.3) {
    bg(t);
    for (let j = 0; j < 2; j++) {
      let k = e((t - j * 0.4) * 1.76);
      let x = 84 + (j ? 1 : -1) * (1 - k) * 1950,
        y = 120 + j * 213;
      box(x, y, 1752, 190, W);
      tx(j ? "package.json" : "CHANGELOG.md", x + 57, y + 128, 81, B);
      tx(j ? "2.3.0" : "2.4.0", x + 1696, y + 140, 134, B, "right");
    }
    pop("Which version", 93, 758, 138, t - 0.8);
    pop("are you shipping?", 93, 919, 138, t - 1.13);
  } else if (t < 8.46 || (t >= 16.65 && t < 20.8)) {
    let change = t >= 16.65,
      u = t - (change ? 16.65 : 4.3);
    bg(t);
    sheet(0, u, false);
    sheet(1, u, change);
    pop(change ? "Update package.json" : "Release review", 101, 104, 54, u);
    tx(
      change && u > 1.39 ? "Versions aligned" : "Version mismatch",
      960,
      1022,
      78 * e((u - 1.31) * 2),
      W,
      "center",
    );
  } else if (t < 12.6) {
    let u = t - 8.46;
    box(0, 0, 1920, 1080, W);
    const im = await loadImage("frames/" + Math.floor(u * 19) + ".png");
    c.drawImage(im, 420, 0, 440, 540, 950, 81, 888, 832);
    pop("Kujo for Hermes", 90, 175, 91, u, B);
    pop("kujo_execute", 91, 474, 107, u - 0.31, B);
    pop("Concord", 90, 666, 138, u - 0.67, B);
    let y = 1080 - 226 * e((u - 1.12) * 2);
    box(0, y, 1920, 226);
    tx(proof[0].ability, 98, y + 146, 87);
  } else if (t < 16.65 || (t >= 20.8 && t < 24.68)) {
    let second = t > 20,
      u = t - (second ? 20.8 : 12.6),
      r = proof[+second];
    bg(t);
    pop(r.summary.total_findings + " findings", 92, 185, 124, u);
    tx("EXIT " + r.exit_code, 1808, 165, 62, W, "right");
    r.findings.forEach(({ title, severity }, i) => {
      let x = 92 + (1 - e((u - i * 0.086) * 1.72)) * (i % 2 ? 1920 : -1920),
        y = 263 + i * 103,
        high = severity === "high";
      box(x, y, 1736, 92, high ? W : "#232323");
      tx(title, x + 31, y + 62, 48, high ? B : W, "left", 1375);
      tx(severity.toUpperCase(), x + 1701, y + 62, 46, high ? B : W, "right");
    });
    if (second) pop("Version mismatch resolved", 95, 973, 63, u - 1.05);
  } else if (t < 28.65) {
    let u = t - 24.68;
    box(0, 0, 1920, 1080, W);
    pop("kujo_receipts", 99, 177, 111, u, B);
    proof.forEach((r, i) => {
      let y = 277 + i * 334,
        x = 96 + (1 - e((u - 0.41 - i * 0.49) * 1.74)) * 1920;
      box(x, y, 1728, 290);
      tx(i ? "After" : "Before", x + 55, y + 102, 62);
      tx("VERIFIED", x + 1667, y + 102, 60, W, "right");
      tx(r.receipt_id, x + 55, y + 218, 65);
    });
  } else {
    let u = t - 28.65;
    box(0, 0, 1920, 1080, W);
    logo(c, 478, 255 - 595 * (1 - e(u * 2.76)), 310);
    pop("Kujo", 853, 501, 211, u - 0.06, B);
    tx("for Hermes", 960, 715, 93 * e((u - 0.24) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/kujo-hermes/",
      960,
      844,
      53 * e((u - 0.41) * 2.6),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [2.9, 6.8, 11.6, 15, 19, 23, 27, 29.7, 31].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
