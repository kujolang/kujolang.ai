import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Reviews.mp4";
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
  [1920, 1080, "24/1", 960, 40, 2, "mov_text"],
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
const live = JSON.parse(
  exec(process.execPath, ["run.mjs"], { encoding: "utf8" }),
);
assert.deepEqual(live, proof);
assert.equal(new Set(live.rows.slice(0, 100).map((r) => r.key)).size, 10);
for (const row of live.rows) {
  assert.equal(row.key.length, 64);
  const sent = live.received.find((x) => x.job === row.job);
  if (row.reused) assert.equal(sent, undefined);
  else assert.equal(sent.prompt, "Review this diff:\n" + row.diff);
}
