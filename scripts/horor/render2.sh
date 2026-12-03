#!/usr/bin/env bash
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome NODE_PATH=/home/user/GarisCerita/kit/node_modules
for n in horor-videocall horor-lantai13; do
  cd /home/user/GarisCerita/$n && rm -rf stills && bash ../skills/stick-figure/engine/make.sh . keep > ../scripts/horor/log_$n.txt 2>&1 && echo "$n ok" >> ../scripts/horor/render2.log
done
echo finished >> /home/user/GarisCerita/scripts/horor/render2.log
