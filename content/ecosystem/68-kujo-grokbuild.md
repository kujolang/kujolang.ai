---
title: "Kujo for Grok Build"
custom_url: "kujo-grokbuild"
description: "Review local Git changes in Grok Build and keep receipts that show what Kujo checked."
featured_image: "/assets/images/ecosystem/grok-build-change-review-table.webp"
social_image: "/assets/images/social/kujo-grokbuild.jpg"
section: "Tooling"
tags: ["Tools", "Grok Build", "Agents", "Review"]
order: 680
install_command: "./bin/kujo-grokbuild plan"
github_url: "https://github.com/kujolang/kujo-grokbuild"
launch_story: "Summarize a diff with PatchBrief, measure its scope with ChangeBucket, and inspect the checks behind the review."
scope_note: "Use macOS or Linux, Node.js 22 or later, Git, curl, tar, and a trusted local checkout. Grok Build manages model access."
version: "0.1.1"
latest_release_url: "https://github.com/kujolang/kujo-grokbuild/releases/tag/v0.1.1"
release_status: "Developer source release v0.1.1 requires repository access. The archive instructions and host evidence below apply to v0.1.0 only."
last_updated: "2026-12-23"
seo_title: "Kujo for Grok Build — Local Git Review and Receipts"
seo_description: "Install Kujo for Grok Build 0.1.0 to review local Git changes with PatchBrief and ChangeBucket and check the receipt."
---

Developer source release v0.1.1 requires repository access. The archive instructions and host evidence below apply to v0.1.0 only.

## Install the earlier v0.1.0 archive in a trusted checkout

Download the [archive](https://github.com/kujolang/kujo-grokbuild/releases/download/v0.1.0/kujo-grokbuild-0.1.0.tar.gz), [provenance.json](https://github.com/kujolang/kujo-grokbuild/releases/download/v0.1.0/provenance.json), and [SHA256SUMS](https://github.com/kujolang/kujo-grokbuild/releases/download/v0.1.0/SHA256SUMS) into a new folder. Run the commands from that folder. On Linux, use `sha256sum -c SHA256SUMS` if `shasum` is unavailable.

```sh
shasum -a 256 -c SHA256SUMS &&
tar -xzf kujo-grokbuild-0.1.0.tar.gz &&
cd kujo-grokbuild &&
./bin/kujo-grokbuild plan
```

Review the planned downloads and hashes. From the extracted folder, install the plugin and bind your checkout.

```sh
./bin/kujo-grokbuild install-plugin
./bin/kujo-grokbuild setup --workspace /absolute/path/to/repo
./bin/kujo-grokbuild demo --workspace /absolute/path/to/repo
```

The demo runs PatchBrief locally without a model call. Reload Grok Build Desktop and enable the Kujo server in **Customize → MCPs**. If the server cannot find the bound checkout, follow the [project registration guide](https://github.com/kujolang/kujo-grokbuild/blob/v0.1.0/docs/INSTALLATION.md#desktop-workspace-registration).

## Review a change

Use `/kujo-status` to check the workspace and ready tools. Use `/kujo-review` to summarize the diff and see how much changed. `/kujo-evidence` looks up an invocation and shows its policy outcome, tool result, and receipt digest. Enable ShipCheck if you want `/kujo-ship` to scan release metadata.

The release tests covered 80 standalone Abilities through the local MCP server. The terminal integration test checked trust, connection, and discovery of six tools. The Desktop recording shows a narrower, signed-in pricing review and receipt lookup.

## Watch a pricing diff review

The walkthrough shows a signed-in Grok Build Desktop session inspecting a pricing change in a bound checkout. PatchBrief reports one added line and one removed line. The agent looks up the receipt, then the terminal export confirms it. The recording predates the final plugin name, and its setup card shows the released launcher.

INTEGRATION_WALKTHROUGH

## Read the source and checks

- [Kujo for Grok Build 0.1.0 release](https://github.com/kujolang/kujo-grokbuild/releases/tag/v0.1.0)
- [Installation and workspace registration](https://github.com/kujolang/kujo-grokbuild/blob/v0.1.0/docs/INSTALLATION.md)
- [Verification and host evidence](https://github.com/kujolang/kujo-grokbuild/blob/v0.1.0/docs/VERIFICATION.md)
- [Compare Kujo integrations](/integrations/)
