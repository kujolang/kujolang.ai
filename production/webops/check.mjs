import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "WebOps.mp4";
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
assert.equal(proof.verification.ok, true);
assert.equal(proof.verification.files, 75);
assert.equal(proof.recordedRun.status, "approval_required");
assert.deepEqual(proof.recordedRun.counts, {
  before: 5,
  after: 0,
  pages: 3,
  repaired: 5,
});
assert.equal(proof.clicks.before.status, 404);
assert.equal(proof.clicks.candidate.status, 200);
assert.equal(proof.clicks.before.href, "services-old.html");
assert.equal(proof.clicks.candidate.href, "services.html");
assert.deepEqual(proof.findings.map((f) => f.kind).sort(), [
  "broken_link",
  "description",
  "description",
  "image_alt",
  "title",
]);
