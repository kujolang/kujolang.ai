#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
repo="${KUJO_AGENTS_REPO:-$PWD/../../../kujo-repos/kujo-agents}"
git -C "$repo" archive --format=zip 76cf1679166e5a070e44b06981f95f20a0121d72 chain-of-command >share/public/Chain.zip
zip -qX share/public/Chain.zip demo.kujo TRY.md roster.json proof.json handoff.schema.json LICENSE-agents.txt
node -e 'const fs=require("fs"); console.log(JSON.stringify(require("./roster.json").map(r=>({...r,portrait:"data:image/webp;base64,"+fs.readFileSync("portraits/"+r.slug+".webp").toString("base64")}))))' >share/public/agents.json
