#!/usr/bin/env bash
# render 4 bagian paralel lalu gabung dan pasang audio
set -euo pipefail
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
H=/home/user/GarisCerita/scripts/semangka3d; T=/tmp/claude-0/s/778123897634/scratchpad/bagian_semangka; mkdir -p "$T"
OUT=${OUT:-/root/reels/Upload/semangka-master.mp4}
N=$(python3 -c "import re;s=open('$H/data.js').read();print(round(float(re.search(r'DURASI=([0-9.]+)',s).group(1))*30))"); Q=$(( (N + 3) / 4 ))
for i in 0 1 2 3; do A=$((i * Q)); B=$(( (i + 1) * Q )); [ $B -gt $N ] && B=$N; node "$H/render.js" part $A $B "$T/p$i.mp4" > "$T/p$i.log" 2>&1 & done
wait
printf "file '%s'\n" "$T"/p0.mp4 "$T"/p1.mp4 "$T"/p2.mp4 "$T"/p3.mp4 > "$T/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$T/list.txt" -i /root/reels/kerja_semangka/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -ar 48000 -b:a 192k -movflags +faststart "$OUT"
echo "SELESAI $OUT"
