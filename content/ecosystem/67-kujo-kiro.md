---
title: "Kujo Kiro"
custom_url: "kujo-kiro"
description: "Link Kiro requirements to local acceptance checks and keep receipts that show which checks passed."
featured_image: "/assets/images/ecosystem/kiro-specification-inspection-bench.webp"
social_image: "/assets/images/social/kujo-kiro.jpg"
section: "Tooling"
tags: ["Tools", "Kiro", "Agents", "Verification"]
order: 670
install_command: "git clone --branch v0.2.1 --single-branch https://github.com/kujolang/kujo-kiro.git"
github_url: "https://github.com/kujolang/kujo-kiro"
launch_story: "Trace a Kiro requirement to its design and task, run an approved check, and see when the evidence goes stale."
scope_note: "Verified with a signed-in Kiro CLI 3.8.0 session. Live server discovery and hooks in the Kiro IDE still need verification."
version: "0.2.1"
latest_release_url: "https://github.com/kujolang/kujo-kiro/releases/tag/v0.2.1"
release_status: "Offline CLI integration and packaging passed. Signed-in Kiro checks were not repeated."
last_updated: "2026-12-23"
seo_title: "Kujo Kiro — Verify Specs and Inspect Acceptance Checks"
seo_description: "Install Kujo Kiro 0.2.1 to trace requirements to tasks, run local acceptance checks, and spot stale verification receipts."
---

## Install for a Kiro workspace

Use Node.js 22 or later and [Kujo 1.11.0](https://github.com/kujolang/kujo/releases/tag/v1.11.0). Keep the extension checkout outside the project you want to open in Kiro.

```sh
git clone --branch v0.2.1 --single-branch https://github.com/kujolang/kujo-kiro.git
cd kujo-kiro
./bin/kujo-kiro install --workspace /absolute/path/to/project --kujo "$(command -v kujo)"
```

Open the project in Kiro CLI, review its trust and MCP prompts, and ask it to run `kujo_doctor`. The [release](https://github.com/kujolang/kujo-kiro/releases/tag/v0.2.1) also provides an archive and SHA-256 checksums.

## Verify a requirement

Use `kujo_spec_status` on a folder under `.kiro/specs/` to trace a requirement to its design and tasks. Set up the pinned Eval source, then use `kujo_spec_contract` to inspect the check. Bind the approved file digest and run `kujo_spec_verify`. Use `kujo_evidence` to look up the receipt.

When the spec or checked artifact changes, Kujo flags stale evidence. A completed task records progress. Its acceptance check supplies evidence.

## Watch a pricing check fail and pass

Follow a Kiro pricing requirement through local verification, stale evidence, a failed check, and a passing rerun. The walkthrough pairs edited events from a signed-in Kiro CLI session with a fresh local pricing run.

INTEGRATION_WALKTHROUGH

## Read the source and checks

- [Kujo Kiro 0.2.1 release](https://github.com/kujolang/kujo-kiro/releases/tag/v0.2.1)
- [Set up the Eval source and try the pricing check](https://github.com/kujolang/kujo-kiro/blob/v0.2.1/docs/specs.md)
- [Kiro CLI and IDE verification status](https://github.com/kujolang/kujo-kiro/blob/v0.2.1/docs/integration-status.md)
- [Compare Kujo integrations](/integrations/)
