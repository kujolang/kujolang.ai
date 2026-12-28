# Publishing House Factory · One wrong digit

[Watch the film](https://kujo-publishing-639b6c3.devio-digital.workers.dev/) or [inspect the recorded campaign](https://github.com/kujolang/publishing-house-factory/tree/639b6c31f5d3eb171246f324a82d96fbe5c960ff/docs/example-campaign).

## The test

The included campaign describes VideoOps Factory. Its ledger links 17 claims to two captured sources. The production check verifies the six exported files against the sample manifest, then invokes the original Publishing House Factory validator on the ledger. It changes one digit of the first Ubuntu setup observation in memory, confirms rejection, restores the digit and validates again. The source and example files stay unchanged. This tests exact excerpt matching. Factual accuracy still requires editorial judgment.

The opening tickets illustrate how an error could spread. The changed value never appeared in the six actual drafts. The animation typesets our controlled test and the exact rejection message. The recorded floor, review desk and campaign previews come from the original silent picture tracks of the supplied walkthrough. The package passed model review and awaits human review.

## Reproduce

Use publishing-house-factory revision 639b6c31f5d3eb171246f324a82d96fbe5c960ff. Restore the private narration takes before rendering.

```sh
npm ci
PUBLISHING_SOURCE=/path/to/publishing-house-factory bash capture.sh
bash render.sh
node check.mjs
bash share/deploy.sh
node verify-live.mjs
```

The cut combines [CaseFile's Bloodshot binding animation](https://github.com/kujolang/casefile/tree/main/docs/media/casefile), kinetic claim diagrams and the site's original dither art. The score is an original Sound instrumental mixed with eight ElevenLabs Siren v4 cues. The Worker serves the captioned film, transcript, validation results and links to the underlying sources.
