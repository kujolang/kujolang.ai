# Kujo AI Context · Fit the context. Keep the rules.

[Film, interactive budgets and Kujo download](https://kujo-context-111.devio-digital.workers.dev/)

See TRY.md for the offline example. Run kujo run demo.kujo with Kujo 1.11.0 to reproduce the nine JSON records in proof.json. The Kujo runtime documentation in docs/AI_RUNTIME.md describes the token estimator and preservation rules. The release review example is synthetic. No actual deployment is performed.

## Production

Forty seconds at 1080p24. Orbiting message cards, rolling numbers, a 128-message layout and a Bloodshot Scent sequence from production/pi. Official Kujo runtime dither, Departure Mono and K. ElevenLabs Siren v4 narration with an original Sound score (audiogen_6b33ead2a04ea8823a5b44f76d739296).

Use npm ci and FFmpeg. Restore selected MP3 takes to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy with bash share/deploy.sh using zip and Wrangler. Use node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome for asset comparison, range requests, captions, seeking and all nine interactive budget results.
