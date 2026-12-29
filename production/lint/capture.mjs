import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/cart-"),
  path = cwd + "/cart.kujo";
try {
  const before = `func total(price, qty) {
    let discount := 5
    return price * qty
}
print(total(12, 3))
`;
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
  const run = () => call("run cart.kujo"),
    lint = () => call("lint cart.kujo --json");
  const steps = [
    run(),
    lint(),
    call("lint cart.kujo --fix --json"),
    lint(),
    run(),
  ];
  writeFileSync(path, before.replace("price * qty", "price * qty - discount"));
  steps.push(lint(), run());
  const data = JSON.stringify({ version, steps }, null, 2) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(data, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", data);
} finally {
  rmSync(cwd, { recursive: true });
}
