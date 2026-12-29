import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "ChangeBucket.mp4";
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
assert.deepEqual([proof.before.exit, proof.after.exit], [1, 0]);
assert.equal(proof.before.result.budget.passed, false);
assert.deepEqual(
  proof.before.result.files
    .filter((f) => f.status === "deleted")
    .map((f) => f.path),
  ["locales/es.json"],
);
assert.equal(proof.after.result.budget.passed, true);
assert.deepEqual(
  proof.after.result.files.map((f) => f.path),
  ["locales/en.json"],
);
assert.ok(proof.after.diff.includes(proof.fixed));
