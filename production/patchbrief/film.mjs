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
const data = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage("hero.webp");
function type(s, x, y, size, u, col = W) {
  tx(s.slice(0, Math.floor(s.length * clamp(u))), x, y, size, col);
}
function badge(s, x, y, w, u) {
  clip(x, y, w * e(u * 3), 103, () => {
    box(x, y, w, 103, W);
    tx(s, x + 28, y + 71, 53, B);
  });
}
function paper(x, y, angle, label, ghost = false) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  if (ghost) {
    c.setLineDash([27, 20]);
    c.lineWidth = 6;
    c.strokeStyle = W;
    c.strokeRect(-247, -303, 494, 606);
  } else {
    box(-247, -303, 494, 606, W);
    for (let j = 0; j < 7; j++)
      box(-184, -66 + 37 * j, j % 3 === 1 ? 224 : 355, 13);
  }
  tx(
    label,
    ghost ? -86 : -190,
    ghost ? 56 : -138,
    ghost ? 77 : 100,
    ghost ? W : B,
  );
  tx(".kujo", -184, 228, 54, ghost ? W : B);
  c.restore();
}
async function draw(t) {
  const n = Math.floor(t / 4),
    u = t % 4;
  box(0, 0, 1920, 1080);
  if (n === 0) {
    pop("Shipping", 83, 310, 163, u);
    pop("the fix?", 83, 490, 163, u - 0.13);
    pop("Bring the", 83, 718, 122, u - 0.66);
    pop("test.", 83, 864, 122, u - 0.83);
    paper(
      1240 + 140 * (1 - e(u * 1.8)),
      505 - 1000 * (1 - e(u * 1.8)),
      0.12 + u * 0.02,
      "FIX",
    );
    paper(
      1590,
      685 + 850 * (1 - e((u - 0.93) * 1.5)),
      -0.08 - 0.018 * u,
      "TEST",
      true,
    );
  } else if (n === 1) {
    box(0, 0, 1920, 1080, W);
    pop("Free shipping", 94, 205, 122, u, B);
    pop("at $50", 85, 523, 310, u - 0.11, B);
    pop("−  if total > 50 { return 0 }", 110, 746, 87, u - 0.35, "#646464");
    box(0, 805, 1920 * e((u - 0.75) * 2.6), 208);
    pop("+  if total >= 50 { return 0 }", 110, 944, 87, u - 1);
  } else if (n === 2) {
    type("$ git diff --cached --name-only", 105, 161, 79, u * 1.55);
    badge("STAGED", 108, 345, 275, u - 0.39);
    pop(data.before[0], 98, 645, 147, u - 0.62);
    pop("1 file", 105, 873, 106, u - 0.94, "#aaa");
  } else if (n === 3) {
    c.drawImage(hero, 32 - 32 * u, 0, 2090, 1176);
    box(0, 177, 1050, 505, W);
    pop("PatchBrief", 76, 429, 152, u, B);
    pop("Working tree", 89, 588, 101, u - 0.16, B);
    box(0, 745, 1920, 335);
    type('$ kujo run "$PB" --isolated-imports --', 92, 875, 70, u * 1.18);
    type("  summarize --format json", 92, 995, 77, (u - 0.82) * 1.42);
  } else if (n === 4 || n === 6) {
    const both = n === 6;
    if (!both) {
      pop("2 changed files", 85, 221, 158, u);
    } else {
      pop(data.passed.slice(data.passed.indexOf("Passed")), 91, 212, 133, u);
    }
    for (const [i, item] of data.summary.files.entries()) {
      let y = 329 + i * 255;
      pop(item.path, 99, y + 115, 92, u - 0.11 - i * 0.21);
      if (i === 0) badge("STAGED", 1322, y + 25, 315, u - 0.33);
      else if (!both || u < 2.1) pop("UNTRACKED", 1322, y + 105, 70, u - 0.51);
      else badge("STAGED", 1322, y + 25, 315, u - 2.1);
    }
    if (both)
      type("$ git add tests/shipping.kujo", 99, 975, 82, (u - 1.15) * 1.1);
    else pop("Git + PatchBrief", 101, 956, 72, u - 0.78, "#aaa");
  } else if (n === 5) {
    box(0, 0, 1920, 1080, W);
    pop("suggest-tests", 92, 238, 156, u, B);
    pop("PatchBrief recommends", 102, 421, 80, u - 0.19, B);
    type("kujo test", 86, 701, 237, (u - 0.59) * 1.1, B);
    box(0, 810, 1920 * e((u - 1.51) * 2), 270);
    type("$ kujo test", 107, 992, 128, (u - 1.71) * 1.49);
  } else if (n === 7) {
    c.drawImage(
      await loadImage("frames/" + Math.min(23, Math.floor(u * 7)) + ".png"),
      554,
      0,
      1920,
      1080,
    );
    box(0, 0, 1110, 1080);
    pop("handoff", 77, 249, 187, u);
    pop("Reviewer checklist", 86, 402, 83, u - 0.18);
    data.handoff.reviewer_checklist.forEach((v, i) =>
      pop("[ ] " + v, 91, 556 + i * 109, 45, u - 0.38 - i * 0.17),
    );
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("PatchBrief", 960, 710, 97 * e((u - 0.28) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/patchbrief/",
      960,
      845,
      53 * e((u - 0.46) * 2.5),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 9; i++) {
    await draw(i * 4 + 2.8);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 864; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
