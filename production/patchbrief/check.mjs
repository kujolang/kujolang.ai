import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "PatchBrief.mp4";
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
  [1920, 1080, "24/1", 864, 36, 2, "mov_text"],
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
assert.equal(proof.before.length, 1);
assert.equal(proof.summary.summary.files_changed, 2);
assert.deepEqual(proof.extra, ["tests/shipping.kujo"]);
assert.ok(proof.baseline.exit > 0 && proof.red.exit > 0);
assert.match(proof.passed, /Passed 1\/1/);
assert.deepEqual(proof.after, proof.handoff.files);
assert.equal(proof.after.length, 2);
assert.equal(proof.handoff.reviewer_checklist.length, 4);
