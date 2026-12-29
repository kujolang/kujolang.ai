# Kujo format

[Watch the 32-second film](https://kujo-format-1110.devio-digital.workers.dev/) and compare the file before, during and after formatting.

## Reproduce the demo

Use Kujo 1.11.0 on PATH and Node. Run `node capture.mjs --verify` to replay the six recorded commands in a temporary directory and compare them with proof.json. Running without --verify refreshes the evidence. A script acts as the agent. No model is required. Commands, file contents and results are typeset from this run.

The first check exits 4. The preview returns formatted_source without modifying cart.kujo. The write applies those bytes and the second check exits 0. Both executions of this specific example print 36. See the [CLI contract](https://github.com/kujolang/kujo/blob/main/docs/CLI_MACHINE_READABLE_CONTRACTS.md).

## Production

The character animation moves the original code into the positions in the recorded formatted file. The two result paths use SiteKit's Bloodshot scene from docs/media/sitekit (sitekit.blood and routes.mp4). The Kujo runtime illustration, Departure Mono and K come from kujolang.ai. Eight Siren v4 cues play over an original Sound score.

Run npm ci and restore the archived takes directory. To generate fresh paid takes with an authorized ElevenLabs account, copy script.json to voice.json and run node narrate.mjs --allow-tts. With FFmpeg installed, run bash render.sh and node check.mjs. Run bash share/deploy.sh with authorized Wrangler access, then node --dns-result-order=ipv4first verify-live.mjs with Chrome on macOS.
