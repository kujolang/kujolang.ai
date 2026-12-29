import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import assert from "node:assert/strict";
const root = resolve(process.argv[2]),
  base = resolve(process.argv[3]),
  dir = mkdtempSync(tmpdir() + "/cmd-film-"),
  project = dir + "/project",
  home = dir + "/home";
const env = { ...process.env, KUJO_CMD_PROJECT: project, KUJO_CMD_HOME: home };
const run = (cmd, ...args) =>
  execFileSync(cmd, args, { cwd: project, env, encoding: "utf8" }).trim();
const cli = (...args) =>
  JSON.parse(
    run(
      process.execPath,
      root + "/bin/kujo-cmd.mjs",
      ...args,
      "--project",
      project,
      "--json",
    ),
  );
const proof = {
  revision: "f2c35c2d1fbbae8f26da85372e5288333b9f3058",
  profiles: {},
  calls: [],
};
try {
  mkdirSync(project);
  mkdirSync(home);
  run("git", "init", "-q");
  for (const op of [">", ">="]) {
    writeFileSync(
      project + "/cart.js",
      "export const free = total => total " + op + " 50;\n",
    );
    if (op === ">") {
      run("git", "add", ".");
      run(
        "git",
        "-c",
        "user.name=Fixture",
        "-c",
        "user.email=fixture@example.org",
        "commit",
        "-qm",
        "Cart",
      );
    }
  }
  proof.diff = run("git", "diff", "cart.js").split("\n").slice(-2);
  assert(cli("setup", "--source-root", base).ok);
  for (const profile of ["Essentials", "Review", "Ship", "Full"]) {
    if (profile !== "Essentials")
      assert(cli("profile", "kujo.profile." + profile.toLowerCase()).ok);
    const child = spawn(process.execPath, [root + "/bin/kujo-cmd-mcp.mjs"], {
      cwd: project,
      env,
      stdio: ["pipe", "pipe", "inherit"],
    });
    const lines = createInterface({ input: child.stdout })[
      Symbol.asyncIterator
    ]();
    let id = 0;
    async function rpc(method, params = {}) {
      child.stdin.write(
        JSON.stringify({ id: ++id, jsonrpc: "2.0", method, params }) + "\n",
      );
      const reply = JSON.parse((await lines.next()).value);
      assert.equal(reply.id, id);
      assert(!reply.error);
      return reply.result;
    }
    try {
      await rpc("initialize", { protocolVersion: "2025-11-25" });
      proof.profiles[profile] = (await rpc("tools/list")).tools.map(
        (t) => t.name,
      );
      if (profile === "Essentials")
        for (const [name, args] of [
          ["kujo_patchbrief_summarize", { format: "json" }],
          ["kujo_shipcheck_scan", {}],
          [
            "kujo_scout_inspect",
            {
              quick: true,
              output_dir: ".kujo/scout",
              _kujo: { invocationId: "scout-1", idempotencyKey: "scout-1" },
            },
          ],
        ]) {
          const result = (
            await rpc("tools/call", { name, arguments: { path: ".", ...args } })
          ).structuredContent;
          const data = result.receipt.result?.structured;
          const evidence =
            data?.files?.find((f) => f.path === "cart.js") ??
            data?.checks?.find((c) => c.name === "readme");
          proof.calls.push({
            evidence,
            status: result.receipt.status,
            name,
            args: { path: ".", ...args },
            ok: result.ok,
            code: result.code,
            receipt: result.receipt?.receipt_id,
          });
        }
      if (profile === "Essentials") {
        const lookup = (
          await rpc("tools/call", {
            name: "kujo_ability_receipts",
            arguments: { limit: 10 },
          })
        ).structuredContent;
        proof.verified = proof.calls
          .slice(0, 2)
          .every((c) =>
            lookup.receipt.result.receipts.some(
              (r) => r.receipt_id === c.receipt,
            ),
          );
        assert(proof.verified);
      }
    } finally {
      child.kill();
    }
  }
  writeFileSync("proof.json", JSON.stringify(proof, null, 2) + "\n");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
