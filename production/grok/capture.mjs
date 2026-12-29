import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
assert(process.env.KUJO_GROKBUILD_STATE, "Set KUJO_GROKBUILD_STATE to a disposable directory before capture.");
const plugin = resolve(process.argv[2]);
const { mcpClient } = await import(join(plugin, "tests/client.mjs"));
const project = mkdtempSync(join(tmpdir(), "grok-sample-"));
const git = (...args) =>
  execFileSync("git", ["-C", project, ...args], { encoding: "utf8" }).trim();
const write = (file, line) => writeFileSync(join(project, file), line + "\n");
let client;
try {
  git("init", "-q");
  write("README.md", "Quick strat");
  write("package.json", '{"dependencies":{"demo":"1.0.0"}}');
  write(
    "package-lock.json",
    '{"lockfileVersion":3,"packages":{"node_modules/demo":{"version":"1.0.0"}}}',
  );
  git("add", ".");
  git(
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.org",
    "commit",
    "-qm",
    "Fixture",
  );
  execFileSync(
    process.execPath,
    ["src/bootstrap/setup.mjs", "setup", "--workspace", project],
    { cwd: plugin },
  );
  client = await mcpClient(plugin, process.env, [
    { uri: pathToFileURL(project).href },
  ]);
  write("README.md", "Quick start");
  write("package.json", '{"dependencies":{"demo":"2.0.0"}}');
  write(
    "package-lock.json",
    '{"lockfileVersion":3,"packages":{"node_modules/demo":{"version":"2.0.0"}}}',
  );
  const runs = [];
  for (const step of [0, 1]) {
    if (step) git("restore", "--", "package.json", "package-lock.json");
    const run = {
      diff: git("diff", "--no-color"),
      files: git("diff", "--name-only").split("\n"),
      tools: [],
    };
    for (const id of [
      "kujo.patchbrief.changes.summarize",
      "kujo.changebucket.changes.measure",
    ]) {
      const invoked = await client.call("kujo_execute", { id, input: {} });
      assert(invoked.ok, JSON.stringify(invoked));
      const { evidence } = await client.call("kujo_receipts", {
        invocation_id: invoked.evidence.invocation_id,
      });
      assert.equal(evidence.sha256, invoked.evidence.sha256);
      run.tools.push(evidence);
    }
    runs.push(run);
  }
  console.log(JSON.stringify(runs, null, 2));
} finally {
  if (client) await client.close();
  rmSync(project, { recursive: true, force: true });
}
