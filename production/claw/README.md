# Kujo for OpenClaw · One missing character

[Watch the 32-second film](https://kujo-claw-f7df64e.devio-digital.workers.dev/) · [Integration](https://kujolang.ai/ecosystem/kujo-openclaw/)

The opening parenthesis on line three has no matching close. Two diagnostic codes identify the opening position and the end of the input. The animation supplies the missing character, then shows the new compiler counts. The player lets viewers switch between both source documents and inspect the captured responses.

## Evidence

Use the [OpenClaw plugin v0.11.0](https://github.com/kujolang/kujo-openclaw/tree/f7df64edb395636194fb8a80919b953d1f4e10aa) with its pinned Kujo 1.10.0 binary in a temporary home under .local/bin/kujo. The plugin verifies the binary against its own manifest. Run from this directory with Node 26.

    HOME=/path/to/temporary/home node capture.mjs /path/to/kujo-openclaw > fresh.json
    cmp proof.json fresh.json

The registration fixture follows test/contract.test.mjs. It invokes the real optional kujo_source_inspect tool for diagnostics and check on each document, then format on the revision. The client supplies both documents. No model or Gateway session is involved. The five responses include source checksums and source_executed set to false. This tool does not keep a receipt. The capture script saves the responses for this example. Compilation does not validate the result of the calculation.

## Render

The animated parentheses lead into an inline code close-up, the PatchBrief Bloodshot print animation and a white Kujo bumper. The backdrop references the website’s OpenClaw hero. brand.mjs validates the K and Departure Mono assets. Restore the archived ElevenLabs v4 Siren takes directory for the eight cues in script.json. The Sound instrumental is in score.flac.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized deployment with bash share/deploy.sh run node verify-live.mjs using Chrome on macOS. It checks asset equality, byte ranges, captions, playback, chapter navigation and the source comparison at mobile and desktop widths.
