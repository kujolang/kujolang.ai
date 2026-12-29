import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/rename-");
const args = [
  "lsp-rename",
  "cart.kujo",
  "--line",
  "1",
  "--column",
  "5",
  "--new-name",
  "unit_price",
  "--json",
];
const code =
  'let price := 25\nlet item := {"price": price}\nprint(item)\nprint(price * 3)\n';
const run = (...args) => execFileSync("kujo", args, { cwd, encoding: "utf8" });
function sample(file, code) {
  writeFileSync(cwd + "/" + file, code);
  return { code, output: run("run", file).trim() };
}
try {
  const before = sample("cart.kujo", code);
  const naive = sample("all.kujo", code.replaceAll("price", "unit_price"));
  const plan = JSON.parse(run(...args));
  assert.equal(readFileSync(cwd + "/cart.kujo", "utf8"), code);
  assert.equal(plan.edit_count, 3);
  const rows = code.split("\n");
  for (const { line, column, new_name, old_name } of plan.edits) {
    assert.equal(old_name, "price");
    assert.equal(new_name, "unit_price");
    const s = rows[line - 1],
      i = column - 1;
    assert.equal(s.slice(i, i + 5), "price");
    rows[line - 1] = s.slice(0, i) + new_name + s.slice(i + 5);
  }
  assert.equal(rows.join("\n"), plan.updated_source);
  assert.ok(plan.updated_source.includes('{"price": unit_price}'));
  const after = sample("updated.kujo", plan.updated_source);
  assert.equal(before.output, after.output);
  assert.notEqual(before.output, naive.output);
  const result =
    JSON.stringify(
      { command: "kujo " + args.join(" "), before, naive, plan, after },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
