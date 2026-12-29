import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { createServer } from "node:http";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
const received = [];
let start, elapsed;
const server = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const prompt = JSON.parse(body).messages.at(-1).content;
  const job = Number(prompt.split(" ").at(-1));
  const limited = job === 100 && start === undefined;
  received.push({ job, status: limited ? 429 : 200 });
  if (limited) {
    res.writeHead(429, {
      "Content-Type": "application/json",
      "Retry-After": "2",
    });
    start = performance.now();
    res.end(
      JSON.stringify({
        error: { code: "limit", message: "Please try again later." },
      }),
    );
    return;
  }
  if (job === 100) elapsed = performance.now() - start;
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      model: "review-fixture",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "Fixture reply " + job },
          finish_reason: "stop",
        },
      ],
    }),
  );
});
try {
  server.listen(38681, "127.0.0.1");
  await once(server, "listening");
  const { stdout } = await promisify(execFile)(
    "kujo",
    ["run", fileURLToPath(new URL("./demo.kujo", import.meta.url))],
    {
      env: {
        PATH: process.env.PATH,
        KUJO_AI_ALLOWED_ENDPOINTS: "http://127.0.0.1:38681/v1",
      },
    },
  );
  const rows = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  const { completed } = rows.pop();
  console.error("Observed delay (ms)", elapsed, rows.slice(-2));
  assert.equal(completed, 100);
  assert.equal(rows.length, 101);
  assert.deepEqual(
    received.map((r) => r.job),
    [...Array.from({ length: 100 }, (_, i) => i + 1), 100],
  );
  assert.ok(elapsed >= 2000);
  assert.deepEqual(rows[99], {
    job: 100,
    attempt: 1,
    kind: "rate_limited",
    http_status: 429,
    retry_after_ms: 2000,
  });
  for (const [i, row] of rows.entries()) {
    assert.equal(received[i].job, row.job);
    if (i !== 99) assert.equal(row.reply, "Fixture reply " + row.job);
  }
  console.log(JSON.stringify({ completed, received, rows }, null, 2));
} finally {
  server.close();
}
