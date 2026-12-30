# Kujo scroll mockup

This standalone SSG preview shares the website's build script, SiteKit, Departure Mono and K logomark. The production homepage template stays separate.

From this directory, using Kujo 1.11.0:

```sh
kujo run ../build.kujo -- --site-url http://127.0.0.1:4206
kujo serve output --port 4206 --cache-max-age 0
```

Restart the server after rebuilding. Edit templates/page-home.html and ../assets/mockup/story.{css,js}. The SSG regenerates output/. Check the hero at phone and desktop widths, scroll through the four runtime layers, expand examples and copy the npm command. Reduced motion should expose all four steps together.

## Scroll sequence

Scroll down and back up. The hero breaks apart, the line branches, and the six slices of the rotating cube separate into labeled groups. The replay timeline advances through four selectable records. Its example values come from running `examples/ai_enterprise_replay_showcase.kujo` in the Kujo runtime repository with strict replay. The page illustrates that run locally and makes no model calls.

Check each record by clicking and scrolling. Continue through the input graph, four runtime shapes and the tool links. With reduced motion enabled or a short viewport, the pinned sequences become static content and the record buttons work without moving the page.

For the separate kujo-mobile-881b093 Cloudflare Workers preview, publish only the generated index, assets/mockup, SiteKit CSS, fonts and licenses, and the K SVG. Keep the noindex header and leave the production domain unchanged.


## Responsive checks

Run `node check-layout.cjs http://127.0.0.1:4206/` from this directory with Playwright 1.61.1 and its Chromium and WebKit browsers available. For an isolated installation, point `NODE_PATH` at that installation's node_modules. The check uses a local preview and a simulated clipboard. It exercises menu taps and Escape, all five graph captions, forward and reverse replay scrolling, manual step selection, code disclosures, copying and selection fallback. It checks narrow, landscape, tablet, desktop and reduced-motion layouts.

The local SVG sprite contains outline symbols from @tabler/icons 3.51.0. Keep tabler-LICENSE.txt with the sprite in assets/mockup.
