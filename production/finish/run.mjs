import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { createServer } from "node:http";
import { mkdtempSync, writeFileSync, rmSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const run = promisify(execFile);
const cwd = mkdtempSync(tmpdir() + "/kujo-finish-");
const files = [
  ["total.kujo", "return price", "return price * count"],
  ["test.kujo", "print(total(8, 1) == 8)", "print(total(8, 3) == 24)"],
];
const diffs = files.map(([name, old, next]) =>
  [
    "diff --git a/" + name + " b/" + name,
    "--- a/" + name,
    "+++ b/" + name,
    ...(name === "total.kujo"
      ? [
          "@@ -1,3 +1,3 @@",
          " func total(price, count) {",
          "-    " + old,
          "+    " + next,
          " }",
        ]
      : ["@@ -1 +1 @@", "-" + old, "+" + next]),
    "",
  ].join("\n"),
);
let calls = 0;
const server = createServer((req, res) => {
  req.resume();
  const i = calls++;
  const choice = {
    index: 0,
    message: {
      role: "assistant",
      content: i === 0 ? diffs[0] : diffs.join(""),
    },
  };
  if (i < 2) choice.finish_reason = i === 0 ? "length" : "stop";
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ model: "patch-fixture", choices: [choice] }));
});
try {
  server.listen(38684, "127.0.0.1");
  await once(server, "listening");
  copyFileSync("demo.kujo", cwd + "/demo.kujo");
  for (const [name, old] of files)
    writeFileSync(
      cwd + "/" + name,
      name === "total.kujo"
        ? "func total(price, count) {\n    " + old + "\n}\n"
        : old + "\n",
    );
  const env = {
    HOME: cwd,
    PATH: process.env.PATH,
    KUJO_AI_ALLOWED_ENDPOINTS: "http://127.0.0.1:38684/v1",
  };
  const { stdout } = await run("kujo", ["run", "demo.kujo"], { cwd, env });
  const rows = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  assert.equal(calls, 3);
  assert.deepEqual(
    rows.map((r) => r.finish_reason),
    ["length", "stop", null],
  );
  assert.deepEqual(
    rows.map((r) => r.decision),
    ["HOLD", "REVIEW", "HOLD"],
  );
  for (const [i, row] of rows.entries()) {
    assert.equal(row.status, 200);
    assert.equal(row.patch, i === 0 ? diffs[0] : diffs.join(""));
    writeFileSync(cwd + "/change.diff", row.patch);
    await run("git", ["apply", "--check", "change.diff"], { cwd, env });
    row.applies = true;
    row.files = row.patch
      .split("\n")
      .filter((s) => s.startsWith("+++ b/"))
      .map((s) => s.slice(6));
  }
  console.log(JSON.stringify(rows, null, 2));
} finally {
  server.close();
  rmSync(cwd, { recursive: true, force: true });
}
