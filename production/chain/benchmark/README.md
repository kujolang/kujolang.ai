# Chain of Command render comparison

2026-12-29 · Original film a76744d · 48 seconds · 1920×1080 · 24 fps

Keep the current Node Canvas build for this film. Both pipelines rendered all
1,152 frames, with identical AAC payloads and 12 identical caption cues.
Canvas finished both runs faster and used about a fifth of the peak scratch
space. The web exports differ by about 0.4 MB. The published film is unchanged.

| Measurement | Node Canvas + FFmpeg | HyperFrames + FFmpeg |
|---|---:|---:|
| Wall seconds, first / second | 148.82 / 105.11 | 213.64 / 208.04 |
| Mean wall time | 126.97 s | 210.84 s |
| CPU seconds, user + system | 288.85 / 288.89 | 607.82 / 670.66 |
| Peak extra project + temp, sampled | ~54 MiB | ~276 MiB |
| Project leftovers excluding delivery | 101 files, 45.09 MiB | 108 files, 66.27 MiB |
| Additional per-project history outside project | none observed | 102 files, 1.84 MiB |
| Delivery bytes, first / second | 9,107,231 / 9,091,685 | 9,504,022 / 9,504,855 |
| Luma SSIM vs published film | 0.999930 | 0.992985 |

## What was timed

Two runs per pipeline in separate scratch copies on a busy Intel i7-9750H
MacBook Pro with 16 GB RAM, Node 26.12.1 and FFmpeg 8.0.1. The render order
was Canvas, HyperFrames, Canvas, HyperFrames. The first Canvas run overlapped
HyperFrames installation and preflight. The first HyperFrames run overlapped
the tail of snapshot review. No full renders overlapped. Background load
varied substantially. These are observed timings for this film, not a prediction
for other systems. The difference persisted in the second pair.

Measured with /usr/bin/time -lp from media preparation through the web MP4.
Excluded dependency installation, authoring, voice generation, QA and upload.
Both builds unpack the same 96 Bloodshot PNGs and mix the same 12 cached takes
with score.flac. Both make a CRF 18 master and use web.sh at CRF 21.
The HyperFrames adapter uses the original drawing functions and proof data
inside Chrome Canvas with a seekable GSAP clock. It never plays the previous
MP4. HyperFrames 0.10.81 chose four workers, software capture and intermediate
JPEGs. It reported 129.1 / 125.8 seconds for the silent render alone.
The extra audio and subtitle mux preserves the production tracks. Canvas pipes
raw pixels directly to FFmpeg and encodes audio in the same process.
This compares complete workflows, including their different encoder defaults.

## Disk accounting

Sampled du -sk roughly once a second for the build directory and isolated
TMPDIR, relative to their starting sizes. Peak figures are approximate, include
the delivery file when present and exclude home caches. Counts after completion
exclude inputs, dependencies and the final MP4. The common leftovers are 96
frames, three WAVs, voice.json and the master. HyperFrames adds a silent
15.14 MiB intermediate, generated HTML and five metadata files. Its larger
master also accounts for part of the difference. It removed the temporary JPEG
frames itself. Count the separate history folder when cleaning up.

Reusable tooling measured separately was 49 MiB for the original npm install
including dev tools, versus 117 MiB for the pinned HyperFrames CLI plus 210 MiB
for its pinned headless Chrome. These are installed footprints, not costs per
film. They exclude npm tarball caches, shared tools and unrelated Chrome builds.

## Reproduction

Use disposable copies of production/chain without prior outputs. Restore
takes/ from the production archive. Use npm ci for Canvas and stage GSAP
3.14.2 dist/gsap.min.js at the root for HyperFrames. Copy compose.mjs and
render-hf.sh to the HyperFrames copy's root. Run from each respective root.

    /usr/bin/time -lp bash render.sh
    /usr/bin/time -lp bash render-hf.sh

The latter expects the HyperFrames skill launcher at its default location or
HF_LAUNCHER set to its absolute path. For isolated measurement, set HOME and
TMPDIR to private scratch directories and warm the pinned CLI and browser
before timing. Clear only the scratch copies after retaining the exports.

Place the original as Published.mp4 and the two web exports as Canvas.mp4
and HyperFrames.mp4 alongside verify.sh, compare.html and the original
DepartureMono-Regular.woff2. Run bash verify.sh with jq and FFmpeg installed.
The per-scene output is scene number, mean luma SSIM, minimum and one-based
frame number of the minimum. Open compare.html locally for the draggable wipe.
Pause to align on an exact frame. See REVIEW.md for interpretation.

## Social graphic

After npm ci in the parent directory, run node graphic.mjs from here on
macOS with Chrome, Impact and Helvetica Neue. It loads the official
[Bloodshot wordmark](https://github.com/anomalyco/bloodshot/blob/dev/docs/brand/bloodshot-dark.svg)
and [HyperFrames logo](https://hyperframes.studio/home/logo-dark.svg).
The 40% headline is the rounded reduction in mean wall time relative to
HyperFrames. Leftovers include the per-project history measured above.
Both tests used the same pre-rendered Bloodshot plate. These measurements
cannot isolate the performance of the Bloodshot renderer.
