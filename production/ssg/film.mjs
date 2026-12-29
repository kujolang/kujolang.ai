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
const { tools, search, record: r } = JSON.parse(readFileSync("proof.json"));
const index = JSON.parse(readFileSync("public-index.json"));
const source = readFileSync("story.md", "utf8").split("\n");
const article = await loadImage("screens/article.png"),
  hero = await loadImage("hero.webp");
function tag(str, x, y, u, w = 650) {
  clip(x, y, w * e(u * 3), 104, () => {
    box(x, y, w, 104, W);
    tx(str, x + 28, y + 71, 53, B);
  });
}
function type(str, x, y, size, u, color = W) {
  tx(str.slice(0, Math.floor(str.length * clamp(u))), x, y, size, color);
}
function grid(t) {
  index.items.forEach((item, i) => {
    let x = 1080 + (i % 4) * 180,
      y = 130 + Math.floor(i / 4) * 185;
    let k = e((t - i * 0.074) * 1.62);
    if (k <= 0) return;
    c.save();
    c.translate(x + 70, y + 120 * (1 - k));
    c.rotate((1 - k) * 0.56);
    c.scale(k, k);
    box(-65, 0, 130, 160, W);
    for (let j = 0; j < 4; j++) box(-46, 23 + j * 16, j === 3 ? 50 : 91, 7);
    tx(String(i + 1).padStart(2, "0"), -46, 139, 39, B);
    c.restore();
  });
}
async function draw(t) {
  let n = Math.floor(t / 4),
    u = t % 4;
  box(0, 0, 1920, 1080);
  if (n === 0) {
    c.drawImage(hero, -u * 18, 0, 2016, 1134);
    box(0, 0, 806, 1080, W);
    pop("Site", 82, 323, 231, u, B);
    pop("search", 82, 544, 182, u - 0.12, B);
    pop("for agents", 90, 704, 109, u - 0.26, B);
    pop("No search server.", 93, 903, 63, u - 0.6, B);
  } else if (n === 1) {
    tag("Kujo SSG", 90, 88, u, 354);
    pop("2026-04-ops-dashboard.md", 100, 352, 85, u - 0.12);
    for (const [i, v] of [source[0], source[1], source[2], source[3]].entries())
      pop(v, 104, 480 + i * 106, 59, u - 0.22 - i * 0.12);
    type("$ kujo run build.kujo", 102, 970, 78, (u - 1.6) * 0.94);
  } else if (n === 2) {
    let p = e(u * 0.42),
      z = 1.44 + 0.58 * p,
      w = 1920 * z,
      h = w * 0.625;
    c.drawImage(
      article,
      960 - w * 0.5,
      -h * (0.035 + 0.083 * p + 0.009 * u),
      w,
      h,
    );
  } else if (n === 3) {
    grid(u);
    pop("Public", 87, 352, 200, u);
    pop("index", 87, 558, 200, u - 0.13);
    pop(index.items.length + " records", 104, 775, 110, u - 0.3);
    pop(".well-known/kujo-site-index.json", 112, 962, 67, u - 0.67);
  } else if (n === 4) {
    box(0, 0, 1920, 1080, W);
    pop("WebMCP", 85, 259, 168, u, B);
    pop("EXPERIMENTAL  /  READ ONLY", 101, 370, 58, u - 0.14, B);
    for (const [i, v] of tools.entries()) {
      let x = 100 + 890 * (i % 2),
        y = 504 + 220 * Math.floor(i / 2);
      clip(x, y, 835 * e((u - 0.35 - i * 0.13) * 2.4), 178, () => {
        box(x, y, 835, 178);
        tx(v.name, x + 40, y + 114, 82);
      });
    }
  } else if (n === 5) {
    box(0, 0, 1920, 1080, W);
    c.drawImage(
      await loadImage("frames/" + Math.floor(u * 15) + ".png"),
      655,
      96,
      1550,
      872,
    );
    pop("search_site", 90, 366, 125, u, B);
    type('"' + search.query + '"', 93, 566, 112, (u - 0.24) * 1.42, B);
    pop(search.returned_count + " match", 100, 855, 115, u - 1.02, B);
  } else if (n === 6) {
    tag("search_site  /  result", 102, 91, u, 798);
    pop("id", 105, 387, 70, u - 0.09);
    pop(search.results[0].id, 101, 536, 100, u - 0.22);
    let f = e((u - 1.15) * 1.3);
    box(0, 1080 - 380 * f, 1920, 380, W);
    pop("get_content({ id })", 96, 944, 140, u - 1.4, B);
  } else if (n === 7) {
    let w = 1920 * 1.79;
    c.drawImage(article, 960 - w * 0.5, -w * (0.078 + u * 0.006), w, w * 0.625);
    let y = 1080 - 682 * e(u * 2);
    box(0, y, 1920, 690);
    pop(r.title, 98, 568, 72, u - 0.18);
    pop(r.published, 98, 735, 92, u - 0.42);
    pop(r.url, 100, 913, 81, u - 0.6);
  } else {
    box(0, 0, 1920, 1080, W);
    logo(c, 480, 257 - 610 * (1 - e(u * 2.6)), 309);
    pop("Kujo", 852, 501, 212, u - 0.05, B);
    tx("SSG", 960, 710, 106 * e((u - 0.28) * 2.4), B, "center");
    tx(
      "kujolang.ai/ecosystem/ssg/",
      960,
      845,
      56 * e((u - 0.46) * 2.5),
      B,
      "center",
    );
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
