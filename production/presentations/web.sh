#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -v error -y -i "$1" -map 0:v -map 0:a -map 0:s -c:v libx264 -preset veryfast -crf 21 -maxrate 4800k -bufsize 8200k -g 24 -pix_fmt yuv420p -c:a copy -c:s copy -movflags +faststart Presentations.mp4
test "$(wc -c < Presentations.mp4)" -lt 25000000
