import { spawnSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const pb = resolve(process.argv[2], "patchbrief.kujo");
const root = mkdtempSync(tmpdir() + "/shipping-"),
  cwd = root + "/checkout";
try {
  mkdirSync(cwd);
  const call = (name, args, shouldFail = false) => {
    const { status, stdout, stderr } = spawnSync(name, args, {
      cwd,
      encoding: "utf8",
      env: {
        PATH: process.env.PATH,
        HOME: root,
        LANG: "en_US.UTF-8",
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_AUTHOR_DATE: "2026-01-01T12:00:00Z",
        GIT_COMMITTER_DATE: "2026-01-01T12:00:00Z",
      },
    });
    if (shouldFail) {
      assert.ok(status > 0);
      assert.match(stdout + stderr, /Assertion failed/);
      return { exit: status, diagnostic: "Assertion failed" };
    }
    assert.equal(status, 0, stdout + stderr);
    return stdout.trim();
  };
  const git = (...args) => call("git", args);
  const brief = (...args) =>
    call("kujo", ["run", pb, "--isolated-imports", "--", ...args]);
  const staged = () => git("diff", "--cached", "--name-only").split("\n");
  git("init", "-q", "-b", "main");
  for (const folder of ["src", "tests"]) mkdirSync(cwd + "/" + folder);
  const file = "src/shipping.kujo",
    test = "tests/shipping.kujo";
  const original =
    "export func shipping_fee(total) {\n    if total > 50 { return 0 }\n    return 5\n}\n";
  const fixed = original.replace(">", ">=");
  const checks =
    "from src.shipping import shipping_fee\nassert(shipping_fee(50) == 0)\nassert(shipping_fee(49) == 5)\nassert(shipping_fee(51) == 0)\n";
  writeFileSync(cwd + "/" + file, original);
  writeFileSync(cwd + "/tests/shipping.out", "");
  git("add", file, "tests/shipping.out");
  git(
    "-c",
    "user.name=Demo",
    "-c",
    "user.email=demo@example.test",
    "commit",
    "-qm",
    "Add shipping rule",
  );
  writeFileSync(cwd + "/" + test, checks);
  const baseline = call("kujo", ["run", test], true);
  const red = call("kujo", ["test"], true);
  writeFileSync(cwd + "/" + file, fixed);
  git("add", file);
  const before = staged();
  const untracked = git("ls-files", "--others", "--exclude-standard");
  assert.equal(untracked, test);
  const summary = JSON.parse(brief("summarize", "--format", "json"));
  const extra = summary.files
    .map((x) => x.path)
    .filter((path) => !before.includes(path));
  assert.deepEqual(extra, [test]);
  const suggestions = brief("suggest-tests");
  assert.match(suggestions, /kujo test/);
  call("kujo", ["run", test]);
  const passed = call("kujo", ["test"]);
  assert.match(passed, /Passed 1\/1 tests/);
  git("add", "--", test);
  const after = staged();
  const handoff = JSON.parse(brief("handoff", "--format", "json"));
  delete handoff.generated_at;
  const evidence = {
    original,
    fixed,
    checks,
    baseline,
    red,
    before,
    untracked,
    summary,
    extra,
    suggestions,
    passed: passed.split("\n").find((x) => x.includes("Passed 1/1 tests")),
    after,
    handoff,
  };
  const data = JSON.stringify(evidence, null, 2) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(data, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", data);
} finally {
  rmSync(root, { recursive: true });
}
