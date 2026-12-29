import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";
const root = mkdtempSync(tmpdir() + "/make-"),
  cwd = root + "/shop";
let server;
try {
  mkdirSync(cwd);
  const write = (f, s) => writeFileSync(cwd + "/" + f, s);
  const pkg = {
    name: "shop",
    version: "1.0.0",
    scripts: { test: "node --test", build: "node build.js" },
  };
  write("package.json", JSON.stringify(pkg, null, 2));
  write("README.md", "# Shipping\nFree shipping from $50.\n");
  write(
    "shipping.js",
    "module.exports = subtotal => subtotal >= 50 ? 0 : 5;\n",
  );
  write("build.js", 'require("./shipping.js");\n');
  const tests =
    'const test=require("node:test"),assert=require("node:assert/strict"),shipping=require("./shipping.js")\ntest("Below threshold",()=>assert.equal(shipping(49),5))\ntest("Free shipping",()=>assert.equal(shipping(50),0))\n';
  write("shipping.test.js", tests);
  const run = (exe, ...args) =>
    execFileSync(exe, args, { cwd, encoding: "utf8" });
  const command = "kujo mcp make --no-ai --validate";
  const output = run(...command.split(" ")).replaceAll(cwd, "<shop>");
  assert.match(output, /Validation failed checks: 0/);
  const folder = ".mcp/generated-server/",
    file = folder + "mcp-server.json";
  const config = JSON.parse(readFileSync(cwd + "/" + file));
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  socket.close();
  await once(socket, "close");
  assert.equal(config.http.host, "127.0.0.1");
  config.http.port = port;
  write(file, JSON.stringify(config));
  const start = "kujo run " + folder + "src/server.kujo --interpreter";
  server = spawn("kujo", start.split(" ").slice(1), {
    cwd,
    stdio: ["ignore", "ignore", "inherit"],
  });
  let id = 0;
  async function rpc(method, params = {}) {
    const body = JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params });
    for (let i = 0; i < 60; i++) {
      try {
        const response = await fetch("http://127.0.0.1:" + port + "/mcp/v1", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          signal: AbortSignal.timeout(3000),
        });
        const json = await response.json();
        assert.equal(json.id, id);
        assert.ok(json.result, JSON.stringify(json.error));
        return json.result;
      } catch (e) {
        if (
          server.exitCode !== null ||
          i === 59 ||
          e.cause?.code !== "ECONNREFUSED"
        )
          throw e;
        await delay(80);
      }
    }
  }
  await rpc("initialize", {
    protocolVersion: "2025-11-25",
    capabilities: {},
    clientInfo: { name: "demo", version: "1.0" },
  });
  const tools = (await rpc("tools/list")).tools.map((t) => t.name).sort();
  const resources = (await rpc("resources/list")).resources.length;
  const prompts = (await rpc("prompts/list")).prompts.length;
  const name = "list_available_scripts";
  assert.ok(tools.includes(name));
  const scripts = (await rpc("tools/call", { name, arguments: {} }))
    .structuredContent.scripts;
  const chosen = scripts.find((s) => s.name === "test");
  assert.equal(chosen.command, "node --test");
  assert.equal(chosen.source, "package.json");
  const report = run(...chosen.command.split(" "));
  assert.match(report, /pass 2/);
  assert.match(report, /fail 0/);
  const summary = report
    .split("\n")
    .filter((s) => / (pass|fail|tests) \d+$/.test(s));
  const result =
    JSON.stringify(
      {
        pkg,
        tests,
        command,
        output,
        start,
        tools,
        resources,
        prompts,
        name,
        scripts,
        summary,
      },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  if (server && server.exitCode === null) {
    server.kill();
    await once(server, "exit");
  }
  rmSync(root, { recursive: true, force: true });
}
