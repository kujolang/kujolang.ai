import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d"),
  B = "#090909",
  W = "#fff";
const proof = JSON.parse(readFileSync("proof.json"));
const clamp = (x) => Math.min(1, Math.max(0, x)),
  e = (x) => 1 - (1 - clamp(x)) ** 4,
  s = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const hero = await loadImage(
  "../../assets/images/ecosystem/publishing-house-factory.webp",
);
function box(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, color = B, align = "left", width = 1770) {
  c.fillStyle = color;
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(str, x, y, width);
}
function tag(str, x, y, size = 43, inv = false) {
  c.font = size + 'px "Departure Mono"';
  let w = c.measureText(str).width + 58;
  box(x - w / 2, y - size * 0.5 - 20, w, size + 40, inv ? W : B);
  text(str, x, y, size, inv ? B : W, "center");
}
async function clip(i, u, x, y, w, r = 0) {
  const pic = await loadImage(
    "frames/c" + i + "-" + Math.floor(59 * clamp(u)) + ".jpg",
  );
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.drawImage(pic, -w / 2, -w * 0.28125, w, w * 0.5625);
  c.restore();
}
const titles = [
  "Article",
  "Newsletter",
  "Post 01",
  "Post 02",
  "Post 03",
  "Landing page",
];
function sheet(i, x, y, k, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(k, k);
  box(-235, -148, 487, 313, B);
  box(-231, -144, 479, 305, W);
  text(titles[i], -206, -86, 45);
  for (let j = 0; j < 4; j++)
    box(-201, -24 + j * 27, [368, 389, 287, 342][j], 8, B);
  box(83, 63, 132, 70, B);
  text("6", 150, 100, 66, W, "center");
  c.restore();
}
const original = proof.quote.split("|")[2].trim(),
  wrong = proof.changed.split("|")[2].trim();
