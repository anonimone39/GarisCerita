#!/usr/bin/env bash
# add_outro.sh <video.mp4> [...] : tambahkan kartu penutup subscribe GarisCerita di akhir video (tanpa render ulang, -c copy)
# Syarat: video dan outro memiliki parameter yang sama (1080x1920, 30 fps, H.264 High, AAC 48 kHz stereo).
# Outro: /root/reels/outro-subscribe.mp4 (dibuat dari scripts/outro/outro_build.py, lalu dipotong 4,6 detik).
set -euo pipefail
OUT=/root/reels/outro-subscribe.mp4; BAK=/root/reels/sebelum_outro; mkdir -p "$BAK"
for v in "$@"; do
  b=$(basename "$v"); [ -f "$BAK/$b" ] || cp "$v" "$BAK/$b"
  tmp=$(mktemp -d); printf "file '%s'\nfile '%s'\n" "$BAK/$b" "$OUT" > "$tmp/list.txt"
  ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list.txt" -c copy -movflags +faststart "$tmp/out.mp4"
  d1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$BAK/$b"); d2=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$tmp/out.mp4")
  mv "$tmp/out.mp4" "$v"; rm -rf "$tmp"; echo "$b: $d1 -> $d2"
done
