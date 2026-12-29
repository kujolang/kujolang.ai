import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/kujo-actions-");
function kujo(...args) {
  const { status, stdout, stderr, error } = spawnSync("kujo", args, {
    cwd,
    encoding: "utf8",
  });
  if (error) throw error;
  return { exit: status, out: stdout.trim(), err: stderr.trim() };
}
try {
  const files = [],
    fixes = [];
  for (let n = 1; n <= 71; n++) {
    const file = "bill" + String(n).padStart(2, "0") + ".kujo";
    const clean =
      "let prices := [" + n + ", 10]\nprint(prices[0] + prices[1])\n";
    const input =
      n === 12
        ? clean.replace("10]", "10")
        : n === 38
          ? clean.replace(")", "")
          : n === 65
            ? clean + "}\n"
            : clean;
    writeFileSync(cwd + "/" + file, input);
    const check = kujo("check", file, "--json");
    files.push({ file, initial: check.exit, expected: n + 10 });
    if (!check.exit) continue;
    assert.equal(check.exit, 3);
    const command = "kujo lsp-code-actions " + file + " --json";
    const actions = kujo(...command.split(" ").slice(1));
    assert.equal(actions.exit, 0);
    const proposals = JSON.parse(actions.out);
    assert.equal(proposals.length, 1);
    const [action] = proposals;
    const rows = input.split("\n"),
      i = action.line - 1,
      j = action.column - 1;
    const before = rows[i],
      remove = action.kind === "quickfix.syntax.remove_unmatched_brace";
    if (remove) assert.equal(before[j], "}");
    else assert.ok(["]", ")"].includes(action.replacement));
    const after =
      before.slice(0, j) +
      action.replacement +
      before.slice(j + Number(remove));
    rows[i] = after;
    const fixed = rows.join("\n");
    assert.equal(fixed.trimEnd(), clean.trimEnd());
    writeFileSync(cwd + "/" + file, fixed);
    fixes.push({ file, command, diagnostic: check.err, action, before, after });
  }
  assert.equal(fixes.length, 3);
  for (const row of files) {
    const check = kujo("check", row.file, "--json");
    assert.equal(check.exit, 0);
    const run = kujo("run", row.file);
    assert.equal(run.exit, 0);
    assert.equal(run.out, String(row.expected));
    row.final = check.exit;
    row.actual = Number(run.out);
  }
  const result = JSON.stringify({ fixes, files }, null, 2) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
