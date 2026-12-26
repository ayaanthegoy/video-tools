#!/bin/bash
set -e
FB=$(ls -d /mnt/c/Users/ayaan/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/ffmpeg-*/bin | head -1)
cd "/mnt/c/Ayaan/horror movie"
SRC="drive-download-20261127T040913Z-1-001"
mkdir -p Edit/_segments
: > Edit/_segments/list.txt
grep -v '^#' Edit/cutlist.txt | while read n clip s e rest; do
  out="Edit/_segments/seg$n.mp4"
  "$FB/ffmpeg.exe" -nostdin -loglevel error -y -i "$SRC/VID20261127$clip.mp4" -ss "$s" -to "$e" \
    -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p" \
    -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -ar 48000 -ac 2 "$out" </dev/null
  echo "file 'seg$n.mp4'" >> Edit/_segments/list.txt
  echo "done seg$n ($clip)"
done
"$FB/ffmpeg.exe" -nostdin -loglevel error -y -f concat -safe 0 -i Edit/_segments/list.txt -c copy "Edit/Detention - Rough Cut.mp4"
"$FB/ffprobe.exe" -v error -show_entries format=duration -of csv=p=0 "Edit/Detention - Rough Cut.mp4"
