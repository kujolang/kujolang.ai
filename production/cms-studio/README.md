# Kujo CMS Studio · Ready to share?

[Watch the film and compare the Quick Edit forms](https://kujo-cms-studio-120.devio-digital.workers.dev/).

The screenshots show the Field Notes demo in [CMS Example](https://github.com/kujolang/cms-example/tree/1c43b0ace54afd6e3032c8bb7c26f7db86cca9f6) backed by [CMS 1.2.1](https://github.com/kujolang/cms/tree/v1.2.1). The camera pans and zooms over original color captures. The folder interlude uses the Bloodshot scene from Paperclip. The score describes one entry in the CMS SEO inventory. Search rankings were not measured.

## Capture

The supplied screens and proof.json are sufficient to rebuild the film. To recapture, use a disposable copy of the example under /private/tmp with the matching backend in a sibling cms folder and its pinned Ability dependency installed. Install dependencies, start the backend on 4200, seed Field Notes and start the example on 127.0.0.1 port 3000 following the example README. Use the local demo only. The script signs in with the prefilled demo account and **updates article 3** via the local SEO CLI. Never target an existing publication.

Run npm ci in this production directory. Set STUDIO_DEMO_DIR to the disposable example directory and run node capture.mjs with Chrome installed. The demo script acts as the agent. It runs the filtered report, checks the expected article and starting score, updates three fields, checks the new report and reopens Studio. Capture uses UTC to match server-rendered dates. The commands operate on a local demo database. The example URLs are local.

## Render

Restore the archived takes directory. For fresh paid voice generation with configured ElevenLabs access, copy script.json to voice.json and run node narrate.mjs --allow-tts. The original Sound score is ducked under nine Siren v4 cues. Run bash render.sh with FFmpeg installed, then node check.mjs. Use bash share/deploy.sh with authorized Wrangler access and node --dns-result-order=ipv4first verify-live.mjs to test the deployed page.
