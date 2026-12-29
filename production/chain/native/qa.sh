#!/bin/bash
# Run from scratch with bs1, hf1, hf2, bs2 MP4s copied from the benchmark.
set -euo pipefail
for name in bs1 hf1 hf2 bs2;do
  ffprobe -v error -show_streams -of json "$name.mp4" > "$name.streams"
  jq -e '([.streams[]|.codec_name]==["h264","aac","mov_text"]) and
    (.streams[0]|.width==1920 and .height==1080 and .avg_frame_rate=="24/1" and .nb_frames=="1152" and (.duration|tonumber)==48) and
    (.streams[1]|.channels==2 and .sample_rate=="48000")' "$name.streams"
  ffmpeg -v error -xerror -i "$name.mp4" -map 0:a -c copy -f hash "$name.hash" -map 0:s "$name.srt" -map 0:v -f framemd5 "$name.md5"
  test "$(grep -c -- '-->' "$name.srt")" -eq 12
  cmp bs1.hash "$name.hash"
  cmp bs1.srt "$name.srt"
  awk '/^[0-9]/{f++; if(prev==$NF){dups++;run++}else{run=0};if(run>max)max=run;prev=$NF} END{print f,"frames",dups+0,"adjacent duplicates, longest hold",max+1;if(f!=1152)exit 1}' "$name.md5"
done
for engine in bs hf;do
  awk '/^[0-9]/{print $NF}' "${engine}1.md5" > first
  awk '/^[0-9]/{print $NF}' "${engine}2.md5" > second
  paste first second|awk '$1==$2{n++} END{print n+0,"identical frames between runs"}'
done
ffmpeg -v error -i bs1.mp4 -i hf1.mp4 -lavfi 'ssim=stats_file=pair.ssim' -an -f null -
awk -F'[: ]' '{s+=$4;total+=$4;if(NR%96==0){print NR/96,s/96;s=0}}END{print "mean luma similarity",total/NR}' pair.ssim
ffmpeg -v error -i bs1.mp4 -i hf1.mp4 -filter_complex '[0:v]select=eq(mod(n\,96)\,48),scale=384:216[a];[1:v]select=eq(mod(n\,96)\,48),scale=384:216[b];[a][b]hstack,tile=2x6' -frames:v 1 -q:v 2 Scenes.jpg
