import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  mkdtempSync,
  writeFileSync,
  readFileSync,
  rmSync,
  readdirSync,
  mkdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { once } from "node:events";
import { createServer } from "node:http";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/labels-");
const source = readFileSync("demo.kujo", "utf8");
const server = createServer((req, res) => {
  req.resume();
  res.sendDate = false;
  res.writeHead(200, {
    "Content-Type": "application/json",
    Connection: "close",
  });
  res.end(
    JSON.stringify({
      model: "label-fixture",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: '{"copies":500}' },
          finish_reason: "stop",
        },
      ],
    }),
  );
});
try {
  server.listen(38746, "127.0.0.1");
  await once(server, "listening");
  mkdirSync(cwd + "/tapes");
  writeFileSync(
    cwd + "/demo.kujo",
    source.replace('"mode": "strict"', '"mode": "record"'),
  );
  const { stdout } = await promisify(execFile)("kujo", ["run", "demo.kujo"], {
    cwd,
    env: { HOME: cwd, PATH: process.env.PATH },
  });
  const results = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  assert.equal(results[0].input.copies, 500);
  assert.equal(results[0].queue.length, 0);
  assert.equal(results[1].queue.length, 5);
  const [file] = readdirSync(cwd + "/tapes");
  const raw = readFileSync(cwd + "/tapes/" + file);
  mkdirSync("tapes", { recursive: true });
  writeFileSync("tapes/" + file, raw);
  writeFileSync("proof.json", JSON.stringify(results, null, 2) + "\n");
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
