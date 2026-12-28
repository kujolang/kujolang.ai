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
const cuts = [0, 5.25, 8.6, 13.4, 18.35, 34.95, 38.8, 41.95, 45, 48];
async function draw(t) {
  const i = cuts.findLastIndex((s) => s <= t),
    u = t - cuts[i];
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
  const capture = async (name, frame, x, y, w, h) =>
    c.drawImage(
      await loadImage("frames/" + name + Math.floor(frame) + ".png"),
      x,
      y,
      w,
      h,
    );
  if (i === 0) {
    tag("KUJO   /   INTEGRATIONS", 88, 85);
    line("Different agents.", 75, 389, 100, 0.1, 1030);
    line("One review", 75, 576, 144, 0.6);
    line("workflow.", 75, 733, 144, 0.7);
    for (let j = 0; j < 9; j++) {
      const y = 112 + 106 * j;
      if (j === Math.floor(t * 2) % 9) tag(rows[j].name, 1230, y - 46, 0, 49);
      else line(rows[j].name, 1260, y, 49, j * 0.055);
    }
  } else if (i === 1) {
    await capture("", u * 29, 931, 134, 960, 800);
    tag("KUJO   /   CHECKOUT", 84, 94);
    line("Catch a", 76, 368, 141);
    line("$5.99", 70, 555, 200, 0.12);
    line("overcharge.", 76, 758, 118, 0.24, 840);
  } else if (i === 2) {
    box(0, 0, 1920, 1080, B);
    await capture("hook", u * 12, 775, 280, 1130, 778);
    txt("CHECKOUT   /   10% COUPON", 94, 140, 51, W);
    for (const [j, s] of [
      "Expected",
      "$45.00",
      "Charged",
      "$50.99",
    ].entries()) {
      c.globalAlpha = enter(0.33 * j);
      txt(s, 89, 320 + 165 * j, j % 2 ? 145 : 54, W);
    }
    c.globalAlpha = 1;
    box(821, 673, 893 * enter(1.55), 110, W);
    if (u > 1.87) txt("+$5.99   /   SHIPPING", 859, 730, 58);
  } else if (i === 3) {
    hero(pics[0], u);
    tag("ASK YOUR AGENT", 84, 100);
    for (const [j, s] of [
      "Review the diff.",
      "Run the checks.",
      "Show the results.",
    ].entries())
      line(s, 78, 345 + j * 178, 91, 0.35 + j * 1.17, 1030);
  } else if (i === 4) {
    const detail = t >= 22.85;
    tag("KUJO   /   CHOOSE EITHER HOST", 90, 70, 0, 37);
    for (let j = 0; j < 2; j++) {
      const x = 90 + 896 * j;
      line(rows[j].name, x, 283, 115, 0.08 + j * 0.15);
      const label = ["Review the diff", "Run the checks", "See the results"];
      const tools = [
        "PatchBrief",
        "ShipCheck",
        j ? "Evidence history" : "Session receipts",
      ];
      for (let k = 0; k < 3; k++) {
        const y = 407 + k * 153;
        const v = enter(0.32 + 0.21 * k + j * 0.12);
        const focus =
          t >= 32 ||
          (t >= [23, 25, 27.2][k] && t < [25, 27.2, 32][k]) ||
          (!detail && (j === 0 ? t < 20.55 : t >= 20.55));
        c.save();
        c.beginPath();
        c.rect(x, y, 825 * v, 136);
        c.clip();
        box(x, y, 825, 136, focus ? B : "#eeeeee");
        const amount = ease((t - [22.86, 24.83, 27.14][k]) * 2.7);
        for (let n = 0; n < 2; n++)
          txt(
            (n ? tools : label)[k],
            x + 36,
            y + 68 + (n - amount) * 142,
            60,
            focus ? W : B,
          );
        c.restore();
      }
      line(
        j ? "Select tools by profile." : "Enable tools and receipts.",
        x,
        936,
        41,
        0.96,
        820,
      );
    }
  } else if (i === 5 || i === 6) {
    const pass = i === 6;
    tag("HERMES   /   RECORDED RUN", 76, 83, 0, 37);
    line(pass ? "After fix" : "Before fix", 75, 354, 92, 0, 633);
    const result = rows[2].evidence[pass ? "after" : "before"].split(" / ");
    line(result[0], 75, 547, 104, 0.13, 631);
    tag(result[1], 81, 667, 0.27, 83);
    await capture(
      pass ? "pass" : "failure",
      Math.min(pass ? 94 : 70, (pass ? 2.9 : 1.9) * 12 + u * 14),
      762,
      155,
      1080,
      744,
    );
    line("Kujo Eval   /   Same three tests", 80, 950, 41, 0.34);
  } else if (i === 7) {
    hero(pics[9], u);
    tag("KUJO   /   MORE CONNECTIONS", 82, 72);
    for (const [j, s] of [
      "MCP hosts",
      "Codex   Cursor   VS Code",
      "Slack   Zed   BB",
      "Kujo OpenAI  /  experimental",
    ].entries())
      line(s, 82, 318 + 166 * j, j === 0 ? 111 : 56, 0.12 * j, 1008);
  } else {
    logo(c, 502, 246, 249);
    txt("Kujo", 814, 370, 247);
    txt("Choose your integration", 960, 670, 65, B, "center");
    txt("kujolang.ai/integrations/", 960, 817, 53, B, "center");
  }
  if (i && u < 0.23)
    for (let k = 0; k < 18; k++) {
      const w = 1920 * (1 - ease((u - (k % 6) * 0.012) * 6));
      box(1920 - w, k * 60, w, 61, k % 2 ? W : B);
    }
}
if (process.argv.includes("preview")) {
  for (const [i, time] of [
    3, 7, 11, 17, 20, 24, 26, 30, 33, 38, 41.5, 44, 47,
  ].entries()) {
    await draw(time);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 1152; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
