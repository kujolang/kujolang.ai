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
  s = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
  lerp = (a, b, x) => a + (b - a) * x;
const [floor, hands, article, news, social, page, pack] = await Promise.all(
  [
    "floor",
    "Handoffs",
    "Article",
    "Newsletter",
    "Social",
    "page",
    "Launch",
  ].map((a) => loadImage("captures/" + a + ".png")),
);
const hero = await loadImage(
  "../../assets/images/ecosystem/product-launch-factory.webp",
);
function rect(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, color = B, align = "left", width = 1780) {
  c.fillStyle = color;
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(str, x, y, width);
}
function plate(str, x, y, size = 43, inv = false) {
  c.font = size + 'px "Departure Mono"';
  let w = c.measureText(str).width + 58;
  rect(x - w / 2, y - size * 0.5 - 20, w, size + 40, inv ? W : B);
  text(str, x, y, size, inv ? B : W, "center");
}
function screen(pic, x, y, w, r = 0) {
  let h = (w * pic.height) / pic.width;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  rect(-w / 2 + 15, -h / 2 + 17, w, h, "rgba(0,0,0,.17)");
  rect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, B);
  c.drawImage(pic, -w / 2, -h / 2, w, h);
  c.restore();
}
const labels = [
  "Article",
  "Newsletter",
  "Post 01",
  "Post 02",
  "Post 03",
  "Website",
  "Video",
];
function ticket(i, x, y, r, scale) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(scale, scale);
  rect(-114, -155, 244, 326, B);
  rect(-110, -151, 236, 318, W);
  text("0" + (i + 1), -90, -83, 99);
  text(labels[i], -91, 113, 30, B, "left", 200);
  for (let k = 0; k < 3; k++) rect(-90, 5 + k * 18, k === 2 ? 121 : 193, 6, B);
  c.restore();
}
async function draw(t) {
  rect(0, 0, 1920, 1080, W);
  if (t < 4.45) {
    const p = e(t / 0.54),
      q = s((t - 3.85) / 0.6);
    text(
      t < 1.06 ? "One brief." : "Seven launch assets.",
      960,
      185 - 380 * q,
      122,
      B,
      "center",
      1660,
    );
    for (let i = 0; i < 7; i++) {
      const f = e((t - 0.48 - 0.096 * i) / 0.9);
      ticket(
        i,
        960 + (i - 3) * 249 * f,
        1590 -
          1010 * p +
          40 * Math.sin(i * 0.77 + t * 3) * f +
          q * (i % 2 ? 980 : -980),
        (0.07 * Math.sin(3 * t + i) + 0.14 * (i - 3) * (1 - f)) * f,
        0.91 + 0.044 * Math.cos(i - t * 4),
      );
    }
    if (t < 0.62) plate("BRIEF", 960, 1590 - 1010 * p, 46);
    plate(
      "Your call to publish.",
      960,
      1260 - 358 * e((t - 2.27) / 0.53) + 450 * q,
      56,
    );
  } else if (t < 8.23) {
    let u = t - 4.45,
      p = e(u / 0.63),
      zoom = s((u - 1.28) / 1.35);
    const w = 1280 + zoom * 635;
    screen(floor, 960 + 1970 * (1 - p), 617 - 105 * zoom, w, 0.14 * (1 - p));
    plate("Product Launch Factory", 960, 100 - 220 * (1 - p) - 255 * zoom, 63);
    plate("RECORDED EXAMPLE", 960, 1180 - 207 * e((u - 1.7) / 0.5), 37);
  } else if (t < 11.84) {
    const u = t - 8.23,
      p = e(u / 0.56);
    const frame = await loadImage(
      "frames/" + Math.min(59, Math.floor(u * 16.6)) + ".png",
    );
    c.drawImage(frame, 468 + 1250 * (1 - p), 93, 1450, 856);
    rect(0, 0, 719, 1080, W);
    plate("AGENT INPUTS", 344, 177, 46);
    for (const [j, x] of ["Launch brief", "Product sources"].entries()) {
      const f = e((u - 0.19 - j * 1.08) / 0.65);
      text(x, 74 - 880 * (1 - f), 398 + 153 * j, 68, B, "left", 635);
    }
    text(
      "One evidence packet",
      75,
      1080 - 298 * e((u - 2.16) / 0.55),
      47,
      B,
      "left",
      630,
    );
  } else if (t < 16.48) {
    const u = t - 11.84,
      p = s((u - 1.36) / 0.58) + s((u - 2.66) / 0.56);
    rect(0, 0, 1920, 1080, B);
    text("Publishing House", 86, 110, 73, W);
    for (const [i, img] of [article, news, social].entries()) {
      const dx = i - p,
        x = 960 + dx * 1895;
      const w = 1640,
        h = (w * img.height) / img.width;
      plate(
        ["Article", "Newsletter", "3 social posts"][i],
        x + 531,
        111,
        46,
        true,
      );
      c.save();
      c.beginPath();
      c.rect(0, 227, 1920, 810);
      c.clip();
      screen(
        img,
        x,
        238 + h / 2 - 320 * s((u - i * 1.38) / 1.5) * (i === 1 ? 0 : 1),
        w,
        dx * 0.05,
      );
      c.restore();
    }
  } else if (t < 19.78) {
    const u = t - 16.48,
      p = e(u / 0.6);
    const y = 1350 - 1020 * s(u / 3.26);
    screen(
      page,
      1395 + 1200 * (1 - p),
      y,
      1010,
      -0.085 + 0.056 * Math.sin(u * 1.6),
    );
    plate("WEBOPS", 237, 193, 58);
    text("Landing", 67, 429, 131);
    text("page", 67, 576, 131);
    plate("Checked", 279, 1130 - 315 * e((u - 1.23) / 0.46), 66);
  } else if (t < 23.43) {
    let u = t - 19.78,
      p = e(u / 0.57);
    const vid = await loadImage(
      "frames/v" + Math.min(71, Math.floor(19.65 * u)) + ".jpg",
    );
    rect(0, 0, 1920, 1080, B);
    text("VideoOps", 83, 94, 77, W);
    text("LAUNCH VIDEO   /   EXCERPT", 1838, 94, 36, W, "right");
    const w = 1310 + 211 * p + 46 * Math.sin(2 * u);
    screen(vid, 960, 590 + 1100 * (1 - p), w, 0.18 * (1 - p));
    for (let i = 0; i < 2; i++)
      for (let j = -1; j < 14; j++)
        rect(48 + 1773 * i, 190 + (((j + 1) * 83 + u * 192) % 865), 50, 32, W);
  } else if (t < 27.95) {
    const u = t - 23.43,
      f = e(u / 1.5);
    text("Agent verification", 86, 102, 64);
    plate("RECORDED RUN", 1606, 103, 35);
    const p = s((u - 1.86) / 0.66);
    screen(hands, 960, 470 - 880 * p, 1740);
    text("200 files", 960, 875 - 530 * p, 141, B, "center");
    const n = Math.min(200, Math.floor(200 * f));
    if (u > 1.8) {
      c.save();
      c.translate(0, 930 * (1 - p));
      text(
        "npm run factory -- verify " + proof.demo.run,
        964,
        524,
        49,
        B,
        "center",
      );
      for (const [i, str] of [
        "ok                    true",
        "approvalValid        false",
        "deploymentAuthorized false",
      ].entries()) {
        const a = e((u - 2.29 - i * 0.29) / 0.43);
        rect(365, 601 + 115 * i, 1190 * a, 100, B);
        if (a > 0.92) text(str, 960, 652 + 115 * i, 57, W, "center");
      }
      c.restore();
    } else if (n < 200) {
      rect(0, 752, 1920, 294, W);
      text(n + " files", 960, 875, 141, B, "center");
    }
  } else if (t < 30.14) {
    const u = t - 27.95,
      w = 1950 + 140 * u;
    c.drawImage(
      hero,
      1920 - w,
      540 - (w * hero.height) / hero.width / 2,
      w,
      (w * hero.height) / hero.width,
    );
    const grad = c.createLinearGradient(890, 0, 1460, 0);
    grad.addColorStop(0, W);
    grad.addColorStop(1, "rgba(255,255,255,0)");
    rect(0, 0, 1460, 1080, grad);
    for (const [j, x] of ["Verified.", "Awaiting", "your approval."].entries())
      text(
        x,
        76 - 1150 * (1 - e((u - j * 0.21) / 0.53)),
        315 + 166 * j,
        113,
        B,
        "left",
        998,
      );
  } else {
    const p = e((t - 30.14) / 0.37);
    c.save();
    c.translate(625, 360);
    c.rotate((p - 1) * 1.57);
    logo(c, -125, -125, 250);
    c.restore();
    text("Kujo", 814 + 1120 * (1 - p), 360, 247);
    text("Product Launch Factory", 960, 670 + 650 * (1 - p), 71, B, "center");
    text(
      "kujolang.ai/ecosystem/product-launch-factory/",
      960,
      820 + 750 * (1 - p),
      46,
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    1.9, 3.45, 5.6, 7.7, 11.1, 13, 14.25, 15.85, 18.6, 21.8, 24.8, 27.3, 29.55,
    31.5,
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
