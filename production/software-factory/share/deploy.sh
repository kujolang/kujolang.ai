#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
cp ../proof.json ../transcript.txt public/
cp ../K.svg ../DepartureMono-Regular.woff2 ../DepartureMono-LICENSE.txt public/
cp ../Software.mp4 public/Software.mp4
cp ../frames/{math,fixed}{New,Late}.png public/
ffmpeg -v error -y -ss 2.7 -i ../Software.mp4 -frames:v 1 -q:v 2 public/poster-mono.jpg
cp public/poster-mono.jpg public/poster.jpg
ffmpeg -v error -y -i ../captions.srt public/captions.vtt
if command -v wrangler >/dev/null; then
  wrangler deploy
else
  npx --yes wrangler@4.177.0 deploy
fi
