# Kujo SSG · Site search for agents

[Watch the film and try the search](https://kujo-ssg-search-122.devio-digital.workers.dev/).

The example uses [Kujo SSG 1.2.2](https://github.com/kujolang/ssg/tree/589605e351f4faf41495114eef28294f97398869) and Kujo 1.11.0. The starter site contains four posts and 13 public records overall. Its existing Markdown dashboard post is the subject of this demo. The site is static. Search runs against a generated JSON index in the browser.

## Evidence

Build a disposable checkout at the linked commit with minify set to false in kujo-ssg.yml and run kujo run build.kujo from that directory. Leave webmcp enabled. In this production directory run npm ci, then node capture.mjs /absolute/path/to/checkout with Chrome installed. The script serves the generated output on loopback, registers the actual adapter with a test implementation of document.modelContext, invokes all four tools and follows the matching record to the rendered article. It checks the article heading, saves the Chrome capture and copies the original Markdown, index and adapter. See proof.json for returned data.

The page runs the same generated adapter in a scoped registration harness for interactive search. It does not require or verify native browser WebMCP support. This experimental interface exposes public records only. The article paths refer to the sample build.

## Production

The film uses the Scout Bloodshot compass, Kujo SSG dither illustration, Departure Mono and full K mark. Nine ElevenLabs Siren v4 cues play over an original Sound score retimed to fit the edit.

Restore the archived takes directory or use authorized paid generation with cp script.json voice.json and node narrate.mjs --allow-tts. Run bash render.sh with FFmpeg installed, then node check.mjs. Publish with bash share/deploy.sh using authorized Wrangler access and verify with node --dns-result-order=ipv4first verify-live.mjs on macOS with Chrome.
