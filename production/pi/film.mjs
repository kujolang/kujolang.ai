import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const {
  files,
  budget,
  estimated_tokens: total,
  selected_files: selection,
  tool,
  input,
} = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/workflows-evidence-routing-bench.webp",
);
const e = (x) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 4;
function box(x, y, w, h, ink = B) {
  c.fillStyle = ink;
  c.fillRect(x, y, w, h);
}
function tx(str, x, y, size, ink = W, align = "left", max = 1720) {
  c.fillStyle = ink;
  c.textAlign = align;
  c.font = size + 'px "Departure Mono"';
  c.fillText(str, x, y, max);
}
function slide(str, x, y, size, u, ink = W) {
  let k = e(u * 2.1);
  c.save();
  c.globalAlpha = k;
  tx(str, x - 200 * (1 - k), y, size, ink);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.21;
  c.drawImage(hero, -300 + 170 * Math.sin(t * 0.62), -160, 2440, 1372);
  c.globalAlpha = 1;
}
const num = (n) => n.toLocaleString("en-US");
function paper(x, y, w, h) {
  box(x, y, w, h, W);
  for (let i = 0; i < 13; i++)
    box(
      x + 30,
      y + 42 + i * 39,
      w * (0.45 + 0.34 * Math.abs(Math.sin(i * 7 + x * 0.01))),
      15,
    );
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.19) {
    bg(t);
    c.save();
    c.translate(1500, 572);
    c.rotate(-0.22 + t * 0.07);
    for (let j = 0; j < 8; j++) {
      let y = ((j * 365 + 2050 - t * 625 + 2920) % 2920) - 1490;
      box(-344, y, 688, 337, W);
      tx(files[j * 6].split("/").pop(), -297, y + 90, 45, B, "left", 586);
      for (let a = 0; a < 4; a++)
        box(-293, y + 147 + 37 * a, 310 + 245 * Math.abs(Math.sin(a + j)), 13);
    }
    c.restore();
    slide("What will", 90, 328, 147, t + 0.07);
    slide("Pi read?", 90, 500, 147, t - 0.12);
    slide("Preview the files", 95, 749, 82, t - 1.28);
    slide("and token count.", 95, 865, 82, t - 1.55);
  } else if (t < 8.42) {
    let u = t - 4.19;
    box(0, 0, 1920, 1080, W);
    slide("Kujo for Pi", 102, 198, 122, u, B);
    let x = 105 - 2100 * (1 - e((u - 0.21) * 1.7));
    box(x, 303, 1710, 242);
    tx("/kujo enable " + tool, x + 58, 458, 100);
    slide("Dry run", 103, 735, 89, u - 0.94, B);
    slide("Preview only. No pack written.", 103, 895, 73, u - 1.48, B);
  } else if (t < 12.5) {
    let u = t - 8.42;
    bg(t);
    slide(input.task, 90, 148, 75, u);
    tx("path   /   " + input.path, 96, 259, 53);
    tx(String(files.length), 68, 708, 366 * e((u - 0.63) * 1.65));
    tx("tracked files", 105, 836, 68);
    c.save();
    c.beginPath();
    c.rect(760, 208, 1160, 872);
    c.clip();
    files.forEach((path, i) => {
      let y = 208 + ((i * 84 + 5712 - 300 * u - 2250 * e(u * 0.4)) % 5712) - 84;
      if (y < 125 || y > 1080) return;
      box(
        786,
        y,
        1050,
        73,
        selection.some((f) => f.path === path) ? W : "#242424",
      );
      tx(
        path,
        811,
        y + 52,
        40,
        selection.some((f) => f.path === path) ? B : W,
        "left",
        994,
      );
    });
    c.restore();
  } else if (t < 16.65) {
    let u = t - 12.5;
    box(0, 0, 1920, 1080, W);
    let im = await loadImage(
      "frames/" + Math.min(95, Math.floor(u * 22)) + ".png",
    );
    c.drawImage(im, 480, 0, 480, 540, 988, 23, 932, 1048);
    slide("3 selected", 96, 199, 119, u, B);
    slide("2 complete", 96, 377, 96, u - 0.47, B);
    selection.slice(0, 2).forEach((f, i) => {
      slide(f.path, 98, 573 + i * 180, 57, u - 0.8 - i * 0.42, B);
      slide(
        num(f.estimated_tokens) + " est. tokens",
        99,
        641 + i * 180,
        45,
        u - 1 - i * 0.42,
        B,
      );
    });
  } else if (t < 20.56) {
    let u = t - 16.65;
    bg(t);
    slide("File 03", 89, 194, 83, u);
    slide(selection[2].path, 91, 357, 79, u - 0.14);
    slide("Partial", 81, 659, 175, u - 0.66);
    slide("truncated: true", 99, 855, 72, u - 1.18);
    c.save();
    c.translate(1540, 549);
    c.rotate(0.1 - 0.04 * u);
    let k = e((u - 0.73) * 1.1);
    paper(-285, -403, 570, 790);
    box(-285, 82, 570, 309, "#262626");
    tx("OMITTED", 0, 253, 65, W, "center");
    c.save();
    c.translate(48 * k, 451 * k);
    c.rotate(0.32 * k);
    box(-285, 86, 570, 304, W);
    for (let i = 0; i < 6; i++)
      box(-251, 132 + i * 39, 296 + 137 * Math.sin(i), 15);
    c.restore();
    c.restore();
  } else if (t < 24.76) {
    let u = t - 20.56;
    box(0, 0, 1920, 1080, W);
    slide("Token budget", 100, 168, 90, u, B);
    [
      [budget, "Budget"],
      [total, "Estimate"],
      [budget - total, "Remaining"],
    ].forEach(([n, label], i) => {
      let y = 239 + 243 * i,
        k = e((u - 0.35 - 0.71 * i) * 1.6);
      if (!k) return;
      if (i === 2) box(0, y, 1920, 285);
      tx(label, 104, y + 163, 91, i === 2 ? W : B);
      tx(num(Math.round(n * k)), 1784, y + 178, 172, i === 2 ? W : B, "right");
    });
  } else if (t < 28.65) {
    let u = t - 24.76;
    bg(t);
    slide("Check the selection.", 97, 179, 112, u);
    selection.forEach(({ path, truncated }, i) => {
      let x = 96 + (i === 1 ? -1 : 1) * 2040 * (1 - e((u - i * 0.26) * 1.75)),
        y = 300 + i * 202;
      box(x, y, 1728, 174, W);
      tx(path, x + 47, y + 110, 65, B);
      tx(truncated ? "PARTIAL" : "FULL", x + 1665, y + 110, 63, B, "right");
    });
  } else {
    const u = t - 28.65;
    box(0, 0, 1920, 1080, W);
    logo(c, 477, 255 - 600 * (1 - e(u * 2.4)), 313);
    slide("Kujo", 857, 502, 210, u - 0.1, B);
    tx("for Pi", 960, 716, 94 * e((u - 0.27) * 2.3), B, "center");
    tx(
      "kujolang.ai/ecosystem/kujo-pi/",
      960,
      843,
      54 * e((u - 0.45) * 2.6),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    2.9, 6.6, 11, 15.5, 18.5, 23.5, 26.5, 29.5, 31,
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
