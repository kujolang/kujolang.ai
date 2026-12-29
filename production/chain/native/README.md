# Chain of Command · native render test

29 December 2026. One clean project build and one unchanged repeat per
engine. HyperFrames took 38% less time for the first export. Bloodshot
took 48% less time for the repeat and its MP4 was 40% smaller.

| Metric | Bloodshot | HyperFrames |
|---|---:|---:|
| First build with mux | 355.45 s | 219.44 s |
| Repeat with mux | 124.00 s | 236.31 s |
| Both exports combined | 479.45 s | 455.76 s |
| First peak workspace growth | 262.71 MiB | 21.82 MiB |
| First leftovers including intermediate | 256.26 MiB / 2,051 files | 11.09 MiB / 68 files |
| First leftovers excluding intermediate | 251.32 MiB | 1.90 MiB |
| Additional repeat peak | 11.39 MiB | 19.92 MiB |
| Additional repeat leftovers including intermediate | 4.93 MiB / 1 file | 9.20 MiB / 2 files |
| Delivery size | 6,769,680 bytes | 11,239,751 bytes |
| Frames matching the same engine's first build | 1,152 / 1,152 | 1,149 / 1,152 |

## Interpretation

The Bloodshot compiler cache accounts for 239.73 MiB and 2,046 files on
the first run. The remaining reusable output includes an 11.59 MiB executable.
The repeat reuses those files. Deleting them after every build sacrifices that
advantage. A changed Blood program may need a recompile. No edit was timed.
HyperFrames chose one worker and streamed its encode, with software browser
screenshot capture. Both delivered H.264 High, yuv420p, BT.709, 1920×1080 at
24 fps for 48 seconds using CRF 18. Encoder defaults differ.

Both are new treatments of the same script, with 12 four-second scenes and
matched blocking. The Blood Painter and HTML/GSAP timeline share no drawing
code, rendered video or background plate. They share the original stills,
Departure Mono, Kujo logo, mastered audio and subtitles. The earlier Node
Canvas benchmark answers a different question.

Reviewing all 12 midpoint pairs showed small differences in type placement
and portrait sampling. Neither had an obvious visual advantage. Mean luma
SSIM across the two exports was 0.990365. This measures agreement, not
quality. Comparing each export with its own PNG snapshots at 2, 6, …, 46
seconds gave 0.999582 and 0.999672 respectively (BT.709 TV range luma).
Bloodshot produced byte-identical files. HyperFrames differed on frames
140–142 (zero-based) during the roster animation. Audio streams and all
12 extracted caption cues matched across all four files. Bloodshot verified
1,152 frames with zero findings. HyperFrames check passed with warnings about
the flat section structure and the intentionally silent picture before mux.

## Method

One isolated Ubuntu 26.04 x86-64 container on a six-vCPU, 6.5 GiB Colima
VM on an Intel Mac. FFmpeg 8.0.1, Node 24.14.0, Bloodshot a08a238, Blood
0.0.23, Mesa software Vulkan, HyperFrames 0.10.81, GSAP 3.14.2, Chrome
Headless Shell 158.0.8127.107. Runs were sequential HF, BS, HF, BS.
Host load varied. Treat these as individual observations on this machine.

Timers cover CLI startup, compile, rendering, encoding and the identical
FFmpeg audio/subtitle mux. Dependencies and browser were installed, fonts
and assets staged, preflight complete. Fresh Blood compiler and target
directories and fresh HyperFrames project history on first measured use.
Tool and system caches could be warm. Authoring, setup, failed development
attempts, QA and archival copies are outside timing.

measure.mjs samples allocation growth every 100 ms on the dedicated tmpfs,
including temporary files and final export. These are filesystem allocations
in memory, not physical disk writes or process RAM. Leftovers count newly
created files before cleanup, excluding the delivery, installed tools and
inputs. The script removes the intermediate and archives the final after
each measurement. Repeat growth excludes retained first-run caches.

To reproduce, run assets.cjs with sharp available on the authoring Mac in a
new asset directory. Place the 29 PNGs and mono.otf in bs/chain and hf/assets.
Put gsap.min.js in hf/assets and run layout.mjs from hf to write the complete
HTML. In a configured Bloodshot checkout named bs, put chain.blood under
src/examples/flagship. Place the HyperFrames skill launcher and its lib at
/film, alongside track.m4a (AAC stream copied from the original) and captions.srt.
Use isolated HOME and TMPDIR inside the measured filesystem, set WGPU_HOME
and BLOOD_CACHE_DIR, and run from the parent of bs and hf.

    node /film/measure.mjs hf hf1
    node /film/measure.mjs bs bs1
    node /film/measure.mjs hf hf2
    node /film/measure.mjs bs bs2

Run qa.sh in a fresh directory with the four exports, jq and FFmpeg. For
compare.html use bs1.mp4 as Bloodshot.mp4 and hf1.mp4 as HyperFrames.mp4
alongside DepartureMono-Regular.woff2. Pause to compare exact frames.
