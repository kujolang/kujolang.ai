import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const root = resolve(process.argv[2]);
const { validateBrief, validatePlan } = await import(
  root + "/src/contracts.mjs"
);
const { compileTemplate } = await import(root + "/src/template.mjs");
const json = (file) => JSON.parse(read(root + "/" + file));
const hash = (file) =>
  createHash("sha256")
    .update(read(root + "/" + file))
    .digest("hex");
const catalog = json("assets/catalog.json").assets;
const results = {};
mkdirSync("frames", { recursive: true });
for (const [format, id] of Object.entries({
  wide: "launch",
  first: "social-first-attempt",
  tall: "social",
})) {
  const dir = "docs/examples/software-factory-" + id + "/";
  const plan = json(dir + "plan.json"),
    run = json(dir + "run.json"),
    decision = json(dir + "decision.json");
  const digest = hash(dir + "draft.mp4");
  assert.equal(digest, decision.candidate_sha256);
  assert.equal(digest, run.candidateSha256);
  const metadata = JSON.parse(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_streams",
      "-of",
      "json",
      root + "/" + dir + "draft.mp4",
    ]),
  ).streams;
  assert.equal(metadata.length, 1);
  const { width, height, duration, nb_frames } = metadata[0];
  assert.deepEqual(
    [width, height, +duration, +nb_frames],
    [plan.width, plan.height, 12, 360],
  );
  const row = {
    run: run.id,
    width,
    height,
    frames: +nb_frames,
    sha256: digest,
    technical: decision.technical,
    playback: decision.perceptual,
    revision: run.revisionReason,
  };
  if (format !== "first") {
    const brief = validateBrief(json("examples/" + id + "-brief.json"));
    validatePlan(plan, brief);
    const assets = brief.assetIds.map((key) => {
      const a = catalog.find((a) => a.id === key);
      assert.equal(hash("assets/" + a.file), a.sha256);
      return { ...a, src: "assets/" + a.file };
    });
    const files = compileTemplate(plan, assets);
    row.scenes = Object.keys(files).filter((k) =>
      k.startsWith("compositions/"),
    );
    assert.equal(row.scenes.length, 4);
    row.handoffs = run.stages.map((st) => {
      assert.equal(st.status, "completed");
      return st.role;
    });
    row.inputs = assets.map((a) => a.id);
  }
  results[format] = row;
}
write("proof.json", JSON.stringify(results, null, 2) + "\n");
