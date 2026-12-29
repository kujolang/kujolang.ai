import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const { profiles, calls, diff } = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage(
  "../../assets/images/ecosystem/mcp-tool-connectors.webp",
);
const ease = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 4;
function box(x, y, w, h, color = B) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function type(str, x, y, size, color = W, align = "left", max = 1740) {
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.fillStyle = color;
  c.fillText(str, x, y, max);
}
function reveal(str, y, size, t, delay = 0, x = 105, color = W) {
  let k = ease((t - delay) * 2);
  c.save();
  c.globalAlpha = k;
  type(str, x + 260 * (1 - k), y, size, color);
  c.restore();
}
function texture(t) {
  c.save();
  c.globalAlpha = 0.21;
  c.drawImage(
    hero,
    -260 + 80 * Math.sin(t * 0.7),
    -220 + 90 * Math.cos(t),
    2440,
    1450,
  );
  c.restore();
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.22) {
    texture(t);
    c.save();
    c.translate(960, 540);
    c.rotate(-0.16 + 0.08 * Math.cos(2 * t));
    let z = 1 + 0.55 * (1 - ease(t)) + 2 * ease((t - 3.92) * 2);
    c.scale(z, z);
    profiles.Full.forEach((tool, i) => {
      let a = (i * Math.PI) / 19 + t * 0.36 + 0.8 * ease(t / 1.7);
      c.save();
      c.rotate(a);
      let x = 553 + 20 * Math.sin(t * 5 + i * 0.85);
      box(x, -32, 625, 64, i % 3 ? W : "#aaa");
      type(tool.slice(5), x + 18, 10, 30, B, "left", 570);
      c.restore();
    });
    c.restore();
    type("38", 960, 540, 350 * (0.65 + 0.35 * ease(t * 2)), W, "center");
    type("TOOLS", 960, 650, 85, W, "center");
    if (t > 1.52)
      type("All at once?", 960, 752, 54 * ease((t - 1.52) * 4), W, "center");
  } else if (t < 12.55) {
    let idx = t < 8.95 ? 0 : t < 10 ? 1 : t < 11.1 ? 2 : 3;
    let u = t - [4.22, 8.95, 10, 11.1][idx],
      key = Object.keys(profiles)[idx],
      n = profiles[key].length;
    box(0, 0, 1920, 1080, W);
    type("KUJO CMD   /   COMMAND CODE", 95, 119, 38, B);
    type(key, 95, 365, 100, B);
    type(String(n), 80, 770, 433 * (0.78 + 0.22 * ease(u * 3)), B);
    type(idx ? "Restart to switch" : "Default profile", 99, 920, 48, B);
    c.save();
    c.beginPath();
    c.rect(810, 0, 1110, 1080);
    c.clip();
    box(810, 0, 1110, 1080);
    for (let i = 0; i < 38; i++) {
      const active = i < n,
        k = ease((u - 0.009 * i) * 2.5);
      let x = 883 + (i % 6) * 161,
        y = 60 + Math.floor(i / 6) * 138;
      if (!idx) {
        let m = ease(t - 4.45);
        if (i >= 5) c.globalAlpha = Math.max(0, 1 - 2 * m);
        x += (890 - x) * m;
        y += (167 + i * 157 - y) * m;
        box(x + 600 * (1 - k), y, 135 + 793 * m, 116, W);
        if (i < 5 && m > 0.65)
          type(profiles.Essentials[i], x + 32, y + 76, 50, B);
        else
          type(
            String(i + 1).padStart(2, "0"),
            x + 36 + 600 * (1 - k),
            y + 79,
            52,
            B,
          );
        c.globalAlpha = 1;
      } else {
        box(x, y, 135, 116, "#292929");
        if (active) box(x, y + 116 * (1 - k), 135, 116 * k, W);
        type(
          String(i + 1).padStart(2, "0"),
          x + 36,
          y + 79,
          52,
          active ? B : "#888",
        );
      }
    }
    c.restore();
  } else if (t < 16.65) {
    let u = t - 12.55;
    texture(t);
    reveal("AGENT REQUEST   /   ESSENTIALS", 145, 42, u);
    reveal("Review this change.", 347, 116, u, 0.1);
    reveal("Can we ship?", 492, 116, u, 0.43);
    let x = 2000 - 1900 * ease((u - 0.85) * 2);
    box(x, 601, 1720, 329, W);
    type("cart.js", x + 48, 677, 42, B);
    diff.forEach((line, i) =>
      type(
        line.slice(0, Math.ceil(46 * ease((u - 1.21 - 0.55 * i) * 0.95))),
        x + 48,
        779 + 91 * i,
        58,
        B,
      ),
    );
  } else if (t < 24.45) {
    let u = t - 16.65,
      r = t >= 20.65,
      v = t - 20.65;
    reveal(
      r ? "MCP   /   kujo_ability_receipts" : "MCP   /   tools/call",
      147,
      48,
      r ? v : u,
    );
    calls.slice(0, 2).forEach(({ name, receipt, evidence }, i) => {
      let k = ease((u - i * 1.56) * 2),
        y = 236 + i * 363,
        x = 101 + (i ? -1 : 1) * 1940 * (1 - k);
      box(x, y, 1718, 312, W);
      type(name, x + 58, y + 99, 61, B);
      let str = r
        ? receipt
        : i
          ? evidence.message
          : evidence.path + "   /   " + evidence.language;
      type(
        str.slice(
          0,
          Math.ceil(
            str.length *
              ease(((r ? v : u) - (r ? 0.22 * i : 0.3 + 1.56 * i)) * 1.2),
          ),
        ),
        x + 55,
        y + 230,
        r ? 56 : 78,
        B,
      );
    });
  } else if (t < 28.48) {
    const u = t - 24.45;
    box(0, 0, 1920, 1080, W);
    const gate = await loadImage(
      "frames/" + Math.min(24, Math.floor(u * 14)) + ".png",
    );
    c.drawImage(gate, 110, 202, 1700, 688);
    reveal(calls[2].name, 163, 81, u, 0, 105, B);
    reveal('output_dir = ".kujo/scout"', 273, 53, u, 0.38, 105, B);
    box(0, 754, 1920, 326);
    reveal("Approval required", 894, 105, u, 1.14);
    reveal(calls[2].code, 995, 45, u, 1.53);
  } else {
    let u = t - 28.48,
      k = ease(2 * u);
    box(0, 0, 1920, 1080, W);
    logo(c, 812 - 325 * k, 275, 300);
    c.save();
    c.globalAlpha = k;
    type("Kujo", 858, 510, 213, B);
    c.restore();
    type("Kujo CMD", 960, 726, 74 * ease((u - 0.28) * 3), B, "center");
    type(
      "kujolang.ai/ecosystem/kujo-cmd/",
      960,
      848,
      51 * ease((u - 0.43) * 3),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [2, 6, 10.6, 15, 19, 22, 26.7, 29, 31.5].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
