# Kujo lint · The missing discount

[Watch and compare the three cart versions](https://kujo-lint-cart-1110.devio-digital.workers.dev/).

## Evidence

With Kujo 1.11.0 on PATH and Node installed, run `node capture.mjs --verify`. It replays seven commands in a temporary directory and compares the results and source text with proof.json. Omit --verify to regenerate that file. The cart is fictional. A script demonstrates an agent's edit without a model call.

The original cart prints 36. The unused-variable warning appears in JSON even though lint exits 0. The --fix command prefixes the binding with an underscore and reports the original warning. A fresh lint check returns an empty array but the cart still prints 36. Starting from the original file and explicitly subtracting the discount produces 31 with no warnings. See the [CLI contract](https://github.com/kujolang/kujo/blob/main/docs/CLI_MACHINE_READABLE_CONTRACTS.md).

## Production

The film typesets the commands and captured results in Departure Mono. The illustrated receipt uses the Eval Bloodshot paper feed (eval.blood and tape.mp4). Eight ElevenLabs Siren v4 cues play over an original Sound score.

Run npm ci and restore the archived takes directory. For fresh paid takes with configured ElevenLabs access, copy script.json to voice.json and run node narrate.mjs --allow-tts. With FFmpeg installed run bash render.sh and node check.mjs. To publish with authorized Wrangler access use bash share/deploy.sh, then node --dns-result-order=ipv4first verify-live.mjs with Chrome on macOS.
