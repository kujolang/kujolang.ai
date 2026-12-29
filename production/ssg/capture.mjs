import { chromium } from "playwright-core";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createServer } from "node:http";
import assert from "node:assert/strict";
const dir = resolve(process.argv[2], "output");
const server = createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = resolve(
    dir,
    "." + path + (path.endsWith("/") ? "index.html" : ""),
  );
  if (!file.startsWith(dir + "/")) return res.writeHead(404).end();
  try {
    const bytes = readFileSync(file);
    res.setHeader(
      "Content-Type",
      {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".json": "application/json",
        ".jpg": "image/jpeg",
        ".woff2": "font/woff2",
      }[extname(file)] || "application/octet-stream",
    );
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  await page.route("**/*", (route) =>
    route
      .request()
      .url()
      .startsWith(url + "/")
      ? route.continue()
      : route.abort(),
  );
  await page.addInitScript(() => {
    const tools = new Map();
    Object.defineProperty(document, "modelContext", {
      value: {
        registerTool(tool) {
          tools.set(tool.name, tool);
        },
      },
    });
    window.demoTools = tools;
  });
  await page.goto(url + "/");
  await page.waitForFunction(() => window.demoTools.size === 4);
  const proof = await page.evaluate(async () => {
    const tools = Array.from(window.demoTools.values(), (t) => ({
      name: t.name,
      readOnly: t.annotations.readOnlyHint,
    }));
    const call = (name, input) => window.demoTools.get(name).execute(input);
    const info = await call("get_site_info", {});
    const list = await call("list_content", { type: "posts" });
    const search = await call("search_site", { query: "dashboard" });
    const record = await call("get_content", { id: search.results[0].id });
    return {
      tools,
      postCount: list.total_count,
      site: info.site?.title,
      search,
      record,
    };
  });
  assert.equal(proof.search.returned_count, 1);
  assert.ok(proof.tools.every((t) => t.readOnly));
  assert.equal(proof.record.title, "Building an Ops Dashboard in 72 Hours");
  console.log(proof);
  async function shot(name) {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: "screens/" + name + ".png",
      animations: "disabled",
    });
  }
  await page.goto(url + proof.record.url);
  assert.equal(
    await page.locator("h1").first().innerText(),
    proof.record.title,
  );
  await shot("article");
  writeFileSync("proof.json", JSON.stringify(proof, null, 2) + "\n");
  for (const [file, out] of [
    ["assets/js/kujo-webmcp.js", "adapter.js"],
    [".well-known/kujo-site-index.json", "public-index.json"],
  ])
    copyFileSync(dir + "/" + file, out);
  copyFileSync(
    process.argv[2] + "/content/posts/2026-04-ops-dashboard.md",
    "story.md",
  );
} finally {
  await browser.close();
  server.close();
}
