import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Context.mp4";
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
const live = exec("kujo", ["run", "demo.kujo"], { encoding: "utf8" })
  .trim()
  .split("\n")
  .map((s) => JSON.parse(s));
assert.deepEqual(live, proof);
const fit = live.find((r) => r.budget === 512);
assert.deepEqual(
  [fit.before, fit.after, fit.count, fit.dropped, fit.kept],
  [2543, 503, 128, 102, 26],
);
assert.equal(Math.round(100 * (1 - fit.after / fit.before)), 80);
for (const row of live) {
  assert.equal(row.fits, row.after <= row.budget);
  assert.equal(row.count, row.kept + row.dropped);
  assert.equal(row.first.content, "Never deploy without approval.");
  assert.equal(row.last.content, "Can we ship build 64?");
}
assert.equal(live[0].decision, "STOP");
assert.equal(live[1].kept, 2);
