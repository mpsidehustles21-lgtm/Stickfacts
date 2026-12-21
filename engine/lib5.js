// ---------- v5: PERMANENT doodle style (owner's rules in docs/style-guide.md) ----------
// Load after lib.js. Simple hand-drawn stick figures on paper, ink outlines, few flat accent colours,
// characters act things out, quick cuts + punch-ins, handwritten labels and captions.
// Scene HTML needs, in <style>:
//   @font-face{font-family:Marker;src:url(../fonts/PermanentMarker-Regular.ttf)}
//   @font-face{font-family:Hand;src:url(../fonts/PatrickHand-Regular.ttf)}
const PAPER="#fbf8f0", RED="#e5484d", GRN="#2f9e44", BLU="#1c7ed6", PUR="#7950f2", GRY="#adb5bd";
const MK='font-family="Marker, Arial Black, sans-serif"', HD='font-family="Hand, Arial, sans-serif"';
const W5=8; // main ink width

// <defs>: wobbly ink (re-drawn ~10x a second like hand animation) + paper grain
function doodleDefs(t){ const seed=Math.floor(t*10)%6+1;
  return `<filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="7"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .35  0 0 0 0 .25  0 0 0 .09 0"/></filter>`; }
function paper(){ return `<rect width="1080" height="1920" fill="${PAPER}"/><rect width="1080" height="1920" filter="url(#grain)"/>`; }
// simple floor line (hand drawn)
function floor(y,x1,x2){ x1=x1===undefined?-200:x1; x2=x2===undefined?1280:x2; return `<path d="M${x1} ${y} Q${(x1+x2)/2} ${y+6} ${x2} ${y-3}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`; }

