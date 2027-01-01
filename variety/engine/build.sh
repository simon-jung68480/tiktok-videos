#!/bin/bash
# build.sh check T1 T2 ... -> check.jpg + info.json | build.sh final OUT.mp4 -> renders, adds mix.wav, writes sheet.jpg
set -e; M=$1; shift
[ -f tl.json ] || echo '{}' > tl.json
cat lib.js styles.js video.js lib_end.js > main.js; npx esbuild main.js --bundle --outfile=b.js --log-level=warning
if [ $M = check ]; then python3 render.py check "$@"; montage s/*.jpg -tile 7x -geometry 280x498+3+3 check.jpg; exit; fi
rm -f h0.mp4 h1.mp4; python3 render.py half 0 & P=$!; python3 render.py half 1; wait $P
printf "file h0.mp4\nfile h1.mp4\n" > l.txt; ffmpeg -y -loglevel error -f concat -i l.txt -c copy v.mp4
ffmpeg -y -loglevel error -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$1"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -show_entries format=size -of compact "$1"
ffmpeg -hide_banner -i "$1" -vf blackdetect=d=0.1 -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "black_start|Input (Int|True)" || true
ffmpeg -y -loglevel error -i "$1" -vf "fps=1.5,scale=180:-1,tile=11x4" -frames:v 1 sheet.jpg
