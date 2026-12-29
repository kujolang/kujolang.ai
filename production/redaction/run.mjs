import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { createServer } from "node:http";
import {
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  mkdirSync,
  copyFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/mask-demo-");
const marker = "SYNTHETIC-DEMO-42";
let matched = false;
const server = createServer((req, res) => {
  req.resume();
  matched = req.headers.authorization === "Bearer " + marker;
  res.sendDate = false;
  res.writeHead(503, {
    "Content-Type": "application/json",
    Connection: "close",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
});
const body = JSON.stringify({
  error: { message: "Review unavailable for " + marker, code: "busy" },
});
try {
  server.listen(38683, "127.0.0.1");
  await once(server, "listening");
  mkdirSync(cwd + "/tapes");
  copyFileSync("demo.kujo", cwd + "/demo.kujo");
  const { stdout } = await promisify(execFile)("kujo", ["run", "demo.kujo"], {
    cwd,
    env: {
      HOME: cwd,
      PATH: process.env.PATH,
      DEMO_MARKER: marker,
      KUJO_AI_ALLOWED_ENDPOINTS: "http://127.0.0.1:38683/v1",
    },
  });
  const [config, error] = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  const tapes = readdirSync(cwd + "/tapes");
  assert.equal(tapes.length, 1);
  const cassette = JSON.parse(readFileSync(cwd + "/tapes/" + tapes[0]));
  assert(matched);
  assert.equal(config.agent.api_key, "***");
  assert.equal(error.http_status, 503);
  assert.equal(error.provider_code, "busy");
  assert.equal(error.body_excerpt, body.replace(marker, "[redacted]"));
  assert.equal(cassette.response.body, error.body_excerpt);
  const checks = [config, error, cassette].map((value) =>
    JSON.stringify(value).includes(marker),
  );
  assert.deepEqual(checks, [false, false, false]);
  console.log(
    JSON.stringify({ matched, checks, config, error, cassette }, null, 2),
  );
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
