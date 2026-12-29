# Software Factory · The late reply

[Watch the film](https://kujo-software-factory-8c9d6bc.devio-digital.workers.dev/) or [read the issue qualification record](https://github.com/kujolang/software-factory/blob/8c9d6bc2c4716893fdc91d6e14815cd9f7eba92d/docs/GITHUB-ISSUE-QUALIFICATION.json).

## Evidence and scope

This controlled converter exercise began with an intentionally incorrect offset. After the arithmetic fix, the initial acceptance, browser, build and Lens checks passed. A later independent reviewer blocked a stale response bug. The operator authorized the additional fix. The qualification did not publish a PR or authorize deployment.

The film uses new Chrome captures of the actual converter code. The replay checks the server and app files against the recorded hashes, pairs the corrected server with the original browser code to isolate the second bug, then runs the reviewed pair. It delays the real response for 0°C until the answer for 100°C appears. The old browser code replaces 212°F with 32°F. The reviewed code keeps 212°F. The animated labels show the response order. The comparison on the player uses stills from the same test.

## Reproduce

Use the original local Software Factory Git repository with the qualification objects 64c313ba2b10329018148a9c2bf34de32ae5f52a and 8e609801bac75e6859fd5fdb51840395969f2d8e available. The latter was local to qualification. The capture uses temporary copies and loopback servers. It replays browser behavior without launching agents. Restore the private narration takes before rendering.

```sh
npm ci
node capture.mjs /path/to/software-factory
bash render.sh
node check.mjs
bash share/deploy.sh
node verify-live.mjs
```

The opening uses the [Eval Bloodshot paper feed](https://github.com/kujolang/eval/tree/main/docs/media/eval). The rest combines the website dither artwork, Departure Mono, the Kujo mark, a moving temperature dial and browser captures. The original Sound instrumental accompanies eight ElevenLabs Siren v4 cues.
