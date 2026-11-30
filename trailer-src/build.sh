#!/usr/bin/env bash
# Rebuilds apps/assets/highway-skaters-trailer.mp4 from these working files.
# Usage:  ./build.sh            -> render every shot, compose, encode, copy into apps/assets
#         ./build.sh A06 C10    -> only re-render those shots, then compose + encode
set -e
cd "$(dirname "$0")"
SRC=$(pwd)
ROOT=$(cd .. && pwd)

# 1. serve the website locally so the renderer can load the real game (apps/skate.html)
if ! curl -s -o /dev/null http://localhost:8765/apps/skate.html; then
  (cd "$ROOT" && python3 -m http.server 8765 >/dev/null 2>&1 &)
  sleep 2
fi

# 2. render the game shots (frames go to h/frames/<shot>/). Small batches keep memory low.
cd "$SRC/h"
if [ $# -gt 0 ]; then
  for s in "$@"; do node render.js "$s"; done
else
  for g in A01 A02,A03,A04,A05 A06,A07,A08 C13,A11,A12 C16 B01 C02,C03 C03,C04,C05,C06 C07,C09 C08,C10 C17 C11,C14 C15 C04 B02; do
    node render.js "$g"
  done
fi

# 3. title card, end card, composite with labels/flashes (writes out2/00000.jpg ...)
cd "$SRC"
python3 card2.py
python3 endcard2.py
L=$(ls end2 | sort -n | tail -1); L=${L%.jpg}
E=$(python3 -c "import json;c=json.load(open('cut2.json'))['C'][-1];print(round((c+5.68-9)*30))")
for n in $(seq $((10#$L+1)) $((E-1))); do cp end2/$L.jpg end2/$n.jpg; done
rm -rf out2
python3 compose2.py

# 4. audio: the song from 9 s + the rolling-skate sound only while they are on the ground
python3 rollmix.py
N=$(ls out2 | wc -l)
D=$(python3 -c "print($N/30)")
FO=$(python3 -c "print($N/30-0.7)")
ffmpeg -v error -y -ss 9.0 -t "$D" -i oepie.mp3 -i /tmp/roll_trk.wav -filter_complex \
 "[1:a]aresample=44100,pan=stereo|c0=c0|c1=c0,volume=0.4,highpass=f=70[r];[0:a]aresample=44100[m];[m][r]amix=inputs=2:normalize=0,afade=t=in:d=0.03,afade=t=out:st=$FO:d=0.7,alimiter=limit=0.97[a]" \
 -map "[a]" -c:a pcm_s16le /tmp/trk.wav

# 5. encode and put it on the site
ffmpeg -v error -y -framerate 30 -i out2/%05d.jpg -i /tmp/trk.wav -c:v libx264 -preset veryfast -crf 21 \
 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart highway-skaters-trailer.mp4
cp highway-skaters-trailer.mp4 "$ROOT/apps/assets/highway-skaters-trailer.mp4"
echo "done: $ROOT/apps/assets/highway-skaters-trailer.mp4"
