# Kujo MCP Make · Give agents the right commands for your repo

[Film and interactive session](https://kujo-make-111.devio-digital.workers.dev/) · 36 seconds · 1080p24 · English captions

Run `node capture.mjs --verify` with Kujo 1.11.0, Node 26 and KUJO_MCP_PATH pointing to a checkout of kujolang/mcp tag v1.3.3. In a temporary sample shop, kujo mcp make --no-ai --validate generates a local server. The script selects an ephemeral loopback port and starts the generated interpreter entrypoint, then sends JSON-RPC requests to /mcp/v1. The sample returns 11 tools, six resources and five prompts. The scripted client calls list_available_scripts, verifies the known test command and source, then separately runs node --test on the local sample. Both shipping tests pass. The server is stopped and the temporary directory removed.

proof.json contains selected results, the fixture tests and normalized paths. The film typesets excerpts from the session. The player lets viewers inspect the captures without a running MCP server.

## Production

Bloodshot folders from production/cms-studio with animated paper layers and tab transitions. Official MCP dither hero, Departure Mono and K from kujolang.ai. ElevenLabs Siren v4 narration over original Sound score audiogen_6b33cfd9ae8e4429c4be27f838a2639e.

Use npm ci and FFmpeg. Restore selected MP3 takes to takes/ or copy script.json to voice.json and run node narrate.mjs --allow-tts with authorized ElevenLabs access (billable). Run bash render.sh and node check.mjs. Deploy with bash share/deploy.sh using Wrangler. Use node --dns-result-order=ipv4first verify-live.mjs with macOS Chrome to verify assets, range requests, captions, playback, seeking and all four result views on mobile and desktop.
