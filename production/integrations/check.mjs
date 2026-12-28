import "./catalog.mjs";
import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Integrations.mp4";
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
  [1920, 1080, "24/1", 1152, 48, 2, "mov_text"],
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
const hosts = JSON.parse(readFileSync("proof.json"));
const byName = (name) => hosts.find((host) => host.name === name);
assert.equal(byName("Pi").start, byName("OpenCode").start);
for (const host of hosts) {
  assert.ok(host.start >= 0 && host.start + 0.35 < +v.duration, host.name);
}
for (const name of ["Pi", "OpenCode"]) {
  for (const term of ["PatchBrief", "ShipCheck", "receipts"]) {
    assert.ok(byName(name).description.includes(term), name + " " + term);
  }
}
