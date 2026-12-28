# WebOps Factory · Catch the broken link

[Watch the film](https://kujo-webops-b6e6f57.devio-digital.workers.dev/) or [inspect the patch](https://github.com/kujolang/webops-factory/blob/main/docs/example-run/patches/repairs.diff).

## Evidence

This film uses the fictional Northline Studio [recorded example](https://github.com/kujolang/webops-factory/tree/b6e6f57682a7b9b3dd78c942e691e604eaf98bf8/docs/example-run). The original run found five targeted issues across three pages. Specialists fixed the broken services link, a title, two descriptions and one image alternative on a working copy. The final check returned zero targeted findings and the package awaits approval.

The capture imports the recorded example locally, verifies its 75 retained files, opens the WebOps floor and clicks the services button in each version in Chrome. The original path returned HTTP 404 and the repaired path returned HTTP 200. See proof.json for the measured targets and responses. The four provider calls belong to the recorded run. Replaying the example makes no new model calls.

## Production

Motion follows the same button in both screenshots, using the measured element position to animate the pointer. A [Bloodshot caliper](https://github.com/kujolang/lens/tree/main/docs/media/lens) introduces the working copy. The original product captures retain color. Kujo graphics use Departure Mono, the WebOps dither image and the full K mark. Eight ElevenLabs Siren v4 cues play over an original Sound score.

Use a disposable checkout of the revision above. Set CHROME to your local Chromium executable if needed. Capture uses a temporary loopback server on port 18472. Restore private narration takes before rendering.

```sh
npm ci
node capture.mjs /path/to/webops-factory
bash render.sh
node check.mjs
bash share/deploy.sh
node verify-live.mjs
```
