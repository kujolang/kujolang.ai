import { mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const tool = resolve(process.argv[2], "bin/changebucket");
const cwd = mkdtempSync(tmpdir() + "/docs-review-");
try {
  function call(name, args, exit = 0) {
    const { stdout, stderr, status } = spawnSync(name, args, {
      cwd,
      encoding: "utf8",
      env: {
        PATH: process.env.PATH,
        HOME: cwd,
        LANG: "en_US.UTF-8",
        GIT_CONFIG_NOSYSTEM: "1",
      },
    });
    assert.equal(status, exit, stderr);
    return stdout.trimEnd();
  }
  const git = (...args) => call("git", args);
  const file = "locales/es.json",
    doc = "locales/en.json";
  const old = "Save",
    fixed = "Save draft";
  const write = (f, t) =>
    writeFileSync(cwd + "/" + f, JSON.stringify(t, null, 2) + "\n");
  git("init", "-q", "-b", "main");
  mkdirSync(cwd + "/locales");
  write(doc, { save: old });
  write(file, { save: "Guardar", cancel: "Cancelar", close: "Cerrar" });
  git("add", doc, file);
  git(
    "-c",
    "user.name=Demo",
    "-c",
    "user.email=demo@example.test",
    "commit",
    "-qm",
    "Start example",
  );
  write(doc, { save: fixed });
  rmSync(cwd + "/" + file);
  const args = ["check", "--no-deletes", "--json"];
  function inspect(exit) {
    const diff = git("diff", "--no-color");
    const result = JSON.parse(call(tool, args, exit));
    delete result.generated_at;
    assert.equal(git("diff", "--no-color"), diff);
    return { exit, diff, result };
  }
  const before = inspect(1);
  assert.deepEqual(
    before.result.files
      .filter((f) => f.status === "deleted")
      .map((f) => f.path),
    [file],
  );
  git("restore", "--", file);
  const after = inspect(0);
  assert.deepEqual(git("diff", "--name-only"), doc);
  const proof =
    JSON.stringify(
      {
        command: ["changebucket", ...args].join(" "),
        old,
        fixed,
        before,
        after,
      },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(proof, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", proof);
} finally {
  rmSync(cwd, { recursive: true });
}
