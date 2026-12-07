---
title: "Kujo for Gemini CLI"
custom_url: "kujo-gemini-cli"
description: "Run local verification in Gemini CLI and save receipts you can inspect from the terminal or CI."
featured_image: "/assets/images/ecosystem/gemini-cli-verification-terminal.webp"
social_image: "/assets/images/social/kujo-gemini-cli.jpg"
section: "Tooling"
tags: ["Tools", "Gemini CLI", "Agents", "Verification"]
order: 660
install_command: "gemini extensions install ./kujo-gemini-cli"
github_url: "https://github.com/kujolang/kujo-gemini-cli"
launch_story: "Check a file against an approved checksum, see whether it passed, and keep the receipt."
scope_note: "Use Gemini CLI 0.71.1, Kujo 1.10.0, and Node.js 22 or later. Live model runs use your Gemini CLI authentication."
version: "0.9.2"
latest_release_url: "https://github.com/kujolang/kujo-gemini-cli/releases/tag/v0.9.2"
release_status: "Released on GitHub. Native host tests passed on macOS and Ubuntu with scripted model responses."
last_updated: "2026-12-07"
seo_title: "Kujo for Gemini CLI — Local Verification and Receipts"
seo_description: "Install Kujo for Gemini CLI 0.9.2 to check artifacts locally, return JSON and exit codes in headless runs, and inspect verification receipts."
---

## Install the extension

Put Gemini CLI 0.71.1, [Kujo 1.10.0](https://github.com/kujolang/kujo/releases/tag/v1.10.0), and Node.js 22 or later on your path. Download the [extension archive](https://github.com/kujolang/kujo-gemini-cli/releases/download/v0.9.2/kujo-gemini-cli-0.9.2.tar.gz) and its [SHA256SUMS file](https://github.com/kujolang/kujo-gemini-cli/releases/download/v0.9.2/SHA256SUMS) into the same folder.

```sh
shasum -a 256 -c SHA256SUMS &&
mkdir kujo-gemini-cli &&
tar -xzf kujo-gemini-cli-0.9.2.tar.gz -C kujo-gemini-cli &&
gemini extensions install "$PWD/kujo-gemini-cli"
```

Review Gemini's prompts. Run `gemini mcp list` in a trusted workspace to check the connection. Inside Gemini, use `/kujo:doctor` to check the runtime.

## Check a result

Choose an artifact and approve its expected SHA-256 in the terminal. Use `/kujo:verify` in Gemini, or run the headless check from CI. The headless command returns JSON and a distinct exit code for a passing check, failed check, or blocked run. Inspect the returned receipt to see the approved and observed checksums.

The checksum verifies the selected file's bytes. Run the project's regression tests to verify its behavior. Gemini owns the model connection and its tool approvals.

## Watch a real Python repair

The walkthrough shows the native install, a failing Python regression test, the operator applying the reviewed fix, and a passing rerun. Gemini CLI and Kujo run for real. The model responses are scripted, so the demo can replay the same sequence. Kujo returns exit `1` before the fix and `0` after it.

INTEGRATION_WALKTHROUGH

## Read the source and checks

- [Kujo for Gemini CLI 0.9.2 release](https://github.com/kujolang/kujo-gemini-cli/releases/tag/v0.9.2)
- [Commands, headless use, and receipts](https://github.com/kujolang/kujo-gemini-cli/blob/v0.9.2/docs/usage.md)
- [Google's Gemini CLI access update](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)
- [Compare Kujo integrations](/integrations/)
