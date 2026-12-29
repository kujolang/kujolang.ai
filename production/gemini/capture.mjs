import { createServer } from "node:http";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const dir = mkdtempSync(tmpdir() + "/kujo-check-"),
  home = dir + "/home",
  cwd = dir + "/demo",
  host = resolve(process.argv[2], "src/host.mjs");
mkdirSync(home + "/.gemini", { recursive: true });
mkdirSync(cwd);
const reply = "Task complete.";
let requests = 0;
const server = createServer((req, res) => {
  req.resume();
  requests++;
  res.setHeader("Content-Type", "text/event-stream");
  res.end(
    "data: " +
      JSON.stringify({
        candidates: [
          {
            content: { role: "model", parts: [{ text: reply }] },
            finishReason: "STOP",
          },
        ],
        usageMetadata: {
          promptTokenCount: 1,
          candidatesTokenCount: 1,
          totalTokenCount: 2,
        },
      }) +
      "\n\n",
  );
});
try {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const env = {
    GEMINI_CLI_TRUST_WORKSPACE: "true",
    PATH: process.env.PATH,
    HOME: home,
    USERPROFILE: home,
    TMPDIR: dir,
    GEMINI_TELEMETRY_ENABLED: "false",
    GOOGLE_GEMINI_BASE_URL: "http://localhost:" + server.address().port,
    GEMINI_API_KEY: "fixture-noncredential",
  };
  writeFileSync(
    home + "/.gemini/settings.json",
    JSON.stringify({
      security: { auth: { selectedType: "gemini-api-key" } },
      telemetry: { enabled: false },
      general: { enablePromptCompletion: false },
    }),
  );
  async function run(...args) {
    const r = await promisify(execFile)(process.execPath, [host, ...args], {
      env,
      cwd,
      timeout: 90000,
    }).catch((err) => err);
    if (!r.stdout) throw Error(r.stderr || "Empty output");
    return { ...JSON.parse(r.stdout), exit: r.code ?? 0 };
  }
  const target = "ready\n",
    file = cwd + "/result.txt";
  writeFileSync(file, target);
  assert(
    (
      await run(
        "authorize",
        "result.txt",
        createHash("sha256").update(target).digest("hex"),
      )
    ).ok,
  );
  const runs = [];
  for (const content of ["ready", target]) {
    writeFileSync(file, content);
    let start = requests;
    const result = await run(
      "headless",
      "Report task completion for the local fixture.",
    );
    assert(result.receipt, JSON.stringify(result));
    assert(requests > start, JSON.stringify(result.receipt.agent));
    assert.equal(result.receipt.agent.completion, "reported");
    const lookup = await run("inspect", result.receipt_id);
    assert.deepEqual(lookup.receipt, result.receipt);
    runs.push({
      content,
      exit: result.exit,
      receipt_id: result.receipt_id,
      receipt: result.receipt,
    });
  }
  console.log(JSON.stringify({ reply, target, runs }, null, 2));
} finally {
  server.close();
  server.closeAllConnections();
  rmSync(dir, { recursive: true, force: true });
}
