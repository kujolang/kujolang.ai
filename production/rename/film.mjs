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
const { plan, naive } = data;
const middle = (s, y, size, col = W, x = 960) =>
  tx(s, x, y, size, col, "center");
function code(str, t, find) {
  let j = 0;
  str
    .trim()
    .split("\n")
    .forEach((s, k) => {
      let y = 394 + 132 * k;
      pop(String(k + 1), 100, y, 56, t - 0.09 * k, "#999");
      pop(s, 232, y, 74, t - 0.09 * k);
      c.font = '74px "Departure Mono"';
      for (const m of s.matchAll(find)) {
        const x = 232 + c.measureText(s.slice(0, m.index)).width;
        const w = c.measureText(m[0]).width;
        let v = e((t - 0.65 - 0.34 * j++) * 3);
        clip(x - 3, y - 78, (w + 6) * v, 102, () => {
          box(x - 3, y - 78, w + 6, 102, W);
          tx(m[0], x, y, 74, B);
        });
      }
    });
}
function ticks(t) {
  for (let j = -1; j < 100; j++) {
    let h = j % 5 ? 18 : 48;
    box(j * 22 - ((t * 110) % 110), 0, 3, h, W);
  }
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  c.save();
  if (i === 0) {
    c.drawImage(hero, -40 * u, -40, 2120, 1192);
    box(0, 0, 1920, 1080, "#000b");
    badge("KUJO  /  LSP RENAME", 110, 105, u + 0.1);
    pop("Rename the code.", 105, 487, 153, u + 0.06);
    pop("Keep the API.", 105, 713, 153, u - 0.28);
    pop("price  →  unit_price", 115, 930, 71, u - 0.76);
  } else if (i === 1 || i === 6) {
    ticks(t);
    badge(
      i === 1
        ? "cart.kujo  /  FIND: price"
        : "SCRIPTED AGENT  /  updated_source",
      100,
      113,
      u,
    );
    code(
      i === 1 ? before.code : after.code,
      u,
      i === 1 ? /price/g : /unit_price/g,
    );
    pop(i === 1 ? "04 MATCHES" : "03 EDITS APPLIED", 100, 970, 62, u - 1.72);
  } else if (i === 2) {
    box(0, 0, 1920, 1080, W);
    badge("REPLACE ALL", 94, 95, u, B);
    pop("The field changed.", 90, 380, 133, u - 0.1, B);
    for (const [j, obj] of [before, naive].entries()) {
      let y = 620 + j * 232;
      pop(["BEFORE", "AFTER"][j], 95, y, 62, u - 0.4 - j * 0.69, B);
      pop(obj.output.split("\n")[0], 493, y, 111, u - 0.45 - j * 0.69, B);
    }
  } else if (i === 3) {
    ticks(t);
    pop("Target one variable.", 96, 238, 119, u);
    const cmd = data.command.split(" ");
    const rows = [
      "$ " + cmd.slice(0, 3).join(" ") + " \\",
      "  " + cmd.slice(3, 7).join(" ") + " \\",
      "  " + cmd.slice(7).join(" "),
    ];
    rows.forEach((s, k) =>
      type(s, 100, 461 + k * 139, 84, (u - 0.32 - 0.47 * k) * 1.85),
    );
    badge("LINE 1  /  COLUMN 5", 100, 851, u - 1.85);
  } else if (i === 4) {
    box(0, 0, 1920, 1080, W);
    pop("JSON  /  edits", 103, 181, 90, u, B);
    middle("3", 808, 620 * e(u * 2), B, 355);
    for (const [j, r] of plan.edits.entries()) {
      const v = e((u - 0.22 - j * 0.37) * 2),
        x = 725 + 1250 * (1 - v),
        y = 278 + 215 * j;
      box(x, y, 1105, 180, B);
      tx(
        "line " + r.line + "    column " + String(r.column).padStart(2, "0"),
        x + 60,
        y + 116,
        75,
      );
    }
  } else if (i === 5) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(101, Math.floor(u * 26)) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    box(0, 675, 1920, 405, W);
    middle('"price"', 545, 142, B, 870);
    middle("Key unchanged.", 960, 80 * e((u - 0.34) * 2), B);
  } else if (i === 7) {
    ticks(t);
    pop("Same output.", 103, 237, 134, u);
    for (const [j, r] of [before, after].entries()) {
      let x = 93 + j * 890,
        y = 343 + 880 * (1 - e((u - 0.18 - 0.49 * j) * 2));
      box(x, y, 846, 484, W);
      tx(
        ["$ kujo run cart.kujo", "$ kujo run updated.kujo"][j],
        x + 40,
        y + 94,
        49,
        B,
      );
      r.output
        .split("\n")
        .forEach((s, k) => tx(s, x + 40, y + 251 + k * 141, 87, B));
    }
    middle("OUTPUT MATCH", 982, 65 * e((u - 1.52) * 2));
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    middle("lsp-rename", 710, 95 * e((u - 0.28) * 2.4), B);
    middle("kujolang.ai", 845, 57 * e((u - 0.46) * 2.5), B);
  }
  c.restore();
  if (i !== 8) {
    const z = e((u - 3.68) * 3.125);
    for (let k = 0; k < 8; k++) {
      let w = 1920 * clamp(1.5 * z - 0.06 * k);
      box(
        k % 2 ? 1920 - w : 0,
        k * 135,
        w,
        135,
        [1, 3, 4, 7].includes(i) ? W : B,
      );
    }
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
