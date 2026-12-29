import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
  readdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { promisify } from "node:util";
import { once } from "node:events";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/replay-");
const fixed = readFileSync("order.kujo", "utf8");
const broken = fixed.replace('order["boxes"] * ', "");
const response = {
  model: "order-fixture",
  choices: [
    {
      index: 0,
      message: { role: "assistant", content: '{"boxes":3,"each":8}' },
      finish_reason: "stop",
    },
  ],
};
let requests = 0;
const server = createServer((req, res) => {
  requests++;
  req.resume();
  res.sendDate = false;
  res.writeHead(200, {
    "Content-Type": "application/json",
    Connection: "close",
  });
  res.end(JSON.stringify(response));
});
async function run(source, record = false) {
  writeFileSync(cwd + "/order.kujo", source);
  const env = {
    PATH: process.env.PATH,
    HOME: cwd,
    ...(record
      ? { KUJO_AI_RECORD: "tapes" }
      : { KUJO_AI_REPLAY: "tapes", KUJO_AI_REPLAY_MODE: "strict" }),
  };
  const { stdout } = await promisify(execFile)("kujo", ["run", "order.kujo"], {
    cwd,
    env,
    timeout: 5000,
  });
  return stdout.trim();
}
try {
  mkdirSync(cwd + "/tapes");
  server.listen(38741, "127.0.0.1");
  await once(server, "listening");
  const recorded = await run(broken, true);
  assert.equal(recorded, "8");
  assert.equal(requests, 1);
  await new Promise((resolve) => server.close(resolve));
  const [file] = readdirSync(cwd + "/tapes");
  const raw = readFileSync(cwd + "/tapes/" + file, "utf8");
  const cassette = JSON.parse(raw);
  assert.equal(file, cassette.request_meta.hash + ".json");
  const replayed = await run(broken);
  assert.equal(replayed, recorded);
  const totals = [];
  for (let n = 0; n < 100; n++) {
    const value = await run(fixed);
    assert.equal(value, "24");
    totals.push(+value);
  }
  const changed = fixed.replace("3 boxes", "4 boxes");
  const miss = await run(changed);
  assert.match(miss, /replay_miss/);
  assert.deepEqual(readdirSync(cwd + "/tapes"), [file]);
  assert.equal(raw, readFileSync(cwd + "/tapes/" + file, "utf8"));
  const result =
    JSON.stringify(
      { requests, file, recorded, replayed, totals, miss, broken, fixed },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify")) {
    assert.equal(result, readFileSync("proof.json", "utf8"));
    assert.equal(raw, readFileSync("tapes/" + file, "utf8"));
  } else {
    mkdirSync("tapes", { recursive: true });
    writeFileSync("tapes/" + file, raw);
    writeFileSync("proof.json", result);
  }
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
