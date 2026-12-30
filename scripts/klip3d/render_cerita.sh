#!/usr/bin/env bash
# render penuh dalam 4 bagian paralel, lalu gabung dan pasang audio dari versi 2D
set -euo pipefail
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
H=/home/user/GarisCerita/scripts/klip3d; T=/tmp/claude-0/s/778123897634/scratchpad/bagian; mkdir -p "$T"
AUDIO=${AUDIO:-/root/reels/Upload/petani-pepaya-upload.mp4}; OUT=${OUT:-/root/reels/Upload/petani-pepaya-3d.mp4}
N=2895; Q=$(( (N + 3) / 4 ))
for i in 0 1 2 3; do A=$((i * Q)); B=$(( (i + 1) * Q )); [ $B -gt $N ] && B=$N; node "$H/render_cerita.js" part $A $B "$T/p$i.mp4" > "$T/p$i.log" 2>&1 & done
wait
printf "file '%s'\n" "$T"/p0.mp4 "$T"/p1.mp4 "$T"/p2.mp4 "$T"/p3.mp4 > "$T/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$T/list.txt" -i "$AUDIO" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -movflags +faststart "$OUT"
echo "SELESAI $OUT"
