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
const { reply, results, ready } = data.output;
const [question, assistant, first, second, answer] = reply.messages;
const pairs = [first, second];
function belt(x, y, w, t, ink) {
  clip(x, y, w, 54, () => {
    for (let j = -2; j < w / 85 + 2; j++) {
      c.save();
      c.translate(x + j * 85 + ((t * 215) % 85), y);
      c.transform(1, 0, -0.61, 1, 0, 0);
      box(0, 0, 40, 54, ink);
      c.restore();
    }
  });
}
function tag(x, y, s, t, ink, paper) {
  c.save();
  c.translate(x, y);
  c.scale(1, e(t * 3));
  box(-224, -73, 448, 146, ink);
  mid(s, 0, 24, 74, paper);
  c.restore();
}
function loop(x, y, w, h, t, ink, paper) {
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, h / 2);
  c.strokeStyle = ink;
  c.lineWidth = 4;
  c.stroke();
  c.setLineDash([12, 24]);
  c.lineDashOffset = -t * 124;
  c.lineWidth = 23;
  c.stroke();
  c.setLineDash([]);
  const a = w - h,
    r = h / 2,
    len = 2 * a + 2 * PI * r;
  for (let j = 0; j < 4; j++) {
    let z = ((t * 0.25 + j * 0.25) % 1) * len;
    let px, py;
    if (z < a) {
      px = z - a / 2;
      py = -r;
    } else if (z < a + PI * r) {
      let b = (z - a) / r;
      px = a / 2 + r * sin(b);
      py = -r * cos(b);
    } else if (z < 2 * a + PI * r) {
      px = a / 2 - (z - a - PI * r);
      py = r;
    } else {
      let b = (z - 2 * a - PI * r) / r;
      px = -a / 2 - r * sin(b);
      py = r * cos(b);
    }
    box(px - 37, py - 37, 74, 74, ink);
    box(px - 17, py - 17, 34, 34, paper);
  }
  c.restore();
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4,
    p = 1 - e(u * 2);
  const light = [0, 2, 5, 7, 9].includes(i),
    ink = light ? B : W,
    paper = light ? W : B;
  box(0, 0, 1920, 1080, paper);
  if (i === 0) {
    let crane = await loadImage("frames/" + Math.floor(u * 15) + ".png");
    c.drawImage(crane, 817 + 420 * p, 198, 1120, 630);
    badge("BUILD 42", 90, 100, u, B);
    pop("Tests passed.", 87, 449, 99, u + 0.23, B);
    pop("Why the", 87, 630, 124, u - 0.72, B);
    pop("HOLD?", 82, 877, 237, u - 1.03, B);
  } else if (i === 1) {
    c.globalAlpha = 0.17;
    c.drawImage(hero, -u * 71, 0, 2240, 1260);
    c.globalAlpha = 1;
    c.save();
    c.translate(960, 540);
    c.scale(1 + p, 1 + p);
    c.rotate(-p * 0.44);
    loop(0, 0, 1660, 736, u, W, B);
    mid("TRACE BOTH CALLS", 0, -69, 78 * e(u * 3));
    mid("ai_tool_loop", 0, 124, 156 * e((u - 0.19) * 2.5));
    c.restore();
  } else if (i === 2) {
    badge("STRICT REPLAY  /  USER", 90, 88, u, B);
    belt(0, 278, 1920, u, B);
    box(0, 364, 1920, 356, B);
    type(question.content, 120, 580, 146, u * 0.94);
    belt(0, 755, 1920, -u, B);
    pop('"max_steps": 2', 92, 968, 75, u - 1.3, B);
  } else if (i === 3) {
    badge("MODEL FIXTURE  /  STEP 1", 88, 84, u);
    pop("Two requests", 88, 375, 129, u);
    assistant.tool_calls.forEach((call, j) => {
      const x = 90 + 892 * j,
        y = 472 + 723 * (1 - e((u - 0.14 - j * 0.31) * 1.35));
      box(x, y, 846, 395, W);
      tx(call.id, x + 49, y + 104, 67, B);
      tx(call.function.name + "()", x + 49, y + 287, 104, B);
      belt(x, y + 340, 846, j ? u : -u, B);
    });
  } else if (i === 4) {
    badge("APP INPUT  /  KUJO", 90, 91, u);
    pop("tool_results", 81, 398, 171, u);
    pairs.forEach(({ name }, j) => {
      let y = 568 + j * 176;
      type('"' + name + '"', 100, y + 74, 93, (u - 0.32 - j * 0.29) * 1.72);
      mid(":", 917, y + 74, 92);
      let v = 1 - e((u - 0.61 - j * 0.29) * 1.71);
      box(1030 + 960 * v, y - 46, 790, 163, W);
      tx('"' + results[name] + '"', 1100 + 960 * v, y + 68, 96, B);
    });
  } else if (i === 5) {
    badge("KUJO  /  MATCH BY ID", 88, 74, u, B);
    mid("id", 360, 341, 74, B);
    mid("tool_call_id", 1500, 341, 74, B);
    pairs.forEach(({ tool_call_id }, j) => {
      let y = 540 + j * 270;
      let v = e((u - 0.2 - j * 0.36) * 0.86);
      box(358, y - 4, 1142 * v, 8, B);
      for (let k = 0; k < 4; k++) {
        let x = 601 + ((u * 372 + 165 * k) % 660);
        if (x < 358 + 1142 * v) box(x - 12, y - 12, 24, 24, B);
      }
      tag(360, y, assistant.tool_calls[j].id, u - 0.1 * j, B, W);
      tag(1500, y, tool_call_id, u - 0.64 - 0.36 * j, B, W);
    });
  } else if (i === 6) {
    badge("TOOL REPLIES", 90, 85, u);
    pairs.forEach(({ name, content, tool_call_id }, j) => {
      let y = 411 + j * 323;
      pop(tool_call_id, 95, y - 58, 61, u - j * 0.4);
      pop(name, 90, y + 60, 105, u - 0.15 - j * 0.4);
      c.save();
      c.translate(1320, y);
      let v = e((u - 0.22 - j * 0.74) * 2.6);
      c.rotate((1 - v) * 0.42 - 0.046);
      c.scale(v, v);
      box(-465, -119, 930, 238, W);
      mid(content.toUpperCase(), 0, 59, 146, B);
      c.restore();
    });
  } else if (i === 7) {
    badge("REQUEST 02  /  HISTORY", 90, 63, u, B);
    data.requests[1].messages.forEach(({ role, content, tool_call_id }, j) => {
      let x = 90 + (j % 2 ? 1 : -1) * 1900 * (1 - e((u - 0.22 * j) * 1.44)),
        y = 237 + 181 * j;
      box(x, y, 1740, 149, B);
      tx(role, x + 36, y + 99, 65);
      tx(
        tool_call_id
          ? tool_call_id + "  /  " + content
          : content || "tests() + approval()",
        x + 558,
        y + 99,
        71,
      );
    });
  } else if (i === 8) {
    badge("MODEL REPLY", 90, 87, u);
    type(answer.content.split(".")[0] + ".", 83, 361, 136, u * 1.25);
    type("Approval is pending.", 94, 504, 91, (u - 0.44) * 1.46);
    box(0, 614, 1920, 466, W);
    pop("APP CHECK  /  tests + approval", 90, 754, 65, u - 1.28, B);
    pop("ready = " + ready, 85, 938, 133, u - 1.56, B);
  } else {
    logo(c, 480, 257 - 610 * p, 309);
    pop("Kujo", 880, 510, 223, u - 0.09, B);
    mid("ai_tool_loop", 960, 710, 101 * e((u - 0.28) * 2.4), B);
    mid("kujolang.ai", 960, 845, 57 * e((u - 0.46) * 2.5), B);
  }
  if (i < 9 && u > 3.65) {
    for (let k = 0; k < 8; k++) {
      const v = e((u - 3.65 - k * 0.014) * 4);
      box(k % 2 ? 1920 * (1 - v) : 0, 135 * k, 1920 * v, 136, ink);
    }
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 10; i++) {
    await draw(i * 4 + 2.8);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 960; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
