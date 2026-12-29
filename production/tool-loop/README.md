# Follow every tool call

[Watch the film and inspect five messages](https://kujo-tool-loop-111.devio-digital.workers.dev/)

See TRY.md for the offline demonstration and Kujo docs/AI_RUNTIME.md for the
ai_tool_loop contract. Kujo 1.11.0 supplies the runtime. The application
supplies both tool outputs and owns the readiness policy. No live model,
deployment or tool execution. Running `node record.mjs` regenerates the
two replay fixtures and proof.json using a localhost stub on port 38871.
It verifies the IDs and content on the actual second request.

The opening uses the Bloodshot gantry plate from production/kiro. A custom
conveyor loop, two moving ID lanes and a four-message request animate
the exchange. Kujo assets include the original SVG, dither hero and Departure
Mono. Sound original audiogen_6b33f48469f33690152319bfd35ea5e4 is mixed
under ElevenLabs Siren v4.

Run `npm ci`, restore takes/ from the Kujo-Tool-Loop movie archive and run
`bash render.sh` with FFmpeg. Run `node check.mjs` for export metadata,
captions, transcript, replay, request history and call IDs. Publish with
`bash share/deploy.sh` then run `node --dns-result-order=ipv4first verify-live.mjs`
on macOS with Chrome to verify served assets, playback and message inspection.
