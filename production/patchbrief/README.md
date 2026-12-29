# PatchBrief · Bring the test

[Watch the film and inspect the checkout](https://kujo-patchbrief-104.devio-digital.workers.dev/).

The demo uses [PatchBrief 1.0.4](https://github.com/kujolang/patchbrief/tree/2a980f53a035fd6109b1fb39a124c96cc47af395) with Kujo 1.11.0. PB in the film is the absolute path to patchbrief.kujo. The film typesets recorded repository evidence and CLI results.

## Reproduce

Run `node capture.mjs /path/to/patchbrief --verify` with Node, Git and Kujo installed. Without --verify the script refreshes proof.json. The script acts as an agent inside a temporary Git repository, which it removes on exit. It compares PatchBrief's file list with the Git index and confirms the extra file is untracked. Git supplies staging status. PatchBrief suggests the test command and produces the final handoff. The script runs the test, stages the known test path, and records the handoff without its variable timestamp. Checklist entries are prompts for human review.

The example checks shipping fees at 49, 50 and 51 dollars. It uses an explicit empty expected-output file and requires both direct execution and kujo test to fail on the original rule and pass on the corrected rule. This avoids treating a newly generated snapshot as evidence of success.

## Production

The handoff uses the Casefile Bloodshot archive scene. The illustration, Departure Mono and K are Kujo brand assets. Nine ElevenLabs Siren v4 cues play over an original Sound instrumental.

Run npm ci and restore the archived takes directory. For fresh paid voice generation with configured ElevenLabs access, copy script.json to voice.json and run node narrate.mjs --allow-tts. Run bash render.sh with FFmpeg installed and node check.mjs. Publish with bash share/deploy.sh using authorized Wrangler access and verify with node --dns-result-order=ipv4first verify-live.mjs on macOS with Chrome.
