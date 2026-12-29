import { readFileSync as read, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const { chromium } = await import("playwright-core");
const url = "https://kujo-vision-111.devio-digital.workers.dev/";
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
const part = await fetch(url + "Vision.mp4", {
  headers: { Range: "bytes=7000-7999" },
});
assert.equal(part.status, 206);
assert.ok(
  Buffer.from(await part.arrayBuffer()).equals(
    read("Vision.mp4").subarray(7000, 8000),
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
        v.duration === 40 &&
        v.textTracks[0].cues?.length === 10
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
    for (const time of [8, 12, 20, 28, 32]) {
      await p.locator(`button[data-time="${time}"]`).click();
      await p.waitForFunction((t) => {
        const v = document.querySelector("video");
        return !v.seeking && v.currentTime >= t && v.currentTime < t + 3;
      }, time);
    }
    await p.waitForFunction(() =>
      document.querySelector("#result").textContent.includes("offscreen"),
    );
    const { blocks } = JSON.parse(read("proof.json"));
    assert.equal(await p.locator("#question").textContent(), blocks[4].text);
    for (const i of [1, 3, 1]) {
      await p.locator('button[data-step="' + i + '"]').click();
      await p.evaluate(() => document.querySelector("#shot").decode());
      assert.equal(
        await p.locator("#shot").getAttribute("src"),
        blocks[i].file,
      );
      assert.equal(
        await p.locator("#result").textContent(),
        blocks[i].visible ? "Merge is visible" : "Merge is offscreen",
      );
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
      );
    }
    console.log("verified", width);
    await p.close();
  }
} finally {
  await browser.close();
}
