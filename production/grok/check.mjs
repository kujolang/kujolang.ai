import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "GrokBuild.mp4";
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
assert.deepEqual(
  proof.map((r) => r.files),
  [["README.md", "package-lock.json", "package.json"], ["README.md"]],
);
assert.equal(
  new Set(proof.flatMap((r) => r.tools.map((t) => t.receipt_id))).size,
  4,
);
for (const r of proof) {
  assert.equal(r.tools.length, 2);
  assert.match(r.diff, /\+Quick start/);
  for (const t of r.tools) {
    assert.equal(t.status, "succeeded");
    assert.equal(t.product_summary.files_changed, r.files.length);
    assert.equal(t.product_summary.lines_added, r.files.length);
  }
}
