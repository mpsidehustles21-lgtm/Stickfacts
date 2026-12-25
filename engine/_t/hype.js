// HYPE STYLE helpers (owner-approved 2026-12-24, from sample-hype-platypus): slam, flash, punch, txt
// big number slam with shake: scale 2.4 -> 1, tilt, then a little bounce
function slam(t,t0,txt,col){ const lt=t-t0; if(lt<0) return ""; const k=clamp(lt/.16), sc=lerp(2.6,1,eio6(k))*(1+.06*Math.sin(clamp(lt-.16,0,.4)*25)*Math.exp(-lt*4)), r=lerp(-18,-6,k);
  return g5(170,470,sc,r,`<circle r="105" fill="${col||RED}" ${P5} stroke-width="8"/><text y="${txt.length>2?24:42}" text-anchor="middle" ${MK} font-size="${txt.length>2?72:130}" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">${txt}</text>`); }
function flash(t,t0){ const k=1-clamp((t-t0)/.12); return t>=t0&&k>0?`<rect x="0" y="0" width="1080" height="1920" fill="#fff" opacity="${k*.55}"/>`:""; }
// punch zoom keys for a shot: base cam + a kick on given times
function punch(c,t,ts){ let z=0; for(const a of ts){ const d=t-a; if(d>=0&&d<.35) z+=.09*Math.sin(Math.PI*clamp(d/.35))*(1-d/.35)*2; } c.z*=1+z; c.r=(c.r||0)+z*12*Math.sin(t*40); return c; }
function txt(t,a,y,str,fs,col){ return pop5(540,y,vis(t,a),ink(540,y,str,fs,col,{stroke:true})); }
