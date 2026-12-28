# Kujo Presentations · Send one link

[Watch the film](https://kujo-presentations-8580e79.devio-digital.workers.dev/) or [open slide four](https://presentations.kujolang.ai/investor/4/).

## What ran

The [Presentations source](https://github.com/kujolang/presentations/tree/8580e7931a7d8007ea4b395797cdf77ddb2ee209) supplies the fictional Vela investor demo. The commands below verified and built the nine-slide example in a temporary source copy with the installed dependencies and Kujo 1.11.0. The terminal sequence typesets excerpts from the deck and actual CLI results. The agent workflow comes from CREATE_A_DECK.md. The example was already authored.

Run these commands in a configured Presentations checkout. The capture also uses the built showcase under .build/public-site. Its 102 entries come from showcase/catalog.json. The closing montage samples every fifth entry.

```sh
npm run deck -- check --deck decks/kujo-demo-investor --ready
npm run deck -- build --deck decks/kujo-demo-investor
npm run build:site
```

## Motion and audio

The opening strip lands on a numbered URL, fans out to show the deck, then cuts to the [PackWrite Bloodshot folders](https://github.com/kujolang/packwrite/tree/main/docs/media/packwrite) for the three starter choices. A lateral camera move connects the actual presentation, reading and print views. The rotating gallery returns to the website dither art and unmodified Kujo mark. The original Sound score accompanies eight ElevenLabs Siren v4 takes.

From this directory, run npm ci and set CHROME if needed. Replace the checkout path below. An optional second capture argument points to a separate checkout containing the built investor deck. The private narration takes must be restored before rendering.

```sh
node capture.mjs /path/to/presentations
bash render.sh
node check.mjs
bash share/deploy.sh
node verify-live.mjs
```

The web edition includes English captions, a transcript, a download and links to the live deck and its source. Check desktop and mobile playback, caption loading, seeking and byte ranges after deploying.
