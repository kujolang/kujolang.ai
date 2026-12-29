import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Hermes.mp4";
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
  proof.map((r) => r.exit_code),
  [1, 0],
);
assert.deepEqual(
  proof.map((r) => r.summary.total_findings),
  [7, 6],
);
assert.deepEqual(
  proof[0].findings.filter((f) => f.id !== "version-inconsistency"),
  proof[1].findings,
);
assert.notEqual(proof[0].receipt_id, proof[1].receipt_id);
for (const r of proof) {
  assert(r.verified);
  assert.equal(r.ability, "kujo.concord.artifacts.scan");
}