function digits(y, p) {
  const step = 109;
  for (let j = 0; j < original.length; j++) {
    const x = 975 + (j - 4.5) * step;
    if (original[j] === wrong[j]) text(original[j], x, y, 163, B, "center");
    else {
      c.save();
      c.beginPath();
      c.rect(x - 57, y - 93, 114, 186);
      c.clip();
      box(x - 57, y - 93, 114, 186, B);
      text(original[j], x, y - p * 195, 163, W, "center");
      text(wrong[j], x, y + (1 - p) * 195, 163, W, "center");
      c.restore();
    }
  }
}
async function draw(t) {
  box(0, 0, 1920, 1080, W);
  if (t < 4.21) {
    const p = s((t - 0.68) / 0.84),
      out = s((t - 3.72) / 0.49);
    if (t < 1.39) {
      text("One wrong digit.", 960, 161 - 380 * p, 104, B, "center");
      const z = 1 + 2 * e(t / 0.66);
      text("6", 960, 592, 160 * z, B, "center");
    }
    for (let j = 0; j < 6; j++) {
      const a = e((t - 0.9 - j * 0.09) / 0.94),
        x = 960 + ((j % 3) - 1) * 562 * a;
      if (a)
        sheet(
          j,
          x + (j % 2 ? 1 : -1) * out * 2100,
          532 + (j < 3 ? -1 : 1) * 180 * a + 16 * Math.sin(t * 4 + j),
          a,
          (1 - a) * 1.8 + 0.027 * Math.sin(t * 3 + j),
        );
    }
    if (t > 1.36)
      tag("Six places to catch it.", 960, 1264 - 292 * e((t - 1.4) / 0.5), 55);
  } else if (t < 8.3) {
    const u = t - 4.21,
      p = e(u / 0.71),
      zoom = s((u - 1.39) / 2.5);
    box(0, 0, 1920, 1080, B);
    await clip(
      1,
      u / 4.1,
      960 + 2120 * (1 - p),
      623 + 105 * zoom,
      1590 + 530 * zoom,
      0.15 * (1 - p),
    );
    box(0, 0, 1920, 170, B);
    text("Publishing House Factory", 960, 96, 86, W, "center");
    tag("RECORDED CAMPAIGN", 960, 965, 35, true);
  } else if (t < 12.44) {
    const u = t - 8.3,
      p = e(u / 0.7);
    const book = await loadImage(
      "frames/" + Math.floor(23 * clamp(u / 3.65)) + ".png",
    );
    c.drawImage(book, 286 + 1200 * (1 - p), 0, 1920, 1080);
    const g = c.createLinearGradient(698, 0, 1080, 0);
    g.addColorStop(0, W);
    g.addColorStop(1, "rgba(255,255,255,0)");
    box(0, 0, 1080, 1080, g);
    tag("AGENT INPUTS", 316, 176, 48);
    for (const [i, label] of ["One brief.", "Two sources."].entries())
      text(
        label,
        70 - 850 * (1 - e((u - i * 0.69) / 0.65)),
        427 + i * 137,
        99,
        B,
        "left",
        728,
      );
    for (const [i, f] of ["videoops-readme.txt", "onboarding.txt"].entries())
      text(f, 82, 1250 - 497 * e((u - 1.55 - i * 0.26) / 0.66) + i * 75, 44);
  } else if (t < 16.46) {
    const u = t - 12.44;
    text("Claims", 78, 155, 97);
    text("Source excerpts", 1843, 155, 76, B, "right");
    for (let i = 0; i < 17; i++) {
      const y = 285 + 38 * i,
        f = e((u - i * 0.076) / 0.74);
      const x = 413 + (i % 5) * 55,
        x2 = 1550 - (i % 3) * 71;
      box(85, y, x - 85, 17, B);
      box(x2, y, (1832 - x2) * f, 17, B);
      c.beginPath();
      c.moveTo(x, y + 8);
      c.lineTo(x + (x2 - x) * f, y + 8);
      c.lineWidth = 2;
      c.strokeStyle = B;
      c.stroke();
      box(x + (x2 - x) * f - 7, y - 1, 18, 18, B);
    }
    const a = e((u - 0.7) / 0.68);
    c.save();
    c.translate(960, 588);
    c.scale(a, a);
    box(-267, -246, 534, 492, B);
    text(
      String(Math.min(17, Math.floor(17 * clamp((u - 0.68) / 1.57)))),
      0,
      -32,
      291,
      W,
      "center",
    );
    text("exact matches", 0, 160, 46, W, "center");
    c.restore();
  } else if (t < 23.78) {
    const u = t - 16.46,
      p = s((u - 1.48) / 0.56) - s((u - 5.17) / 0.5);
    const bad = u > 2.12 && u < 5.16,
      ok = u >= 5.67;
    tag("QUOTE CHECK   /   VIDEOOPS SETUP SAMPLE", 960, 115, 41);
    text("Source", 83, 354, 58);
    text("Quote", 83, 629, 58);
    digits(354, 0);
    digits(629, p);
    if (bad || ok) {
      const a = e((u - (ok ? 5.67 : 2.12)) / 0.4);
      c.save();
      c.translate(960, 874);
      c.rotate((a - 1) * 0.19);
      c.scale(1.5 - a * 0.5, 1.5 - a * 0.5);
      tag(bad ? "REJECTED" : "MATCH", 0, 0, 59);
      c.restore();
      text(
        bad ? proof.rejected : "All 17 excerpts matched.",
        960,
        989,
        43,
        B,
        "center",
      );
    } else text("onboarding.txt", 960, 920, 50, B, "center");
  } else if (t < 28.22) {
    const u = t - 23.78,
      a = s((u - 1.77) / 0.65);
    box(0, 0, 1920, 1080, B);
    if (a < 1)
      await clip(2, 0.28 + 0.23 * u, 960 - 1870 * a, 612, 1660 + 60 * u);
    if (a > 0)
      await clip(
        0,
        0.24 + 0.16 * (u - 1.75),
        960 + 1870 * (1 - a),
        610,
        1660 + 40 * u,
      );
    box(0, 0, 1920, 152, B);
    text(
      a < 0.5 ? "Independent review" : "Six drafts for review",
      85,
      87,
      72,
      W,
    );
    text("RECORDED RUN", 1835, 87, 39, W, "right");
  } else if (t < 30.27) {
    const u = t - 28.22,
      w = 1990 + 133 * u;
    c.drawImage(
      hero,
      1920 - w,
      540 - (w * hero.height) / hero.width / 2,
      w,
      (w * hero.height) / hero.width,
    );
    const g = c.createLinearGradient(916, 0, 1430, 0);
    g.addColorStop(0, W);
    g.addColorStop(1, "rgba(255,255,255,0)");
    box(0, 0, 1430, 1080, g);
    for (const [i, x] of ["Your review.", "Your call."].entries())
      text(
        x,
        74 - 1120 * (1 - e((u - i * 0.27) / 0.5)),
        422 + i * 158,
        123,
        B,
        "left",
        922,
      );
  } else {
    const p = e((t - 30.27) / 0.35);
    c.save();
    c.translate(625, 360);
    c.rotate((p - 1) * 1.57);
    logo(c, -125, -125, 250);
    c.restore();
    text("Kujo", 814 + 1120 * (1 - p), 360, 247);
    text("Publishing House Factory", 960, 670 + 650 * (1 - p), 73, B, "center");
    text(
      "kujolang.ai/ecosystem/publishing-house-factory/",
      960,
      820 + 750 * (1 - p),
      45,
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    0.5, 2.85, 5.46, 7.7, 11.35, 15.3, 17.45, 19.28, 22.92, 25.2, 27.25, 29.75,
    31.45,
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
