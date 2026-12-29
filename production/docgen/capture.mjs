import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/docgen-");
const args = [
  "docgen",
  "shipping.js",
  "--emit-ai-tasks",
  "--fail-on-undocumented",
  "--format",
  "all",
  "--no-builtins",
  "--out-dir",
  "out",
];
const source =
  'export function shippingDays(zone) {\n  return zone === "local" ? 2 : 5;\n}\n';
function run(code) {
  writeFileSync(cwd + "/shipping.js", code);
  const r = spawnSync("kujo", args, { cwd, encoding: "utf8" });
  if (r.error) throw r.error;
  const read = (file) =>
    readFileSync(cwd + "/out/" + file, "utf8").replaceAll(cwd, "<demo>");
  return {
    code,
    exit: r.status,
    error: r.stderr.trim(),
    tasks: read("docgen-ai-tasks.md"),
    gaps: JSON.parse(read("docgen-gaps.json")),
    markdown: read("docgen.md"),
  };
}
try {
  const before = run(source);
  const [task] = before.gaps;
  assert.equal(task.symbol_name, "shippingDays");
  assert.equal(task.source_path, "shipping.js");
  assert.equal(task.line, 1);
  assert.match(
    task.bounded_source_context.join("\n"),
    /zone === "local" \? 2 : 5/,
  );
  const doc = [
    "/**",
    " * Returns 2 days for local, 5 otherwise.",
    " * ```js",
    ' * shippingDays("local") // 2',
    " * ```",
    " */",
    "",
  ].join("\n");
  const after = run(doc + source);
  assert.deepEqual([before.exit, after.exit, after.gaps.length], [1, 0, 0]);
  const result =
    JSON.stringify(
      { command: "kujo " + args.join(" "), before, after },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
