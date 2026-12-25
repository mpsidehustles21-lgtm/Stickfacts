#!/bin/bash
# usage (from engine/): bash tools/mkscene.sh <slug>  -> <slug>/scene.html with hype + kit helpers
cat _t/head.html _t/hype.js _t/kit.js "$1/body.js" _t/tail.html > "$1/scene.html"
