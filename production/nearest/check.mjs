import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Nearest.mp4";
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
const [pool, ...rows] = live;
assert.deepEqual(rows[0].context, ["Slow sign-in", "Session timeout"]);
assert.equal(pool.titles.length, 12);
for (const { query, k, hits, context } of rows) {
  const expected = pool.vectors
    .map((v, index) => ({
      index,
      score:
        v.reduce((a, x, j) => a + x * query[j], 0) /
        (Math.hypot(...query) * Math.hypot(...v)),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  assert.deepEqual(
    context,
    expected.map((h) => pool.titles[h.index]),
  );
  expected.forEach((h, i) => assert(Math.abs(h.score - hits[i].score) < 1e-12));
}
