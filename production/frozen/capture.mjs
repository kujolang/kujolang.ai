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
const cwd = mkdtempSync(tmpdir() + "/frozen-");
const source =
  '[package]\nname = "shop"\nversion = "1.0.0"\n\n[dependencies]\nreceipts = "1.2.0"\n';
const write = (s) => writeFileSync(cwd + "/kujo.toml", s);
const read = (file) => readFileSync(cwd + "/" + file, "utf8");
function sample(frozen) {
  const args = ["package-install"];
  if (frozen) args.push("--frozen");
  const { status, stdout, stderr, error } = spawnSync("kujo", args, {
    cwd,
    encoding: "utf8",
  });
  if (error) throw error;
  return {
    command: "kujo " + args.join(" "),
    exit: status,
    stdout: stdout.trim(),
    stderr: stderr.trim(),
    lock: read("kujo.lock"),
    manifest: read("kujo.toml"),
  };
}
try {
  write(source);
  const initial = sample(false);
  const upgrade = source.replace("1.2.0", "1.3.0");
  write(upgrade);
  const before = sample(true);
  assert.equal(before.exit, 4);
  assert.match(before.stderr, /dependencies are out of date/);
  assert.equal(before.lock, initial.lock);
  assert.equal(before.manifest, upgrade);
  assert.deepEqual(readdirSync(cwd).sort(), ["kujo.lock", "kujo.toml"]);
  const repair = sample(false);
  assert.equal(repair.exit, 0);
  assert.equal(repair.lock, before.lock.replace("1.2.0", "1.3.0"));
  const diff = spawnSync("diff", ["-u", "-", "kujo.lock"], {
    cwd,
    input: before.lock,
    encoding: "utf8",
  })
    .stdout.split("\n")
    .slice(2)
    .filter((l) => /^[+-]/.test(l));
  assert.equal(diff.length, 2);
  const after = sample(true);
  assert.equal(after.exit, 0);
  assert.equal(after.lock, repair.lock);
  assert.equal(after.manifest, upgrade);
  const result =
    JSON.stringify({ initial, before, repair, diff, after }, null, 2) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
