# Kujo for Paperclip · Failure Evidence

[Watch the 32-second film](https://kujo-paperclip-5cc084c.devio-digital.workers.dev/) · [Plugin](https://kujolang.ai/ecosystem/paperclip/)

A checkout receipt shows an unexpected five-dollar shipping charge at the $50 threshold. Three Bloodshot folders introduce the command, exit code and log. The failure record preserves the mismatch while removing a synthetic authorization line. Actual plugin controls show comparison and explicit attachment using separate fixture data.

## Source and verification

The [plugin revision](https://github.com/kujolang/paperclip/tree/5cc084cb2f77169f6463522b2e21044851abc981) defines capture-failure in src/abilities/generated.ts. The tool accepts bounded output. It does not execute the failing command. The demonstration calls the plugin’s captureFailure implementation directly with the output of a local negative test. The sample token is labeled on screen. The result is specific to this input. Review records before sharing.

Use a disposable copy of that revision with npm ci --ignore-scripts installed and set PLUGIN to its absolute path. With Kujo 1.11.0 and Chrome on macOS, run from this directory.

    npm ci --ignore-scripts
    cp capture.spec.ts "$PLUGIN/tests/"
    (cd "$PLUGIN" && KUJO_BIN="$(which kujo)" node_modules/.bin/vitest run tests/capture.spec.ts && node scripts/build-ui-fixture.mjs)
    cmp proof.json "$PLUGIN/result.json"
    node screen.mjs "$PLUGIN"

The UI test host provides sample history records and an attachment response. No agent session or external issue was connected. The screenshots retain the plugin’s native styling.

## Edit and deliver

The receipt and text animation live in film.mjs. The folders source and clip come from packwrite/docs/media/packwrite. The background uses the Paperclip ecosystem hero. brand.mjs validates the K and Departure Mono. script.json supplies narration timing. score.flac contains the original Sound instrumental. Restore the archived ElevenLabs v4 Siren takes directory to reuse the voice without new generation.

    bash render.sh
    node check.mjs

After an authorized release with bash share/deploy.sh run node verify-live.mjs to compare the deployed files and test Chrome playback, captions, chapter navigation and seeking at mobile and desktop widths.
