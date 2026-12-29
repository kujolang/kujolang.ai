import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "OpenCode.mp4";
const [v, a, c] = JSON.parse(
  exec("ffprobe", ["-v", "error", "-show_streams", "-of", "json", file]),
).streams;
assert.deepEqual(
  [
    v.width,
    v.height,
    v.r_frame_rate,
    +v.nb_frames,
    +v.duration,
    a.channels,
    c.codec_name,
  ],
  [1920, 1080, "24/1", 768, 32, 2, "mov_text"],
);
const clean = (s) => s.toString().replace(/\s+/g, " ").trim();
const captions = exec("ffmpeg", [
  "-v",
  "error",
  "-i",
  file,
  "-map",
  "0:s:0",
  "-f",
  "srt",
  "-",
]);
assert.equal(clean(captions), clean(readFileSync("captions.srt")));
assert.equal(
  clean(captions.toString().replace(/^\d+\r?$|^.*-->.*$/gm, "")),
  clean(readFileSync("transcript.txt")),
);
console.log("Verified export, captions and transcript");
const proof = JSON.parse(readFileSync("proof.json"));
assert.equal(proof.tool, "kujo_shipcheck_scan");
assert.notEqual(proof.runs[0].receipt_id, proof.runs[1].receipt_id);
for (const [i, r] of proof.runs.entries()) {
  assert.equal(r.status, "succeeded");
  assert.equal(r.checks.length, 16);
  assert.equal(r.summary.gate_passed, i);
  assert.equal(r.summary.failed_errors, 1 - i);
  assert.equal(r.summary.warnings, 11);
  assert.equal(r.checks.find((x) => x.name === "changelog").passed, i);
}
assert.deepEqual(
  ...proof.runs.map((r) => r.checks.filter((c) => c.name !== "changelog")),
);
