import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { createServer } from "node:http";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
const received = [];
const server = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const prompt = JSON.parse(body).messages.at(-1).content;
  received.push({ job: Number(req.headers["x-request-id"]), prompt });
  const content = "Fixture reply " + received.length;
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      model: "review-fixture",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content },
          finish_reason: "stop",
        },
      ],
    }),
  );
});
try {
  server.listen(38677, "127.0.0.1");
  await once(server, "listening");
  const { stdout } = await promisify(execFile)(
    "kujo",
    ["run", fileURLToPath(new URL("./demo.kujo", import.meta.url))],
    {
      env: {
        PATH: process.env.PATH,
        KUJO_AI_ALLOWED_ENDPOINTS: "http://127.0.0.1:38677/v1",
      },
    },
  );
  const rows = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  assert.equal(rows.length, 101);
  const batch = rows.slice(0, 100);
  const stats = {
    jobs: batch.length,
    posts: received.filter((x) => x.job <= 100).length,
    reused: batch.filter((r) => r.reused).length,
  };
  assert.deepEqual(stats, { jobs: 100, posts: 10, reused: 90 });
  assert.deepEqual(
    received.map((x) => x.job),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 101],
  );
  for (const [j, row] of batch.entries()) {
    assert.equal(row.key, batch[j % 10].key);
    assert.equal(row.reply, "Fixture reply " + ((j % 10) + 1));
  }
  assert(!batch.some((row) => row.key === rows[100].key));
  assert.equal(rows[100].reply, "Fixture reply 11");
  console.log(JSON.stringify({ stats, received, rows }, null, 2));
} finally {
  server.close();
}
