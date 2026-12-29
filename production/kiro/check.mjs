import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Kiro.mp4";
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
const s = proof.scenarios;
assert.deepEqual(
  [
    s.initial,
    s.passed,
    s.changed_artifact,
    s.failed,
    s.changed_requirement,
    s.reverified,
  ].map((x) => x.status),
  [
    "implemented_unverified",
    "verified",
    "verification_stale",
    "verification_failed",
    "verification_stale",
    "verified",
  ],
);
assert.equal(s.passed.receipt_id, s.changed_artifact.receipt_id);
assert.equal(new Set(proof.receipts.map((x) => x.record.id)).size, 3);
for (const [i, { record }] of proof.receipts.entries()) {
  assert.equal(record.id, [s.passed, s.failed, s.reverified][i].receipt_id);
  assert.equal(
    record.checks[0].observed_sha256,
    createHash("sha256")
      .update(i === 1 ? "USD 75\n" : "USD 60\n")
      .digest("hex"),
  );
}
for (const {record,sha256} of proof.receipts) {
  assert.equal(createHash("sha256").update(JSON.stringify(record)).digest("hex"),sha256)
}
