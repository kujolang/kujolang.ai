# Kujo ecosystem flash

The square reel draws its titles and featured images from the site's
`content/ecosystem/*.md` files. It includes the four project catalogs.
Skills and workflows have separate collections. The intro and outro reuse
the ecosystem landing page art, Kujo SVG and local Departure Mono font.

Run from this directory with Node 26, Chrome and FFmpeg available.

```sh
npm ci
npm run build
npm run check
npm run render
npm run cards
```

Open `film/` in HyperFrames to preview. Edit the generator or stylesheet
before rebuilding. The generated pages, cue sheet, locally synthesized score,
render and JPEG exports are ignored. The cue sheet maps each title to its
source image, start and duration. For lossless stills, capture each cue at
its midpoint in HyperFrames before video encoding.

At 24 fps, each short title gets six frames. Names over 12 characters get
twelve frames. The intro takes two seconds and the URL holds through the
2.5-second outro. The timing grid follows a 120 BPM instrumental.
