# Kujo test · 186 seats sold. Still open?

[Watch and compare all three cases](https://kujo-seats-111.devio-digital.workers.dev/) · 36 seconds · 1080p24 · English captions

Run `node capture.mjs --verify` with Kujo 1.11.0. One disposable VM snapshot test imports the booking module and checks 185, 186 and 187 sales. The scripted agent checks the failure at capacity, changes one comparison in booking.kujo and runs the same fixture again. The expected output stays fixed. proof.json preserves source and output with elapsed fixture timing removed. This is a sample function, with no ticketing service connected.

## Production

The Bloodshot matrix from production/bb has six rows of 31 tiles. The seat map and animated ticket use those 186 places as the limit. Runtime dither, Departure Mono and original K from kujolang.ai. ElevenLabs Siren v4 narration over a retimed original Sound score (audiogen_6b33c52c2b2269b59a8e20d381f82c6b).

Use npm ci, Node and FFmpeg. Restore selected narration files to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy via bash share/deploy.sh with Wrangler. Use node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome to check assets, seeking, subtitles, playback, the seat selector and the CLI comparison at mobile and desktop sizes.
