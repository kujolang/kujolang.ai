import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const root = process.argv[2],
  server = spawn(process.execPath, ["scripts/serve-ui-fixture.mjs"], {
    cwd: root,
  });
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  const p = await browser.newPage({
    viewport: { width: 1040, height: 920 },
    deviceScaleFactor: 2,
  });
  await p.goto("http://127.0.0.1:4317/?surface=task&entity=issue&history=1");
  const region = p.getByRole("region", { name: "Evidence history" });
  await p.getByLabel("Evidence record").selectOption("before");
  await p.getByLabel("Compare with").selectOption("after");
  for (const [file, name] of [
    ["history", null],
    ["compare", "Compare evidence"],
    ["attached", "Attach to this issue"],
  ]) {
    if (name) await p.getByRole("button", { name }).click();
    await p.waitForTimeout(200);
    console.log(
      file,
      await region.boundingBox(),
      (await region.innerText()).slice(-180),
    );
    await region.screenshot({ path: file + ".png", animations: "disabled" });
  }
  assert.match(await region.innerText(), /attached to this issue/);
} finally {
  await browser.close();
  server.kill();
}
