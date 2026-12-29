import { registerKujoPi, runStreamingCommand } from "./src/extension.ts";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
const cwd = resolve(process.argv[2]);
const tools = new Map(),
  commands = new Map();
let active = ["read"];
const host = {
  registerCommand: (name, def) => commands.set(name, def),
  registerTool: (t) => tools.set(t.name, t),
  on() {},
  appendEntry() {},
  getActiveTools: () => [...active],
  setActiveTools: (next) => {
    active = [...next];
  },
};
registerKujoPi(host as any, runStreamingCommand);
const ctx = { cwd, isProjectTrusted: () => true, ui: { notify() {} } };
await commands.get("kujo").handler("enable kujo_scent", ctx);
assert(active.includes("kujo_scent"));
const input = { task: "Review the telemetry implementation", path: "src" };
const response = await tools
  .get("kujo_scent")
  .execute("film", input, undefined, undefined, ctx);
assert.equal(response.details.status, "success");
const files = execFileSync("git", ["ls-files"], { cwd, encoding: "utf8" })
  .trim()
  .split("\n");
const { budget, estimated_tokens, selected_files, context_json, context_md } =
  JSON.parse(response.details.output);
assert.equal(context_json, null);
assert.equal(context_md, null);
assert.equal(
  execFileSync("git", ["status", "--porcelain"], { cwd, encoding: "utf8" }),
  "",
);
console.log(
  JSON.stringify(
    {
      tool: "kujo_scent",
      input,
      files,
      budget,
      estimated_tokens,
      selected_files,
    },
    null,
    2,
  ),
);
