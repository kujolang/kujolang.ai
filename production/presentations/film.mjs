import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d");
const B = "#090909",
  W = "#fff",
  clamp = (x) => Math.min(1, Math.max(0, x));
const e = (x) => 1 - (1 - clamp(x)) ** 4,
  s = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
  mix = (a, b, x) => a + (b - a) * x;
const load = (n, f) =>
  Promise.all(Array.from({ length: n }, (_, i) => loadImage(f(i))));
const v = await load(12, (i) => "captures/v" + i + ".jpg"),
  gallery = await load(21, (i) => "captures/s" + i + ".jpg");
const folder = await load(45, (i) => "frames/" + i + ".png");
const hero = await loadImage(
  "../../assets/images/ecosystem/presentations-browser-native-decks.webp",
);
function rect(x, y, w, h, f) {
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
function plate(str, x, y, size = 46, inverse = false) {
  c.font = size + 'px "Departure Mono"';
  let w = c.measureText(str).width + 66;
  rect(x - w / 2, y - size * 0.5 - 21, w, size + 42, inverse ? W : B);
  text(str, x, y, size, inverse ? B : W, "center");
}
function card(img, x, y, w, r = 0, depth = true) {
  const h = (w * 9) / 16;
  if (Math.abs(x) > 2020 + w || Math.abs(y) > 1560 + h) return;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  if (depth) rect(-w / 2 + 13, -h / 2 + 16, w, h, "rgba(0,0,0,.16)");
  rect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, B);
  c.drawImage(img, -w / 2, -h / 2, w, h);
  c.restore();
}
function draw(t) {
  rect(0, 0, 1920, 1080, W);
  if (t < 4.4) {
    // The camera catches the fourth page as the film strip brakes.
    const p = s((t - 0.08) / 1.74),
      z = s((t - 1.8) / 0.85),
      q = s((t - 4) / 0.4);
    const w = 600 + 796 * z - 550 * q;
    c.save();
    c.translate(960, 620 - 65 * z);
    c.rotate(-0.15 * (1 - z));
    for (let i = 0; i < 9; i++)
      card(
        v[i],
        (i - 3 * p) * (w + 36),
        65 * Math.sin(i * 2 + t * 3) * (1 - z),
        w,
      );
    c.restore();
    if (t < 2.26)
      text(
        "Send one link.",
        960,
        140 - 400 * s((t - 1.75) / 0.5),
        124,
        B,
        "center",
      );
    if (t > 1.93)
      plate(
        "presentations.kujolang.ai/investor/4/",
        960,
        -70 + 164 * e((t - 1.93) / 0.55),
        50,
      );
    if (t > 2.45) plate("SLIDE 04", 960, 1170 - 202 * e((t - 2.45) / 0.38), 40);
  } else if (t < 8) {
    const u = t - 4.4,
      p = e(u / 0.68),
      q = s((u - 3) / 0.6);
    for (let j = 0; j < 5; j++) {
      const a = e((u - j * 0.07) / 0.92),
        angle = (j - 2) * 0.135 * a;
      card(
        v[[2, 5, 1, 4, 3][j]],
        960 + 460 * p + (j - 2) * 58 * a + q * 1020,
        550 + (j - 2) * 91 * a + 35 * Math.sin(2 * u + 0.3 * j),
        846 - 148 * a,
        angle + 0.03 * Math.sin(u * 3 + j),
      );
    }
    c.save();
    c.translate(-1050 * (1 - p) - 850 * q, 0);
    logo(c, 86, 103, 129);
    text("Kujo", 255, 169, 109);
    text("Presentations", 72, 433, 105, B, "left", 820);
    text("A website", 81, 653, 93);
    text("for every deck.", 81, 761, 89, B, "left", 827);
    c.restore();
  } else if (t < 11.8) {
    const u = t - 8;
    c.drawImage(folder[Math.min(44, Math.floor(u * 12))], 175, -26, 1570, 883);
    plate("CREATE_A_DECK.md", 960, 112, 53);
    for (const [i, a] of ["Investor", "Live talk", "Sales"].entries()) {
      const p = e((u - 0.25 - i * 0.18) / 0.55),
        x = 960 + (i - 1) * 502;
      text(a, x, 1160 - p * 348, 63, B, "center");
    }
    if (u > 2.1)
      plate(
        "Agent brief   /   Investor",
        960,
        1150 - 190 * e((u - 2.1) / 0.5),
        44,
      );
  } else if (t < 16.1) {
    const u = t - 11.8;
    rect(0, 0, 1920, 1080, B);
    const rows = [
      "decks/kujo-demo-investor/deck.json",
      '"title": "Vela Investor Briefing"',
      '"layout": "statement"',
      "> npm run deck -- check --deck decks/kujo-demo-investor --ready",
      "Valid deck: kujo-demo-investor",
      "> npm run deck -- build --deck decks/kujo-demo-investor",
      "Presentation built: output/kujo-demo-investor/index.html",
    ];
    for (const [i, x] of rows.entries()) {
      const r = e((u - [0, 0.22, 0.4, 1.02, 1.72, 2.28, 2.95][i]) / 0.6);
      let y = 137 + i * 120 + 85 * (1 - r);
      if (i === 4 || i === 6) {
        rect(76, y - 49, 1748 * r, 98, W);
      }
      text(
        x.slice(0, Math.ceil(r * x.length)),
        106,
        y,
        47,
        i === 4 || i === 6 ? B : W,
        "left",
        1670,
      );
    }
    const m = s((u - 3.8) / 0.5);
    if (m) card(v[3], 960, 1580 - 1000 * m, 1430, 0.21 * (1 - m));
  } else if (t < 20.65) {
    const u = t - 16.1;
    const step = s((u - 1.24) / 0.62) + s((u - 2.9) / 0.62);
    for (const [j, img] of [v[3], v[9], v[10]].entries()) {
      const dx = j - step,
        x = 960 + dx * 1610;
      card(img, x, 591, 1430 + u * 12, 0.085 * dx);
      plate(["Present", "Read", "Print"][j], x, 89, 53);
    }
  } else if (t < 24.65) {
    const u = t - 20.65,
      z = e(u / 1.35),
      width = 1150 - 715 * z + 34 * u;
    rect(0, 0, 1920, 1080, B);
    c.save();
    c.translate(960, 540);
    c.rotate(-0.17 + 0.048 * u);
    for (let j = 0; j < 5; j++)
      for (let k = -1; k < 7; k++) {
        let x =
          (k - 2.5 + (j % 2 ? -1 : 1) * (((u * 0.53) % 1) - 0.5)) *
          (width + 18);
        let index =
          (((k + 7 + (j % 2 ? 1 : -1) * Math.floor(u * 0.53)) % 7) + j * 7) %
          21;
        card(
          gallery[index],
          x,
          (j - 2) * (width * 0.5625 + 18),
          width,
          0,
          false,
        );
      }
    c.restore();
    const p = e((u - 0.55) / 0.52);
    c.save();
    c.translate(960, 540);
    c.scale(p, p);
    rect(-410, -203, 820, 406, B);
    text("102", 0, -43, 252, W, "center");
    text("showcase decks", 0, 129, 56, W, "center");
    c.restore();
  } else if (t < 27.75) {
    const u = t - 24.65;
    const w = 1980 + 120 * u;
    c.drawImage(
      hero,
      1920 - w,
      540 - (w * hero.height) / hero.width / 2,
      w,
      (w * hero.height) / hero.width,
    );
    const g = c.createLinearGradient(1080, 0, 1520, 0);
    g.addColorStop(0, W);
    g.addColorStop(1, "rgba(255,255,255,0)");
    rect(0, 0, 1520, 1080, g);
    for (const [j, x] of ["Take the source.", "Make it yours."].entries())
      text(
        x,
        76 - 1150 * (1 - e((u - j * 1.04) / 0.62)),
        421 + j * 158,
        108,
        B,
        "left",
        1080,
      );
  } else {
    const u = t - 27.75,
      p = e(u / 0.52);
    c.save();
    c.translate(625, 370);
    c.rotate((p - 1) * 1.57);
    logo(c, -125, -125, 250);
    c.restore();
    text("Kujo", 814 + 1200 * (1 - p), 370, 247);
    text(
      "Presentations",
      960,
      670 + 650 * (1 - e((u - 0.12) / 0.5)),
      76,
      B,
      "center",
    );
    text(
      "presentations.kujolang.ai",
      960,
      819 + 600 * (1 - e((u - 0.23) / 0.43)),
      54,
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    0.8, 3.6, 6, 10.9, 15.48, 16.95, 18.64, 20.2, 23.3, 26.55, 29,
  ].entries()) {
    draw(t);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 720; i++) {
    draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
