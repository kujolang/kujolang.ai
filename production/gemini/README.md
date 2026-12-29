# Kujo for Gemini CLI · One missing byte

[Watch the film](https://kujo-gemini-67bd4c2.devio-digital.workers.dev/) · [Extension](https://kujolang.ai/ecosystem/kujo-gemini-cli/)

The two files display the same word. The approved file ends with a line feed. The animated byte comparison reveals the missing 0A and the change in the Kujo exit code. Viewers can toggle between the captured files and inspect both receipts.

## Reproduce

Use Node 26, Kujo 1.11.0, Gemini CLI 0.72.1 and the [v0.9.3 extension source](https://github.com/kujolang/kujo-gemini-cli/tree/67bd4c2b54567089088e818656afc6ac7e38e817).

    node capture.mjs /path/to/kujo-gemini-cli > fresh.json

The capture invokes the extension host's authorize, headless and inspect commands in a temporary workspace. It configures the real Gemini CLI to use a loopback fixture with a scripted completion response. Only the disposable fixture workspace is trusted for these child processes. The fixture supplies both versions of result.txt. No external model or user account is involved.

Both Gemini processes exited successfully. The extension returned exit 1 for the five-byte file and exit 0 for the six-byte file. Both retrieved receipts matched the original responses. Compare recorded outcomes, file contents and checksums. IDs and timings vary. The film illustrates the corresponding interactive commands /kujo:verify and /kujo:evidence. The result concerns exact file equality only.

## Render

film.mjs animates the byte tiles and uses the Eval Bloodshot tape sequence and the site's Gemini CLI hero. brand.mjs validates the K and Departure Mono. script.json contains the eight ElevenLabs v4 Siren cues. Restore the archived takes directory to reuse the narration. score.flac contains the original Sound instrumental.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized release with bash share/deploy.sh, run node verify-live.mjs on macOS with Chrome to compare the deployed assets and exercise captions, seeking, chapter jumps, receipt details and the interactive byte comparison.
