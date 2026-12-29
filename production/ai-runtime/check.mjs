import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "AI.mp4";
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
  [1920, 1080, "24/1", 960, 40, 2, "mov_text"],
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
assert.equal(proof.calls.length, 10);
assert.equal(proof.runs.length, 2);
assert.equal(proof.runs[0], proof.runs[1]);
const r = proof.results;
assert.deepEqual(
  [r.estimate, r.fitted, r.dropped, r.blocks, r.valid, r.chunks, r.steps],
  ["51", "16", "2", "2", "true", "2", "2"],
);
assert.equal(
  JSON.parse(readFileSync("fixtures/" + r.hash + ".json")).request_meta.surface,
  "ai_chat",
);
assert.equal(r.loop, "12 tests passed.");
assert.equal(r.vector, "[0.5, 1, 2.25]");
