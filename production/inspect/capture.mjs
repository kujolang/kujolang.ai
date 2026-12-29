import {
  mkdtempSync,
  mkdirSync,
  cpSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const root = mkdtempSync(tmpdir() + "/inspect-");
const command = "kujo agent inspect --json",
  source = root + "/intake",
  release = root + "/release";
const inspect = (cwd) => {
  const { contract, agent } = JSON.parse(
    execFileSync("kujo", ["agent", "inspect", "--json"], {
      cwd,
      encoding: "utf8",
    }),
  );
  return { contract, agent: { skills: agent.skills } };
};
try {
  execFileSync(
    "kujo",
    ["agent", "new", "intake", "--provider", "fixture", "--no-git"],
    { cwd: root },
  );
  for (const [name, rule] of Object.entries({
    "case-routing": "Route requests by topic.",
    "receipt-check": "Flag missing receipts.",
    "refund-review": "Compare the return date with the refund window.",
  })) {
    const dir = source + "/agent/skills/" + name;
    mkdirSync(dir);
    writeFileSync(
      dir + "/SKILL.md",
      "---\nname: " +
        name +
        "\ndescription: " +
        rule +
        "\n---\n\n" +
        rule +
        "\n",
    );
  }
  cpSync(source, release, {
    recursive: true,
    filter: (p) => !p.endsWith("/skills/refund-review"),
  });
  const original = inspect(source),
    before = inspect(release);
  const entries = (x) => x.agent.skills.entries;
  const missing = entries(original).filter(
    (name) => !entries(before).includes(name),
  );
  assert.deepEqual(missing, ["refund-review"]);
  assert.equal(entries(original).length, 4);
  assert.equal(entries(before).length, 3);
  const path = "agent/skills/" + missing[0];
  cpSync(source + "/" + path, release + "/" + path, { recursive: true });
  const after = inspect(release);
  assert.deepEqual(after, original);
  assert.ok(
    readFileSync(source + "/" + path + "/SKILL.md").equals(
      readFileSync(release + "/" + path + "/SKILL.md"),
    ),
  );
  const result =
    JSON.stringify(
      { command, original, before, missing, path, after },
      null,
      2,
    ) + "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(root, { recursive: true, force: true });
}
