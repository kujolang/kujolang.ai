import { readFileSync as read, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const { chromium } = await import("playwright-core");
const url = "https://kujo-chain-111.devio-digital.workers.dev/";
for (const file of readdirSync("share/public")) {
  for (let i = 0; i < 12; i++) {
    try {
      const r = await fetch(url + (file === "index.html" ? "" : file));
      assert.ok(
        Buffer.from(await r.arrayBuffer()).equals(read("share/public/" + file)),
        file,
      );
      break;
    } catch (e) {
      if (i === 11) throw e;
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
  console.log(file);
}
const part = await fetch(url + "Chain.mp4", {
  headers: { Range: "bytes=7000-7999" },
});
assert.equal(part.status, 206);
assert.ok(
  Buffer.from(await part.arrayBuffer()).equals(
    read("Chain.mp4").subarray(7000, 8000),
  ),
);
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({ viewport: { width, height: 920 } });
    for (let n = 0; n < 12; n++) {
      const res = await p.goto(url, { waitUntil: "domcontentloaded" });
      if (res.ok()) break;
      if (res.status() !== 404 || n === 11) throw Error(String(res.status()));
      await p.waitForTimeout(2500);
    }
    await p.evaluate(() => {
      let v = document.querySelector("video");
      v.muted = true;
      v.textTracks[0].mode = "showing";
      return v.play();
    });
    await p.waitForFunction(() => {
      const v = document.querySelector("video");
      return (
        v.currentTime > 0.2 &&
        v.videoWidth === 1920 &&
        v.duration === 48 &&
        v.textTracks[0].cues?.length === 12
      );
    });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    await p.evaluate(() => (document.querySelector("video").currentTime = 22));
    await p.waitForFunction(() => {
      const v = document.querySelector("video");
      return v.currentTime >= 22 && !v.seeking;
    });
    for (const time of [8, 12, 20, 24, 32, 36, 40]) {
      await p.locator(`button[data-time="${time}"]`).click();
      await p.waitForFunction((t) => {
        const v = document.querySelector("video");
        return !v.seeking && v.currentTime >= t && v.currentTime < t + 3;
      }, time);
    }
    await p.waitForFunction(() =>
      document.querySelector("#result").textContent.includes("Code Reviewer"),
    );
    for (const [i, r] of JSON.parse(read("proof.json")).entries()) {
      await p.locator('button[data-step="' + i + '"]').click();
      assert.deepEqual(JSON.parse(await p.locator("#sample").textContent()), r);
    }
    const roles = JSON.parse(read("roster.json"));
    let count = 0;
    for (const b of await p.locator("#layers button").all()) {
      await b.click();
      for (const item of await p.locator("#roster button").all()) {
        await item.click();
        const slug = await item.getAttribute("data-role");
        const r = roles.find((r) => r.slug === slug);
        assert.equal(await p.locator("#profile h3").textContent(), r.name);
        await item.locator("img").evaluate((img) => img.decode());
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth === innerWidth,
          ),
        );
        count++;
      }
    }
    assert.equal(count, 28);
    console.log("verified", width, count);
    await p.close();
  }
} finally {
  await browser.close();
}
