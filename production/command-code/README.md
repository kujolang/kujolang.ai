# Kujo CMD for Command Code

[Watch the 32-second film](https://kujo-cmd-f2c35c2.devio-digital.workers.dev/) · [Kujo CMD](https://kujolang.ai/ecosystem/kujo-cmd/)

The rotating tool catalog collapses into Essentials. Each profile count comes from a fresh MCP tools/list response. The film returns to Essentials for the cart change. The request is illustrative. A scripted MCP client made the calls directly, without running a model or recording the Command Code UI. ShipCheck completed successfully and reported a missing README. Scout requested approval and never wrote the report.

## Reproduce

Use Node, npm, FFmpeg, Kujo and a checkout of [kujo-cmd at f2c35c2](https://github.com/kujolang/kujo-cmd/tree/f2c35c2d1fbbae8f26da85372e5288333b9f3058) with its dependencies installed and local sibling source repositories. From this directory run the following to replace proof.json with a fresh capture. Receipt IDs change on every run. The client removes its temporary project and home on exit.

    KUJO_BIN="$(command -v kujo)" node capture.mjs /path/to/kujo-cmd /path/to/kujo-repos

For the published edit retain the checked-in proof. The Bloodshot gate and source come from fence/docs/media/fence. The background uses the site’s MCP tool connectors hero. The original Sound score is preserved as FLAC. Restore the archived ElevenLabs v4 Siren takes directory before rendering. Regeneration via narrate.mjs --allow-tts incurs charges.

    npm ci --ignore-scripts
    bash render.sh
    node check.mjs

The web encode includes selectable captions. The Worker adds a WebVTT track and supports byte ranges. After an authorized release via bash share/deploy.sh run node verify-live.mjs with Chrome installed on macOS.
