// lib6.js: "living doodle" upgrade (2026-12-20). Load after lib.js + lib5.js.
// Same cast and look as v5, but nobody stands still:
//   guy6()     breathing, weight shift, curved spine (line of action), head lag + nods while talking,
//              eye darts, idle arm drift, planted feet (2-bone IK legs), walk with hip bob, head turns, squash.
//   poseAt6()  pose changes with anticipation + follow-through (forearm lags and overshoots).
//   cam6()     smooth camera moves between keys + gentle handheld drift.
//   layer6()   parallax layers (far moves less, near moves more) with depth blur.
//   scenery:   hills6, tree6, pine6, cloud6, moon6, stars6, grass6, branch6
//   effects:   grade6 (colour wash), vignette6, glow6, leaves6, rain6, snow6, tag6 (callout label), arc6
// All drawing is still flat hand-drawn doodle; no realistic or 3D imagery.

const N6=(t,s)=>{ s=s||0; return Math.sin(t*1.3+s)*.5+Math.sin(t*2.7+s*1.7)*.3+Math.sin(t*5.1+s*2.3)*.2; };   // smooth noise ~[-1,1]
const H6=n=>{ const x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };                         // hash 0..1
const spr6=(k,damp,freq)=>k<=0?0:k>=1?1:1-Math.exp(-(damp||6)*k)*Math.cos((freq||9)*k);                  // springy 0->1
const eio6=k=>{ k=clamp(k); return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; };

function filters6(){ let f="";
  for(const b of [2,4,7,12]) f+=`<filter id="b${b}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${b}"/></filter>`;
  f+=`<radialGradient id="vig6" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".38"/></radialGradient>`;
  f+=`<radialGradient id="glow6"><stop offset="0%" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="100%" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>`;
  return f; }

// ---------- poses with follow-through ----------
function poseAt6(t,keys){ let prev=POSES[keys[0][1]], cur=prev, t0=-9;
  for(const [kt,n] of keys){ if(t>=kt){ prev=cur; cur=POSES[n]; t0=kt; } }
  const k1=spr6(prog(t,t0,t0+.42),6,8), k2=spr6(prog(t,t0+.07,t0+.55),5,10);
  const ant=t>t0-.12&&t<t0?Math.sin(prog(t,t0-.12,t0)*Math.PI)*-8:0;   // tiny wind-up before the move
  const mix=(a,b)=>[lerp(a[0],b[0],k1)+ant,lerp(a[1],b[1],k2)+ant*1.5];
  return {l:mix(prev.l,cur.l), r:mix(prev.r,cur.r)}; }

// ---------- 2-bone IK (planted feet) ----------
function ik6(hx,hy,fx,fy,l1,l2,bend){ let dx=fx-hx, dy=fy-hy, d=Math.hypot(dx,dy); const mx=l1+l2-.5; if(d>mx){ dx*=mx/d; dy*=mx/d; d=mx; }
  const a=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)), base=Math.atan2(dy,dx), ang=base-bend*a;
  return [hx+Math.cos(ang)*l1, hy+Math.sin(ang)*l1, hx+dx, hy+dy]; }

