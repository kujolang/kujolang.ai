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
const { sin, cos, PI } = Math;
const mid = (s, x, y, size, col = W) => tx(s, x, y, size, col, "center");
const roles = JSON.parse(readFileSync("roster.json"));
const faces = await Promise.all(
  roles.map((r) => loadImage("portraits/" + r.slug + ".webp")),
);
function face(j, x, y, w, r = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  box(-w / 2, -w / 2, w, w, W);
  c.drawImage(faces[j], -w / 2, -w / 2, w, w);
  c.restore();
}
function agent(j, u, flip = false) {
  let x = flip ? 1482 : 431,
    q = 1 - e(u * 1.55);
  c.save();
  c.translate((flip ? 1 : -1) * q * 1100, 0);
  const w = 715 + 34 * sin(u * 0.95);
  face(j, x, 454, w);
  box(x - 392, 860, 784, 135, W);
  mid(roles[j].name, x, 949, 64, B);
  c.restore();
}
function stroke(points, col, w = 6) {
  c.beginPath();
  for (let [x, y] of points) c.lineTo(x, y);
  c.lineWidth = w;
  c.strokeStyle = col;
  c.stroke();
}
function parcel(x, y, s, r) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(s, s);
  const faces = [
    [
      [0, -116],
      [142, -46],
      [0, 28],
      [-142, -46],
    ],
    [
      [-142, -46],
      [0, 28],
      [0, 176],
      [-142, 101],
    ],
    [
      [0, 28],
      [142, -46],
      [142, 101],
      [0, 176],
    ],
  ];
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    for (let [a, b] of faces[j]) c.lineTo(a, b);
    c.closePath();
    c.fillStyle = [W, "#eee", "#999"][j];
    c.fill();
    c.strokeStyle = B;
    c.lineWidth = 8;
    c.stroke();
  }
  stroke(
    [
      [-72, -80],
      [70, -9],
      [70, 52],
    ],
    B,
    24,
  );
  for (let k = 0; k < 8; k++)
    stroke(
      [
        [-115 + 9 * k, 25 + 4 * k],
        [-115 + 9 * k, 70 + 4 * k],
      ],
      B,
      3 + (k % 3),
    );
  c.restore();
}
function orders(j, u, equal = false) {
  const raw = data[1].evidence[0].events[0];
  for (let k = 0; k < 2; k++) {
    let x = 86 + 1840 * (1 - e((u - 0.15 * k) * 1.45)),
      y = 285 + 229 * k;
    box(x, y, 1000, 178, B);
    tx(k && !equal ? "B24" : raw.order_id, x + 60, y + 125, 108);
    tx(raw.product, x + 604, y + 122, 97);
  }
  let sent = data[j].evidence[0].sent;
  for (let k = 0; k < sent.length; k++)
    parcel(
      1466 + 221 * k,
      424 + 55 * sin(u * 3 + k) - 768 * (1 - e((u - 0.37 - k * 0.14) * 1.42)),
      1.43,
      0.05 * sin(u * 2),
    );
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [3, 5, 7, 9, 11].includes(i);
  box(0, 0, 1920, 1080, light ? W : B);
  if (i === 0) {
    c.globalAlpha = 0.2;
    c.drawImage(hero, -u * 55, 0, 2220, 1260);
    c.globalAlpha = 1;
    for (let j = 0; j < 8; j++) {
      const x = 1110 + (j % 2) * 401,
        y =
          ((Math.floor(j / 2) * 410 + u * (j % 2 ? 1 : -1) * 116 + 1640) %
            1640) -
          252;
      face([8, 13, 23, 17, 0, 5, 14, 2][j], x + 130, y, 386);
    }
    badge("KUJO  /  AGENTS", 79, 91, u);
    pop('"Fixed."', 68, 458, 178, u + 0.21);
    pop("Who checked?", 70, 718, 115, u - 0.74);
  } else if (i === 1) {
    for (let j = 0; j < 28; j++) {
      let v = e((u - (j % 7) * 0.067 - Math.floor(j / 7) * 0.087) * 1.61);
      let x = 560 + (j % 7) * 202,
        y = 229 + Math.floor(j / 7) * 206 + 8 * sin(t * 3 + (j % 7));
      face(j, x + 1550 * (1 - v), y, 191, 1.1 * (1 - v));
    }
    mid("28", 214, 532, 264 * e(u * 1.8));
    mid("roles", 215, 638, 78);
    mid("6 layers", 216, 747, 60);
  } else if (i === 2) {
    agent(0, u);
    badge("DEMO  /  SHIP-42", 913, 98, u);
    pop("Stop duplicate", 902, 382, 100, u);
    pop("shipments.", 909, 521, 118, u - 0.11);
    for (let k = 0; k < 2; k++)
      parcel(
        1160 + 339 * k,
        764 + 670 * (1 - e((u - 0.23 * k) * 1.28)),
        0.96,
        0.14 * sin(3 * u + k),
      );
  } else if (i === 3) {
    const pic = await loadImage("frames/" + Math.floor(u * 23) + ".png");
    c.drawImage(pic, 0, 0, 1920, 1080);
    box(0, 0, 960, 1080, W);
    box(1040, 91, 701, 751, W);
    face(5, 1394, 389, 535 + 29 * sin(2 * u));
    box(1010, 682, 768, 131, B);
    mid("Spec Writer", 1394, 769, 73);
    badge("ACCEPTANCE RULE", 80, 103, u, B);
    pop("One order.", 76, 444, 128, u, B);
    pop("One shipment.", 76, 624, 105, u - 0.36, B);
    type("order_id", 84, 859, 78, (u - 1) * 1.76, B);
  } else if (i === 4) {
    agent(8, u, true);
    badge("PATCH 01", 85, 88, u);
    pop("Group by", 77, 404, 141, u);
    pop("product.", 77, 597, 141, u - 0.19);
    type('key = event["product"]', 85, 859, 65, (u - 0.55) * 1.05);
  } else if (i === 5) {
    badge("TEST 01  /  REPEATED EVENT", 87, 71, u, B);
    orders(3, u, true);
    pop("1 shipment", 84, 930, 132, u - 0.56, B);
    if (data[3].evidence[0].pass) pop("PASS", 1267, 945, 188, u - 1.21, B);
  } else if (i === 6) {
    agent(13, u);
    badge("MISSING CASE", 902, 86, u);
    pop("Same product.", 897, 441, 108, u);
    pop("Two buyers?", 899, 635, 126, u - 0.36);
    type("Ada  /  Sam", 908, 876, 80, (u - 1.06) * 1.5);
  } else if (i === 7) {
    badge("TEST 02  /  DISTINCT ORDERS", 87, 71, u, B);
    orders(4, u);
    const v = e((u - 0.54) * 2);
    box(85, 668, 1000 * v, 23, B);
    pop("Expected 2. Got 1.", 86, 923, 89, u - 0.4, B);
    if (!data[4].evidence[0].pass) pop("FAIL", 1280, 945, 186, u - 0.93, B);
  } else if (i === 8) {
    agent(8, u, true);
    badge("PATCH 02", 85, 86, u);
    pop("Group by", 80, 403, 140, u);
    pop("order ID.", 80, 591, 140, u - 0.14);
    type('key = event["order_id"]', 86, 872, 61, (u - 0.48) * 1.07);
  } else if (i === 9) {
    face(23, 421 - 840 * p, 453, 687 + 20 * sin(2 * u));
    box(69, 827, 704, 143, B);
    mid("Test Runner", 420, 920, 78);
    badge("RETEST  /  LOCAL KUJO", 864, 84, u, B);
    data[6].evidence.forEach((r, j) => {
      let y = 339 + j * 290;
      pop(j ? "Two orders" : "Repeat event", 863, y, 87, u - 0.38 * j, B);
      pop(
        r.sent.length + " of " + r.expected,
        868,
        y + 145,
        88,
        u - 0.28 - j * 0.45,
        B,
      );
      let v = e((u - 0.58 - 0.68 * j) * 2);
      box(1432, y + 34, 389, 152 * v, B);
      mid(r.pass ? "PASS" : "FAIL", 1624, y + 141, 88 * v);
    });
  } else if (i === 10) {
    agent(17, u);
    badge("HANDOFF  /  08", 915, 92, u);
    pop("2 checks", 907, 404, 142, u);
    pop("passed.", 904, 570, 138, u - 0.15);
    type("next_owner: human", 917, 845, 82, (u - 0.68) * 1.05);
  } else {
    logo(c, 525, 154 - 480 * p, 273);
    pop("Kujo", 873, 375, 211, u - 0.09, B);
    const reveal = e((u - 0.18) * 2.9);
    clip(0, 476, 1920, 160, () =>
      mid("Get all 28 Chain of Command agents", 960, 584 + 135 * (1 - reveal), 73, B),
    );
    const width = 1130 * e((u - 0.39) * 2.8);
    clip(960 - width / 2, 670, width, 160, () => {
      box(395, 670, 1130, 160);
      mid("agents.kujolang.ai", 960, 780, 88);
    });
  }
  if (i < 11 && u > 3.62) {
    for (let j = 0; j < 7; j++) {
      let v = e((u - 3.62 - 0.014 * j) * 3.94);
      box(j * 275, 1080 * (1 - v), 276, 1080 * v, light ? B : W);
    }
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 12; i++) {
    await draw(i * 4 + 2.8);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 1152; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
