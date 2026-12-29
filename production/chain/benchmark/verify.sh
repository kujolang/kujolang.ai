#!/bin/bash
# Run in a scratch directory containing the three named exports.
set -euo pipefail
export LC_ALL=C
for name in Published Canvas HyperFrames; do
  ffprobe -v error -show_streams -of json "$name.mp4" > "$name.json"
  jq -e '([.streams[]|.codec_name] == ["h264","aac","mov_text"]) and
    (.streams[0]|.width==1920 and .height==1080 and .avg_frame_rate=="24/1" and .nb_frames=="1152" and (.duration|tonumber)==48) and
    (.streams[1]|.channels==2 and .sample_rate=="48000")' "$name.json"
  ffmpeg -v error -i "$name.mp4" -map 0:a -c copy -f hash "$name.hash"
  ffmpeg -v error -i "$name.mp4" -map 0:s "$name.srt"
  test "$(grep -c -- '-->' "$name.srt")" = 12
  if [ "$name" != Published ];then
    cmp Canvas.hash "$name.hash"
    cmp Published.srt "$name.srt"
    ffmpeg -nostdin -i "$name.mp4" -i Published.mp4 \
      -lavfi "[0:v][1:v]ssim=stats_file=$name.ssim" -an -f null - 2>"$name.log"
    test "$(wc -l < "$name.ssim")" -eq 1152
    grep "SSIM Y:" "$name.log" | tr "\r" "\n" | grep "SSIM Y:"
    awk -F'[: ]' '{s+=$4;if($4<m||NR==1){m=$4;n=$2}if(NR%96==0){print NR/96,s/96,m,n;s=0;m=2}}' "$name.ssim"
  fi
done
