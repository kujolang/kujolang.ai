# Kujo lsp-rename · Four matches, three edits

[Film and interactive comparison](https://kujo-rename-111.devio-digital.workers.dev/) · 36 seconds · 1080p24 · English captions

The same word names a variable and a quoted field. A checkout fixture prints an item and its total for three units. A global text replacement changes the output key. The targeted rename keeps it intact in this example. There is no live checkout service and no claim of project-wide coverage.

## Reproduce the demonstration

Run `node capture.mjs --verify` with Kujo 1.11.0. The script runs the original and a global replacement in a temporary directory. It asks the CLI for a JSON rename plan at line 1 column 5, verifies that the original file remains unchanged, reconstructs the three edits, checks the key and compares the result with updated_source. It writes and runs a separate copy and compares stdout. The film uses typeset excerpts from proof.json. The scripted agent is deterministic.

## Production

The Bloodshot caliper from production/webops frames the quoted key. The lower measurement guide is masked. Moving ruler ticks and opposing shutter cuts carry the theme. Official runtime dither, K and Departure Mono from kujolang.ai. Siren v4 narration over an original instrumental from Sound (audiogen_6b33a9d36cdfe97d645bb1d090a58242).

Use npm ci and FFmpeg. Restore selected audio takes to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy with bash share/deploy.sh using Wrangler. Run node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome to compare assets and verify seeking, captions, playback and interactive controls.
