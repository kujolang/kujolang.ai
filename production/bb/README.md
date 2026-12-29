# Kujo for bb

[Watch the film](https://kujo-bb-cfe546f.devio-digital.workers.dev/) or open BB.mp4. The player also compares matching full-resolution light and dark editor captures.

The camera moves over five unchanged [bb 0.43.0 screenshots from bb-kujo v0.2.2](https://github.com/kujolang/bb-kujo/tree/v0.2.2/screenshots), identified in proof.json. These are views of a project, not a recording of a new agent task. bb provides the workspace. The theme styles it and makes no runtime network requests. The System shot wipes between the two palettes to illustrate OS preference.

The offline section uses SiteKit’s Bloodshot matrix scene from docs/media/components. Brand assets come from kujolang.ai. The original Sound score is ducked under eight ElevenLabs v4 Siren cues.

## Rebuild

Use Node, npm and ffmpeg. Run npm ci, then restore the archived takes/ directory alongside script.json. For a new paid voice render with configured ElevenLabs credentials, copy script.json to voice.json and run node narrate.mjs --allow-tts. Run bash render.sh followed by node check.mjs. For a stills review use node film.mjs preview after rendering.

Run bash share/deploy.sh with Cloudflare access to publish. Run node --dns-result-order=ipv4first verify-live.mjs with Chrome installed on macOS to compare public files, range responses, captions, navigation and image controls.
