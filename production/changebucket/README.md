# ChangeBucket · Where did Spanish go?

[Watch the film and compare both diffs](https://kujo-changebucket-111.devio-digital.workers.dev/).

## Reproduce the checks

Run node capture.mjs /path/to/changebucket --verify with [ChangeBucket 1.1.1](https://github.com/kujolang/changebucket/tree/4d22cf5093cf5d64dd2b283aa0d9c0ea366ec39b), Kujo 1.11.0, Node and Git. Omit --verify to regenerate proof.json. The script creates and removes a temporary Git repository. Only the variable generation timestamp is omitted from each JSON report.

A script acts as an agent editing an English label. It also removes the Spanish file, then runs changebucket check --no-deletes --json. The check exits 1. The script confirms that the deleted path is its own fixture before restoring that file from Git. The second check exits 0 with just the English change. The evidence compares the diff before and after each check to verify read-only behavior. This is a file deletion rule. It does not assess translation quality or prevent deployment by itself.

## Production

The film typesets the Git changes, command and measured results. The central barrier uses the Fence Bloodshot scene. The dither illustration, Departure Mono and K come from kujolang.ai. Nine ElevenLabs Siren v4 cues play over an original Sound instrumental retimed to fit the cut.

Run npm ci and restore the archived takes directory. For fresh paid takes with configured ElevenLabs access, copy script.json to voice.json and run node narrate.mjs --allow-tts. With FFmpeg installed run bash render.sh and node check.mjs. Publish with bash share/deploy.sh using authorized Wrangler access. Run node --dns-result-order=ipv4first verify-live.mjs on macOS with Chrome to check the hosted files, player and comparison.
