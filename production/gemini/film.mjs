import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const { reply, target, runs } = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/gemini-cli-verification-terminal.webp",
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
  let k = e(u * 2.2);
  c.save();
  c.globalAlpha = k;
  tx(str, x + 160 * (1 - k), y, size, color);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.21;
  c.drawImage(hero, -288 + 171 * Math.sin(t * 0.7), -161, 2480, 1395);
  c.globalAlpha = 1;
}
function bytes(str, y, u, show, restore = false) {
  for (let i = 0; i < 6; i++) {
    let k = e((u - i * 0.073) * 1.8),
      x = 456 + i * 225,
      letter = str[i];
    let last = letter === "\n";
    let a = last && restore ? e((u - 0.78) * 1.43) : 1;
    let top = y + (1 - k) * 500 - (1 - a) * 750;
    if (!letter || (last && !show)) continue;
    box(x, top, 205, 219, last ? "#ccc" : W);
    tx(last ? "LF" : letter, x + 102, top + 121, last ? 87 : 119, B, "center");
    if (show)
      tx(
        Buffer.from(letter).toString("hex").toUpperCase(),
        x + 102,
        top + 195,
        44,
        B,
        "center",
      );
  }
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.26) {
    bg(t);
    pop("GEMINI CLI   /   SCRIPTED REPLY", 99, 155, 48, t + 0.1);
    tx(reply.slice(0, Math.ceil(reply.length * e(t * 0.75))), 92, 417, 163);
    let y = 1080 - 538 * e((t - 1.45) * 1.8);
    box(0, y, 1920, 538, W);
    tx("1 byte missing.", 92, y + 249, 165, B);
    tx("Verification failed", 100, y + 404, 77, B);
  } else if (t < 8.45) {
    let u = t - 4.26;
    box(0, 0, 1920, 1080, W);
    pop("Kujo for Gemini CLI", 98, 182, 109, u, B);
    let x = 96 - 1900 * (1 - e((u - 0.31) * 2));
    box(x, 285, 1728, 261);
    tx("/kujo:verify", x + 83, 469, 143);
    pop("Approved file   /   result.txt", 100, 732, 73, u - 0.91, B);
    pop(
      "SHA-256   " + runs[0].receipt.expected_sha256.slice(0, 24) + "...",
      102,
      875,
      65,
      u - 1.46,
      B,
    );
  } else if (t < 16.64) {
    let u = t - 8.45,
      v = t - 12.52;
    bg(t);
    pop(
      v < 0 ? "Same word." : "One missing newline.",
      97,
      185,
      106,
      v < 0 ? u : v,
    );
    for (const [i, label] of ["Approved", "Actual"].entries()) {
      let y = 307 + i * 317;
      tx(label, 95, y + 131, 62);
      bytes(i ? runs[0].content : target, y, u - i * 0.32, false);
      if (v >= 0) {
        c.save();
        c.globalAlpha = e(v * 2.2);
        bytes(i ? runs[0].content : target, y, u, true);
        if (i) {
          c.setLineDash([15, 14]);
          c.strokeStyle = W;
          c.lineWidth = 4;
          c.strokeRect(1584, y + 2, 199, 214);
          tx("?", 1684, y + 154, 118, W, "center");
        }
        c.restore();
      }
    }
    pop(
      v < 0 ? "result.txt" : "LF   /   Line feed   /   0A",
      96,
      980,
      53,
      v < 0 ? u : v - 0.38,
    );
  } else if (t < 20.71) {
    let u = t - 16.64;
    bg(t);
    pop("Run 01   /   result.txt", 99, 175, 75, u);
    [
      ["Agent completion", runs[0].receipt.agent.completion],
      ["Verification", runs[0].receipt.verification],
    ].forEach(([label, val], i) => {
      let x = 96 + (i ? 1 : -1) * 1940 * (1 - e((u - i * 1.26) * 1.9)),
        y = 285 + i * 291;
      box(x, y, 1728, 259, W);
      tx(label, x + 67, y + 153, 72, B);
      tx(val, x + 1660, y + 164, 99, B, "right");
    });
    pop("Gemini exit 0    /    Kujo exit 1", 100, 966, 65, u - 1.93);
  } else if (t < 24.75) {
    let u = t - 20.71;
    bg(t);
    pop("Run 02   /   Restore the newline", 96, 179, 79, u);
    tx("Actual", 97, 484, 64);
    bytes(target, 355, u + 0.42, true, true);
    pop("Verification passed", 96, 823, 132, u - 1.51);
    pop("Gemini exit 0    /    Kujo exit 0", 100, 971, 63, u - 1.77);
  } else if (t < 28.7) {
    let u = t - 24.75;
    box(0, 0, 1920, 1080, W);
    const im = await loadImage("frames/" + Math.floor(u * 21) + ".png");
    c.drawImage(im, 96, 0, 769, 540, 1060, 235, 783, 552);
    pop("/kujo:evidence", 96, 176, 92, u, B);
    runs.forEach(({ receipt_id, receipt }, i) => {
      let x = 95 - 1200 * (1 - e((u - 0.12 - i * 0.57) * 1.96)),
        y = 311 + i * 293;
      box(x, y, 903, 256);
      tx(receipt_id.slice(0, 16) + "...", x + 47, y + 92, 55);
      tx("reported / " + receipt.verification, x + 46, y + 193, 65);
    });
    pop("Receipt IDs shortened", 97, 987, 46, u - 0.8, B);
  } else {
    let u = t - 28.7;
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("for Gemini CLI", 960, 712, 88 * e((u - 0.28) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/kujo-gemini-cli/",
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
