import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d");
const B = "#090909",
  W = "#fff",
  ease = (t) => 1 - (1 - Math.max(0, Math.min(1, t))) ** 4;
function box(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function txt(s, x, y, z, f = B, a = "left", max = 1760) {
  c.font = z + 'px "Departure Mono"';
  c.textAlign = a;
  c.textBaseline = "middle";
  c.fillStyle = f;
  c.fillText(s, x, y, max);
}
const rows = JSON.parse(readFileSync("proof.json"));
const art =
  "workflows-evidence-routing-bench opencode-approval-workbench hermes-verification-console kiro-specification-inspection-bench gemini-cli-verification-terminal grok-build-change-review-table openclaw-receipt-check agents-sdk-human-handoff paperclip-workspace-intelligence mcp-tool-connectors ability-portable-operation-contracts ai-chat-conversation kujo-language-runtime".split(
    " ",
  );
const pics = await Promise.all(
  art.map((s) => loadImage("../../assets/images/ecosystem/" + s + ".webp")),
);
function hero(img, u, y = 0) {
  const scale = 1.075 - 0.065 * ease(u / 3.85);
  const h = 1080 * scale,
    w = (h * img.width) / img.height;
  c.drawImage(img, 1920 - w + 62 * (1 - ease(u * 2)), (1080 - h) / 2 + y, w, h);
  const mask = c.createLinearGradient(1050, 0, 1435, 0);
  mask.addColorStop(0, W);
  mask.addColorStop(1, "rgba(255,255,255,0)");
  box(0, 0, 1435, 1080, mask);
}
async function draw(t) {
  const i = Math.floor(t / 4),
    u = t % 4;
  box(0, 0, 1920, 1080, W);
  const enter = (d) => ease((u - d) * 2.45);
  function line(s, x, y, z, d = 0, max = 1080) {
    const v = enter(d);
    c.globalAlpha = v;
    txt(s, x, y + 60 * (1 - v), z, B, "left", max);
    c.globalAlpha = 1;
  }
  function tag(s, x, y, start = 0, z = 36) {
    c.font = z + 'px "Departure Mono"';
    const w = c.measureText(s).width + 60;
    const v = enter(start);
    c.save();
    c.beginPath();
    c.rect(x, y, w * v, z + 43);
    c.clip();
    box(x, y, w, z + 43, B);
    txt(s, x + 29, y + (z + 43) / 2, z, W);
    c.restore();
  }
  if (i === 0) {
    const pic = await loadImage(
      "frames/" + Math.min(101, Math.floor(u * 25.5)) + ".png",
    );
    c.drawImage(pic, 931, 134, 960, 800);
    tag("KUJO   /   INTEGRATIONS", 84, 94);
    line("Keep your", 76, 357, 139);
    line("coding agent.", 76, 510, 112, 0.1, 895);
    line("See what changed.", 81, 743, 76, 0.94, 870);
  } else if (i === 14) {
    logo(c, 502, 246, 249);
    txt("Kujo", 814, 370, 247);
    txt("Coding agent integrations", 960, 670, 65, B, "center");
    txt("kujolang.ai/integrations/", 960, 817, 53, B, "center");
  } else {
    const r = rows[i - 1],
      lines = r.lines;
    hero(pics[i - 1], u);
    tag("KUJO  /  " + r.type.toUpperCase(), 82, 68, 0, 32);
    line(r.name, 70, 305, 149, 0.02, 976);
    line(r.tool, 82, 455, 54, 0.13, 925);
    if (i === 1) {
      tag(lines[0], 87, 565, 0.34, 54);
      line(lines[1], 80, 792, 73, 0.69);
      line(lines[2], 84, 908, 60, 1.05);
    } else if (i === 2) {
      line(lines[0], 85, 620, 60, 0.3);
      line(lines[2], 85, 740, 52, 0.63);
      tag(lines[1], 85, 837, 0.96, 55);
    } else if (i === 3 || i === 4) {
      line(lines[0], 83, 612, 58, 0.3);
      line(lines[1], 83, 746, 65, 0.57);
      tag(lines[2], 83, 845, 1.17, 58);
    } else if (i === 10) {
      for (let k = 0; k < 3; k++)
        tag(lines[k], 82 + k * 238, 563 + k * 127, 0.24 + k * 0.2, 57);
    } else {
      for (let k = 0; k < 3; k++) {
        if (k === 0) tag(lines[k], 84, 565, 0.25, 51);
        else line(lines[k], 82, 634 + 133 * k, 61, 0.4 + k * 0.24, 990);
      }
    }
    if ([3, 6, 9, 12].includes(i)) {
      c.save();
      c.globalCompositeOperation = "difference";
      box(0, 0, 1920, 1080, W);
      c.restore();
    }
  }
  if (i && u < 0.25) {
    for (let k = 0; k < 18; k++) {
      const w = 1920 * (1 - ease((u - (k % 6) * 0.016) * 6));
      box(1920 - w, k * 60, w, 61, k % 2 === 0 ? B : W);
    }
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 15; i++) {
    await draw(i * 4 + 2.9);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 1440; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
