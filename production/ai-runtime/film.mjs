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
const { calls, results: r, version } = JSON.parse(readFileSync("proof.json"));
const hero = await loadImage("hero.webp");
function pill(s, x, y, u, w = 440, col = W, ink = B) {
  clip(x, y, w * e(u * 2.8), 94, () => {
    box(x, y, w, 94, col);
    tx(s, x + 26, y + 65, 49, ink);
  });
}
function pulse(t, x, y, h, w) {
  for (let i = 0; i < 65; i++) {
    let v =
      (0.5 + 0.5 * Math.sin(i * 1.4 + t * 4)) *
      (0.3 + 0.7 * Math.sin(i * 0.072 - t * 2) ** 2);
    let a = h * (0.035 + v) * Math.sin((i / 65) * Math.PI);
    box(x + (i * w) / 65, y - a / 2, w / 110, a, W);
  }
}
function type(str, x, y, size, u, col = W) {
  tx(str.slice(0, Math.floor(str.length * clamp(u))), x, y, size, col);
}
async function draw(t) {
  let n = Math.floor(t / 4),
    u = t % 4;
  box(0, 0, 1920, 1080);
  if (n === 0) {
    pulse(t, 84, 535, 380, 1750);
    pop("2 AI test runs", 106, 292, 191, u);
    pop("0 model calls", 106, 895, 198, u - 1.32);
    pill("STRICT REPLAY", 104, 939, u - 1.7, 452);
  } else if (n === 1) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(hero, 210 - u * 46, 0, 1920, 1080);
    box(0, 0, 940, 1080, W);
    pop("Kujo", 85, 273, 204, u, B);
    pop("10 built-in", 85, 434, 112, u - 0.14, B);
    pop("AI functions", 85, 574, 107, u - 0.26, B);
    clip(92, 647, 813, 312, () =>
      calls.forEach((v, i) =>
        tx(v, 98, 715 + i * 78 - 490 * clamp((u - 0.49) / 3.4), 62, B),
      ),
    );
  } else if (n === 2) {
    pop('ai_message("user", [', 93, 205, 121, u);
    pop("ai_text", 210, 467, 116, u - 0.17);
    pop("ai_image_url", 210, 666, 105, u - 0.37);
    pop("])", 98, 873, 129, u - 0.54);
    box(1110, 296, 707, 449, W);
    clip(1110, 296, 707 * e((u - 0.51) * 1.6), 449, () => {
      c.drawImage(hero, 735 - u * 26, 266, 1100, 545);
      box(1110, 296, 707, 93, W);
      tx("Review this release.", 1136, 357, 50, B);
    });
    pill(r.blocks + " content blocks", 1110, 812, u - 1.42, 707);
  } else if (n === 3) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.floor(u * 7) + ".png"),
      0,
      0,
      1920,
      1080,
    );
    pop("ai_count_tokens", 96, 244, 98, u, B);
    tx(String(Math.round(+r.estimate * e((u - 0.19) * 0.67))), 79, 743, 513, B);
    pop("estimated tokens", 112, 918, 83, u - 0.62, B);
  } else if (n === 4) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage(
        "frames/" + Math.min(83, Math.floor(28 + u * 15)) + ".png",
      ),
      0,
      0,
      1920,
      1080,
    );
    pop("ai_fit_context", 99, 234, 110, u, B);
    pop("Budget   32", 108, 420, 90, u - 0.18, B);
    pop("Estimate " + r.fitted, 108, 550, 90, u - 0.45, B);
    pill("SYSTEM   " + r.system, 109, 697, u - 0.86, 937, B, W);
    pill("USER     " + r.latest, 109, 817, u - 1.06, 937, B, W);
  } else if (n === 5) {
    pill("FIXTURE REPLAY", 98, 90, u, 480);
    pop("ai_chat", 91, 425, 218, u - 0.09);
    type('"' + r.reply + '"', 112, 574, 94, (u - 0.42) * 1.3);
    box(0, 695, 1920 * e((u - 1.39) * 2), 385, W);
    pop("json_schema_validate", 104, 865, 106, u - 1.56, B);
    pop("valid = " + r.valid, 106, 989, 71, u - 1.82, B);
  } else if (n === 6) {
    pop("ai_stream_chat", 102, 210, 137, u);
    r.deltas.forEach((v, i) =>
      pill(v, 112 + i * 536, 311, u - 0.28 - i * 0.45, 495),
    );
    pulse(u, 1220, 355, 248, 590);
    box(0, 536, 1920, 544 * e((u - 1.19) * 2.4), W);
    pop("ai_embedding", 97, 741, 124, u - 1.42, B);
    pop(r.vector, 99, 948, 141, u - 1.72, B);
  } else if (n === 7) {
    pop("ai_tool_loop", 100, 239, 163, u);
    pill("FIXTURE   /   " + r.steps + " STEPS", 104, 322, u - 0.16, 720);
    pop("tool_results", 99, 597, 91, u - 0.39);
    type('{"tests": "12 passed"}', 103, 747, 96, (u - 0.57) * 1.65);
    pop("→  " + r.loop, 102, 969, 119, u - 1.5);
  } else if (n === 8) {
    box(0, 0, 1920, 1080, W);
    pop("ai_request_hash", 94, 228, 130, u, B);
    type(r.hash.slice(0, 32), 98, 389, 78, u * 1.65, B);
    type(r.hash.slice(32), 98, 487, 78, (u - 0.27) * 1.65, B);
    for (let i = 0; i < 2; i++) {
      const y = 610 + i * 175;
      box(0, y, 1920 * e((u - 0.6 - i * 0.35) * 1.7), 148);
      pop(
        "RUN 0" + (i + 1) + "    STRICT REPLAY",
        101,
        y + 103,
        75,
        u - 0.78 - i * 0.35,
      );
      pop("MATCH", 1484, y + 103, 79, u - 1.71 - i * 0.1);
    }
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("AI runtime", 960, 712, 88 * e((u - 0.28) * 2.4), B, "center");
    tx("kujolang.ai", 960, 845, 61 * e((u - 0.46) * 2.5), B, "center");
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 10; i++) {
    await draw(4 * i + 2.9);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 960; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
