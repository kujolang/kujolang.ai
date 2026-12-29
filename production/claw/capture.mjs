import { resolve } from "node:path";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const state = mkdtempSync(tmpdir() + "/openclaw-film-");
process.env.KUJO_OPENCLAW_STATE = state;
try {
  const { default: plugin } = await import(
    resolve(process.argv[2], "index.mjs")
  );
  const tools = new Map();
  plugin.register({
    pluginConfig: { reviewAgents: ["demo"] },
    registerTool(factory, opts) {
      tools.set(opts.name, factory);
    },
    on() {},
  });
  const tool = tools
    .get("kujo_source_inspect")
    .create({
      agentId: "demo",
      sandboxed: false,
      sessionId: "fixture",
      assertInvocationCurrent() {},
    });
  const original = "let price := 25\nlet qty := 3\nprint(price * qty\n";
  const revised = original.trimEnd() + ")\n";
  const results = [];
  for (const [document, operation] of [
    [original, "diagnostics"],
    [original, "check"],
    [revised, "diagnostics"],
    [revised, "check"],
    [revised, "format"],
  ]) {
    const { details } = await tool.execute("demo-" + results.length, {
      operation,
      document,
    });
    results.push(details);
  }
  console.log(JSON.stringify({ original, revised, results }, null, 2));
} finally {
  rmSync(state, { recursive: true, force: true });
}
