# Kujo AI endpoint controls

[Film and recorded calls](https://kujo-ai-routes-111.devio-digital.workers.dev/)

See TRY.md for the live loopback exercise. Kujo docs/AI_RUNTIME.md describes
the scope of KUJO_AI_ALLOWED_ENDPOINTS. The observed results apply to the
three demonstrated ai_chat calls. The Node harness supplies a local HTTP
fixture, the temporary endpoint and the server log. Kujo handles the requests,
allowlist and structured errors. Regenerate with `node run.mjs >proof.json`.
The log records request body sizes in bytes, not token counts.

The animated route map uses the Bloodshot compass from production/grep,
Kujo dither hero, official K and Departure Mono. The sound mix combines
ElevenLabs Siren v4 with Sound original audiogen_6b33f80361fe9e5e5c888718110e8321.

Run `npm ci`, restore takes/ from the Kujo-AI-Routes movie archive and run
`bash render.sh` with FFmpeg. Run `node check.mjs` to verify export metadata,
captions, transcript and a fresh local run. Publish with
`bash share/deploy.sh` then run `node --dns-result-order=ipv4first verify-live.mjs`
on macOS with Chrome to verify production assets, playback and inspection views.
