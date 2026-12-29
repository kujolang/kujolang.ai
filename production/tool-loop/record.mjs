import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
  cpSync,
  mkdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { once } from "node:events";
import { createServer } from "node:http";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/tool-loop-");
const calls = ["tests", "approval"].map((name, i) => ({
  id: "call_" + (i + 1),
  type: "function",
  function: { name, arguments: "{}" },
}));
const requests = [];
const server = createServer(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  requests.push(JSON.parse(raw));
  const first = requests.length === 1;
  const message = first
    ? { role: "assistant", content: null, tool_calls: calls }
    : { role: "assistant", content: "Hold build 42. Approval is pending." };
  res.sendDate = false;
  res.writeHead(200, {
    "Content-Type": "application/json",
    Connection: "close",
  });
  res.end(
    JSON.stringify({
      model: "build-fixture",
      choices: [
        { index: 0, message, finish_reason: first ? "tool_calls" : "stop" },
      ],
    }),
  );
});
try {
  server.listen(38871, "127.0.0.1");
  await once(server, "listening");
  mkdirSync(cwd + "/tapes");
  writeFileSync(
    cwd + "/demo.kujo",
    readFileSync("demo.kujo", "utf8").replace(
      '"mode":"strict"',
      '"mode":"record"',
    ),
  );
  const { stdout } = await promisify(execFile)("kujo", ["run", "demo.kujo"], {
    cwd,
    env: { HOME: cwd, PATH: process.env.PATH },
  });
  console.log(stdout);
  assert.equal(requests.length, 2);
  assert.deepEqual(
    requests[1].messages
      .filter((m) => m.role === "tool")
      .map((m) => [m.tool_call_id, m.content]),
    [
      ["call_1", "passed"],
      ["call_2", "pending"],
    ],
  );
  cpSync(cwd + "/tapes", "tapes", { recursive: true });
  writeFileSync(
    "proof.json",
    JSON.stringify({ requests, output: JSON.parse(stdout) }, null, 2) + "\n",
  );
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
