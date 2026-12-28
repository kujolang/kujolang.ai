import fs from "node:fs";
import assert from "node:assert/strict";
const E = JSON.parse(fs.readFileSync("evidence.json"));
const repo = "https://github.com/kujolang/";
const rows = [
  [
    "Pi",
    "kujo-pi",
    "PatchBrief · ShipCheck · Receipts",
    "/kujo demo",
    "One file changed.",
    E.Pi.file + "   +" + E.Pi.additions + "   -" + E.Pi.deletions,
    "Pi handler run",
    "In Pi, enable PatchBrief and ShipCheck, approve project checks and opt into session receipts. In a separate example, an isolated harness invoked the actual Pi demo handler on a one-line Git edit using the repository ChangeBucket launcher. The demo requires a trusted project.",
  ],
  [
    "OpenCode",
    "kujo-opencode",
    "PatchBrief · ShipCheck · Receipts",
    "kujo-opencode demo",
    E.OpenCode.total_checks + " checks. Gate failed.",
    E.OpenCode.failed_errors + " errors   " + E.OpenCode.warnings + " warnings",
    "CLI run",
    "In OpenCode, select PatchBrief and ShipCheck and review receipts in Evidence history. In a separate CLI demo, ShipCheck scanned a one-line Git edit. Its successful execution still returned a failed release gate. No model or live editor session was used.",
  ],
  [
    "Hermes",
    "kujo-hermes",
    "Kujo Eval",
    "Coupon regression",
    E.Hermes.before,
    E.Hermes.after,
    "Recorded example",
    "The checkout demo checks that applying a coupon preserves free shipping. The same three tests ran before and after the fix.",
    repo + "kujo-hermes/blob/main/demo/checkout-video/evidence/VERIFICATION.md",
  ],
  [
    "Kiro CLI",
    "kujo-kiro",
    "Acceptance checks",
    "kujo_spec_verify",
    E.Kiro.passed,
    E.Kiro.changed,
    "Recorded example",
    "Trace a spec, run acceptance checks and verify the result. The pricing demo shows a verified requirement becoming stale after its artifact changed. Kiro IDE hooks require separate qualification.",
    repo +
      "kujo-kiro/blob/main/demo/walkthrough/evidence/pricing-demo-run.json",
  ],
  [
    "Gemini CLI",
    "kujo-gemini-cli",
    "File verification",
    "/kujo:verify",
    "Approve a checksum.",
    "Check the file.",
    "Workflow",
    "Use the extension for local verification or headless checks. For example, compare a file with an approved checksum.",
  ],
  [
    "Grok Build",
    "kujo-grokbuild",
    "Git review",
    "/kujo-review",
    "PatchBrief",
    "PatchBrief · ShipCheck · Receipts",
    "Workflow",
    "Review the local diff and its size. Use /kujo-evidence to inspect the saved result.",
  ],
  [
    "OpenClaw",
    "kujo-openclaw",
    "PatchBrief",
    "Review the diff.",
    "Get the receipt.",
    "Verify the checksum.",
    "Workflow",
    "Ask for a review in a bound checkout, then inspect the invocation ID and evidence checksum. OpenClaw controls approvals.",
  ],
  [
    "Command Code",
    "kujo-cmd",
    "Kujo CMD",
    "kujo-cmd profiles",
    "One local MCP server",
    "Tools + Agent Skills",
    "Workflow",
    "Choose a profile and inspect the exposed tools before enabling a workflow.",
  ],
  [
    "Paperclip",
    "paperclip",
    "Run or test Kujo",
    "Preview the command.",
    "Get human approval.",
    "Inspect the result.",
    "Workflow",
    "Review the fixed test command and request approval before execution. Check the result in the issue.",
    repo + "paperclip#run-or-test-kujo",
  ],
  [
    "MCP hosts",
    "mcp",
    "Portable bridge",
    "Codex",
    "Cursor",
    "VS Code",
    "Bridge targets",
    "Use the portable Ability bridge with a compatible MCP client. Each host needs its own configuration and permissions. These targets have different levels of verification.",
  ],
  [
    "Kujo OpenAI",
    "kujo-openai",
    "Experimental host",
    "Local preview",
    "Profile a project.",
    "Validate a manifest.",
    "Development only",
    "The experimental native host requires a local Kujo runtime. The public native plugin is blocked and no end-to-end public installation is claimed.",
    repo + "kujo-openai",
  ],
  [
    "Slack",
    "slack-agent-templates",
    "Agent templates",
    "Ask in a thread.",
    "Get a reply there.",
    "Cloudflare Workers",
    "Team tools",
    "Deploy an advisory bot on your own Cloudflare account. Replies stay in the Slack thread.",
    repo + "slack-agent-templates",
  ],
  [
    "Zed + BB",
    "bb-kujo",
    "Editor extras",
    "Zed   /   Kujo syntax",
    "Zed   /   File icons",
    "BB    /   Themes",
    "Editor extras",
    "Kujo for Zed adds language support. Kujo Icons adds file icons separately. BB Kujo is a theme only.",
    "https://kujolang.ai/ecosystem/bb-kujo/",
  ],
];
const records = rows.map(
  ([name, slug, tool, a, b, c, type, description, source], index) => ({
    name,
    slug,
    tool,
    lines: [a, b, c],
    type,
    description,
    start: [18.4, 18.4, 35, 1, 1, 1, 1, 1, 1, 42, 42, 42, 42][index],
    source: source || "https://kujolang.ai/ecosystem/" + slug + "/",
    ...(E[name] || name === "Kiro CLI" ? { evidence: E[name] || E.Kiro } : {}),
    ...(name === "Zed + BB"
      ? {
          links: {
            "Kujo for Zed": repo + "kujo-zed",
            "Kujo Icons": repo + "kujo-icons",
          },
        }
      : {}),
  }),
);
assert.equal(E.Pi.files, 1);
assert.equal(E.OpenCode.gate_passed, 0);
assert.equal(
  E.OpenCode.total_checks,
  E.OpenCode.failed_errors + E.OpenCode.warnings + E.OpenCode.passed,
);
const guide = fs.readFileSync("../../content/pages/integrations.md", "utf8");
for (const [, slug] of guide.matchAll(
  /<tr><td><a href="\/ecosystem\/([^/]+)\//g,
))
  assert.ok(
    records.some((r) => r.slug === slug),
    slug,
  );
if (process.argv.includes("--record"))
  fs.writeFileSync("proof.json", JSON.stringify(records, null, 2) + "\n");
else assert.deepEqual(records, JSON.parse(fs.readFileSync("proof.json")));
