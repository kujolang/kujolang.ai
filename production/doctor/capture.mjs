import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const root = mkdtempSync(tmpdir() + "/doctor-");
let cwd = root;
function execute(command, expected = 0) {
  const [exe, ...args] = command.split(" ");
  const { status, stdout, stderr, error } = spawnSync(exe, args, {
    cwd,
    encoding: "utf8",
  });
  if (error) throw error;
  assert.equal(status, expected, stderr);
  const result = command.endsWith("--json")
    ? JSON.parse(stdout)
    : stdout.trim();
  if (result.summary) {
    delete result.summary.duration_ms;
    delete result.summary.generated_at_ms;
  }
  return {
    command,
    exit: status,
    result: JSON.parse(JSON.stringify(result).replaceAll(root, "<demo>")),
  };
}
try {
  const setup = execute(
    "kujo agent new triage --provider fixture --no-git --json",
  );
  cwd += "/triage";
  const before = execute("kujo doctor agent --json", 1);
  const missing = before.result.checks.filter((c) => c.status === "fail");
  assert.deepEqual(missing.map((c) => c.id).sort(), [
    "agent.dependencies.agents-sdk",
    "agent.dependencies.ai-sdk",
    "agent.dependencies.eval",
  ]);
  assert.ok(
    missing.every(
      (c) => c.observed === "missing" && c.message.includes("kennel install"),
    ),
  );
  const install = execute("kennel install");
  const after = execute(before.command);
  assert.equal(after.result.summary.pass, 11);
  assert.equal(after.result.summary.fail, 0);
  const evaluation = execute("kujo agent eval --json");
  assert.equal(evaluation.result.summary.passed, 1);
  assert.equal(evaluation.result.summary.status, "PASS");
  const result =
    JSON.stringify({ setup, before, install, after, evaluation }, null, 2) +
    "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(root, { recursive: true, force: true });
}
