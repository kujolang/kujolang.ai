import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const { failure, evidence } = JSON.parse(readFileSync("proof.json"));
const lines = evidence[0].content.trim().split("\n");
const [hero, history, compare, attached] = await Promise.all(
  [
    "../../assets/images/ecosystem/paperclip-workspace-intelligence.webp",
    "history.png",
    "compare.png",
    "attached.png",
  ].map((f) => loadImage(f)),
);
const ease = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 4;
const box = (x, y, w, h, ink = B) => {
  c.fillStyle = ink;
  c.fillRect(x, y, w, h);
};
function txt(str, x, y, size, ink = W, align = "left", max = 1720) {
  c.fillStyle = ink;
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.fillText(str, x, y, max);
}
function pop(str, x, y, size, u, ink = W) {
  c.save();
  c.beginPath();
  c.rect(0, y - size, 1920, size * 1.22);
  c.clip();
  txt(str, x, y + size * 1.3 * (1 - ease(u * 2)), size, ink);
  c.restore();
}
function bg(t) {
  c.globalAlpha = 0.21;
  c.drawImage(hero, -270 + 160 * Math.cos(t * 0.6), -145, 2390, 1370);
  c.globalAlpha = 1;
}
function slip(x, y, w, h) {
  box(x, y, w, h, W);
  for (let i = 0; i < w - 20; i += 28) {
    c.fillStyle = W;
    c.beginPath();
    c.moveTo(x + i, y + h - 1);
    c.lineTo(x + i + 14, y + h + 14);
    c.lineTo(x + i + 28, y + h - 1);
    c.fill();
  }
}
async function draw(t) {
  box(0, 0, 1920, 1080);
  if (t < 4.05) {
    bg(t);
    c.save();
    c.translate(1420 + 120 * (1 - ease(t)), 540);
    c.rotate(0.18 - 0.06 * t);
    box(-341, -1000, 682, 2000, W);
    for (let i = 0; i < 20; i++) {
      let y = ((i * 75 + 7200 - 1050 * t) % 1500) - 770;
      if (i % 7 === 0) {
        box(-315, y, 630, 62);
        txt(lines[0], -287, y + 45, 43);
      } else
        for (let j = 0; j < 10; j++)
          box(-315 + j * 63, y, 21 + 32 * Math.abs(Math.cos(i + j)), 33, B);
    }
    c.restore();
    pop("Show the", 90, 355, 142, t + 0.05);
    pop("failure.", 90, 515, 142, t - 0.16);
    pop("Skip the log", 90, 728, 102, t - 1.46);
    pop("dump.", 90, 852, 102, t - 1.65);
  } else if (t < 8.05) {
    let u = t - 4.05;
    bg(t);
    c.save();
    c.translate(
      960,
      -970 + 1020 * ease(u * 1.6) - 1400 * ease((u - 3.72) * 2.4),
    );
    c.rotate(0.022 * Math.sin(u * 2));
    slip(-728, 0, 1456, 950);
    txt("CART   /   SHIPPING TEST", -620, 126, 58, B);
    txt("Subtotal", -620, 273, 83, B);
    txt("$50", 607, 273, 83, B, "right");
    txt("Expected", -620, 410, 83, B);
    txt("$0", 607, 410, 83, B, "right");
    txt("-----------------------", -620, 512, 84, B);
    txt("Charged", -620, 710, 108, B);
    txt("$5", 607, 729, 211 * ease((u - 1.38) * 2), B, "right");
    if (u > 1.86) {
      box(-620, 790, 1230, 110);
      txt("FAIL    /    EXIT 1", 0, 868, 63, W, "center");
    }
    c.restore();
  } else if (t < 12.35) {
    const u = t - 8.05;
    box(0, 0, 1920, 1080, W);
    let img = await loadImage("frames/" + Math.floor(u * 15) + ".png");
    c.drawImage(img, 0, 0, 1920, 1080);
    pop("Kujo for Paperclip", 100, 165, 103, u, B);
    ["Command", "Exit code", "Log"].forEach((s, i) =>
      txt(
        s,
        [374, 960, 1548][i],
        660,
        52 * ease((u - 0.85 - i * 0.44) * 2),
        W,
        "center",
      ),
    );
    box(0, 858, 1920, 222);
    pop("Agent tool   /   capture-failure", 100, 998, 76, u - 0.34);
  } else if (t < 20.55) {
    let u = t - 12.35,
      v = t - 16.24;
    bg(t);
    pop(
      v < 0 ? "capture-failure" : "Failure Evidence",
      105,
      164,
      95,
      Math.max(0, v < 0 ? u : v),
    );
    let shift = ease(v * 1.65);
    c.save();
    c.translate(0, 440 * (1 - ease(u * 2)) - shift * 242);
    slip(101, 260, 1718, 722 + shift * 200);
    txt("command    " + failure.command, 181, 391, 62, B);
    txt("exitCode   " + failure.exitCode, 181, 492, 62, B);
    box(101, 535, 1718, 12);
    txt("LOG", 181, 639, 49, B);
    lines
      .slice(0, 2)
      .forEach((s, i) =>
        txt(
          s.slice(0, Math.ceil(s.length * ease((u - 1.12 - i * 0.22) * 1.45))),
          181,
          734 + i * 92,
          74,
          B,
        ),
      );
    let bar = ease((v - 0.81) * 1.7);
    txt("Authorization: Bearer [sample token]", 181, 929, 54, B);
    box(165, 863, 1492 * bar, 94);
    if (bar > 0.99) txt(lines[2], 185, 932, 60);
    c.restore();
    if (v >= 0) {
      box(0, 0, 1920, 304);
      pop("Failure Evidence", 105, 195, 101, v);
      pop("Sample log", 1320, 187, 55, v - 0.31);
    }
  } else if (t < 28.65) {
    let u = t - 20.55,
      att = u >= 3.75;
    box(0, 0, 1920, 1080, W);
    let im = att ? attached : u > 1.48 && u < 3.1 ? compare : history;
    let zoom =
      1 +
      0.55 * ease((u - 1.48) * 2) -
      0.55 * ease((u - 2.78) * 3) +
      0.44 * ease((u - 3.75) * 1.45);
    c.save();
    c.beginPath();
    c.rect(65, 272, 1790, 712);
    c.clip();
    let x = 75 - 54 * (zoom - 1),
      y = 300 + 720 * (1 - ease(u * 2));
    if (im === compare) y = 963 - (im.height * 1770 * zoom) / im.width;
    if (att) y = 961 - (im.height * 1770 * zoom) / im.width;
    c.drawImage(im, x, y, 1770 * zoom, (im.height * 1770 * zoom) / im.width);
    if (im !== compare) {
      let bx = x + 1770 * zoom * (att ? 0.52 : u < 2 ? 0.162 : 0.319),
        by = y + 1770 * zoom * 0.279;
      c.lineWidth = 5;
      c.strokeStyle = B;
      c.strokeRect(
        bx,
        by,
        1770 * zoom * (att ? 0.155 : u < 2 ? 0.15 : 0.195),
        1770 * zoom * 0.047,
      );
    }
    c.restore();
    box(0, 0, 1920, 247);
    pop(
      att ? "You choose what to share." : "Compare the records.",
      92,
      160,
      94,
      att ? u - 3.75 : u,
    );
    txt("KUJO FOR PAPERCLIP    /    PLUGIN DEMO", 95, 1042, 36, B);
  } else {
    let u = t - 28.65,
      k = ease(u * 2.5);
    box(0, 0, 1920, 1080, W);
    logo(c, 476, 255 - 600 * (1 - k), 314);
    pop("Kujo", 856, 504, 218, u - 0.09, B);
    txt("for Paperclip", 960, 709, 87 * ease((u - 0.27) * 2), B, "center");
    txt(
      "kujolang.ai/ecosystem/paperclip/",
      960,
      841,
      53 * ease((u - 0.48) * 3),
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [2.6, 6.6, 11, 15, 18, 21.4, 22.8, 26, 30].entries()) {
    await draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
