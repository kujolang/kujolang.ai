# Kujo for Pi · Preview the context

[Watch the 32-second film](https://kujo-pi-a02bdb7.devio-digital.workers.dev/) · [Kujo Pi](https://kujolang.ai/ecosystem/kujo-pi/)

An animated file index follows a telemetry review from tool activation through the dry-run prediction. Two complete files and a truncated third file fit the selection. The player exposes the actual filenames, inclusion reasons and sample inventory.

## Reproduce

Use Node 26, Kujo 1.11.0, [Kujo Pi at a02bdb7](https://github.com/kujolang/kujo-pi/tree/a02bdb706214f9730774587ac2bbc31ee01348dd) and [Scent at a27ccba](https://github.com/kujolang/scent/tree/a27ccba3ae40f56c78126310c20385297405212b). Set PI and SCENT to absolute source paths at those revisions. Use a disposable copy of Pi with npm ci --ignore-scripts installed and an empty temporary directory SAMPLE.

    git -C "$PI" archive HEAD src docs tests README.md | tar -x -C "$SAMPLE"
    git -C "$SAMPLE" init -q
    git -C "$SAMPLE" add .
    git -C "$SAMPLE" -c user.name=Fixture -c user.email=test@example.org commit -qm fixture
    cp capture.ts "$PI/capture.mts"
    KUJO_BIN="$(command -v kujo)" KUJO_SCENT_ENTRY="$SCENT/scent.kujo" node "$PI/capture.mts" "$SAMPLE" > fresh.json
    cmp proof.json fresh.json

The small test host follows the extension contract. It registers the real Pi extension, enables kujo_scent and calls the tool with its real local process runner. No live model or Pi UI was involved. The sample tracks 68 files. The src include and task produce a dry-run estimate of 10,602 tokens against a 12,000-token budget, with 1,398 remaining. This is an estimate for one pack including overhead. No billing or savings measurement was made.

## Render

The two complete files use the Bloodshot trace clip from scent/docs/media/scent. Film sources also include the site dither hero by reference, original K, Departure Mono, Sound instrumental and eight Siren v4 cue timings. Restore the archived takes directory for cached voice.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized deployment using bash share/deploy.sh, run node verify-live.mjs on macOS with Chrome to verify the remote player, file selection and asset integrity.
