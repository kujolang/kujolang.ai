import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { once } from "node:events";
import assert from "node:assert/strict";
const repo = process.argv[2],
  scratch = mkdtempSync(tmpdir() + "/kujo-converter-");
const show = (rev, path) =>
  execFileSync("git", ["-C", repo, "show", rev + ":" + path]);
const ref = "8c9d6bc2c4716893fdc91d6e14815cd9f7eba92d";
const record = JSON.parse(show(ref, "docs/GITHUB-ISSUE-QUALIFICATION.json"));
const packet = record.completedQualification.unpublishedPrPacket;
const { baseCommit, headCommit } = packet;
const captures = {};
mkdirSync("frames", { recursive: true });
const b = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  for (const stage of ["seed", "math", "fixed"]) {
    const dir = scratch + "/" + stage;
    mkdirSync(dir + "/public", { recursive: true });
    for (const file of [
      "public/index.html",
      "public/style.css",
      "server.mjs",
      "public/app.js",
    ]) {
      const rev =
        stage === "seed" || (stage === "math" && file === "public/app.js")
          ? baseCommit
          : headCommit;
      const path = "examples/converter/" + file,
        bytes = show(rev, path);
      const mapped = packet.mapping.find((v) => v.path === path);
      if (mapped)
        assert.equal(
          createHash("sha256").update(bytes).digest("hex"),
          rev === baseCommit ? mapped.seedSha256 : mapped.approvedSha256,
        );
      writeFileSync(dir + "/" + file, bytes);
    }
    const { createServer } = await import(dir + "/server.mjs");
    const server = createServer().listen(0, "127.0.0.1");
    await once(server, "listening");
    try {
      const p = await b.newPage({
        viewport: { width: 790, height: 338 },
        deviceScaleFactor: 2,
      });
      const url = "http://127.0.0.1:" + server.address().port;
      const shoot = async (key) => {
        await p.mouse.move(0, 0);
        await p.screenshot({ path: "frames/" + stage + key + ".png" });
      };
      const submit = async (n) => {
        await p.fill("input", String(n));
        await p.click("button");
      };
      const wait = async (n) =>
        p.waitForFunction(
          (v) => document.querySelector("#result").textContent === v,
          n + " °F",
        );
      await p.goto(url);
      await submit(0);
      await wait(stage === "seed" ? 99 : 32);
      await shoot("Zero");
      const row = (captures[stage] = { zero: await p.innerText("#result") });
      if (stage !== "seed") {
        await p.reload();
        let release, ready;
        const paused = new Promise((r) => (release = r)),
          started = new Promise((r) => (ready = r));
        await p.route("**/api/convert?celsius=0", async (route) => {
          const response = await route.fetch();
          ready();
          await paused;
          await route.fulfill({ response });
        });
        await submit(0);
        await started;
        await shoot("Pending");
        await submit(100);
        await wait(212);
        await shoot("New");
        row.newResult = await p.innerText("#result");
        const done = p.waitForEvent("requestfinished", (r) =>
          r.url().endsWith("celsius=0"),
        );
        release();
        await done;
        await p.waitForTimeout(350);
        row.afterLateReply = await p.innerText("#result");
        assert.equal(
          row.afterLateReply,
          stage === "fixed" ? "212 °F" : "32 °F",
        );
        await shoot("Late");
      }
      await p.close();
    } finally {
      server.closeAllConnections();
      server.close();
    }
  }
  writeFileSync(
    "proof.json",
    JSON.stringify(
      {
        issue: record.issue,
        baseCommit,
        headCommit,
        math: "Corrected server paired with original browser code",
        order: ["submit 0", "submit 100", "deliver 100", "deliver 0"],
        captures,
        attempts: record.attempts.map((a) => a.outcome),
        deploymentAuthorized: record.deploymentAuthorized,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await b.close();
  rmSync(scratch, { recursive: true, force: true });
}
