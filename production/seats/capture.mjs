import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync, execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/kujo-seats-");
const code =
  'export func seats(sold) {\n    if sold > 186 { return "FULL" }\n    return "OPEN"\n}\n';
const test =
  "from booking import seats\nfor n in [185, 186, 187] {\n    print(n, seats(n))\n}\n";
const expected = "185 OPEN\n186 FULL\n187 FULL\n";
const file = "tests/seats.kujo";
function sample(source) {
  writeFileSync(cwd + "/booking.kujo", source);
  const output = execFileSync("kujo", ["run", file], { cwd, encoding: "utf8" });
  const { status, stdout, stderr, error } = spawnSync(
    "kujo",
    ["test", "--runtime", "vm"],
    { cwd, encoding: "utf8" },
  );
  if (error) throw error;
  assert.equal(readFileSync(cwd + "/tests/seats.out", "utf8"), expected);
  const clean = (s) => s.replace(/ \([0-9.]+(?:ms|s|µs)\)/g, "").trim();
  return {
    source,
    output,
    exit: status,
    stdout: clean(stdout),
    stderr: clean(stderr),
  };
}
try {
  mkdirSync(cwd + "/tests");
  writeFileSync(cwd + "/tests/seats.out", expected);
  writeFileSync(cwd + "/" + file, test);
  const before = sample(code);
  assert.equal(before.exit, 3);
  assert.match(before.stdout + before.stderr, /186 OPEN/);
  assert.equal(before.output, expected.replace("186 FULL", "186 OPEN"));
  const after = sample(code.replace("sold > 186", "sold >= 186"));
  assert.equal(after.exit, 0);
  assert.equal(after.output, expected);
  assert.match(after.stdout + after.stderr, /Passed 1\/1 tests/);
  const result =
    JSON.stringify(
      { test, command: "kujo test --runtime vm", expected, before, after },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
