# Kujo for OpenCode · What blocks release?

[Watch the film](https://kujo-opencode-09073bb.devio-digital.workers.dev/) · [Integration](https://kujolang.ai/ecosystem/kujo-opencode/)

The scan completed successfully while the release gate failed. The film follows one error through a second scan of the same repository. The player compares every check and exposes the two result sets with their receipt IDs.

## Reproduce the scans

The [OpenCode integration v0.2.1](https://github.com/kujolang/kujo-opencode/tree/09073bbaf6aac70029b0706a710cd077d7565f04) declares the Ship specialist in lib/specialists.mjs. The animation illustrates the user request. A scripted MCP client made the calls directly with the Ship profile. No model or OpenCode UI session was used.

Use an integration checkout with npm ci --ignore-scripts, Kujo 1.11.0 and local sibling sources for the integration catalog. ShipCheck was at 631487dc47cf07e505a758f00d412c03cb46340d. From this directory run

    KUJO_BIN="$(command -v kujo)" node capture.mjs /path/to/kujo-opencode /path/to/kujo-repos > fresh.json

The client configures a temporary Git project and isolated integration home, discovers kujo_shipcheck_scan, scans, adds a changelog and scans again. It removes temporary state on exit. Compare fresh.json to proof.json excluding receipt IDs. The captured extracts omit local paths. The check tests changelog presence. Passing this gate leaves eleven warnings and does not publish anything.

## Film and player

The 32-second composition uses the Scout Bloodshot compass, the OpenCode site hero, Departure Mono and the full K mark. script.json sets eight cues for ElevenLabs v4 Siren. score.flac contains the original Sound instrumental. Restore the archived takes directory before rendering with Node and FFmpeg.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

After an authorized release via bash share/deploy.sh run node verify-live.mjs with Chrome on macOS. It checks all deployed assets, byte ranges, chapter navigation, playback, captions, the changed row and receipt inspection at mobile and desktop widths.
