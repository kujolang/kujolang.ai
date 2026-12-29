# Kujo for Grok Build · One typo, three files

[Watch the 32-second film](https://kujo-grokbuild-02515cf.devio-digital.workers.dev/) · [Integration](https://kujolang.ai/ecosystem/kujo-grokbuild/)

The letters in “Quick strat” swap places. A review finds three changed files. The Git diff reveals an unrelated version bump in a sample package manifest and lockfile. The fixture restores those files and repeats the review. Viewers can compare both diffs and inspect the four evidence records.

## Reproduce the capture

Use [kujo-grokbuild at 02515cf](https://github.com/kujolang/kujo-grokbuild/tree/02515cf01b150b975f6fca6aceae71825ff2d020), Node 26 and Git. Set PLUGIN to the absolute checkout path. Use an isolated state directory because setup binds the temporary repository. Setup may download pinned dependencies. The recorded run used verified cached sources and Kujo 1.10.0.

    state="$(mktemp -d)"
    KUJO_GROKBUILD_STATE="$state" node capture.mjs "$PLUGIN" > fresh.json

Remove the disposable state directory after inspection. Compare files, diff and product_summary with proof.json. IDs and timings change. Retain the original proof for this edit.

The user-facing /kujo-review command is illustrated. The integration’s local MCP test client invoked PatchBrief and ChangeBucket via kujo_execute, then compared each returned evidence digest with a kujo_receipts lookup. The tools report change counts. File names and dependency versions come from Git. The capture script performs the restoration inside the fixture. No model or Grok Build UI was connected.

## Render

The background uses the site's Grok Build hero and a crop of the ChangeBucket Bloodshot tally. The tally is decorative. Counts come from the captured tool results. brand.mjs validates the full K and Departure Mono. Restore the archived ElevenLabs v4 Siren takes directory to reuse the eight cues in script.json. score.flac holds the original Sound instrumental.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized release with bash share/deploy.sh, run node verify-live.mjs on macOS with Chrome to check assets, playback, byte ranges, subtitles, chapter jumps and interactive comparisons.
