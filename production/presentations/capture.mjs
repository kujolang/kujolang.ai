import { chromium } from "playwright-core";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import assert from "node:assert/strict";
const [repo, built = repo] = process.argv.slice(2);
const index = JSON.parse(readFileSync(repo + "/showcase/catalog.json"));
assert.equal(index.length, 102);
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const servers = [];
mkdirSync("captures", { recursive: true });
try {
  for (const [n, root] of [
    built + "/output/kujo-demo-investor",
    repo + "/.build/public-site",
  ].entries()) {
    const server = spawn(process.execPath, [
      repo + "/scripts/serve-showcase.mjs",
      root,
      "0",
    ]);
    servers.push(server);
    const url = String((await once(server.stdout, "data"))[0])
      .trim()
      .split(" ")
      .at(-1);
    const targets = n
      ? index.filter((_, i) => i % 5 === 0).map((item) => item.slug + "/1")
      : ["1", "2", "3", "4", "5", "6", "7", "8", "9", "reading", "print", ""];
    const queue = targets.map((slug, i) => ({ slug, i }));
    await Promise.all(
      [0, 1, 2].map(async () => {
        const p = await browser.newPage({
          viewport: { width: 1280, height: 720 },
          reducedMotion: "reduce",
        });
        while (queue.length) {
          const { slug, i } = queue.shift();
          const response = await p.goto(url + (slug ? slug + "/" : ""));
          assert.ok(response.ok(), slug);
          await p.evaluate(() => document.fonts.ready);
          await p.waitForTimeout(200);
          await p.screenshot({
            path: "captures/" + (n ? "s" : "v") + i + ".jpg",
            quality: 95,
            animations: "disabled",
          });
          console.log(slug, await p.title());
        }
        await p.close();
      }),
    );
  }
} finally {
  for (const s of servers) s.kill();
  await browser.close();
}
