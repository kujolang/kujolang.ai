import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const kujo = (...args) =>
  execFileSync("kujo", args, {
    encoding: "utf8",
    env: {
      PATH: process.env.PATH,
      KUJO_AI_REPLAY: "fixtures",
      KUJO_AI_REPLAY_MODE: "strict",
    },
  }).trim();
const runs = [kujo("run", "demo.kujo"), kujo("run", "demo.kujo")];
assert.equal(...runs);
assert.ok(!runs[0].includes("error="));
const results = Object.fromEntries(
  runs[0].split("\n").map((line) => line.split("=")),
);
results.deltas = runs[0]
  .split("\n")
  .filter((x) => x.startsWith("delta="))
  .map((x) => x.slice(6));
delete results.delta;
const calls = [
  ...new Set(readFileSync("demo.kujo", "utf8").match(/\bai_\w+(?=\()/g)),
];
const data =
  JSON.stringify(
    { version: kujo("--version"), calls, mode: "strict replay", runs, results },
    null,
    2,
  ) + "\n";
if (process.argv.includes("--verify"))
  assert.equal(data, readFileSync("proof.json", "utf8"));
else writeFileSync("proof.json", data);
