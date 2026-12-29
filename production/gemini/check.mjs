import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Gemini.mp4";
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
import { createHash } from "node:crypto";
const digest = (s) => createHash("sha256").update(s).digest("hex");
assert.deepEqual(
  proof.runs.map((r) => r.exit),
  [1, 0],
);
assert.equal(proof.target, "ready\n");
assert.equal(proof.runs[0].content, "ready");
assert.notEqual(...proof.runs.map((r) => r.receipt_id));
for (const [i, { content, receipt: r }] of proof.runs.entries()) {
  assert.equal(r.agent.completion, "reported");
  assert.equal(r.agent.host_exit_code, 0);
  assert.equal(r.verification, i ? "passed" : "failed");
  assert.equal(r.expected_sha256, digest(proof.target));
  assert.equal(r.observed_sha256, digest(content));
}
