# Kujo AI key redaction

[Film and interactive outputs](https://kujo-redaction-111.devio-digital.workers.dev/)

See TRY.md and Kujo docs/AI_RUNTIME.md for the example and supported scope.
Run `node run.mjs >proof.json` to reproduce the three outputs. In the JSON,
matched describes the loopback server's dummy-value check and checks lists
marker presence in config, error and cassette, respectively.

The Bloodshot folders from production/cms-studio accompany animated redaction
strips, asterisks and error stamps. Official K, Departure Mono, dither hero,
ElevenLabs Siren v4 and original Sound score audiogen_6b340665b1c1b57d2adbfb64356795ff.

Run `npm ci`, restore takes/ from the Kujo-Redaction movie archive and
run `bash render.sh` with FFmpeg. Verify with `node check.mjs`. Publish
with `bash share/deploy.sh` then run
`node --dns-result-order=ipv4first verify-live.mjs` on macOS with Chrome.
