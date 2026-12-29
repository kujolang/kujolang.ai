import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Lint.mp4";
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
const [first, warning, fix, afterFix, unchanged, corrected, last] = proof.steps;
assert.equal(first.result, "36");
assert.equal(first.result, unchanged.result);
assert.deepEqual(warning.result, fix.result);
assert.equal(warning.result[0].rule_id, "unused-variable");
assert.equal(warning.result[0].line, 2);
assert.equal(warning.file, first.file);
assert.equal(fix.file.split("\n")[1], warning.result[0].fix.replacement_line);
assert.deepEqual(afterFix.result, []);
assert.deepEqual(corrected.result, []);
assert.equal(last.result, "31");
assert.ok(proof.steps.every((step) => step.exit === 0));
