import fs from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
const [dir, repos] = process.argv.slice(2);
const read = (p) => fs.readFileSync(p, "utf8");
const pi = JSON.parse(
  read(join(dir, "pirun2")).replace(/^Kujo demo: success\s*/, ""),
);
const { receipt: r } = JSON.parse(read(join(dir, "open")));
const kiro = JSON.parse(
  read(
    join(repos, "kujo-kiro/demo/walkthrough/evidence/pricing-demo-run.json"),
  ),
).scenarios;
const hermes = read(
  join(repos, "kujo-hermes/demo/checkout-video/evidence/VERIFICATION.md"),
);
assert.match(hermes, /2 passed \/ 1 failed/);
assert.match(hermes, /3 passed \/ 0 failed/);
const records = {
  Pi: {
    file: pi.files[0].path,
    files: pi.summary.files_changed,
    additions: pi.summary.lines_added,
    deletions: pi.summary.lines_deleted,
  },
  OpenCode: {
    ability: r.ability_id,
    status: r.status,
    receipt: r.receipt_id,
    ...r.result.structured.summary,
  },
  Hermes: { before: "2 passed / 1 failed", after: "3 passed / 0 failed" },
  Kiro: { passed: kiro.passed.status, changed: kiro.changed_artifact.status },
};
fs.writeFileSync("evidence.json", JSON.stringify(records, null, 2) + "\n");
