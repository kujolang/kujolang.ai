import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
  readdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const cwd = mkdtempSync(tmpdir() + "/kujo-grep-");
const old = "help@old.example",
  current = "help@new.example";
const write = (path, s) => writeFileSync(cwd + "/" + path, s);
const read = (path) => readFileSync(cwd + "/" + path, "utf8");
function search(email) {
  const args = ["grep", "--json", "-F", email, "docs"];
  const { status, stdout, stderr, error } = spawnSync("kujo", args, {
    cwd,
    encoding: "utf8",
  });
  if (error) throw error;
  assert.equal(stderr, "");
  const events = stdout
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  const matches = events
    .filter((e) => e.type === "match")
    .map((e) => e.data)
    .sort((a, b) => a.path.text.localeCompare(b.path.text));
  const { searches, matches: count } = events.find((e) => e.type === "summary")
    .data.stats;
  assert.equal(searches, 240);
  return {
    command: "kujo " + args.join(" "),
    exit: status,
    searches,
    count,
    matches,
  };
}
try {
  mkdirSync(cwd + "/docs");
  for (let n = 1; n <= 237; n++)
    write(
      "docs/article-" + n + ".md",
      "# Article " + n + "\n\nVisit our help center.\n",
    );
  for (const [name, n] of [
    ["billing", 3],
    ["returns", 7],
    ["shipping", 5],
  ])
    write(
      "docs/" + name + ".md",
      "# " +
        name +
        "\n" +
        "\nMore information.\n".repeat((n - 3) / 2) +
        "\nContact " +
        old +
        "\n",
    );
  const originals = new Map(
    readdirSync(cwd + "/docs").map((f) => ["docs/" + f, read("docs/" + f)]),
  );
  const before = search(old);
  assert.deepEqual([before.exit, before.count], [0, 3]);
  for (const {
    path: { text: file },
    line_number: n,
    lines,
    submatches: [match],
  } of before.matches) {
    assert.ok(originals.has(file));
    const rows = read(file).split("\n"),
      line = rows[n - 1];
    assert.equal(line + "\n", lines.text);
    assert.equal(line.slice(match.start, match.end), old);
    rows[n - 1] = line.slice(0, match.start) + current + line.slice(match.end);
    write(file, rows.join("\n"));
  }
  const after = search(old),
    replacement = search(current);
  assert.deepEqual(
    [after.exit, after.count, replacement.exit, replacement.count],
    [1, 0, 0, 3],
  );
  const locations = (r) => r.matches.map((m) => [m.path.text, m.line_number]);
  assert.deepEqual(locations(before), locations(replacement));
  for (const [f, s] of originals)
    assert.equal(read(f), s.replace(old, current));
  const result =
    JSON.stringify({ old, current, before, after, replacement }, null, 2) +
    "\n";
  if (process.argv.includes("--verify"))
    assert.equal(result, readFileSync("proof.json", "utf8"));
  else writeFileSync("proof.json", result);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
