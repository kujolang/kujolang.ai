import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { once } from "node:events";
import { createServer } from "node:http";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/kujo-routes-");
const received = [];
const server = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  received.push({
    path: req.url,
    method: req.method,
    bytes: Buffer.byteLength(body),
  });
  if (req.url === "/team/move") {
    res.writeHead(307, { Location: "/other/chat" });
    res.end();
    return;
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      model: "local-fixture",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "Build 42 passed." },
          finish_reason: "stop",
        },
      ],
    }),
  );
});
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const port = server.address().port;
  const policy = "http://127.0.0.1:" + port + "/team/";
  writeFileSync(
    cwd + "/demo.kujo",
    readFileSync(new URL("./demo.kujo", import.meta.url), "utf8").replace(
      ":38768",
      ":" + port,
    ),
  );
  const { stdout } = await promisify(execFile)("kujo", ["run", "demo.kujo"], {
    cwd,
    env: {
      HOME: cwd,
      PATH: process.env.PATH,
      KUJO_AI_ALLOWED_ENDPOINTS: policy,
    },
  });
  const attempts = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  console.log(
    JSON.stringify({ allowedPrefix: "/team/", attempts, received }, null, 2),
  );
  assert.deepEqual(
    received.map((r) => r.path),
    ["/team/chat", "/team/move"],
  );
  assert.deepEqual(
    attempts.map((r) => r.kind || r.message),
    ["Build 42 passed.", "endpoint_denied", "endpoint_denied"],
  );
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
