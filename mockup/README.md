# Kujo scroll mockup

This standalone SSG preview shares the website's build script, SiteKit, Departure Mono and K logomark. The production homepage template stays separate.

From this directory, using Kujo 1.11.0:

```sh
kujo run ../build.kujo -- --site-url http://127.0.0.1:4195
kujo serve output --port 4195 --cache-max-age 0
```

Restart the server after rebuilding. Edit templates/page-home.html and ../assets/mockup/story.{css,js}. The SSG regenerates output/. Check the hero at phone and desktop widths, scroll through the four runtime layers, switch examples and copy the npm command. Reduced motion should expose all four steps together.
