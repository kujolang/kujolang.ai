import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const root = "http://127.0.0.1:3000",
  story = "Designing content systems for agents";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage({
  timezoneId: "UTC",
  viewport: { width: 1500, height: 930 },
  deviceScaleFactor: 1.5,
});
const go = (path) =>
  p.goto(root + path, { timeout: 100000, waitUntil: "domcontentloaded" });
const read = async () =>
  console.log((await p.locator("body").innerText()).slice(0, 330));
async function shot(name) {
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(620);
  await p.screenshot({
    path: "screens/" + name + ".png",
    animations: "disabled",
  });
  console.log(name);
}
try {
  await go("/cms/login");
  await p
    .getByRole("button", { name: "Sign in", exact: true })
    .click({ timeout: 50000 });
  await p.waitForURL("**/cms", { timeout: 40000 });
  await p
    .getByText(story, { exact: true })
    .first()
    .waitFor({ timeout: 7000 })
    .catch(() => {});
  await read();
  await shot("home");
  await go("/cms/content");
  const query = p.getByPlaceholder("Search by title or slug");
  await query.waitFor();
  await shot("library");
  await query.fill("Designing");
  await shot("find");
  await go("/cms/seo");
  const search = p.getByLabel("Search SEO inventory");
  await search.waitFor();
  await shot("seo");
  await search.fill("Designing");
  const row = p.locator(".seo-table-row").filter({ hasText: story });
  await row.waitFor();
  await p.waitForTimeout(1000);
  await row.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await read();
  await shot("before");
  await row.getByRole("button").click();
  await shot("fields");
  await p
    .getByRole("button", { name: "Close", exact: true })
    .first()
    .click({ timeout: 1200 })
    .catch(() => {});
  const cwd = process.env.STUDIO_DEMO_DIR;
  assert.ok(cwd && cwd.startsWith("/private/tmp/"));
  function cli(...args) {
    return JSON.parse(
      execFileSync("bash", ["scripts/cms-seo.sh", ...args], {
        cwd,
        encoding: "utf8",
        env: { PATH: process.env.PATH },
      }),
    ).data;
  }
  function report() {
    const data = cli("report", "q=designing");
    assert.equal(data.count, 1);
    const { id, title, score, issues, readiness, seo } = data.items[0];
    assert.equal(title, story);
    return { id, title, score, issues, readiness, seo };
  }
  const before = report();
  assert.equal(before.score, 65);
  assert.equal(before.id, 3);
  const changes = {
    focus_keyword: "content systems for agents",
    canonical_url:
      "http://localhost:3000/articles/designing-content-systems-for-agents",
    og_image_url: "http://localhost:3000/images/agentic-systems.webp",
  };
  const update = cli("update", String(before.id), JSON.stringify(changes));
  assert.equal(update.ok, true);
  const after = report();
  assert.equal(after.score, 100);
  assert.equal(after.issues.length, 0);
  writeFileSync(
    "proof.json",
    JSON.stringify({ before, changes, after }, null, 2) + "\n",
  );
  await go("/cms/seo");
  await search.fill("Designing");
  await row.getByText("100", { exact: true }).waitFor();
  await p.waitForTimeout(1000);
  await row.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await shot("after");
  await row.getByRole("button").click();
  await shot("filled");
} catch (e) {
  await read();
  throw e;
} finally {
  await browser.close();
}
