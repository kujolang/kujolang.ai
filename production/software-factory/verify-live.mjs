import { readFileSync as read, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const { chromium } = await import("playwright-core");
const url = "https://kujo-software-factory-8c9d6bc.devio-digital.workers.dev/";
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
const part = await fetch(url + "Software.mp4", {
  headers: { Range: "bytes=7000-7999" },
});
assert.equal(part.status, 206);
assert.ok(
  Buffer.from(await part.arrayBuffer()).equals(
    read("Software.mp4").subarray(7000, 8000),
  ),
);
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({ viewport: { width, height: 920 } });
    await p.goto(url, { waitUntil: "domcontentloaded" });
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
        v.duration === 32 &&
        v.textTracks[0].cues?.length === 8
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
    for (const time of [3.85, 15.95, 23.95]) {
      await p.locator(`button[data-time="${time}"]`).click();
      await p.waitForFunction((t) => {
        const v = document.querySelector("video");
        return !v.seeking && v.currentTime >= t && v.currentTime < t + 3;
      }, time);
    }
    for (const step of ["New", "Late"]) {
      await p.locator(`button[data-frame="${step}"]`).click();
      await p.waitForFunction(
        (key) =>
          ["math", "fixed"].every((id) => {
            const img = document.getElementById(id);
            return (
              img.src.endsWith(id + key + ".png") &&
              img.complete &&
              img.naturalWidth > 0
            );
          }),
        step,
      );
      assert.equal(
        (await p.locator("#outcome").innerText()).includes("32°F"),
        step === "Late",
      );
    }
    console.log("verified", width);
    await p.close();
  }
} finally {
  await browser.close();
}