// ---------- the living character ----------
// guy6({x,y,s,t, who, face, arms, legs:"stand"|"walk"|"run"|"jump"|"sit", lt, lean, turn:-1..1, squash, life:0..1, nod, headTilt,
//       beard, hat, flip, slump, talk, seed})
function guy6(c){
  const t=c.t||0, s=c.s||1, fl=c.flip?-1:1, sl=c.slump||0, life=c.life===undefined?1:c.life, sd=c.seed!==undefined?c.seed:(Math.abs(c.x)%13);
  const arms=c.arms||POSES[c.pose||"idle"], lk=`stroke="${INK}" stroke-width="${W5}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const breath=Math.sin(t*2.1+sd)*life, talking=c.talk!==false&&speaking(t);
  const sit=c.legs==="sit", walk=c.legs==="walk", run=c.legs==="run";
  const ph=(c.lt!==undefined?c.lt:t)*(run?11:8);
  // hips: weight shift + walk bob
  let hipX=N6(t*.45,sd+3)*5*life, hipY=sit?-64:-126+Math.abs(breath)*1.2;
  if(walk) hipY+= -Math.abs(Math.cos(ph))*9+4; if(run) hipY+= -Math.abs(Math.cos(ph))*16+8;
  const sq=c.squash||0; // + = squashed
  let g=`<g transform="translate(${c.x} ${c.y}) scale(${fl*s*(1+sq*.12)} ${s*(1-sq*.14)})">`;
  // legs
  const L1=66, L2=64; let feet;
  if(walk||run){ const st=run?52:32, lift=run?46:24; feet=[[Math.sin(ph)*st, -Math.max(0,Math.cos(ph))*lift],[-Math.sin(ph)*st, -Math.max(0,-Math.cos(ph))*lift]]; }
  else if(sit) feet=[[90,-10],[80,-6]];
  else if(c.legs==="jump") feet=[[-24,-40],[28,-30]];
  else feet=[[-24+N6(t*.2,sd)*2,0],[24,0]];
  for(const [fx,fy] of feet){ const [kx,ky,ex,ey]=ik6(hipX,hipY,fx,fy,L1,L2,-1);
    g+=`<path d="M${hipX} ${hipY} Q${kx} ${ky} ${ex} ${ey}" ${lk}/><path d="M${ex} ${ey} l14 0" ${lk}/>`; }
  // spine with a line of action
  const lean=(c.lean||0)+N6(t*.55,sd+1)*1.6*life+(walk?4:0)+(run?9:0)+sl*12;
  const la=lean*Math.PI/180, len=130-sl*10-breath*2.2;
  const nx=hipX+Math.sin(la)*len, ny=hipY-Math.cos(la)*len, cx=(hipX+nx)/2-Math.cos(la)*lean*.9, cy=(hipY+ny)/2;
  g+=`<path d="M${hipX} ${hipY} Q${cx} ${cy} ${nx} ${ny}" ${lk}/>`;
  // arms with idle drift
  const sh=[nx+Math.sin(la)*-20, ny+20-breath*1.5];
  for(const [side,k] of [[-1,"l"],[1,"r"]]){ let [a1,a2]=arms[k]; a1+=N6(t*.8,sd+5+side)*4*life+breath*2; a2+=N6(t*1.1,sd+7+side)*6*life;
    if(walk||run) { a1+=-side*Math.sin(ph)*(run?30:16); a2+=(run?40:10); }
    const A=limb(sh[0],sh[1],side*a1,58,side*a2,56);
    g+=`<path d="${A.d}" ${lk}/><circle cx="${A.x}" cy="${A.y}" r="7" fill="${INK}"/>`;
    HANDS[k]=[c.x+fl*s*(1+sq*.12)*A.x, c.y+s*(1-sq*.14)*A.y]; }
  // head: lags behind the body, nods on speech, darting eyes
  const R=c.who==="kid"?58:56, hx=nx+Math.sin(la)*(R+6), hy=ny-Math.cos(la)*(R+6)+sl*10;
  const nod=(talking?Math.sin(t*7.3)*2.5*talkOpen(t):0)+(c.nod||0);
  const tilt=(c.headTilt||0)-lean*.45+N6(t*.7,sd+9)*3*life+nod-sl*8;
  g+=`<g transform="translate(${hx} ${hy+nod*.6}) rotate(${tilt})">`;
  g+=`<circle r="${R}" fill="#fff" stroke="${INK}" stroke-width="${W5}"/>`;
  let f=Object.assign({e:"dot",m:"smile",look:[0,0],brow:0},c.face||{});
  const sc=Math.floor((t+sd)/1.6); f.look=[f.look[0]+(H6(sc)-.5)*.35*life, f.look[1]+(H6(sc+50)-.5)*.25*life];
  if(talking&&["smile","grin","smirk"].includes(f.m)){ f.m="talk"; f.open=talkOpen(t); }
  const bp=(t+sd*.41)%3.4; if(bp<.11&&["dot","wide","half"].includes(f.e)) f.e="shut";
  const tu=clamp(c.turn||0,-1,1);
  g+=`<g transform="translate(${tu*26} 0) scale(${1-Math.abs(tu)*.28} 1)">`+dface(f);
  if(c.beard) g+=`<path d="M-40 18 Q-46 80 0 ${40+50*c.beard} Q46 80 40 18 Q20 46 0 44 Q-20 46 -40 18Z" fill="#dee2e6" stroke="${INK}" stroke-width="5" opacity="${clamp(c.beard*1.5)}"/>`+(c.beard>.3?dmouth(f):"");
  if(c.who==="sceptic"){ for(const sx of [-21,21]) g+=`<circle cx="${sx}" cy="-6" r="17" fill="none" stroke="${INK}" stroke-width="5"/>`; g+=`<path d="M-4 -8 Q0 -12 4 -8" stroke="${INK}" stroke-width="5" fill="none"/>`; }
  g+=`</g>`;
  if(c.who==="narrator"||c.cap) g+=`<path d="M-54 -16 Q-58 -72 0 -74 Q56 -72 54 -16 Z" fill="${Y}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><g transform="translate(${tu*30} 0) scale(${tu<-.5?-1:1} 1)"><path d="M20 -22 Q80 -30 104 -12 Q70 -6 20 -14Z" fill="${Y}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g><circle cx="0" cy="-74" r="7" fill="${INK}"/>`;
  if(c.who==="sceptic"){ const hb=Math.sin(t*3+sd)*3*life; g+=`<path d="M-10 -54 q${-6+hb} -26 6 -40 M2 -56 q${2+hb} -30 18 -36 M12 -54 q${12+hb} -18 30 -18" ${lk} stroke-width="6"/>`; }
  if(c.hat==="party") g+=`<path d="M-26 -50 L8 -130 L34 -46Z" fill="${PUR}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="8" cy="-132" r="10" fill="${Y}" stroke="${INK}" stroke-width="4"/>`;
  if(c.hat==="band") g+=`<path d="M-55 -24 Q0 -40 55 -24 L54 -8 Q0 -24 -54 -8Z" fill="${RED}" stroke="${INK}" stroke-width="5"/>`;
  g+=`</g></g>`;
  return g; }

