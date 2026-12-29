import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { createServer } from "node:http";
import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
const inputs = JSON.parse(read("inputs.json"));
const requests = [];
const server = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  requests.push(JSON.parse(body));
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      model: "local-receiver",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "Payload received." },
          finish_reason: "stop",
        },
      ],
    }),
  );
});
try {
  server.listen(38682, "127.0.0.1");
  await once(server, "listening");
  const { stdout } = await promisify(execFile)("kujo", ["run", "demo.kujo"], {
    env: {
      PATH: process.env.PATH,
      KUJO_AI_ALLOWED_ENDPOINTS: "http://127.0.0.1:38682/v1",
    },
  });
  assert.equal(stdout.trim(), "Payload received.");
  assert.equal(requests.length, 1);
  const { messages } = requests[0];
  assert.equal(messages.length, 1);
  assert.equal(messages[0].role, "user");
  const blocks = messages[0].content;
  assert.deepEqual(
    blocks.map((b) => b.type),
    ["text", "image_url", "text", "image_url", "text"],
  );
  for (const [i, label] of [
    [1, "before"],
    [3, "after"],
  ]) {
    const { url, ...metrics } = inputs[label];
    const image = blocks[i].image_url;
    assert.equal(image.detail, "high");
    assert.equal(image.url, url);
    assert.deepEqual(
      Buffer.from(url.split(",")[1], "base64"),
      read(label + ".png"),
    );
    blocks[i] = {
      type: "image_url",
      file: label + ".png",
      detail: image.detail,
      ...metrics,
    };
  }
  console.log(
    JSON.stringify(
      { requests: requests.length, role: messages[0].role, blocks },
      null,
      2,
    ),
  );
} finally {
  server.close();
}
