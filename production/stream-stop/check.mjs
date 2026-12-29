import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Stream.mp4";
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
for (let i = 0; i < 2; i++) {
  const live = exec("kujo", ["run", "demo.kujo"], { encoding: "utf8" })
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  assert.deepEqual(live, proof);
  assert.equal(live[0].baseline, 64);
  assert.equal(live.at(-1).delivered, 4);
  assert.deepEqual(
    live.slice(1, -1).map((r) => r.stop),
    [false, false, false, true],
  );
  assert(!live.slice(1, -1).some((r) => r.delta.includes("tests/")));
  assert.equal(live.at(-1).preview, "--- /dev/null\n+++ b/tests/extra.kujo\n");
}
