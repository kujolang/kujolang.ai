# AI built into Kujo

[Watch the film](https://kujo-ai-runtime-1110.devio-digital.workers.dev/) or [download the examples](https://kujo-ai-runtime-1110.devio-digital.workers.dev/kujo-ai.zip).

See TRY.md for the demo and fixture provenance. With Kujo 1.11.0 and Node installed, run `node capture.mjs --verify` to execute demo.kujo twice with strict replay and compare output with proof.json. Without --verify it refreshes proof.json. The comparison covers stdout, not just the request hash. No live model inference is included. The illustration represents a message with an image URL. The demo builds that message locally.

## Production

The context animation uses the Muzzle Bloodshot scene from kujolang/muzzle docs/media/muzzle. The runtime illustration, Departure Mono and K come from kujolang.ai. The mix ducks the original Sound score under ten ElevenLabs Siren v4 cues.

Run npm ci and restore the archived takes directory. To generate fresh paid takes with configured ElevenLabs access, copy script.json to voice.json and run node narrate.mjs --allow-tts. With FFmpeg installed run bash render.sh and node check.mjs. Publish with bash share/deploy.sh using authorized Wrangler access and zip, then run node --dns-result-order=ipv4first verify-live.mjs with Chrome on macOS.
