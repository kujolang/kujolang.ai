import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import assert from "node:assert/strict";
const root = resolve(process.argv[2]),
  base = resolve(process.argv[3]),
  dir = mkdtempSync(tmpdir() + "/oc-film-"),
  project = dir + "/project",
  home = dir + "/home";
const { specialists } = await import(root + "/lib/specialists.mjs");
const env = {
  ...process.env,
  KUJO_OPENCODE_PROJECT: project,
  KUJO_OPENCODE_HOME: home,
};
const run = (cmd, ...args) =>
  execFileSync(cmd, args, { cwd: project, env, encoding: "utf8" }).trim();
const cli = (...args) =>
  JSON.parse(
    run(
      process.execPath,
      root + "/bin/kujo-opencode.mjs",
      ...args,
      "--project",
      project,
      "--json",
    ),
  );
const proof = { specialists: specialists.map((x) => x.id), runs: [] };
try {
  mkdirSync(project);
  mkdirSync(home);
  run("git", "init", "-q");
  const write = (path, data) =>
    writeFileSync(project + "/" + path, data + "\n");
  write("README.md", "# Convert\n\nRun node convert.js");
  write("VERSION", "1.0.0");
  write("convert.js", "console.log(32 * 1.8 + 32)");
  mkdirSync(project + "/tests");
  write(
    "tests/convert.test.js",
    'require("node:assert").equal(32*1.8+32,89.6)',
  );
  const commit = () => {
    run("git", "add", ".");
    run(
      "git",
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.org",
      "commit",
      "-qm",
      "Fixture",
    );
  };
  commit();
  assert(cli("setup", "--source-root", base).ok);
  assert(cli("profile", "kujo.profile.ship").ok);
  const child = spawn(process.execPath, [root + "/bin/kujo-opencode-mcp.mjs"], {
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
    const tool = (await rpc("tools/list")).tools.find((t) =>
      t.name.includes("shipcheck"),
    );
    proof.tool = tool.name;
    for (const step of [0, 1]) {
      if (step) {
        write(
          "CHANGELOG.md",
          "# Changelog\n\n## 1.0.0\n\nInitial conversion support.",
        );
        commit();
      }
      const res = (
        await rpc("tools/call", { name: tool.name, arguments: { path: "." } })
      ).structuredContent;
      assert(res.ok);
      const { receipt_id, status, result } = res.receipt;
      const { checks, summary } = result.structured;
      proof.runs.push({ receipt_id, status, checks, summary });
    }
  } finally {
    child.kill();
  }
  console.log(JSON.stringify(proof, null, 2));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
