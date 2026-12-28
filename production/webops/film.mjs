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
  mix = (a, b, x) => a + (b - a) * x;
const [before, after, services, floor, repair] = await Promise.all(
  ["before", "candidate", "candidateResult", "floor", "repair"].map((a) =>
    loadImage("captures/" + a + ".png"),
  ),
);
const hero = await loadImage(
  "../../assets/images/ecosystem/webops-factory.webp",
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
function card(img, x, y, w, r = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  box(-w / 2 + 11, -w * 0.3125 + 15, w, w * 0.625, "rgba(0,0,0,.25)");
  box(-w / 2 - 3, -w * 0.3125 - 3, w + 6, w * 0.625 + 6, B);
  c.drawImage(img, -w / 2, -w * 0.3125, w, w * 0.625);
  c.restore();
}
function pointer(x, y, u) {
  c.save();
  c.translate(x, y);
  if (u >= 0 && u < 0.44) {
    c.globalAlpha = 1 - u / 0.44;
    c.lineWidth = 10;
    c.strokeStyle = W;
    c.beginPath();
    c.arc(0, 0, 16 + 155 * e(u / 0.44), 0, Math.PI * 2);
    c.stroke();
    c.globalAlpha = 1;
  }
  const k = 1 - 0.26 * Math.sin(clamp(u * 5) * Math.PI);
  c.scale(k, k);
  c.lineWidth = 6;
  c.strokeStyle = B;
  c.fillStyle = W;
  c.beginPath();
  c.moveTo(0, 0);
  for (const pt of [
    [9, 91],
    [32, 68],
    [53, 110],
    [72, 101],
    [51, 60],
    [84, 55],
  ])
    c.lineTo(...pt);
  c.closePath();
  c.fill();
  c.stroke();
  c.restore();
}
function click(stage, u) {
  const { bounds: b, href } = proof.clicks[stage],
    p = s(u * 0.92),
    z = 1.34 + 4.23 * p;
  const x = mix(969, 958, p),
    y = mix(585, 526, p);
  const anchorX = mix(720, b.x + b.width / 2, p),
    anchorY = mix(450, b.y + b.height / 2, p);
  const l = x - anchorX * z,
    top = y - anchorY * z;
  c.drawImage(stage === "before" ? before : after, l, top, 1440 * z, 900 * z);
  const a = s(u / 1.22);
  pointer(
    mix(1690, l + (b.x + b.width * 0.85) * z, a),
    mix(260, top + (b.y + 34) * z, a) + 83 * Math.sin(a * Math.PI),
    u - 1.28,
  );
  tag(
    stage === "before" ? "ORIGINAL   /   DEMO SITE" : "REPAIRED COPY",
    960,
    92,
    42,
  );
  if (u > 0.82) tag(href, 960, 1210 - 326 * e((u - 0.82) / 0.52), 50);
}
async function draw(t) {
  box(0, 0, 1920, 1080, W);
  if (t < 2.32) click("before", t * 0.8);
  else if (t < 4.21) {
    const u = t - 2.32,
      p = e(u / 0.65);
    box(0, 0, 1920, 1080, B);
    c.save();
    c.translate(960, 488);
    c.rotate((p - 1) * 0.21);
    const a = 1 + 1.45 * (1 - p) + 0.045 * u;
    c.scale(a, a);
    text(String(proof.clicks.before.status), 0, 0, 515, W, "center");
    c.restore();
    text(
      "services-old.html",
      960,
      1140 - 263 * e((u - 0.22) / 0.54),
      70,
      W,
      "center",
    );
  } else if (t < 8.26) {
    const u = t - 4.21,
      p = e(u / 0.77);
    const img = await loadImage(
      "frames/" + Math.min(101, Math.floor(u * 25)) + ".png",
    );
    c.drawImage(img, 760 + 1190 * (1 - p), 205, 1190, 669);
    tag("KUJO   /   WEBOPS", 322, 130, 42);
    for (const [i, line] of ["Catch the", "broken link."].entries())
      text(
        line,
        76 - 925 * (1 - e((u - 0.2 * i) / 0.62)),
        401 + i * 143,
        117,
        B,
        "left",
        787,
      );
    text(
      "Before they do.",
      82,
      1250 - 441 * e((u - 1.63) / 0.56),
      73,
      B,
      "left",
      775,
    );
  } else if (t < 12.42) {
    const u = t - 8.26,
      z = e(u / 0.72),
      p = s((u - 0.83) / 0.85),
      q = s((u - 3.37) / 0.78);
    text("WebOps Factory", 960, 155, 118, B, "center");
    for (const j of [0, 1]) {
      const x = 960 + (j ? 455 : -455) * p;
      card(
        before,
        x,
        591 + 980 * (1 - z) + (j ? -1 : 1) * q * 960,
        1220 - 421 * p,
        (j ? 0.035 : -0.035) * p + 0.1 * q,
      );
      if (p > 0.7) tag(j ? "Working copy" : "Original", x, 928 + 320 * q, 46);
    }
  } else if (t < 16.46) {
    const u = t - 12.42,
      z = s((u - 0.97) / 1.86);
    box(0, 0, 1920, 1080, B);
    const w = 1645 + 550 * z;
    card(floor, 960 + 135 * z, 741 + 80 * z + 975 * (1 - e(u / 0.62)), w);
    box(0, 0, 1920, 197, B);
    text("5 findings", 80, 98, 86, W);
    text("3 pages", 1840, 98, 86, W, "right");
    tag("RECORDED RUN", 960, 967, 38, true);
  } else if (t < 20.92) {
    const u = t - 16.46;
    const z = s(u / 0.75),
      q = s((u - 1.53) / 0.53);
    box(0, 0, 1920, 1080, B);
    const w = 1570 + 1020 * z;
    card(repair, 960 - z * 350 - q * 2370, 540 - z * 342, w);
    if (u > 1.53) {
      const x = 1820 * (1 - q);
      const labels = ["Page title", "Two descriptions", "Image alt text"];
      for (const [i, v] of labels.entries()) {
        const f = e((u - 1.64 - i * 0.47) / 0.66);
        const y = 282 + i * 215;
        box(x + 100 + 1660 * (1 - f), y - 86, 1720, 173, W);
        text(v, x + 154 + 1660 * (1 - f), y, 81);
        text("+" + [1, 2, 1][i], x + 1735 + 1660 * (1 - f), y, 89, B, "right");
      }
    }
  } else if (t < 22.58) click("candidate", t - 20.92);
  else if (t < 24.53) {
    const u = t - 22.58,
      z = e(u / 0.7);
    const w = 1950 + 450 * z;
    card(services, 960, 1580 - 945 * z, w);
    tag("200   /   services.html", 960, 110, 51);
  } else if (t < 28.33) {
    const u = t - 24.53,
      p = e(u / 1.05);
    const w = 2120 + 76 * u;
    c.drawImage(
      hero,
      1920 - w,
      540 - (w * hero.height) / hero.width / 2,
      w,
      (w * hero.height) / hero.width,
    );
    const g = c.createLinearGradient(960, 0, 1540, 0);
    g.addColorStop(0, W);
    g.addColorStop(1, "rgba(255,255,255,0)");
    box(0, 0, 1540, 1080, g);
    tag("TARGETED FINDINGS", 381, 145, 47);
    text("5", 97, 480, 337);
    text("→", 397, 480, 178);
    c.save();
    c.beginPath();
    c.rect(640, 290, 312, 347);
    c.clip();
    for (let i = 0; i <= 5; i++)
      text(String(5 - i), 668, 480 + 369 * (i - p * 5), 337);
    c.restore();
    text(
      "Original unchanged.",
      82,
      1220 - 444 * e((u - 1.21) / 0.64),
      68,
      B,
      "left",
      945,
    );
  } else if (t < 30.12) {
    const u = t - 28.33;
    box(0, 0, 1920, 1080, B);
    text("Patch ready.", 960, 397, 151, W, "center");
    tag("approval_required", 960, 1200 - 504 * e(u / 0.56), 77, true);
  } else {
    const p = e((t - 30.12) / 0.38);
    c.save();
    c.translate(625, 360);
    c.rotate((p - 1) * 1.57);
    logo(c, -125, -125, 250);
    c.restore();
    text("Kujo", 814 + 1120 * (1 - p), 360, 247);
    text("WebOps Factory", 960, 670 + 650 * (1 - p), 81, B, "center");
    text(
      "kujolang.ai/ecosystem/webops-factory/",
      960,
      820 + 750 * (1 - p),
      54,
      B,
      "center",
    );
  }
}
if (process.argv.includes("preview")) {
  for (const [i, t] of [
    0.25, 1.8, 3.5, 7, 11, 13.6, 15.7, 17.7, 20, 22.4, 24, 27.3, 29.55, 31.5,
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