// ---------- characters ----------
// guy({x,y,s,pose:"point"|..|{l,r}, arms (from poseAt), legs:"stand"|"walk"|"run"|"sit"|"kick"|"jump", lt:time for walk cycle,
//      face:{e:"dot"|"wide"|"shut"|"happy"|"half"|"x"|"angry", m:"smile"|"grin"|"o"|"frown"|"flat"|"wavy"|"smirk"|"scream", look:[x,y], brow:-1..1},
//      t (lip-sync + blink when talk!==false), who:"narrator"|"sceptic"|"kid"|"none", beard:0..1, hat:"grad"|"party", tilt, flip, slump:0..1})
// Recurring cast: narrator = yellow cap; sceptic = round glasses + hair tuft. Keep them identical in every video.
const HANDS={};
function guy(c){
  const s=c.s||1, fl=c.flip?-1:1, sl=c.slump||0;
  const arms=c.arms||POSES[c.pose||"idle"];
  const sit=c.legs==="sit";
  const hipY=sit?-64:-128, neckY=hipY-130+sl*14, R=c.who==="kid"?58:56, headY=neckY-R-6+sl*10;
  const hx=sl*-10; // slump: head forward/down
  let g=`<g transform="translate(${c.x} ${c.y}) scale(${fl*s} ${s})"><g transform="rotate(${c.tilt||0} 0 ${hipY})">`;
  const lk=`stroke="${INK}" stroke-width="${W5}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  // legs (angles in deg, 0 = straight down, + = toward the figure's front/right)
  const ph=(c.lt||0)*9; let L;
  if(c.legs==="walk") L=[[Math.sin(ph)*26,Math.sin(ph)*26-Math.max(0,Math.cos(ph))*18],[-Math.sin(ph)*26,-Math.sin(ph)*26-Math.max(0,-Math.cos(ph))*18]];
  else if(c.legs==="run") L=[[Math.sin(ph)*48,Math.sin(ph)*48-55*Math.max(0,Math.cos(ph))],[-Math.sin(ph)*48,-Math.sin(ph)*48-55*Math.max(0,-Math.cos(ph))]];
  else if(sit) L=[[88,4],[80,-6]];
  else if(c.legs==="kick") L=[[-12,-8],[85,95]];
  else if(c.legs==="jump") L=[[-30,20],[30,-20]];
  else L=[[-12,-6],[12,6]];
  for(const [a1,a2] of L){ const l=limb(0,hipY,a1,66,a2,64); g+=`<path d="${l.d}" ${lk}/><path d="M${l.x} ${l.y} l${14} 0" ${lk}/>`; }
  // body
  g+=`<path d="M0 ${hipY} Q${hx*.4} ${(hipY+neckY)/2} ${hx} ${neckY}" ${lk}/>`;
  // arms
  const sh=[hx, neckY+20];
  for(const [side,k] of [[-1,"l"],[1,"r"]]){ const [a1,a2]=arms[k]; const A=limb(sh[0],sh[1],side*a1,58,side*a2,56);
    g+=`<path d="${A.d}" ${lk}/><circle cx="${A.x}" cy="${A.y}" r="7" fill="${INK}"/>`;
    HANDS[k]=[c.x+fl*s*A.x, c.y+s*A.y]; }
  // head
  g+=`<g transform="translate(${hx*1.4} ${headY}) rotate(${(c.headTilt||0)+sl*-8})">`;
  g+=`<circle r="${R}" fill="#fff" stroke="${INK}" stroke-width="${W5}"/>`;
  let f=Object.assign({e:"dot",m:"smile",look:[0,0],brow:0},c.face||{});
  if(c.t!==undefined){
    if(c.talk!==false&&speaking(c.t)&&["smile","grin","smirk"].includes(f.m)){ f.m="talk"; f.open=talkOpen(c.t); }
    const bp=(c.t+(Math.abs(c.x)%7)*.41)%3.6; if(bp<.12&&["dot","wide","half"].includes(f.e)) f.e="shut"; }
  g+=dface(f);
  if(c.beard) g+=`<path d="M-40 18 Q-46 80 0 ${40+50*c.beard} Q46 80 40 18 Q20 46 0 44 Q-20 46 -40 18Z" fill="#dee2e6" stroke="${INK}" stroke-width="5" opacity="${clamp(c.beard*1.5)}"/>`+(c.beard>.3?dmouthOnly(f):"");
  if(c.who==="narrator"||c.cap) g+=`<path d="M-54 -16 Q-58 -72 0 -74 Q56 -72 54 -16 Z" fill="${Y}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M20 -22 Q80 -30 104 -12 Q70 -6 20 -14Z" fill="${Y}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-74" r="7" fill="${INK}"/>`;
  if(c.who==="sceptic"){ for(const sx of [-21,21]) g+=`<circle cx="${sx}" cy="-6" r="17" fill="none" stroke="${INK}" stroke-width="5"/>`;
    g+=`<path d="M-4 -8 Q0 -12 4 -8" stroke="${INK}" stroke-width="5" fill="none"/><path d="M-10 -54 q-6 -26 6 -40 M2 -56 q2 -30 18 -36 M12 -54 q12 -18 30 -18" ${lk} stroke-width="6"/>`; }
  if(c.hat==="grad") g+=`<path d="M-70 -58 L0 -86 L70 -58 L0 -32Z" fill="${INK}"/><rect x="-34" y="-60" width="68" height="20" fill="${INK}"/><path d="M58 -60 L66 -20" stroke="${Y}" stroke-width="5"/><circle cx="66" cy="-18" r="6" fill="${Y}"/>`;
  if(c.hat==="party") g+=`<path d="M-26 -50 L8 -130 L34 -46Z" fill="${PUR}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="8" cy="-132" r="10" fill="${Y}" stroke="${INK}" stroke-width="4"/>`;
  g+=`</g></g></g>`;
  return g;
}
function dface(f){
  const lx=f.look[0]*6, ly=f.look[1]*5, e=f.e; let g="";
  for(const sd of [-1,1]){ const ex=sd*21+lx*.5, ey=-6+ly*.4;
    if(e==="dot") g+=`<circle cx="${ex+lx}" cy="${ey+ly}" r="7.5" fill="${INK}"/>`;
    if(e==="wide") g+=`<circle cx="${ex}" cy="${ey}" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex+lx}" cy="${ey+ly}" r="6.5" fill="${INK}"/>`;
    if(e==="shut") g+=`<path d="M${ex-10} ${ey} Q${ex} ${ey+7} ${ex+10} ${ey}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if(e==="happy") g+=`<path d="M${ex-10} ${ey+4} Q${ex} ${ey-10} ${ex+10} ${ey+4}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if(e==="half") g+=`<path d="M${ex-9+lx} ${ey+1} A9 9 0 0 0 ${ex+9+lx} ${ey+1}Z" fill="${INK}"/><path d="M${ex-12} ${ey} L${ex+12} ${ey+(sd>0?-2:2)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    if(e==="x") g+=`<path d="M${ex-8} ${ey-8} L${ex+8} ${ey+8} M${ex+8} ${ey-8} L${ex-8} ${ey+8}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    if(e==="angry") g+=`<circle cx="${ex+lx}" cy="${ey+ly+2}" r="7" fill="${INK}"/>`;
    const b=e==="angry"?-1:f.brow; if(b||e==="angry"){ const by=ey-22-Math.max(0,b)*6; const inner=ex-sd*12, outer=ex+sd*12;
      g+=`<path d="M${inner} ${by+(b<0?7:-4*b)} L${outer} ${by+(b<0?-3:2)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; }
  }
  return g+dmouth(f);
}
function dmouth(f){ const m=f.m, sk=`stroke="${INK}" stroke-width="5.5" fill="none" stroke-linecap="round"`, y=24;
  if(m==="smile") return `<path d="M-16 ${y} Q0 ${y+14} 16 ${y}" ${sk}/>`;
  if(m==="grin") return `<path d="M-22 ${y-2} Q0 ${y+30} 22 ${y-2}Z" fill="#fff" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/><path d="M-19 ${y+4} L19 ${y+4}" stroke="${INK}" stroke-width="3"/>`;
  if(m==="o") return `<ellipse cx="0" cy="${y+6}" rx="8" ry="10" fill="${INK}"/>`;
  if(m==="scream") return `<path d="M-14 ${y-4} Q0 ${y-8} 14 ${y-4} Q12 ${y+26} 0 ${y+26} Q-12 ${y+26} -14 ${y-4}Z" fill="${INK}"/>`;
  if(m==="frown") return `<path d="M-15 ${y+10} Q0 ${y-2} 15 ${y+10}" ${sk}/>`;
  if(m==="flat") return `<path d="M-13 ${y+5} L13 ${y+4}" ${sk}/>`;
  if(m==="smirk") return `<path d="M-14 ${y+5} Q4 ${y+9} 17 ${y-3}" ${sk}/>`;
  if(m==="wavy") return `<path d="M-18 ${y+6} q6 -7 12 0 q6 7 12 0 q6 -7 12 0" ${sk}/>`;
  if(m==="talk"){ const o=clamp(f.open||0); if(o<.12) return `<path d="M-16 ${y} Q0 ${y+14} 16 ${y}" ${sk}/>`;
    return `<path d="M-14 ${y} Q0 ${y+3} 14 ${y} Q12 ${y+6+o*20} 0 ${y+6+o*20} Q-12 ${y+6+o*20} -14 ${y}Z" fill="${INK}"/>`; }
  return ""; }
function dmouthOnly(f){ return dmouth(f); }
// pose helper with the same names as v3 (idle point pointUp up shrug think facepalm crossed hips wave present)
// plus doodle extras:
Object.assign(POSES,{ hold:{l:[12,6],r:[60,110]}, hold2:{l:[60,110],r:[60,110]}, throw:{l:[30,10],r:[150,120]}, thumb:{l:[12,6],r:[70,160]},
  run:{l:[-40,-80],r:[40,80]}, flail:{l:[130,200],r:[150,100]}, slump:{l:[4,0],r:[4,0]}, cheer:{l:[160,150],r:[160,150]}, pocket:{l:[12,6],r:[20,-30]} });

// ---------- props (all hand-drawn, flat colours) ----------
const P5=`stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
function g5(x,y,s,r,inner){ return `<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})">${inner}</g>`; }
function card(x,y,s,r){ return g5(x,y,s,r,`<rect x="-80" y="-50" width="160" height="100" rx="12" fill="${PUR}" ${P5}/><rect x="-80" y="-26" width="160" height="18" fill="${INK}"/><rect x="-60" y="8" width="32" height="24" rx="4" fill="${Y}" ${P5} stroke-width="4"/>`); }
function coin(x,y,s,r){ return g5(x,y,s,r,`<circle r="24" fill="${Y}" ${P5} stroke-width="5"/><text y="11" text-anchor="middle" ${MK} font-size="30" fill="${INK}">$</text>`); }
function bill(x,y,s,r){ return g5(x,y,s,r,`<rect x="-50" y="-26" width="100" height="52" rx="6" fill="#8ce99a" ${P5} stroke-width="5"/><circle r="15" fill="none" stroke="${INK}" stroke-width="4"/><text y="9" text-anchor="middle" ${MK} font-size="24" fill="${INK}">$</text>`); }
function cash(x,y,s,n){ let g=""; for(let i=0;i<n;i++) g+=bill(x+((i*37)%11-5),y-i*14,s,(i*53)%9-4); return g; }      // stack of bills
function bag(x,y,s,txt){ return g5(x,y,s,0,`<path d="M-50 -40 Q-80 40 -40 60 L40 60 Q80 40 50 -40 Z" fill="#e9d8a6" ${P5}/><path d="M-26 -42 L-40 -70 L40 -70 L26 -42Z" fill="#e9d8a6" ${P5}/><path d="M-30 -44 L30 -44" ${P5}/>`+`<text y="34" text-anchor="middle" ${MK} font-size="${txt&&txt.length>3?30:46}" fill="${INK}">${txt||"$"}</text>`); }
// the "interest monster": round red blob with teeth (mouth 0..1 open), squash k
function monster(x,y,s,open,t,label){ open=clamp(open||0); const b=Math.sin((t||0)*6)*4;
  let g=`<path d="M-90 40 Q-110 -80 0 -95 Q110 -80 90 40 Q60 70 0 70 Q-60 70 -90 40Z" fill="${RED}" ${P5}/>`;
  g+=`<path d="M-50 -88 L-62 -130 L-24 -96 M50 -88 L62 -130 L24 -96" fill="${RED}" ${P5}/>`;
  g+=`<circle cx="-30" cy="-40" r="16" fill="#fff" ${P5} stroke-width="5"/><circle cx="30" cy="-40" r="16" fill="#fff" ${P5} stroke-width="5"/><circle cx="-26" cy="-38" r="6" fill="${INK}"/><circle cx="34" cy="-38" r="6" fill="${INK}"/><path d="M-50 -66 L-14 -54 M50 -66 L14 -54" ${P5} stroke-width="5"/>`;
  const mh=8+open*52; g+=`<path d="M-50 0 Q0 ${-6} 50 0 Q44 ${mh} 0 ${mh+6} Q-44 ${mh} -50 0Z" fill="${INK}"/>`;
  for(let i=-3;i<=3;i++) g+=`<path d="M${i*13-6} -1 L${i*13} 12 L${i*13+6} -1Z" fill="#fff"/>`;
  if(label) g+=`<text y="${110}" text-anchor="middle" ${MK} font-size="34" fill="${RED}" stroke="${PAPER}" stroke-width="8" paint-order="stroke">${label}</text>`;
  return g5(x,y+b,s,0,g); }
