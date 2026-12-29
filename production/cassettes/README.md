# Kujo AI Cassettes · Record once. Replay offline.

[Film, captured runs and offline download](https://kujo-cassettes-111.devio-digital.workers.dev/)

For a replay-only example see TRY.md. To reproduce the full demonstration with Kujo 1.11.0 and Node, run `node capture.mjs --verify`. This starts a synthetic chat provider on 127.0.0.1 port 38741 and records one ai_chat response with the built-in cassette support. The server closes before any replay. The initial bug reproduces offline. A downstream edit fixes the total, then 100 fresh Kujo processes replay the same request. A changed prompt returns replay_miss. The script compares the generated JSON and results with the committed examples. This is a controlled local test, not a benchmark or a live provider billing claim.

## Production

Forty seconds at 1080p24. Custom rotating cassette reels and the Bloodshot archive from production/patchbrief. Kujo runtime dither hero, Departure Mono, official K. Siren v4 narration over original Sound score audiogen_6b33e87c2a80abc50257648b9c11fc8d.

Use npm ci and FFmpeg. Restore selected MP3 takes to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy with bash share/deploy.sh using zip and Wrangler. Use node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome for asset comparison, range requests, captions, playback, seeking and interactive results.
