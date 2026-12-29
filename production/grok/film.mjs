import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const [before, after] = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/grok-build-change-review-table.webp",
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
  tx(str, x + 170 * (1 - k), y, size, color);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.22;
  c.drawImage(hero, -265 + 156 * Math.sin(t * 0.81), -155, 2440, 1372);
  c.globalAlpha = 1;
}
function fix(t, y) {
  let k = e((t - 0.61) * 0.89),
    arc = Math.sin(k * Math.PI) * 151;
  for (let i = 0; i < 11; i++) {
    let j = i === 8 ? 1 : i === 9 ? -1 : 0;
    let x = 143 + 145 * (i + j * k);
    if (j) box(x - 4, y - 193 + j * arc, 141, 245, W);
    tx("Quick strat"[i], x + 65, y + j * arc, 204, j ? B : W, "center");
  }
}
function files(t, remove) {
  before.files.forEach((name, i) => {
    let k = e((t - i * 0.18) * 1.72),
      x =
        99 +
        (1 - k) * 1920 +
        (i && remove ? e((t - 0.26 - i * 0.17) * 1.24) * 1990 : 0);
    let y = 285 + i * 218;
    box(x, y, 1722, 185, W);
    tx(name, x + 60, y + 119, 84, B);
    tx("+1  -1", x + 1652, y + 116, 65, B, "right");
  });
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.29) {
    bg(t);
    pop("REQUEST   /   Fix one typo", 101, 155, 70, t + 0.1);
    fix(t, 565);
    pop("Why did a dependency change?", 97, 888, 91, t - 1.84);
  } else if (t < 8.55) {
    let u = t - 4.29;
    box(0, 0, 1920, 1080, W);
    pop("Kujo for Grok Build", 94, 197, 105, u, B);
    let x = 99 - 2000 * (1 - e((u - 0.28) * 2));
    box(x, 321, 1723, 311);
    tx("/kujo-review", x + 95, 535, 165);
    pop("Review my changes with Kujo.", 99, 848, 88, u - 1.21, B);
  } else if (t < 12.6) {
    let u = t - 8.55;
    let im = await loadImage(
      "frames/" + Math.min(59, Math.floor(u * 14)) + ".png",
    );
    c.globalAlpha = 0.26;
    c.drawImage(im, 329, 59, 300, 405, 0, -65, 1920, 1700);
    c.globalAlpha = 1;
    for (let i = 0; i < 2; i++) {
      const k = e((u - 1.42 * i) * 1.84),
        x = 92 + i * 894,
        y = 158 + 1070 * (1 - k);
      box(x, y, 842, 773, W);
      tx(i ? "ChangeBucket" : "PatchBrief", x + 421, y + 150, 86, B, "center");
      tx(
        String(before.tools[i].product_summary.files_changed),
        x + 421,
        y + 545,
        392,
        B,
        "center",
      );
      tx("files changed", x + 421, y + 680, 68, B, "center");
    }
  } else if (t < 16.77) {
    let u = t - 12.6;
    bg(t);
    pop("git diff --numstat", 101, 171, 83, u);
    files(u, false);
  } else if (t < 20.78) {
    let u = t - 16.77;
    box(0, 0, 1920, 1080, W);
    pop("package.json   /   dependencies", 102, 171, 77, u, B);
    pop("demo", 104, 382, 113, u + 0.1, B);
    for (let i = 0; i < 2; i++) {
      let x = 102 + i * 888,
        y = 475 + (1 - e((u - 0.25 - i * 0.73) * 1.52)) * 940;
      box(x, y, 827, 425);
      tx(i ? "ADDED" : "REMOVED", x + 52, y + 104, 56);
      tx(i ? "2.0.0" : "1.0.0", x + 412, y + 331, 207, W, "center");
    }
  } else if (t < 24.7) {
    let u = t - 20.78;
    bg(t);
    pop("Restore package files", 99, 172, 90, u);
    files(u + 0.47, true);
    pop("/kujo-review", 103, 804, 144, u - 1.64);
  } else if (t < 28.66) {
    let u = t - 24.7;
    bg(t);
    pop(after.files[0] + "   /   1 file changed", 103, 149, 71, u);
    fix(u + 0.25, 481);
    after.tools.forEach(({ receipt_id }, i) => {
      let x = 100 + 1900 * (1 - e((u - 1.02 - i * 0.32) * 1.75)),
        y = 652 + i * 156;
      box(x, y, 1720, 134, W);
      tx(i ? "ChangeBucket" : "PatchBrief", x + 40, y + 87, 52, B);
      tx(receipt_id, x + 1666, y + 87, 51, B, "right");
    });
  } else {
    let u = t - 28.66;
    box(0, 0, 1920, 1080, W);
    logo(c, 477, 255 - 610 * (1 - e(u * 2.7)), 310);
    pop("Kujo", 856, 504, 210, u - 0.09, B);
    tx("for Grok Build", 960, 712, 89 * e((u - 0.23) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/kujo-grokbuild/",
      960,
      841,
      51 * e((u - 0.41) * 2.4),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    2.9, 6.7, 11.5, 15, 19, 23.5, 27.4, 29.8, 31,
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
