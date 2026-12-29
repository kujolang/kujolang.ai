import {
  readdirSync,
  readFileSync,
  writeFileSync,
  copyFileSync,
  mkdirSync,
} from "node:fs";
import assert from "node:assert/strict";
const base = process.argv[2];
const src = base + "/kujo-agents/chain-of-command";
const site = base + "/agents.kujolang.ai/content";
const roles = [];
mkdirSync("portraits", { recursive: true });
for (const slug of readdirSync(src)) {
  if (slug.startsWith("00-") || slug.endsWith(".md")) continue;
  const m = JSON.parse(readFileSync(src + "/" + slug + "/manifest.json"));
  const content = readFileSync(site + "/agents/" + slug + ".md", "utf8");
  const purpose = JSON.parse(content.match(/^description: (.*)$/m)[1]);
  const order = Number(content.match(/^order: (.*)$/m)[1]);
  assert.equal(m.id, "chain." + slug);
  roles.push({
    slug,
    order,
    name: m.name,
    purpose,
    layer: m.classification.layer,
    tier: m.classification.model_tier,
    ceiling: m.permissions.maximum,
    tools: m.tools.allowed,
    outputs: m.outputs.map((o) => o.description),
    fields: m.handoff.required_fields,
  });
  copyFileSync(
    site + "/media/agents/" + slug + ".webp",
    "portraits/" + slug + ".webp",
  );
}
assert.equal(roles.length, 28);
writeFileSync(
  "roster.json",
  JSON.stringify(
    roles.sort((a, b) => a.order - b.order),
    null,
    2,
  ) + "\n",
);
copyFileSync(
  base + "/kujo-agents/schemas/handoff.schema.json",
  "handoff.schema.json",
);
