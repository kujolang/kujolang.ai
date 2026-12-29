# Kujo for Hermes · Which version are you shipping?

[Watch the film](https://kujo-hermes-4b42d54.devio-digital.workers.dev/) · [Integration](https://kujolang.ai/ecosystem/kujo-hermes/)

Two release documents disagree. Concord reports seven findings, including a high-severity version mismatch. The sample project updates package.json from 2.3.0 to 2.4.0 to match the changelog. The second scan exits successfully with six other findings. Viewers can switch between the captured reports and inspect the receipt identifiers and digests.

## Reproduce

Use sibling checkouts of [Kujo Hermes](https://github.com/kujolang/kujo-hermes/tree/4b42d54e089d7280d44f2b497a2d85fb4a988e7c) and [Concord](https://github.com/kujolang/concord/tree/da9fb94f4a50aa702df3f1036819439757b1e046) with Kujo 1.11.0 and Git on PATH. Use the Python environment with the Hermes plugin dependencies installed.

    python -B capture.py /path/to/kujo-repos > fresh.json

The capture uses the plugin’s native Python Service API following scripts/real-tools.py. The real Concord CLI runs locally. No model session or publishing operation is involved. The script checks each receipt using the adapter before removing the disposable repository and state. The public data contains extracts. IDs and digests vary by invocation. Compare finding IDs, counts and exit codes against proof.json. A receipt check confirms the recorded run. It cannot establish release readiness.

## Production

The animated document comparison uses the website’s Hermes background, a crop of the Muzzle Bloodshot fold sequence, Departure Mono and the full K on white. script.json defines eight narration cues. Restore the archived ElevenLabs v4 Siren takes for cached speech. score.flac is the original Sound instrumental.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized release via bash share/deploy.sh, use node verify-live.mjs with Chrome on macOS to check deployed assets, seeking, playback, chapter jumps, captions and report switching at desktop and mobile widths.
