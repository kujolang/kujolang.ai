import { execFileSync as exec } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const file = "ToolLoop.mp4";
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
  exec("kujo", ["run", "demo.kujo"], { encoding: "utf8" }),
);
assert.deepEqual(live, proof.output);
assert.equal(live.ready, false);
assert.equal(live.reply.steps, 2);
assert.equal(live.reply.message, "Hold build 42. Approval is pending.");
const [start, follow] = proof.requests;
assert.deepEqual(start.messages, live.reply.messages.slice(0, 1));
assert.deepEqual(follow.messages, live.reply.messages.slice(0, 4));
assert.deepEqual(start.tools, follow.tools);
const calls = follow.messages[1].tool_calls;
assert.deepEqual(
  calls.map((x) => x.id),
  ["call_1", "call_2"],
);
for (const [j, call] of calls.entries()) {
  const msg = follow.messages[j + 2];
  assert.deepEqual(msg, {
    role: "tool",
    name: call.function.name,
    tool_call_id: call.id,
    content: live.results[call.function.name],
  });
}
