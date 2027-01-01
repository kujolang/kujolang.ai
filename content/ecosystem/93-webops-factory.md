---
title: "WebOps Factory"
custom_url: "webops-factory"
description: "Inspect a static site offline, compare snapshots and review a verified repair candidate."
featured_image: "/assets/images/ecosystem/webops-factory.webp"
social_image: "/assets/images/social/webops-factory.jpg"
section: "Factories"
template: factory
order: 930
install_command: "git clone --branch v0.2.0 https://github.com/kujolang/webops-factory.git\ncd webops-factory"
github_url: "https://github.com/kujolang/webops-factory"
launch_story: "Site maintainers with a static export who want to inspect a patch before applying it themselves."
scope_note: "Local software. Inspect the setup guide and review boundaries before authorizing live model calls."
last_updated: "2026-12-31"
seo_title: "WebOps Factory \u2014 Kujo Factories"
release_status: "Published v0.2.0"
version: "v0.2.0"
latest_release_url: "https://github.com/kujolang/webops-factory/releases/tag/v0.2.0"
---

## What you give it

Provide a static export and a site profile such as `examples/docs.json`. Inspection accepts up to 480 files. Repairs accept up to 120. Both have an 8 MB input limit. Use plain HTML, CSS, SVG, common images, text or XML. Scripts, event handlers, frames, active embeds and symlinks are rejected.

## What happens

1. Inspect a local copy without signing in. Compare snapshots to see new issues, resolved findings and gaps in coverage.
2. Choose owner-authored fixes, a labeled rehearsal or separately authorized live proposals. Metadata Auditor handles titles and descriptions, Accessibility Auditor handles missing image alternatives and Link Health Auditor proposes existing local destinations.
3. The controller applies only validated values to a candidate copy. It repeats the checks on affected pages and preserves the original.
4. Review the patch and browser evidence. Live proposals include independent model review. A human decides whether to use the candidate.

## What you receive

A v2 inspection retains findings, coverage and a checksummed `packet.json`. Candidate runs add a repaired copy, `patches/repairs.diff` and before-and-after evidence. Compare local runs, query the read-only MCP tools or export a verified packet for review.

## Factory Floor and demonstration

See specialist agents repair a static website copy, compare the changes and hand the candidate back for your review.

FACTORY_MEDIA

## Accountability and verification

SiteProbe crawls the copy, Lens checks desktop and mobile layouts, and ContentGraph identifies pages that may need incoming links. You can import SearchBridge measurements from a local file. Check coverage alongside the findings. A missing page is a gap in evidence.

## Installation and first run

macOS or Linux, Git, Python 3.10+, Node 26.12.1 or later 26.x and a Codex account for live workers. Setup installs pinned sources, Kujo and Chromium. Linux may need Playwright system libraries; use the setup guide. Native Windows is unsupported; use a compatible WSL environment.

Read the [authoritative setup guide](https://github.com/kujolang/webops-factory/blob/7c934147f0780ca1217601d0accde5abf242d913/docs/AGENT-SETUP.md). The clone command selects v0.2.0. Install the pinned tools and inspect a sample site without signing in.

```sh
npm ci
npm run setup
python3 src/factory.py inspect examples/docs.json
```

Only for live proposals, authenticate separately with `npm run login`. Live execution uses your provider allowance and needs your authorization. Authentication reuse, where supported, copies only auth into the factory’s private ignored home, not personal tools or hooks.

Run local checks:

```sh
npm run doctor
npm run verify
```

Start the loopback Factory Floor with `npm start`, then open `http://127.0.0.1:4383`. In another terminal, an authorized live run uses:

```sh
python3 src/factory.py propose examples/studio.json --live
```

For a read-only recorded example, use `npm run demo` then `npm start`. This imports evidence without making model calls.

Use `--fixture` instead of `--live` for fixed proposals with real checks. Verify a legacy v1 package with `npm run factory -- verify RUN_ID`.

## Release status and limitations

Published GitHub release [v0.2.0](https://github.com/kujolang/webops-factory/releases/tag/v0.2.0). This page uses commit [`7c934147f078`](https://github.com/kujolang/webops-factory/tree/7c934147f0780ca1217601d0accde5abf242d913).

Only missing or empty titles and descriptions, missing image alt attributes and broken internal file links are repairable. Fragment checks are advisory. This workflow does not certify accessibility, guarantee rankings or deploy changes. Interrupted offline work can resume after the source is checked. Live calls require explicit authorization.

## Related tools and factories

[SiteProbe](/ecosystem/siteprobe/) inspects static content; [Lens](/ecosystem/lens/) provides browser evidence. Pinned WebOps role contracts guide proposals. The finding-to-fix workflow informs the contract, but its production-mutation step is not invoked. [Product Launch Factory](/ecosystem/product-launch-factory/) coordinates this bounded website stage.

## Get started

[Follow the WebOps Factory guide](https://docs.kujolang.ai/showcases/webops-factory/), [read the setup guide](https://github.com/kujolang/webops-factory/blob/7c934147f0780ca1217601d0accde5abf242d913/docs/AGENT-SETUP.md), [inspect the source](https://github.com/kujolang/webops-factory/tree/7c934147f0780ca1217601d0accde5abf242d913) or [compare all five factories](/ecosystem/factories/). Kujo remains the programming language and runtime beneath this wider set of tools; [start with the language](/language/) if you want to write your own programs.
