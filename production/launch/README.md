# Product Launch Factory · One brief, seven launch assets

[Watch the 32-second film](https://kujo-launch-6354079.devio-digital.workers.dev/) or [review the example](https://github.com/kujolang/product-launch-factory/tree/main/docs/example-run/package).

## Source and scope

Product Launch Factory at 635407963bca6e0f130e48a3249564c40c62f429 contains a recorded campaign for WebOps Factory. This production imported that example in a disposable source copy and executed the real package verification command. No provider calls were needed for the replay. The result in proof.json covers 200 files, including evidence. The seven deliverables are the article, newsletter, three social posts, landing page and launch video. The example remains unapproved and deployment is not authorized.

The floor, editorial previews and handoff view come from the running local review app. The scrolling page is the packaged website. The filmstrip uses a sped-up picture excerpt from the packaged campaign video. The file count animation summarizes the final result. The agent command and selected fields are typeset from that result.

## Reproduce

Use an isolated Product Launch Factory checkout at the revision above. Set LAUNCH_SOURCE to its absolute path and CHROME to a Chromium executable if needed. The capture starts a temporary loopback server on port 18461. Restore the private narration takes before rendering.

```sh
npm ci
node capture.mjs "$LAUNCH_SOURCE"
bash render.sh
node check.mjs
bash share/deploy.sh
node verify-live.mjs
```

The stacked tickets, factory camera move, scrolling previews and closing verification sequence use Departure Mono and the original Kujo mark. [PatchBrief's Bloodshot print animation](https://github.com/kujolang/patchbrief/tree/main/docs/media/patchbrief) accompanies the source handoff. The mix combines eight ElevenLabs Siren v4 cues and an original Sound instrumental. The public MP4 includes selectable captions.
