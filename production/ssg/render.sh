#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p frames
ffmpeg -v error -y -i compass.mp4 -vf fps=12,scale=960:540 -start_number 0 frames/%d.png
cp script.json voice.json
ffmpeg -v error -y -i score.flac -af "atempo=0.895,apad,atrim=duration=36,afade=t=out:st=34:d=2,loudnorm=I=-20:TP=-3:LRA=7,aresample=48000" -ac 2 -c:a pcm_s24le bed.wav
node narrate.mjs --mix
node film.mjs | ffmpeg -v error -y -f rawvideo -pixel_format rgba -s 1920x1080 -r 24 -i - -i mix.wav -i captions.srt -map 0:v -map 1:a -map 2:s -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -af 'loudnorm=I=-16:TP=-2:LRA=8,aresample=48000,alimiter=limit=0.64:level=false:latency=true' -c:a aac -b:a 256k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -disposition:s:0 0 -movflags +faststart picture-master.mp4
bash web.sh picture-master.mp4
