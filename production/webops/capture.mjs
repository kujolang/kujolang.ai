import { chromium } from "playwright-core";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const cwd = resolve(process.argv[2]),
  get = (name) =>
    JSON.parse(readFileSync(cwd + "/docs/example-run/" + name + ".json"));
const { id, status, counts, providerCalls, durationSeconds, packageSha256 } =
  get("state");
const cli = (...args) =>
  execFileSync("npm", ["run", "-s", ...args], { cwd, encoding: "utf8" });
assert.ok(cli("demo").includes(id));
const verification = JSON.parse(cli("factory", "--", "verify", id));
assert.equal(verification.packageSha256, packageSha256);
assert.equal(verification.ok, true);
const findings = get("before-findings").map(({ file, kind, id }) => ({
  file,
  kind,
  value: get("patches/edits").find((e) => e.findingId === id).value,
}));
assert.equal(get("after-findings").length, 0);
const server = spawn(
  "python3",
  ["src/factory.py", "serve", "--port", "18472"],
  { cwd },
);
let browser;
try {
  await once(server.stdout, "data");
  browser = await chromium.launch({
    executablePath:
      process.env.CHROME ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const base = "http://127.0.0.1:18472/";
  mkdirSync("captures", { recursive: true });
  const shot = async (name) => {
    await p.waitForTimeout(300);
    await p.screenshot({ path: "captures/" + name + ".png" });
  };
  const clicks = {};
  for (const stage of ["before", "candidate"]) {
    await p.goto(base + "artifact/" + id + "/" + stage + "/index.html");
    const link = p.locator("a.button");
    const bounds = await link.boundingBox(),
      href = await link.getAttribute("href");
    await shot(stage);
    const [res] = await Promise.all([
      p.waitForResponse((r) => r.url().endsWith("/" + href)),
      link.click(),
    ]);
    await p.waitForLoadState();
    clicks[stage] = { href, status: res.status(), bounds };
    await shot(stage + "Result");
  }
  assert.equal(clicks.before.status, 404);
  assert.equal(clicks.candidate.status, 200);
  await p.goto(base);
  await p.waitForSelector(".station");
  await shot("floor");
  await p.locator("[data-tab=repairs]").click();
  await p.locator(".finding").nth(2).click();
  await shot("repair");
  await p.locator("[data-tab=proof]").click();
  await shot("review");
  writeFileSync(
    "proof.json",
    JSON.stringify(
      {
        recordedRun: { id, status, counts, providerCalls, durationSeconds },
        verification,
        findings,
        clicks,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser?.close();
  server.kill();
}
