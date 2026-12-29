# Kujo package-install · Catch a stale lockfile before you merge

[Watch and compare the CLI captures](https://kujo-frozen-111.devio-digital.workers.dev/) · 36 seconds · 1080p24 · English captions

Run `node capture.mjs --verify` with Kujo 1.11.0 and diff. The disposable shop fixture starts with receipts 1.2.0. A scripted agent changes the manifest to 1.3.0, sees exit 4 from `kujo package-install --frozen` and checks both files against their previous contents. The upgrade is intentional in this example. The script regenerates the lockfile, verifies that only the expected version changed, and repeats the frozen check for exit 0. proof.json contains the actual commands, files, diagnostic and diff. This validates local dependency declarations. The sample does not download packages or merge a branch.

## Production

Split-screen rolling versions and a Bloodshot routing sequence from production/format. Runtime dither, Departure Mono and original K from kujolang.ai. ElevenLabs Siren v4 narration over a retimed original Sound score (audiogen_6b33bd81a327fcced7c5f12613789bca).

Use npm ci, Node and FFmpeg. Restore selected narration files to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy via bash share/deploy.sh with Wrangler. Use node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome to check assets, seeking, subtitles, playback and the three interactive views at mobile and desktop sizes.
