#!/bin/bash
# usage (from engine/): bash tools/mklongscene.sh <long-slug>  -> 16:9 scene.html (build with VW=1920 VH=1080 bash tools/build.sh <slug>)
cat _t/head16.html _t/hype.js _t/kit.js _t/animals_a.js _t/animals_b.js "$1/meta.js" "$1/body.js" _t/tail.html > "$1/scene.html"
