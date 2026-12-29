#!/bin/bash
# Run from the scratch copy. Use the production audio mix and web encode.
set -euo pipefail
: "${HF_LAUNCHER:=$HOME/.agents/skills/hyperframes/scripts/plugin-cli.mjs}"
bash -eu -c "$(sed '/^node film.mjs/,$d' render.sh)"
test -s mix.wav && test -s frames/91.png || exit 1
node compose.mjs
node "$HF_LAUNCHER" --cli-version 0.10.81 render --fps 24 --crf 18 --output silent.mp4
ffmpeg -v error -y -i silent.mp4 -i mix.wav -i captions.srt \
  -map 0:v -map 1:a -map 2:s -c:v copy \
  -af 'loudnorm=I=-16:TP=-2:LRA=8,aresample=48000,alimiter=limit=0.64:level=false:latency=true' \
  -c:a aac -b:a 256k -c:s mov_text -metadata:s:s:0 language=eng \
  -metadata:s:a:0 language=eng -disposition:s:0 0 -movflags +faststart picture-master.mp4
bash web.sh picture-master.mp4
