#!/usr/bin/env bash
# buat ulang suara, build, lalu render lima video kota
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
cd /home/user/GarisCerita
for c in ${KOTA:-jakarta surabaya bandung semarang banyuwangi}; do
  mkdir -p kota-$c/audio
  bash scripts/kota/tts_$c.sh > scripts/kota/log_$c.txt 2>&1
  CITY=$c python3 scripts/kota/kota_build.py >> scripts/kota/log_$c.txt 2>&1
done
bash scripts/kota/render_all.sh
