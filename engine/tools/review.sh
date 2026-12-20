#!/bin/bash
# usage (from engine/): bash tools/review.sh <slug> -> /tmp/claude-0/s/459209578138/scratchpad/<slug>.png contact sheet
cd "$1"; ST=$(python3 -c "
import json;T=json.load(open('timing.json'));ts=[0.5]
for s in T['segs']: ts+= [s['start']+.5, (s['start']+s['end'])/2, s['end']-.2]
print(','.join(f'{x:.2f}' for x in ts))")
rm -f still_*.png; STILLS=$ST node ../render.js stills >/dev/null 2>&1
bash /tmp/claude-0/s/459209578138/scratchpad/sheet.sh /tmp/claude-0/s/459209578138/scratchpad/$(basename $PWD).png; rm -f still_*.png; echo done
