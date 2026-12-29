#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
root="${VIDEO_FACTORY_SOURCE:?Set VIDEO_FACTORY_SOURCE to the VideoOps Factory checkout}"
node capture.mjs "$root"
for pair in launch:wide social:tall social-first-attempt:first; do
 ffmpeg -v error -y -ss 2.2 -i "$root/docs/examples/software-factory-${pair%:*}/draft.mp4" -t 6.7 -vf 'fps=12,scale=1280:1280:force_original_aspect_ratio=decrease' -start_number 0 -q:v 2 "frames/${pair#*:}%d.jpg"
done
ffmpeg -v error -y -ss 4 -i "$root/docs/media/videoops-factory-demo.mp4" -frames:v 1 frames/floor.png
ffmpeg -v error -y -ss 31 -i "$root/docs/media/videoops-factory-demo.mp4" -frames:v 1 frames/review.png
