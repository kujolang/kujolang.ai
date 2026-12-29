# Catch it midstream

[Film and interactive callback log](https://kujo-stream-stop-111.devio-digital.workers.dev/)

See TRY.md and Kujo docs/AI_RUNTIME.md for callback behavior.
Run `node record.mjs` to regenerate the synthetic 64-chunk fixture from
a local SSE server on port 38679. Then run
`kujo run demo.kujo | jq -s . >proof.json` to capture the two passes.
Only callback delivery is measured. No generation or billing claim.

The Bloodshot review-sheet animation from production/claw accompanies
an animated stream of 64 strips, split diff header and callback handoff.
Official Kujo assets include the complete K, Departure Mono and dither
hero. Sound original audiogen_6b33fdb0b074ffa09e86f3c4152ee12e under
ElevenLabs Siren v4.

Run `npm ci`, restore takes/ from the Kujo-Stream-Stop movie archive and
run `bash render.sh` with FFmpeg. Check two replays, captions and export
with `node check.mjs`. Publish with `bash share/deploy.sh` and run
`node --dns-result-order=ipv4first verify-live.mjs` on macOS with Chrome.
