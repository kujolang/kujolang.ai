import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "VideoOps.mp4";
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
for (const [key, dims] of [
  ["wide", [1920, 1080]],
  ["tall", [1080, 1920]],
]) {
  const run = proof[key];
  assert.deepEqual([run.width, run.height], dims);
  assert.equal(run.frames, 360);
  assert.equal(run.scenes.length, 4);
  assert.equal(run.handoffs.length, 6);
  assert.equal(run.technical, "PASS");
  assert.equal(run.playback, "REVIEW_INCOMPLETE");
}
assert.match(proof.tall.revision, /too small/);
assert.notEqual(proof.first.sha256, proof.tall.sha256);
