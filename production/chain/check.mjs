import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "Chain.mp4";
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
const proof = JSON.parse(readFileSync("proof.json"));
import Ajv from "ajv/dist/2020.js";
const validate = new Ajv().compile(
  JSON.parse(readFileSync("handoff.schema.json")),
);
const roles = JSON.parse(readFileSync("roster.json"));
assert.equal(new Set(roles.map((r) => r.slug)).size, 28);
assert.equal(new Set(roles.map((r) => r.layer)).size, 6);
const live = exec("kujo", ["run", "--untrusted", "demo.kujo"], {
  encoding: "utf8",
})
  .trim()
  .split("\n")
  .map((s) => JSON.parse(s));
assert.deepEqual(live, proof);
for (const [i, h] of live.entries()) {
  assert(validate(h), JSON.stringify(validate.errors));
  assert.equal(h.next_owner, live[i + 1]?.current_owner || "human");
  const role = roles.find((r) => r.slug === h.current_owner);
  assert(role.fields.every((f) => Object.hasOwn(h, f)));
  assert.equal(h.permission_mode, role.ceiling);
}
assert.deepEqual(live[3].evidence[0].sent, ["A17"]);
assert.equal(live[4].evidence[0].pass, false);
assert.deepEqual(
  live[6].evidence.map((r) => r.sent),
  [["A17"], ["A17", "B24"]],
);
assert(live[6].evidence.every((r) => r.pass));
