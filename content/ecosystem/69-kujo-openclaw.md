---
title: "Kujo OpenClaw"
custom_url: "kujo-openclaw"
description: "Review Git changes, approve local checks, and verify the receipts from OpenClaw."
featured_image: "/assets/images/ecosystem/openclaw-receipt-check.webp"
social_image: "/assets/images/social/kujo-openclaw.jpg"
section: "Tooling"
tags: ["Tools", "OpenClaw", "Agents", "Verification"]
order: 690
install_command: "openclaw plugins install clawhub:kujo-openclaw@0.11.0 --accept-capabilities"
github_url: "https://github.com/kujolang/kujo-openclaw"
launch_story: "Ask what changed in a Git checkout and inspect the receipt. Approve a Dispatch check when you want to verify an artifact."
scope_note: "OpenClaw manages tool access and approvals. Local reviews require a Kujo runtime and an operator-bound checkout."
version: "0.11.1"
latest_release_url: "https://github.com/kujolang/kujo-openclaw/releases/tag/v0.11.1"
release_status: "GitHub provides 0.11.1. The ClawHub command installs 0.11.0. The ClawHub install and 25 tool checks passed on OpenClaw 2026.11.12."
last_updated: "2026-12-08"
seo_title: "Kujo OpenClaw — Local Checks and Receipts"
seo_description: "Install Kujo OpenClaw 0.11.0 from ClawHub. Watch a Git change review, a Dispatch approval, and a receipt check."
---

## Watch the 64-second walkthrough

Watch the ClawHub install, a PatchBrief change review, and a one-time approval for a Dispatch check. The video uses excerpts from verified OpenClaw runs. It shortens checksums for readability.

INTEGRATION_WALKTHROUGH

## Install from ClawHub

The tested setup uses OpenClaw 2026.11.12 and Node.js 26.12.1. Review the [ClawHub listing](https://clawhub.ai/kujolang/plugins/kujo-openclaw) and [plugin permissions](https://github.com/kujolang/kujo-openclaw/blob/v0.11.0/docs/SECURITY.md), then run this on the machine that runs your OpenClaw Gateway.

```sh
openclaw plugins install clawhub:kujo-openclaw@0.11.0 --accept-capabilities
```

Follow the [setup guide](https://github.com/kujolang/kujo-openclaw#set-up-a-checkout) to install the pinned Kujo runtime, bind a checkout you trust, and grant the tools to an agent. Then ask the agent to review the checkout with PatchBrief and return the receipt checksum.

- [Kujo OpenClaw v0.11.1 release](https://github.com/kujolang/kujo-openclaw/releases/tag/v0.11.1)
- [Compare Kujo integrations](/integrations/)
