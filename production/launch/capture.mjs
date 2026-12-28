import { chromium } from "playwright-core";
import { execFileSync as run, spawn } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { resolve } from "node:path";
const cwd = resolve(process.argv[2]),
  out = resolve("captures");
mkdirSync(out, { recursive: true });
const cli = (...args) =>
  JSON.parse(run("npm", ["run", "-s", ...args], { cwd }));
const demo = cli("demo");
assert.equal(demo.providerCalls, 0);
const verification = cli("factory", "--", "verify", demo.run);
assert.equal(verification.ok, true);
assert.equal(verification.files, 200);
assert.equal(verification.deploymentAuthorized, false);
const pkg = cwd + "/docs/example-run/package";
const posts = readFileSync(pkg + "/social.md", "utf8")
  .trim()
  .split(/\n---\n/);
assert.equal(posts.length, 3);
writeFileSync(
  "proof.json",
  JSON.stringify(
    {
      demo,
      verification,
      posts: posts.map((x) => x.trim().split("\n")[0].replace(/^#+ /, "")),
    },
    null,
    2,
  ) + "\n",
);
const site = spawn("python3", ["src/launch.py", "serve", "--port", "18461"], {
  cwd,
  stdio: "ignore",
});
let b;
try {
  b = await chromium.launch({
    executablePath:
      process.env.CHROME ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("http://127.0.0.1:18461");
  await p.waitForSelector(".station.completed");
  await p
    .getByText(/Recorded example/)
    .first()
    .waitFor({ state: "attached" });
  await p.screenshot({ path: out + "/floor.png" });
  for (const tab of [
    "Article",
    "Newsletter",
    "Social",
    "Website",
    "Handoffs",
    "Launch package",
  ]) {
    await p.getByText(tab, { exact: true }).first().click();
    await p.waitForTimeout(600);
    await p
      .locator(".workbench")
      .screenshot({ path: out + "/" + tab.split(" ")[0] + ".png" });
  }
  await p.goto("file://" + pkg + "/website/index.html");
  await p.screenshot({ path: out + "/page.png", fullPage: true });
} finally {
  site.kill();
  await b?.close();
}
