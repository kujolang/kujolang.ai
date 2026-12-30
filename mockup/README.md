# Kujo scroll mockup

This standalone SSG preview shares the website's build script, SiteKit, Departure Mono and K logomark. The production homepage template stays separate.

From this directory, using Kujo 1.11.0:

```sh
kujo run ../build.kujo -- --site-url http://127.0.0.1:4195
kujo serve output --port 4195 --cache-max-age 0
```

Restart the server after rebuilding. Edit templates/page-home.html and ../assets/mockup/story.{css,js}. The SSG regenerates output/. Check the hero at phone and desktop widths, scroll through the four runtime layers, switch examples and copy the npm command. Reduced motion should expose all four steps together.

## Scroll sequence

Scroll down and back up. The hero breaks apart, the line branches, and the six slices of the rotating cube separate into labeled groups. The replay window unfolds into four selectable records. Its example values come from running `examples/ai_enterprise_replay_showcase.kujo` in the Kujo runtime repository with strict replay. The page illustrates that run locally and makes no model calls.

Check each record by clicking and scrolling. Continue through the input graph, four runtime shapes and the tool links. With reduced motion enabled, the pinned sequences become static content and the record buttons work without moving the page.

For the existing Cloudflare Workers preview, publish only the generated index, assets/mockup, SiteKit CSS, fonts and licenses, and the K SVG. Keep the noindex header and leave the production domain unchanged.
