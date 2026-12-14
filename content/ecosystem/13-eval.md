---
title: "Eval"
custom_url: eval
description: "Check agent outputs, commands, HTTP, JSON and workflow artifacts with declared assertions and CI-friendly verdicts."
featured_image: "/assets/images/ecosystem/eval-quality-gates.webp"
section: "Primitives"
tags: [Primitive, Verification]
order: 40
install_command: "kennel add eval@2.0.0"
github_url: "https://github.com/kujolang/eval"
launch_story: "An independent acceptance layer that makes success criteria executable."
scope_note: "Eval verifies declared checks; it is only as complete as the suite and policies a project defines."
keywords: "Eval, Kujo ecosystem, Primitive, Verification"
seo_title: "Eval — Test Agent Outputs and Workflow Artifacts | Kujo"
version: "2.0.0"
latest_release_url: "https://github.com/kujolang/eval/releases/tag/v2.0.0"
release_status: "Eval 2.0.0 is published. The pinned Kennel package requires Kujo 1.10.0 or newer."
last_updated: "2026-12-14"
---

## What it does

Declared checks for files, commands, HTTP, JSON, snapshots, policy, and workflow artifacts with CI-friendly verdicts. Results depend on the inputs, environment and assertions.

## Why it belongs in Kujo

An independent acceptance layer that makes success criteria executable.

## Operating boundary

Eval verifies declared checks; it is only as complete as the suite and policies a project defines.

## Learn more

The repository is the source of truth for current setup, commands, examples, security notes, compatibility, and verification evidence.

## Eval 2.0.0

Strict acceptance gates distinguish an assertion failure from an incomplete evaluation. Saved results include case outcomes, coverage, retries, and verifiable evidence receipts. Case-level comparison shows what changed and whether the runs are comparable.

Upgrade workflow consumers to handle exit `2` as inconclusive or invalid. Start with the [documentation](https://docs.kujolang.ai/tools/eval/) or inspect the [exact Kennel package](https://kennel.kujolang.ai/eval/2.0.0/).

## Inspect the evidence

Review the [published release](https://github.com/kujolang/eval/releases/tag/v2.0.0), [source and test instructions](https://github.com/kujolang/eval), and [agent accountability boundaries](/agent-accountability/). Run the documented checks in your own environment; release labels do not certify every provider, host or workload.
