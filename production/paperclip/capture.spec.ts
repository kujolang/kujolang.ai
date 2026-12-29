import { tmpdir } from "node:os";
import { it, expect } from "vitest";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { captureFailure } from "../src/features/failure/capture.js";
import { parsePluginConfig } from "../src/config/schema.js";
it("keeps the useful failure and removes the synthetic marker", async () => {
  const dir = mkdtempSync(tmpdir() + "/shipping-");
  writeFileSync(
    dir + "/shipping.test.js",
    `
const total=50, shipping=total>50?0:5
if(shipping!==0){
console.error('FAIL  shipping at $50')
console.error('Expected $0, received $'+shipping)
console.error('Authorization: Bearer demo.fake.marker')
process.exitCode=1
}`,
  );
  const run = spawnSync(process.execPath, ["shipping.test.js"], {
    cwd: dir,
    encoding: "utf8",
  });
  rmSync(dir, { recursive: true, force: true });
  expect(run.status).toBe(1);
  const { failure, redaction, evidence } = await captureFailure({
    companyId: "demo",
    projectId: "cart",
    title: "Shipping threshold",
    command: "node shipping.test.js",
    exitCode: run.status!,
    log: run.stderr,
    config: parsePluginConfig({
      runtime: { binary: process.env.KUJO_BIN, allowSystemPathFallback: false },
    }),
  });
  const result = JSON.stringify({ failure, redaction, evidence }, null, 2);
  expect(result).not.toContain("demo.fake.marker");
  expect(result).toContain("received $5");
  writeFileSync("result.json", result + "\n");
}, 30000);
