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
const { before, after } = data;
const hero = await loadImage("hero.webp");
function type(s, x, y, size, t, color = W) {
  tx(s.slice(0, Math.floor(s.length * clamp(t))), x, y, size, color);
}
function badge(s, x, y, u, col = W) {
  c.font = '54px "Departure Mono"';
  let w = c.measureText(s).width + 60;
  clip(x, y, w * e(u * 3), 107, () => {
    box(x, y, w, 107, col);
    tx(s, x + 30, y + 72, 54, col === W ? B : W);
  });
}
const task = before.gaps[0],
  lines = after.code.split("\n");
function label(x, y, w, h, a, fn) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  box(11, 14, w, h, "#555");
  box(0, 0, w, h, W);
  for (let k = 22; k < w; k += 32) {
    for (let j of [0, h]) {
      c.fillStyle = B;
      c.beginPath();
      c.arc(k, j, 6, 0, 7);
      c.fill();
    }
  }
  fn();
  c.restore();
}
function barcode(x, y, w, h, u) {
  for (let i = 0; i < w; i += 11)
    box(x + i, y, 2 + ((i * 13) % 7), h * e(u * 3 - i / w), B);
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 1.7),
    fly = e((u - 3.62) * 2.6);
  box(0, 0, 1920, 1080);
  c.save();
  c.translate(0, i === 8 ? 0 : -1120 * fly);
  if (i === 0) {
    c.drawImage(hero, 0, -30 * u, 1920, 1220);
    box(0, 0, 1920, 1080, "#000b");
    pop("Catch missing", 90, 330, 122, u + 0.12);
    pop("docs before", 90, 518, 144, u - 0.1);
    pop("you ship.", 90, 706, 144, u - 0.3);
    badge("KUJO  /  DOCGEN", 95, 838, u - 0.58);
    label(
      1285 + 810 * p,
      195 + 25 * Math.sin(2 * u),
      565,
      660,
      0.13 - 0.08 * e(u),
      () => {
        tx("DELIVERY", 48, 104, 71, B);
        tx("?", 160, 462, 390, B);
        barcode(50, 514, 465, 96, u);
      },
    );
  } else if (i === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(59, Math.floor(u * 15)) + ".png"),
      550,
      60,
      1670,
      940,
    );
    pop("Kujo", 95, 325, 159, u, B);
    pop("DocGen", 95, 510, 159, u - 0.12, B);
    badge("DOC GAP  →  AGENT TASK", 100, 690, u - 0.38, B);
  } else if (i === 8) {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    tx("DocGen", 960, 710, 95 * e((u - 0.28) * 2.4), B, "center");
    tx("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B, "center");
  } else {
    for (let j = 0; j < 17; j++)
      tx(
        "KUJO   /   DOCGEN   /   ".repeat(6),
        -500 + (((j % 2 ? 1 : -1) * t * 80) % 460),
        72 * j,
        44,
        "#202020",
      );
    const title = [
      "",
      "",
      "How many days?",
      "Stop the build.",
      "One task for the agent.",
      "Add the rule.",
      "Show the call.",
      "Ready to ship.",
    ][i];
    pop(title, 110, 195, 105, u + 0.04);
    label(
      109,
      294 + 880 * p,
      1702,
      660,
      p * 0.09 + 0.006 * Math.sin(t * 2),
      () => {
        const head = [
          "",
          "",
          "shipping.js",
          "TERMINAL",
          "docgen-ai-tasks.md",
          "SCRIPTED AGENT  /  shipping.js",
          "SCRIPTED AGENT  /  shipping.js",
          "docgen.md",
        ][i];
        tx(head, 60, 92, 47, B);
        barcode(1330, 47, 310, 60, u);
        if (i === 2) {
          before.code
            .trim()
            .split("\n")
            .forEach((l, k) =>
              pop(l, 60, 238 + k * 91, 63, u - 0.28 - k * 0.17, B),
            );
          badge('shippingDays("local")  →  ?', 60, 493, u - 1.46, B);
        }
        if (i === 3) {
          const words = data.command.split(" ");
          type(
            "$ " + words.slice(0, 3).join(" ") + " \\",
            60,
            207,
            52,
            (u - 0.27) * 2,
            B,
          );
          type(
            "  " + words.slice(3, 5).join(" ") + " \\",
            60,
            281,
            52,
            (u - 0.68) * 2,
            B,
          );
          type("  " + words.slice(5).join(" "), 60, 355, 52, (u - 1) * 2, B);
          badge("EXIT " + before.exit, 60, 464, u - 1.53, B);
          pop("1 undocumented public symbol", 352, 540, 55, u - 1.68, B);
        }
        if (i === 4) {
          const rows = before.tasks
            .split("\n")
            .filter((s) => /^## |^- File|^- Signature/.test(s));
          rows.forEach((s, k) =>
            pop(s, 60, 202 + k * 75, 54, u - 0.23 - k * 0.13, B),
          );
          task.bounded_source_context
            .slice(0, 3)
            .forEach((s, k) =>
              pop(s, 60, 450 + k * 66, 49, u - 0.81 - k * 0.12, B),
            );
        }
        if (i === 5) {
          pop(lines[1], 35, 202, 58, u - 0.22, B);
          for (const [k, n, name] of [
            [0, 2, "LOCAL"],
            [1, 5, "OTHER"],
          ]) {
            let s = e((u - 0.83 - k * 0.98) * 2);
            tx(String(n), 125 + k * 805, 546, 310 * s, B);
            if (s > 0.01)
              badge(name, 386 + k * 805, 370, u - 0.92 - k * 0.98, B);
          }
        }
        if (i === 6) {
          lines.slice(0, 6).forEach((s, k) => {
            if (k === 3) {
              box(40, 368, 1620 * e((u - 0.6) * 2), 78, B);
              type(s, 60, 426, 57, (u - 0.76) * 0.88);
            } else pop(s, 60, 210 + k * 72, 57, u - 0.17 - k * 0.06, B);
          });
        }
        if (i === 7) {
          const rows = after.markdown
            .split("\n")
            .filter((s) => /^(### |Returns|shippingDays)/.test(s));
          rows.forEach((s, k) =>
            pop(s, 60, 222 + k * 91, 63, u - 0.27 - k * 0.16, B),
          );
          badge("EXIT " + after.exit, 60, 486, u - 0.95, B);
          badge("GAPS " + after.gaps.length, 355, 486, u - 1.1, B);
          pop("HTML  /  MD  /  JSON", 878, 560, 55, u - 1.42, B);
        }
      },
    );
  }
  c.restore();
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