// ---------- camera + parallax ----------
// keys: [{t,x,y,z}] smooth in-out between keys; cut:true on a key = hard cut to it. Returns {x,y,z,r}.
function cam6(t,keys,drift){ let a=keys[0], b=keys[0];
  for(let i=0;i<keys.length;i++){ if(t>=keys[i].t){ a=keys[i]; b=keys[i+1]||keys[i]; } }
  let k=b===a?0:eio6(prog(t,a.t,b.t)); if(b.cut) k=0;
  const d=drift===undefined?1:drift;
  return {x:lerp(a.x,b.x,k)+N6(t*.35,1)*7*d, y:lerp(a.y,b.y,k)+N6(t*.3,4)*6*d, z:lerp(a.z,b.z,k), r:N6(t*.25,7)*.35*d}; }
// d: 0 = fixed sky, <1 far, 1 = action plane, >1 near foreground. blur: 0,2,4,7,12
function layer6(cam,d,inner,blur){ const z=1+(cam.z-1)*d, px=540+(cam.x-540)*d, py=960+(cam.y-960)*d;
  return `<g transform="translate(540 960) rotate(${cam.r*d}) scale(${z}) translate(${-px} ${-py})"${blur?` filter="url(#b${blur})"`:""}>${inner}</g>`; }

