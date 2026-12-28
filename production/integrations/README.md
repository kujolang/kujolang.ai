# Kujo coding agent integrations

[Watch the film and choose a host](https://kujo-integrations-61dee30.devio-digital.workers.dev/).

The 48-second guide covers every host in the [coding agent table](../../content/pages/integrations.md), plus [Command Code](../../content/ecosystem/19-kujo-cmd.md). Additional chapters distinguish the experimental Kujo OpenAI host, Slack templates, Zed language and icon support, and the BB theme. The portable bridge lists targets with different verification levels. Each host button opens its own guide or evidence. Hosts can share the same scene.

## One workflow, different hosts

The first cut assigned one task to each integration, which suggested a handoff. The new cut compares two independent ways to review a diff, check a release and inspect results. The comparison illustrates documented capabilities. It does not depict two live runs.

- [Pi](https://github.com/kujolang/kujo-pi#readme) offers opt-in PatchBrief review and ShipCheck with approval. Set KUJO_PI_RECEIPTS=1 to retain redacted per-call metadata.
- [OpenCode](https://github.com/kujolang/kujo-opencode/blob/main/docs/USER-GUIDE.md) includes both tools in its catalog. Select the appropriate profile and use Evidence history to inspect receipts.
- [Hermes](https://github.com/kujolang/kujo-hermes/tree/4b42d54e089d7280d44f2b497a2d85fb4a988e7c/demo/checkout-video) supplies the actual checkout footage. The expected $45 charge became $50.99 after a coupon triggered shipping. The same three tests ran before and after the fix. This is a separate Eval example. Pi and OpenCode fixture results below are supplemental evidence in the player.

Set HERMES_ASSETS to the checkout-video/assets directory from that revision if the sibling checkout is elsewhere. Only the picture from workflow-hook, workflow-failure and workflow-pass is used.

## Recorded checks

The fixture was a disposable Git repository with one committed line in cart.js. The working copy changed the free shipping threshold from total > 50 to total >= 50.

* Pi a02bdb7. The harness in pi-demo.mjs registers the extension with a minimal local host and invokes its demo handler on the trusted fixture. Set KUJO_CHANGEBUCKET_BIN to the absolute path of changebucket/bin/changebucket, which keeps the current directory. From the fixture, run node with the path to pi-demo.mjs followed by the absolute path to kujo-pi/src/extension.ts using Node 26 and Pi peer dependencies. Verify one addition and one deletion against git diff --numstat.
* Kujo OpenCode d3d6b2c. After the Pi measurement, the plugin CLI installed its Essentials configuration into the fixture using local tool sources. With an isolated KUJO_OPENCODE_HOME, run kujo-opencode demo --project . --json. The operation succeeded and the gate failed with four errors and eleven warnings. These are fixture-specific results. Neither demo used a live model session.
* Hermes and Kiro use previously recorded evidence from the checkout regression and pricing examples. Other chapters illustrate documented workflows. The OpenAI native host is experimental and the public plugin remains blocked.

record.mjs takes a directory containing Pi console output named pirun2 and OpenCode JSON named open, plus the directory containing the source repositories. It extracts selected fields and reads the Hermes and Kiro examples. Review evidence.json before running node catalog.mjs --record. The static player uses only the reviewed chapter data.

## Production

The opening uses the [ShipCheck Bloodshot crane](https://github.com/kujolang/shipcheck/tree/main/docs/media/shipcheck). The chapters animate the website’s dither heroes with Departure Mono. The mix combines an original Sound score with 12 ElevenLabs Siren v4 cues. Run npm ci and bash render.sh preview for keyframes. Restore private takes before bash render.sh. Verify guide coverage, evidence, media streams and captions with node check.mjs before publishing via bash share/deploy.sh. The Worker serves the player and seekable video.

The share Worker serves byte ranges for chapter seeks when Static Assets
returns the whole MP4. After deploying, check a cold request with
`curl -sD - -o /dev/null -r 5000-5999 "$URL/Integrations.mp4"`.
Expect HTTP 206 and exactly 1,000 bytes. Verify each chapter against
proof.json on mobile and desktop.
