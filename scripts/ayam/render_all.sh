#!/usr/bin/env bash
# render_all.sh 2 3 4 5 6 : render bagian-bagian Sejarah Ayam berurutan
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
for n in "$@"; do
  cd /home/user/GarisCerita/sejarah-ayam-part$n && rm -rf stills && bash ../skills/stick-figure/engine/make.sh . keep > ../scripts/ayam/log$n.txt 2>&1 && echo "part $n ok"
done
