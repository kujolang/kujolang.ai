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
const { tools, resources, prompts, name, scripts } = data;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
function sheet(x, y, w, h, r, fn) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  box(0, 0, w, h, W);
  box(0, -70, w * 0.45, 72, W);
  fn();
  c.restore();
}
function row(s, y, size, u, col = W) {
  pop(s, 105, y, size, u, col);
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  box(0, 0, 1920, 1080);
  if (i === 0) {
    c.drawImage(hero, 0, -u * 30, 1920, 1200);
    box(0, 0, 1920, 1080, "#000c");
    badge("KUJO  /  MCP MAKE", 98, 98, u + 0.12);
    row("Give agents the", 447, 154, u + 0.05);
    row("right commands", 643, 154, u - 0.1);
    row("for your repo.", 839, 154, u - 0.24);
  } else if (i === 1) {
    for (let j = 2; j >= 0; j--) {
      const z = 1 - e((u - 0.1 * (2 - j)) * 1.8);
      sheet(
        230 + j * 53 + 1800 * z,
        238 - j * 38,
        1390,
        680,
        (j - 1) * 0.038 + z * 0.25,
        () => {
          if (j) {
            box(0, 0, 1390, 680, j === 2 ? "#666" : "#aaa");
            return;
          }
          tx("shop / package.json", 39, -9, 44, B);
          JSON.stringify(data.pkg, null, 2)
            .split("\n")
            .forEach((s, k) => tx(s, 71, 77 + 69 * k, 55, B));
        },
      );
    }
  } else if (i === 2) {
    badge("TERMINAL  /  shop", 100, 102, u);
    type("$ " + data.command, 96, 421, 78, u * 0.88);
    row(data.output.split("\n")[0], 667, 77, u - 1.18);
    row("Validation failed checks: 0", 818, 77, u - 1.57);
  } else if (i === 3) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.min(71, Math.floor(u * 21)) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    for (let j = 0; j < 3; j++) {
      const x = 960 + (j - 1) * 565;
      mid(
        String([tools.length, resources, prompts][j]),
        x,
        171,
        130 * e((u - j * 0.55) * 2.4),
        B,
      );
      mid(
        ["Tools", "Resources", "Prompts"][j],
        x,
        944,
        71 * e((u - j * 0.55) * 2.4),
        B,
      );
    }
  } else if (i === 4) {
    badge("LOCAL SERVER  /  shop", 94, 81, u);
    type(
      "$ kujo run .mcp/generated-server/src/server.kujo \\",
      96,
      314,
      54,
      u * 1.4,
    );
    type("  --interpreter", 96, 399, 54, (u - 0.67) * 2.7);
    row("tools/list", 631, 122, u - 0.99);
    for (let j = 0; j < 3; j++)
      row(tools[5 + j], 762 + j * 88, 65, u - 1.24 - j * 0.13);
  } else if (i === 5) {
    box(0, 0, 1920, 1080, W);
    badge("SCRIPTED AGENT  /  tools/call", 92, 103, u, B);
    row("Which scripts?", 432, 154, u - 0.14, B);
    type('"name":', 98, 638, 79, (u - 0.45) * 2, B);
    badge(name, 101, 718, u - 0.82, B);
  } else if (i === 6) {
    const script = scripts.find((s) => s.name === "test");
    sheet(
      105 + 1900 * p,
      252,
      1705,
      639,
      0.008 * Math.sin(2 * u) + p * 0.1,
      () => {
        tx("MCP RESPONSE", 45, -8, 49, B);
        tx(script.source, 70, 145, 88, B);
        tx('"name": "test"', 70, 325, 77, B);
        tx('"command": "' + script.command + '"', 70, 499, 86, B);
      },
    );
  } else if (i === 7) {
    badge("LOCAL RUN  /  SCRIPTED AGENT", 98, 97, u);
    type("$ " + data.pkg.scripts.test, 101, 436, 136, u * 1.44);
    row("2 passed", 785, 207, u - 0.77);
    row("0 failed", 943, 75, u - 1.23);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("kujo mcp make", 960, 710, 92 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai/ecosystem/mcp/", 960, 845, 55 * e((u - 0.46) * 2.5), B);
  }
  if (i < 8) {
    for (let j = 0; j < 3; j++) {
      const v = e((u - 3.56 - 0.064 * j) * 3.4),
        y = 1210 - 1340 * v,
        x = 640 * j,
        col = [2, 4, 7].includes(i) ? W : B;
      box(x, y, 641, 1280, col);
      box(x, y - 68, 305, 70, col);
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
