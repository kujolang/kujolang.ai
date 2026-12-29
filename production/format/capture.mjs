import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/cart-"),
  path = cwd + "/cart.kujo";
try {
  const before =
    "func total(price,qty){\nreturn price*qty\n}\nprint(total(12,3))\n";
  writeFileSync(path, before);
  function call(args, exit = 0) {
    const { status, stdout, stderr } = spawnSync("kujo", args.split(" "), {
      cwd,
      encoding: "utf8",
    });
    assert.equal(status, exit, stderr);
    return {
      command: "kujo " + args,
      exit: status,
      result: args.includes("--json") ? JSON.parse(stdout) : stdout.trim(),
      file: readFileSync(path, "utf8"),
    };
  }
  const version = call("--version").result;
  const steps = [
    call("run cart.kujo"),
    call("format cart.kujo --check --json", 4),
    call("format cart.kujo --json"),
    call("format cart.kujo --write --json"),
    call("format cart.kujo --check --json"),
    call("run cart.kujo"),
  ];
  const data = JSON.stringify({ version, steps }, null, 2) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(data, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", data);
} finally {
  rmSync(cwd, { recursive: true });
}