// ---------- doodle scenery ----------
function hills6(y,amp,col,seed,hatch){ let d=`M-600 2400 L-600 ${y}`; for(let x=-600;x<=1700;x+=100) d+=` Q${x+50} ${y-amp*(.5+H6(seed+x)*.9)} ${x+100} ${y+amp*.15*(H6(seed+x*3)-.5)}`; d+=` L1700 2400Z`;
  let g=`<path d="${d}" fill="${col}" ${P5}/>`;
  if(hatch) for(let i=0;i<14;i++){ const hx=-400+i*150+H6(seed+i)*60, hy=y+40+H6(seed+i*7)*120; g+=`<path d="M${hx} ${hy} l26 -14 M${hx+12} ${hy+12} l26 -14" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".35"/>`; }
  return g; }
function tree6(x,y,s,col){ col=col||"#8ce99a"; return g5(x,y,s,0,`<path d="M-18 0 Q-10 -120 -14 -230 L14 -230 Q10 -120 18 0Z" fill="#a9744f" ${P5}/><path d="M-6 -60 q-6 -20 0 -40 M6 -140 q6 -18 0 -36" stroke="${INK}" stroke-width="4" fill="none" opacity=".5"/>`+
  `<path d="M0 -420 Q-90 -420 -100 -340 Q-170 -320 -140 -250 Q-150 -190 -80 -190 Q-40 -160 0 -190 Q40 -160 80 -190 Q150 -190 140 -250 Q170 -320 100 -340 Q90 -420 0 -420Z" fill="${col}" ${P5}/><path d="M-60 -300 q20 -20 40 0 M30 -250 q20 -20 40 0" stroke="${INK}" stroke-width="4" fill="none" opacity=".4"/>`); }
function pine6(x,y,s,col){ col=col||"#69db7c"; return g5(x,y,s,0,`<rect x="-12" y="-60" width="24" height="60" fill="#a9744f" ${P5}/><path d="M0 -330 L-70 -200 L-40 -200 L-100 -110 L-60 -110 L-120 -50 L120 -50 L60 -110 L100 -110 L40 -200 L70 -200Z" fill="${col}" ${P5}/>`); }
function cloud6(x,y,s){ return g5(x,y,s,0,`<path d="M-120 20 Q-150 -30 -90 -40 Q-80 -90 -20 -80 Q20 -120 70 -80 Q130 -90 130 -30 Q170 0 130 30 Z" fill="#fff" ${P5}/>`); }
function moon6(x,y,r){ return `<circle cx="${x}" cy="${y}" r="${r*2.4}" fill="url(#glow6)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3bf" ${P5}/><circle cx="${x-r*.3}" cy="${y-r*.2}" r="${r*.18}" fill="none" stroke="${INK}" stroke-width="4" opacity=".4"/><circle cx="${x+r*.3}" cy="${y+r*.3}" r="${r*.12}" fill="none" stroke="${INK}" stroke-width="4" opacity=".4"/>`; }
function stars6(t,n,seed){ let g=""; for(let i=0;i<n;i++){ const x=H6(seed+i)*1500-200, y=H6(seed+i*3)*900-100, k=.5+.5*Math.sin(t*3+i*1.7); g+=`<path d="M${x} ${y-10*k-4} L${x} ${y+10*k+4} M${x-10*k-4} ${y} L${x+10*k+4} ${y}" stroke="#fff9db" stroke-width="4" stroke-linecap="round"/>`; } return g; }
function grass6(x,y,s,t,col){ const w=Math.sin((t||0)*2+x*.01)*6; return g5(x,y,s,0,`<path d="M-40 0 Q${-46+w} -50 ${-30+w} -90 Q-24 -40 -14 0 Q${-6+w} -70 ${6+w} -120 Q8 -50 14 0 Q${24+w} -50 ${40+w} -80 Q30 -30 40 0Z" fill="${col||"#51cf66"}" ${P5} stroke-width="5"/>`); }
function branch6(x1,y1,x2,y2){ return `<path d="M${x1} ${y1} Q${(x1+x2)/2} ${(y1+y2)/2-30} ${x2} ${y2}" stroke="${INK}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M${x1} ${y1} Q${(x1+x2)/2} ${(y1+y2)/2-30} ${x2} ${y2}" stroke="#a9744f" stroke-width="28" stroke-linecap="round" fill="none"/>`; }

