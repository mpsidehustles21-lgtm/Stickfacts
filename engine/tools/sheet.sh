#!/bin/bash
# usage: bash tools/sheet.sh <slug> <out.png>  -> contact sheet of <slug>/still_*.png (sorted by time)
cd "$1"; ls still_*.png | sort -t_ -k2 -g | sed 's/^/file /' > /dev/null
f=$(ls still_*.png | sed 's/still_\(.*\)\.png/\1/' | sort -g | sed 's/.*/still_&.png/')
n=$(echo $f | wc -w); args=""; for x in $f; do args="$args -i $x"; done
ffmpeg -v error -y $args -filter_complex "$(for i in $(seq 0 $((n-1))); do echo -n "[$i]scale=270:-1[v$i];"; done)$(for i in $(seq 0 $((n-1))); do echo -n "[v$i]"; done)xstack=inputs=$n:layout=$(for i in $(seq 0 $((n-1))); do r=$((i/6)); c=$((i%6)); echo -n "$((c*270))_$((r*480))|"; done | sed 's/|$//'):fill=black" "$2"
