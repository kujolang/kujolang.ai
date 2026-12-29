# Kujo Chain of Command

[48-second film, roster and evidence](https://kujo-chain-111.devio-digital.workers.dev/)

The roster follows kujolang/kujo-agents at 76cf167. Portraits, order and role
summaries come from agents.kujolang.ai at 3f45b4f. To refresh the snapshot,
run `node collect.mjs /path/to/kujo-repos` with both checkouts present.
The ZIP uses git archive of the pinned canonical chain including the campaign
template. Set KUJO_AGENTS_REPO if the sibling checkout is elsewhere.

The local Kujo scenario is a scripted illustration of six roles with eight
handoffs validated against kujo.handoff/v1. No live delegation, provider
calls or deployment of order logic. See TRY.md. Refresh proof.json with
`kujo run --untrusted demo.kujo | jq -s . >proof.json`.

Original portraits, K, Departure Mono and dither hero with the Bloodshot
Scent plate from production/pi, a custom roster wall and parcel animations.
ElevenLabs Siren v4 and original Sound score audiogen_6b340b9102268821f50214bc962c6f52.

Run npm ci, restore takes/ from the Kujo-Chain-of-Command movie archive and
run bash render.sh with FFmpeg. Verify with node check.mjs. Publish with
bash share/deploy.sh then run node --dns-result-order=ipv4first verify-live.mjs
on macOS with Chrome.
