# Show the change

[Film and interactive browser comparison](https://kujo-vision-111.devio-digital.workers.dev/)

See TRY.md and Kujo docs/AI_RUNTIME.md for multimodal messages.
Run `npm ci` and `node capture.mjs` with Chrome on macOS to regenerate
the demo page captures, PNG data URLs and layout measurements.
Run `node run.mjs >proof.json` to check the actual Kujo request locally.

The Bloodshot caliper from production/webops measures the 130px overflow.
Official K, Departure Mono and dither hero accompany original browser
captures. Sound original audiogen_6b340389fdda94574e20b8b255063c7e with
ElevenLabs Siren v4.

Restore takes/ from the Kujo-Vision movie archive and run `bash render.sh`
with FFmpeg. Use `node check.mjs` for media and message checks. Publish
with `bash share/deploy.sh` then run
`node --dns-result-order=ipv4first verify-live.mjs` on macOS with Chrome.