function calendar(x,y,s,top,big,r){ return g5(x,y,s,r,`<rect x="-90" y="-80" width="180" height="170" rx="10" fill="#fff" ${P5}/><rect x="-90" y="-80" width="180" height="46" rx="10" fill="${RED}" ${P5}/><circle cx="-45" cy="-84" r="7" fill="${INK}"/><circle cx="45" cy="-84" r="7" fill="${INK}"/><text y="-47" text-anchor="middle" ${MK} font-size="28" fill="#fff">${top}</text><text y="55" text-anchor="middle" ${MK} font-size="${String(big).length>3?58:76}" fill="${INK}">${big}</text>`); }
function page(x,y,s,r){ return g5(x,y,s,r,`<rect x="-80" y="-70" width="160" height="150" rx="6" fill="#fff" ${P5}/><path d="M-50 -20 L50 -20 M-50 10 L40 10 M-50 40 L30 40" ${P5} stroke-width="4"/>`); }
function sign(x,y,s,txt,fs,col,r){ fs=fs||56; const w=Math.max(150,tw(txt,fs)+70); return g5(x,y,s,r,`<rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.6}" rx="10" fill="${col||"#fff"}" ${P5}/><text y="${fs*.32}" text-anchor="middle" ${MK} font-size="${fs}" fill="${INK}">${txt}</text>`); }
function cane(x,y,s){ return g5(x,y,s,0,`<path d="M0 0 L0 -120 Q0 -150 25 -150 Q45 -150 45 -130" ${P5} stroke="#8d5524" stroke-width="9" fill="none"/>`); }
function sparkle(x,y,s,t){ let g=""; for(let i=0;i<4;i++){ const a=i*1.57+t*2, r=60+10*Math.sin(t*8+i); g+=g5(x+Math.cos(a)*r,y+Math.sin(a)*r,s*(.7+.3*Math.sin(t*10+i)),t*90,`<path d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" fill="${Y}" ${P5} stroke-width="3"/>`); } return g; }
function confetti(t,t0,n){ const k=t-t0; if(k<0||k>3) return ""; let g=""; for(let i=0;i<(n||26);i++){ const x=(i*97)%1080, y=-40+k*(380+(i*37)%260)+Math.sin(k*5+i)*20; g+=`<rect x="${x}" y="${y}" width="16" height="9" fill="${[Y,RED,BLU,GRN,PUR][i%5]}" transform="rotate(${k*200+i*40} ${x} ${y})"/>`; } return g; }
function motion(x,y,len,dir,k){ if(k<=.01) return ""; let g=""; for(let i=0;i<3;i++) g+=`<path d="M${x} ${y+i*22-22} l${dir*len*(1-i*.2)} 0" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity="${k*.7}"/>`; return g; } // speed lines

