#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
(cd .. && zip -q -X share/public/kujo-ai.zip demo.kujo fixtures/*.json LICENSE TRY.md)
cp ../proof.json ../transcript.txt public/
cp ../K.svg ../DepartureMono-Regular.woff2 ../DepartureMono-LICENSE.txt public/
cp ../AI.mp4 public/AI.mp4
ffmpeg -v error -y -ss 2.93 -i ../AI.mp4 -frames:v 1 -q:v 2 public/poster-mono.jpg
cp public/poster-mono.jpg public/poster.jpg
ffmpeg -v error -y -i ../captions.srt public/captions.vtt
if command -v wrangler >/dev/null; then
  wrangler deploy
else
  npx --yes wrangler@4.177.0 deploy
fi
