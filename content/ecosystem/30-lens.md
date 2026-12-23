---
title: "Lens"
custom_url: lens
description: "Run configured browser checks and collect screenshots, accessibility findings, visual baselines and repair evidence."
featured_image: "/assets/images/ecosystem/lens-browser-inspection.webp"
section: "Tooling"
tags: [Tool, Browser QA]
order: 280
install_command: "kennel add lens"
github_url: "https://github.com/kujolang/lens"
launch_story: "Produce browser-backed proof that a UI behaves as intended."
scope_note: "Lens is beta and stabilizing; automated evidence complements rather than replaces representative human review."
keywords: "Lens, Kujo ecosystem, Tool, Browser QA"
seo_title: "Lens — Browser Checks and Visual Evidence | Kujo"
version: "1.2.0"
latest_release_url: "https://github.com/kujolang/lens/releases/tag/v1.2.0"
release_status: "Version identifies the published release. The Kennel command selects the latest stable registry package; see scope_note for release boundaries."
last_updated: "2026-12-23"
---

[Current GitHub release v1.2.0](https://github.com/kujolang/lens/releases/tag/v1.2.0)

## What it does

Configured browser checks, screenshots, console and network evidence, accessibility findings, visual baselines, flows, and repair briefs. Results depend on browser, fonts, timing, data and network conditions.

## Why it belongs in Kujo

Produce browser-backed proof that a UI behaves as intended.

## Operating boundary

Lens is beta and stabilizing; automated evidence complements rather than replaces representative human review.

## Learn more

The repository is the source of truth for current setup, commands, examples, security notes, compatibility, and verification evidence.

## Inspect the evidence

Review the [published release](https://github.com/kujolang/lens/releases/tag/v1.1.1), [source and test instructions](https://github.com/kujolang/lens), and [agent accountability boundaries](/agent-accountability/). Run the documented checks in your own environment; release labels do not certify every provider, host or workload.


## In a factory

[WebOps Factory](/ecosystem/webops-factory/) uses Lens for desktop and mobile homepage screenshots before and after bounded repairs to a static copy. [Compare the factories](/ecosystem/factories/).
