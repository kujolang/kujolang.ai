# Kujo Code Actions · Three broken scripts, three edits

[Film and interactive fixes](https://kujo-actions-111.devio-digital.workers.dev/) · 36 seconds · 1080p24 · English captions

Run `node capture.mjs --verify` with Kujo 1.11.0 and Node. The script creates 71 sample invoice programs in a temporary folder. Three contain deliberate syntax errors. For each failed kujo check, it requests kujo lsp-code-actions --json. The scripted agent checks the proposed edit against the intended fixture, applies it at the reported one-based line and column, then checks and runs every program. proof.json contains the three suggestions and all 71 expected and observed totals. These controlled samples demonstrate specific quick fixes and do not measure success rates on arbitrary code.

## Production

The Bloodshot tally from production/grok has 71 cells. Keycap presses animate each character and the player shows the captured edits. Official Kujo runtime dither, Departure Mono and K from kujolang.ai. ElevenLabs Siren v4 narration over original Sound score audiogen_6b33e6d1c8cda9c143c8404a9313f71f.

Use npm ci and FFmpeg. Restore selected MP3 takes to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy with bash share/deploy.sh using Wrangler. Use node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome to verify assets, range requests, captions, playback, seeking and all three fix views on mobile and desktop.
