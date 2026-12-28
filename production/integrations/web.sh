#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -v error -y -i "$1" -map 0:v -map 0:a -map 0:s -c:v libx264 -preset veryfast -crf 21 -maxrate 2640k -bufsize 4500k -g 48 -pix_fmt yuv420p -c:a copy -c:s copy -movflags +faststart Integrations.mp4
test "$(wc -c < Integrations.mp4)" -lt 25000000
