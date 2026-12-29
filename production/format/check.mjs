import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Format.mp4";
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
const [first, check, preview, write, recheck, last] = proof.steps;
assert.equal(first.result, "36");
assert.equal(last.result, first.result);
assert.equal(first.file, check.file);
assert.equal(first.file, preview.file);
assert.equal(preview.result.formatted_source, write.file);
assert.equal(write.file, last.file);
assert.deepEqual(
  proof.steps.slice(1, 5).map((s) => s.result.status),
  ["needs_formatting", "preview", "written", "already_formatted"],
);
assert.deepEqual(
  proof.steps.map((s) => s.exit),
  [0, 4, 0, 0, 0, 0],
);
