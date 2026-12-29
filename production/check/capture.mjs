import {
  mkdtempSync,
  writeFileSync,
  readFileSync,
  rmSync,
  readdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/kujo-check-");
const file = "report.kujo",
  source = 'let report := "Ready"\nwrite_file("report.txt", report';
function sample(code, mode = "check") {
  writeFileSync(cwd + "/" + file, code);
  const args = mode === "check" ? ["check", file, "--json"] : ["run", file];
  const { status, stdout, stderr, error } = spawnSync("kujo", args, {
    cwd,
    encoding: "utf8",
  });
  if (error) throw error;
  return {
    code,
    command: "kujo " + args.join(" "),
    exit: status,
    stdout: stdout.trim(),
    stderr: stderr.trim(),
    files: readdirSync(cwd).sort(),
  };
}
try {
  const before = sample(source + "\n");
  assert.equal(before.exit, 3);
  assert.match(before.stderr, /KUJOPARSE001/);
  assert.ok(
    before.stderr.includes(
      "Expected ')' to close function call arguments but found Eof",
    ),
  );
  assert.ok(before.code.trimEnd().endsWith("report"));
  const after = sample(before.code.trimEnd() + ")\n");
  assert.equal(after.exit, 0);
  assert.equal(JSON.parse(after.stdout).status, "ok");
  assert.deepEqual(before.files, [file]);
  assert.deepEqual(after.files, [file]);
  const run = sample(after.code, "run");
  assert.equal(run.exit, 0);
  run.content = readFileSync(cwd + "/report.txt", "utf8");
  assert.equal(run.content, "Ready");
  const result = JSON.stringify({ before, after, run }, null, 2) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
