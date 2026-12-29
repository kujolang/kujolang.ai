import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { createServer } from "node:http";
import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
  mkdirSync,
  cpSync,
} from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const chunks = [
  "--- /dev/null\n",
  "+++ b/",
  "te",
  "sts/extra.kujo\n",
  "@@ -0,0 +1,59 @@\n",
  ...Array.from({ length: 59 }, (_, j) => "+assert_total(" + j + ")\n"),
];
const server = createServer((req, res) => {
  req.resume();
  res.sendDate = false;
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    Connection: "close",
  });
  for (const content of chunks)
    res.write(
      "data: " +
        JSON.stringify({
          choices: [{ index: 0, delta: { content }, finish_reason: null }],
        }) +
        "\n\n",
    );
  res.end("data: [DONE]\n\n");
});
const cwd = mkdtempSync(tmpdir() + "/stream-");
try {
  server.listen(38679, "127.0.0.1");
  await once(server, "listening");
  mkdirSync(cwd + "/tapes");
  const source = readFileSync("demo.kujo", "utf8").replace(
    '"mode":"strict"',
    '"mode":"record"',
  );
  writeFileSync(
    cwd + "/demo.kujo",
    source.split("match ai_stream_chat(prompt, options, inspect)")[0],
  );
  const { stdout } = await promisify(execFile)("kujo", ["run", "demo.kujo"], {
    cwd,
    env: { HOME: cwd, PATH: process.env.PATH },
  });
  console.log(stdout);
  assert.equal(JSON.parse(stdout).baseline, 64);
  cpSync(cwd + "/tapes", "tapes", { recursive: true });
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
