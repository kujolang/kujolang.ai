# VideoOps Factory · Same product, two screens

[Watch the film](https://kujo-video-factory-a2fa046.devio-digital.workers.dev/) or [compare the recorded drafts](https://github.com/kujolang/videoops-factory/tree/a2fa0466630c75500cdcd32788fd7f5a1925846f/docs/examples).

## Evidence

This promo compares the recorded Software Factory landscape draft, first portrait attempt and revised portrait draft. The first vertical plan used landscape screenshots. The final social brief selects dedicated portrait captures. The player compares the same converter shot from both versions. Each original draft is intentionally silent. The narration and score were created separately for this film.

Capture verifies all three MP4 hashes against their run and decision records and checks dimensions, frame count and duration. For the two final formats it validates the briefs, checks asset hashes and runs VideoOps Factory's plan validator and scene compiler. Each plan compiled into four scene templates. This is a local replay of the recorded plans. No new agent sessions or draft renders were requested. Both technical decisions passed. The source playback decisions remain REVIEW_INCOMPLETE.

The compass uses [Scout’s Bloodshot dial](https://github.com/kujolang/scout/tree/main/docs/media/scout). Factory Floor and review stills come from the recorded VideoOps Factory walkthrough. The dual-format demonstrations show synchronized excerpts, accelerated to fit the promo. The mix contains eight ElevenLabs Siren v4 cues over an original Sound instrumental.

## Reproduce

Use VideoOps Factory revision a2fa0466630c75500cdcd32788fd7f5a1925846f. Restore the private narration takes before rendering.

```sh
npm ci
VIDEO_FACTORY_SOURCE=/path/to/videoops-factory bash capture.sh
bash render.sh
node check.mjs
bash share/deploy.sh
node verify-live.mjs
```
