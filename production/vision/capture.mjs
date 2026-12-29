import { chromium } from "playwright-core";
import { readFileSync as read, writeFileSync as write } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const inputs = {};
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 500 },
    deviceScaleFactor: 2,
  });
  for (const [label, width] of [
    ["before", "520px"],
    ["after", "100%"],
  ]) {
    await page.setContent(`<!doctype html><style>
@font-face{font-family:Departure;src:url(data:font/woff2;base64,${read("DepartureMono-Regular.woff2").toString("base64")})}
*{box-sizing:border-box}body{margin:0;font:16px Departure;color:#090909}
header,footer,section{display:flex;align-items:center;justify-content:space-between;padding:0 18px}
header{height:64px;color:white;background:black;font-size:18px}
main{padding:23px 18px;height:347px}
h1{font:28px/1.3 Departure;margin:10px 0 24px}
section{height:48px;padding:0;border-top:1px solid}
footer{border-top:2px solid;height:89px;width:${width}}
button{width:112px;height:48px;background:black;color:white;font:18px Departure;border:0}
</style><header>Pull requests<span>#42</span></header><main>REVIEW REQUEST<h1>Fix cart totals<br>after discounts</h1>
<section>Checks<span>12 passed</span></section><section>Reviews<span>2 approved</span></section><section>Files changed<span>3</span></section>
</main><footer>Ready to merge<button>Merge</button></footer>`);
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => {
      const { left, right } = document
        .querySelector("button")
        .getBoundingClientRect();
      return {
        viewport: innerWidth,
        width: document.querySelector("footer").offsetWidth,
        left,
        right,
        visible: left >= 0 && right <= innerWidth,
      };
    });
    assert.equal(metrics.visible, label === "after");
    const png = await page.screenshot({ path: label + ".png" });
    inputs[label] = {
      ...metrics,
      url: "data:image/png;base64," + png.toString("base64"),
    };
  }
  write("inputs.json", JSON.stringify(inputs) + "\n");
} finally {
  await browser.close();
}