// ---------- effects ----------
function grade6(col,a){ return a>.005?`<rect x="-200" y="-200" width="1480" height="2320" fill="${col}" opacity="${a}" style="mix-blend-mode:multiply"/>`:""; }
function vignette6(a){ return `<rect width="1080" height="1920" fill="url(#vig6)" opacity="${a===undefined?1:a}"/>`; }
function glow6(x,y,r,a){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow6)" opacity="${a===undefined?1:a}"/>`; }
function leaves6(t,n,cols){ cols=cols||["#ffa94d","#ff8787","#ffd43b"]; let g=""; for(let i=0;i<n;i++){ const sp=60+H6(i)*70, y=((t*sp+H6(i+9)*2400)%2300)-200, x=H6(i+3)*1180-50+Math.sin(t*1.5+i)*60, r=t*90*(H6(i+5)-.5)*2;
  g+=g5(x,y,1,r,`<path d="M0 -16 Q14 0 0 16 Q-14 0 0 -16Z" fill="${cols[i%cols.length]}" stroke="${INK}" stroke-width="3"/><path d="M0 -12 L0 12" stroke="${INK}" stroke-width="2"/>`); } return g; }
function rain6(t,n){ let g=""; for(let i=0;i<n;i++){ const x=H6(i)*1300-100, y=((t*1400+H6(i+7)*2200)%2200)-150; g+=`<path d="M${x} ${y} l-10 46" stroke="#74c0fc" stroke-width="4" stroke-linecap="round" opacity=".7"/>`; } return g; }
function snow6(t,n){ let g=""; for(let i=0;i<n;i++){ const x=H6(i)*1200-60+Math.sin(t+i)*30, y=((t*(80+H6(i+2)*60)+H6(i+7)*2200)%2100)-100; g+=`<circle cx="${x}" cy="${y}" r="${5+H6(i)*5}" fill="#fff" stroke="${INK}" stroke-width="2"/>`; } return g; }
// callout label with a leader line drawn out to the point it labels
function tag6(x,y,px,py,txt,col,k,fs){ if(k<=.01) return ""; fs=fs||40; const w=tw(txt,fs)+44, h=fs*1.5, lk=clamp(k*1.4);
  return `<path d="M${x} ${y} L${lerp(x,px,lk)} ${lerp(y,py,lk)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`+(lk>=1?`<circle cx="${px}" cy="${py}" r="9" fill="${INK}"/>`:"")+
    pop5(x,y,clamp(k),`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="10" fill="${col||Y}" ${P5} stroke-width="5"/><text x="${x}" y="${y+fs*.34}" text-anchor="middle" ${MK} font-size="${fs}" fill="${INK}">${txt}</text>`); }
// curved arrow around a point: a0->a1 degrees, drawn to k
function arc6(cx,cy,r,a0,a1,k,col){ if(k<=.01) return ""; const a=a0+(a1-a0)*clamp(k), n=24; let d="";
  for(let i=0;i<=n;i++){ const q=(a0+(a-a0)*i/n)*Math.PI/180; d+=(i?" L":"M")+(cx+Math.cos(q)*r).toFixed(1)+" "+(cy+Math.sin(q)*r).toFixed(1); }
  const q=a*Math.PI/180, ex=cx+Math.cos(q)*r, ey=cy+Math.sin(q)*r, dir=q+Math.PI/2*Math.sign(a1-a0);
  return `<path d="${d}" fill="none" stroke="${col||RED}" stroke-width="10" stroke-linecap="round"/><path d="M${ex-Math.cos(dir-.55)*34} ${ey-Math.sin(dir-.55)*34} L${ex} ${ey} L${ex-Math.cos(dir+.55)*34} ${ey-Math.sin(dir+.55)*34}" fill="none" stroke="${col||RED}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`; }
