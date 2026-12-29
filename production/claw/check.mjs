import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "OpenClaw.mp4";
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
const [before, checkBefore, after, checkAfter, format] = proof.results;
assert.equal(proof.original.trimEnd() + ")\n", proof.revised);
assert.equal(before.finding_count, 2);
assert.deepEqual(
  before.findings.map((f) => [f.code, f.line, f.column]),
  [
    ["KUJOLSP001", 3, 6],
    ["KUJOPARSE001", 4, 1],
  ],
);
assert.equal(checkBefore.valid, false);
assert.equal(after.finding_count, 0);
assert.equal(checkAfter.valid, true);
assert.equal(checkAfter.statements, 3);
assert.equal(checkAfter.instructions, 13);
assert.equal(format.formatted_source, proof.revised);
for (const [i, r] of proof.results.entries()) {
  assert(r.ok);
  assert.equal(r.source_executed, false);
  assert.equal(
    r.document_sha256,
    createHash("sha256")
      .update(i < 2 ? proof.original : proof.revised)
      .digest("hex"),
  );
}
