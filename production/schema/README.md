# Kujo schema validation

[Watch the 40-second film](https://kujo-schema-111.devio-digital.workers.dev/)

See TRY.md for the runnable demonstration. The film animates the first two
results from proof.json. Kujo validates each object locally. The example
agent owns the retry and simulated queue. The model reply is a fixture.
To rebuild the cassette and results, run `node record.mjs` with Kujo 1.11.0.
It serves the synthetic reply on localhost port 38746 during recording only.

## Production

The Bloodshot gate plate and fence source come from the Changebucket
production. Departure Mono, Kujo's dither hero and K accompany a custom
barcode storm, rotating labels and five-item landing sequence. Sound supplied
the original score (audiogen_6b33ec90be535065c63216d814995916).
ElevenLabs v4 Siren reads script.json. The mix ducks the score under speech.

Run `npm ci`, restore takes/ from the Kujo-Schema-Validation movie archive,
then run `bash render.sh` with FFmpeg. Use `node check.mjs` to compare
the export, subtitles, transcript and eight local results. To publish,
run `bash share/deploy.sh` with Cloudflare access, then
`node --dns-result-order=ipv4first verify-live.mjs` on macOS with Chrome
to compare assets and exercise playback, captions, seeking and all cases.