// ---------- text ----------
const _cv=document.createElement("canvas").getContext("2d");
function tw(txt,fs,font){ _cv.font=`${fs}px ${font||"Marker"}`; return _cv.measureText(String(txt).replace(/\*/g,"")).width; }
// handwritten label; hl = yellow highlighter behind it
function ink(x,y,txt,fs,col,o){ o=o||{}; const w=tw(txt,fs), a=o.anchor||"middle", x0=a==="middle"?x-w/2:a==="end"?x-w:x;
  let g=""; if(o.hl) g+=`<path d="M${x0-12} ${y-fs*.28} L${x0+w+12} ${y-fs*.34}" stroke="${o.hl===true?Y:o.hl}" stroke-width="${fs*.62}" stroke-linecap="round" opacity=".85"/>`;
  g+=`<text x="${x}" y="${y}" text-anchor="${a}" ${MK} font-size="${fs}" fill="${col||INK}" ${o.stroke?`stroke="${PAPER}" stroke-width="${fs*.18}" paint-order="stroke" stroke-linejoin="round"`:""} ${o.r?`transform="rotate(${o.r} ${x} ${y})"`:""}>${txt}</text>`;
  if(o.ul) g+=`<path d="M${x0-6} ${y+fs*.22} Q${x0+w/2} ${y+fs*.34} ${x0+w+6} ${y+fs*.16}" stroke="${o.ul===true?RED:o.ul}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return g; }
function pop5(x,y,k,inner){ if(k<=.01) return ""; return `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${inner}</g>`; }
function arrow(x1,y1,x2,y2,col,k){ k=k===undefined?1:clamp(k); if(k<=.01) return ""; const x=lerp(x1,x2,k), y=lerp(y1,y2,k), a=Math.atan2(y-y1,x-x1), mx=(x1+x)/2+(y-y1)*.12, my=(y1+y)/2-(x-x1)*.12;
  return `<path d="M${x1} ${y1} Q${mx} ${my} ${x} ${y}" stroke="${col||INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x+Math.cos(a+2.6)*30} ${y+Math.sin(a+2.6)*30} L${x} ${y} L${x+Math.cos(a-2.6)*30} ${y+Math.sin(a-2.6)*30}" stroke="${col||INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
// thought/speech bubble in doodle style (visual only; the narration stays one voice)
function bub5(x,y,txt,k,fs,tail){ if(k<=.01) return ""; fs=fs||50; const w=tw(txt,fs)+70, h=fs*1.6; tail=tail||[-30,90];
  return pop5(x,y,k,`<path d="M${x-w/2+24} ${y-h/2} H${x+w/2-24} Q${x+w/2} ${y-h/2} ${x+w/2} ${y-h/2+24} V${y+h/2-24} Q${x+w/2} ${y+h/2} ${x+w/2-24} ${y+h/2} H${x+tail[0]+24} L${x+tail[0]} ${y+tail[1]} L${x+tail[0]-6} ${y+h/2} H${x-w/2+24} Q${x-w/2} ${y+h/2} ${x-w/2} ${y+h/2-24} V${y-h/2+24} Q${x-w/2} ${y-h/2} ${x-w/2+24} ${y-h/2}Z" fill="#fff" ${P5}/><text x="${x}" y="${y+fs*.34}" text-anchor="middle" ${MK} font-size="${fs}" fill="${INK}">${txt}</text>`); }

// ---------- shots / camera ----------
// shots: [{t:start, z:[from,to], c:[x,y] focus, c2:[x,y] pan-to}] -> hard cuts between shots, slow push/pan inside each.
function shotAt(t,shots){ let i=0; shots.forEach((s,j)=>{ if(t>=s.t) i=j; }); return i; }
function cam5(t,shots,shake){ const i=shotAt(t,shots), s=shots[i], e=i+1<shots.length?shots[i+1].t:(T.dur||s.t+3), k=ease(prog(t,s.t,e));
  const z=lerp(s.z[0],s.z[1],k), c=s.c||[540,960], c2=s.c2||c, cx=lerp(c[0],c2[0],k), cy=lerp(c[1],c2[1],k);
  const pk=1+.04*(1-ease(prog(t,s.t,s.t+.22))); // tiny punch on every cut
  let sx=0, sy=0; for(const [st,str] of (shake||[])){ const q=prog(t,st,st+.35); if(q>0&&q<1){ const a=(1-q)*str*20; sx+=Math.sin(t*93)*a; sy+=Math.cos(t*71)*a; } }
  return `translate(${540+sx} ${960+sy}) scale(${z*pk}) translate(${-cx} ${-cy})`; }

// ---------- brand + captions ----------
function brand5(){ return `<g transform="rotate(-2 540 140)"><rect x="372" y="104" width="336" height="72" rx="14" fill="${Y}" ${P5}/><text x="540" y="156" text-anchor="middle" ${MK} font-size="40" fill="${INK}">STICK FACTS</text></g>`; }
function progress5(t){ const k=clamp(t/(T.dur||1)); return `<path d="M30 1890 L${30+1020*k} 1888" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`+g5(30+1020*k,1888,1,-35,`<path d="M0 0 L14 -10 L60 -10 L60 10 L14 10Z" fill="${Y}" ${P5} stroke-width="4"/>`); }
// word-by-word handwritten captions; *starred* words get a yellow highlighter
function caps5(t,y){ y=window.CAP_Y||y||1660; const fs=window.CAP_FS||70, cw=window.CAP_WORDS||99, cc=window.CAP_CHARS||19;
  for(const sg of (T.segs||[])){ if(t<sg.start-.05||t>sg.end+.3) continue;
    const W=sg.words, chunks=[]; let cur=[];
    for(const w of W){ const txt=cur.map(x=>x[0]).join(" "); if(cur.length&&(cur.length>=cw||(txt+" "+w[0]).replace(/\*/g,"").length>cc)){chunks.push(cur);cur=[];} cur.push(w); } if(cur.length) chunks.push(cur);
    let ch=chunks[0]; for(const c of chunks) if(t>=c[0][1]-.05) ch=c;
    const sp=fs*.32, ws=ch.map(w=>tw(w[0],fs)), tot=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1); let x=540-tot/2, g="";
    const k=pop(prog(t,ch[0][1]-.05,ch[0][1]+.12));
    ch.forEach((w,i)=>{ const word=w[0].replace(/\*/g,""), emph=/\*/.test(w[0]), now=t>=w[1]&&t<w[2]+.04;
      if(emph) g+=`<path d="M${x-8} ${y-fs*.3} L${x+ws[i]+8} ${y-fs*.36}" stroke="${Y}" stroke-width="${fs*.66}" stroke-linecap="round"/>`;
      g+=`<text x="${x}" y="${y-(now?8:0)}" ${MK} font-size="${fs}" fill="${INK}" stroke="${PAPER}" stroke-width="${emph?0:12}" paint-order="stroke" stroke-linejoin="round">${word}</text>`;
      x+=ws[i]+sp; });
    return `<g transform="translate(540 ${y}) scale(${.88+.12*k}) translate(-540 ${-y})">${g}</g>`; }
  return ""; }
