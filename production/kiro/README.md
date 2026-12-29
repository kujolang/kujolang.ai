# Kujo for Kiro · The price changed

[Watch the 32-second film](https://kujo-kiro-bfad618.devio-digital.workers.dev/) · [Agent tools](https://kujolang.ai/ecosystem/kujo-kiro/)

A split-flap display shows a checked pricing task and a $15 discrepancy. The animated inspection gantry introduces the approved file. Rechecking freshness returns the old receipt with stale status. Running verification produces a new failed receipt. The closing check covers requirement 1 after the fixture revises the spec, restores USD 60 and renews the binding.

## Reproduce the evidence

Use the [Kujo Kiro v0.2.0 demo](https://github.com/kujolang/kujo-kiro/blob/bfad618ad5ac91a73021503a592fcb82dda03a86/scripts/demo.mjs), Kujo 1.10.0 and [Eval at aadd932](https://github.com/kujolang/eval/tree/aadd932ed46a6a78eb4d5ee51bddc46ebe0ed9d2). Run from the integration checkout with absolute paths.

    node scripts/demo.mjs /path/to/kujo /path/to/eval > fresh.json

The official CLI demo uses a temporary workspace. No live Kiro model or IDE was connected. The film names the equivalent kujo_spec_status and kujo_spec_verify tools. Status is checked on demand. The check tests the exact price file bytes against an approved digest. It does not establish that the whole spec passed.

Compare scenarios and checks with proof.json. IDs, fingerprints and timings can vary. The web player exposes all three recorded checks. Keep the original proof for this edit.

## Render and verify

The original Sound instrumental is in score.flac. Restore the archived ElevenLabs v4 Siren takes directory for cached speech. script.json contains the cue sheet. The Bloodshot gantry clip and source come from shipcheck/docs/media/shipcheck. The background is the site’s Kiro hero. brand.mjs validates the Departure Mono and K assets.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized release via bash share/deploy.sh run node verify-live.mjs on macOS with Chrome. It compares all assets, checks byte ranges and exercises captions, playback, scene jumps and receipt inspection at mobile and desktop widths.
