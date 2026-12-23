#!/usr/bin/env bash
# render lima video kota berurutan
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
cd /home/user/GarisCerita
for c in ${KOTA:-jakarta surabaya bandung semarang banyuwangi}; do
  (cd kota-$c && rm -rf stills && bash ../skills/stick-figure/engine/make.sh . keep > ../scripts/kota/log_$c.txt 2>&1)
  if [ -f /root/reels/Upload/kota-$c-upload.mp4 ]; then
    cp /root/reels/Upload/kota-$c-upload.mp4 kota-$c/
    d="$PWD/kota-$c"; rm -rf "${d:?}/seg" "${d:?}/audio" "${d:?}/silent.mp4" "${d:?}/kota-$c.mp4"
    echo "OK $c"
  else echo "GAGAL $c"; fi
done
echo SELESAI
