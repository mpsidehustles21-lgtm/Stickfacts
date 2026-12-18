const Y="#F2B705", YD="#C98F00", INK="#111";
const T=JSON.parse(decodeURIComponent(location.hash.slice(1)||"%7B%7D"));const S=i=>T.segs[i].start, E=i=>T.segs[i].end;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=clamp(k);return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2};
const pop=k=>{k=clamp(k);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const rad=d=>d*Math.PI/180;

function limb(x,y,a1,l1,a2,l2,w){ // angles in deg, 0 = straight down
  const x1=x+Math.sin(rad(a1))*l1, y1=y+Math.cos(rad(a1))*l1;
  const x2=x1+Math.sin(rad(a2))*l2, y2=y1+Math.cos(rad(a2))*l2;
  return {d:`M${x} ${y} Q${x1} ${y1} ${x2} ${y2}`,x:x2,y:y2,ex:x1,ey:y1,w};
}

function face(p){
  // p: lookX lookY lid(0 open..1 closed) brow(-1 sad .. 1 raised) mouth: smile|o|shock|tired eyeScale
  const es=p.eyeScale||1, ex=34, ey=-10, rx=26*es, ry=32*es;
  let g="";
  for(const s of [-1,1]){
    const cx=s*ex, cy=ey;
    g+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
    if(p.dizzy){ g+=`<path d="M${cx} ${cy} m-3 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -13 0 a11 11 0 1 1 22 0 a15 15 0 1 1 -30 0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; }
    else{
    g+=`<circle cx="${cx+p.lookX*9}" cy="${cy+p.lookY*10+4}" r="${13*es}" fill="${INK}"/>`;
    g+=`<circle cx="${cx+p.lookX*9+4}" cy="${cy+p.lookY*10}" r="${4*es}" fill="#fff"/>`;}
    if(p.lid>0){ // eyelid from top
      const h=ry*2*p.lid;
      g+=`<clipPath id="c${s}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>`;
      g+=`<rect clip-path="url(#c${s})" x="${cx-rx-4}" y="${cy-ry-4}" width="${rx*2+8}" height="${h+4}" fill="#e9e9e9"/>`;
      g+=`<line x1="${cx-rx}" y1="${cy-ry+h}" x2="${cx+rx}" y2="${cy-ry+h}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    }
    // brows
    const by=cy-ry-18-p.brow*10, tilt=p.brow<0? -s*10*(-p.brow): s*4*p.brow;
    g+=`<path d="M${cx-20} ${by+tilt} Q${cx} ${by-8} ${cx+20} ${by-tilt}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  const my=52;
  if(p.mouth==="smile") g+=`<path d="M-30 ${my-4} Q0 ${my+22} 30 ${my-4}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if(p.mouth==="o") g+=`<ellipse cx="0" cy="${my+4}" rx="14" ry="18" fill="${INK}"/>`;
  if(p.mouth==="shock") g+=`<path d="M-26 ${my-8} Q0 ${my-16} 26 ${my-8} Q22 ${my+34} 0 ${my+34} Q-22 ${my+34} -26 ${my-8}Z" fill="${INK}"/><path d="M-12 ${my+24} Q0 ${my+16} 12 ${my+24}" stroke="#d9534f" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  if(p.mouth==="tired") g+=`<path d="M-24 ${my+12} Q0 ${my-2} 24 ${my+12}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if(p.mouth==="talk"){ const o=clamp(p.open||0); // lip-sync: open amount 0..1
    if(o<.12) g+=`<path d="M-30 ${my-4} Q0 ${my+22} 30 ${my-4}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    else { const w=26-o*6, h=8+o*30; g+=`<path d="M${-w} ${my-2} Q0 ${my+4} ${w} ${my-2} Q${w*.8} ${my+h} 0 ${my+h} Q${-w*.8} ${my+h} ${-w} ${my-2}Z" fill="${INK}"/>`;
      if(o>.45) g+=`<path d="M-10 ${my+h-6} Q0 ${my+h-14} 10 ${my+h-6}" stroke="#d9534f" stroke-width="7" fill="none" stroke-linecap="round"/>`; } }
  if(p.mouth==="yawn") g+=`<ellipse cx="0" cy="${my+10}" rx="20" ry="28" fill="${INK}"/>`;
  return g;
}

function stick(c){
  // c: x, ground, scale, slump(0..1), sit(0..1), tilt, arms{l,r}, face
  const s=c.scale, sl=c.slump||0, si=c.sit||0;
  const dy=si*330;
  const hipY=-400+dy, neckY=-720+sl*40+dy, headY=-865+sl*55+dy, R=140;
  const lean=sl*-18;
  let g=`<g transform="translate(${c.x} ${c.ground}) scale(${s})">`;
  g+=`<ellipse cx="${si*120}" cy="8" rx="${150+si*120}" ry="22" fill="#000" opacity=".10"/>`;
  const legs=[limb(0,hipY,lerp(-11,128,si),190,lerp(-3,28,si),200),limb(0,hipY,lerp(11,112,si),200,lerp(3,40,si),200)];
  for(const L of legs) g+=`<path d="${L.d}" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  g+=`<path d="M${legs[0].x+10} ${legs[0].y-6} q-50 0 -50 -6 q0 -26 44 -26 Z" fill="${INK}" transform="rotate(${si*-0} ${legs[0].x} ${legs[0].y})"/>`;
  g+=`<path d="M${legs[1].x-10} ${legs[1].y-6} q50 0 50 -6 q0 -26 -44 -26 Z" fill="${INK}" />`;
  g+=`<path d="M0 ${hipY} Q${lean} ${(hipY+neckY)/2} ${lean*1.4} ${neckY}" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  const sh=[lean*1.3, neckY+40];
  for(const [side,k] of [[-1,"l"],[1,"r"]]){
    const [a1,a2]=c.arms[k];
    const A=limb(sh[0],sh[1],side*a1,150,side*a2,140);
    g+=`<path d="${A.d}" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    if(c.hands){ const d=Math.atan2(A.y-A.ey,A.x-A.ex); g+=`<circle cx="${A.x}" cy="${A.y}" r="21" fill="${INK}"/>`;
      for(const o of [-.55,-.12,.3]) g+=`<line x1="${A.x}" y1="${A.y}" x2="${A.x+Math.cos(d+o)*40}" y2="${A.y+Math.sin(d+o)*40}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`;
      g+=`<line x1="${A.x}" y1="${A.y}" x2="${A.x+Math.cos(d-side*1.3)*30}" y2="${A.y+Math.sin(d-side*1.3)*30}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`; }
    else g+=`<circle cx="${A.x}" cy="${A.y}" r="20" fill="${INK}"/>`;
  }
  const hs=c.hs||1;
  g+=`<g transform="translate(${lean*1.5} ${headY-(hs-1)*125}) rotate(${c.tilt||0}) scale(${hs})">`;
  g+=`<circle r="${R}" fill="${c.shade?"url(#headShade)":"#fff"}" stroke="${INK}" stroke-width="${9/hs*1.1}"/>`;
  let fc=c.face;
  if(c.t!==undefined){ fc=Object.assign({},fc);
    if(c.talk!==false&&fc.mouth==="smile"&&speaking(c.t)) { fc.mouth="talk"; fc.open=talkOpen(c.t); }
    const ph=(c.t+(c.x%7)*.37)%3.4; if(ph<.14&&!fc.dizzy) fc.lid=Math.max(fc.lid||0,1-Math.abs((ph-.07)/.07)); }
  g+=face(fc);
  if(c.glasses){ for(const sx of [-34,34]) g+=`<circle cx="${sx}" cy="-10" r="40" fill="none" stroke="${INK}" stroke-width="7"/>`; g+=`<path d="M-6 -14 Q0 -20 6 -14" stroke="${INK}" stroke-width="7" fill="none"/>`; }
  if(c.tuft) g+=`<path d="M-20 -136 q-10 -40 10 -60 M0 -139 q0 -45 25 -55 M18 -136 q15 -30 40 -30" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  if(c.cap) g+=`<path d="M-112 -84 Q-114 -152 0 -155 Q114 -152 112 -84 Z" fill="${c.cap}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M40 -90 Q150 -104 196 -74 Q140 -68 40 -84 Z" fill="${c.cap}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="0" cy="-156" r="12" fill="${INK}"/>`;
  g+=`</g></g>`;
  return g;
}

function brain(x,y,sc,glow,grey){
  const f=grey?"#d9d2bd":Y, st=grey?"#9c9480":YD;
  let g=`<g transform="translate(${x} ${y}) scale(${sc})">`;
  if(glow>0){
    g+=`<circle r="${230}" fill="url(#glow)" opacity="${glow}"/>`;
    for(let i=0;i<12;i++){const a=i*30, r1=165, r2=165+55*glow;
      g+=`<line x1="${Math.cos(rad(a))*r1}" y1="${Math.sin(rad(a))*r1}" x2="${Math.cos(rad(a))*r2}" y2="${Math.sin(rad(a))*r2}" stroke="${Y}" stroke-width="10" stroke-linecap="round" opacity="${glow}"/>`;}
  }
  g+=`<path d="M-120 20 C-150 -40 -110 -100 -55 -100 C-40 -135 30 -135 45 -105 C100 -110 145 -60 125 0 C150 40 115 90 70 85 C50 110 -10 115 -30 90 C-80 105 -135 75 -120 20Z" fill="${f}" stroke="${INK}" stroke-width="8"/>`;
  const sq=[ "M-80 -40 q20 -25 45 -5 q15 20 40 0","M-90 30 q25 -20 45 5 q20 25 45 0 q20 -20 45 5","M10 -80 q10 30 40 20 q25 -10 40 20","M-20 60 q15 -20 35 0 q15 15 35 -5","M0 -100 L0 95"];
  for(const d of sq) g+=`<path d="${d}" stroke="${st}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return g+`</g>`;
}

function battery(x,y,sc,level){
  let g=`<g transform="translate(${x} ${y}) scale(${sc})">`;
  g+=`<rect x="-70" y="-130" width="140" height="250" rx="22" fill="#fff" stroke="${INK}" stroke-width="10"/>`;
  g+=`<rect x="-28" y="-150" width="56" height="22" rx="6" fill="${INK}"/>`;
  const h=214*level;
  g+=`<rect x="-52" y="${102-h}" width="104" height="${h}" rx="10" fill="${level<.85?"#E8743B":Y}"/>`;
  g+=`<path d="M10 -60 L-25 10 L5 10 L-10 70 L30 -5 L0 -5 Z" fill="${INK}" opacity=".85"/>`;
  return g+`</g>`;
}

function label(x,y,txt,sc,color){
  return `<g transform="translate(${x} ${y}) scale(${sc})"><text text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="130" fill="${color||INK}" stroke="#fff" stroke-width="14" paint-order="stroke">${txt}</text><rect x="-95" y="22" width="190" height="16" rx="8" fill="${Y}"/></g>`;
}

function captions(t){
  if(T.segs&&T.segs.length&&T.segs[0].words) return captions2(t);
  let out="";
  for(const sg of (T.segs||[])){
    if(t<sg.start||t>sg.end+0.25) continue;
    const words=sg.text.split(" "); const chunks=[];
    let cur=[];for(const w of words){if(cur.length&&(cur.join(' ')+' '+w).length>16){chunks.push(cur);cur=[];}cur.push(w);}if(cur.length)chunks.push(cur);
    const total=sg.text.length; let acc=0;
    for(const ch of chunks){
      const len=ch.join(" ").length+1;
      const a=sg.start+(sg.end-sg.start)*acc/total, b=sg.start+(sg.end-sg.start)*(acc+len)/total; acc+=len;
      if(t>=a&&(t<b||ch===chunks[chunks.length-1])){
        const k=pop(prog(t,a,a+.15));
        out=`<g transform="translate(540 1720) scale(${0.85+0.15*k})"><text text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="70" fill="#fff" stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">${ch.join(" ").toUpperCase()}</text></g>`;
      }
    }
  }
  return out;
}


// ---------- v2 helpers ----------
function talkOpen(t){ const e=T.env; if(!e) return 0; const i=t*30, a=e[Math.floor(i)]||0, b=e[Math.floor(i)+1]||0; return clamp(lerp(a,b,i%1)*1.15); }
function speaking(t){ for(const sg of (T.segs||[])) if(t>=sg.start-.05&&t<=sg.end+.05) return true; return false; }
function segAt(t){ let k=-1; (T.segs||[]).forEach((sg,i)=>{ if(t>=sg.start-.2) k=i; }); return k; }
// Camera: gentle punch-in on every new line, slow drift, optional shakes [[time,strength]] and focus points [[time,x,y,zoom]].
function cam(t,o){ o=o||{}; const i=segAt(t); let z=1, fx=o.cx||540, fy=o.cy||960;
  if(i>=0){ const k=ease(prog(t,T.segs[i].start-.15,T.segs[i].start+.25)); const zs=[1,1.06,1.02,1.08]; const prev=i>0?zs[(i-1)%4]:1; z=lerp(prev,zs[i%4],k); }
  for(const f of (o.focus||[])){ const k=ease(prog(t,f[0],f[0]+.5)); const k2=f[4]!==undefined?1-ease(prog(t,f[4],f[4]+.5)):1; const kk=k*k2; fx=lerp(fx,f[1],kk); fy=lerp(fy,f[2],kk); z*=lerp(1,f[3],kk); }
  z*=1+.012*Math.sin(t*.7); let sx=Math.sin(t*.5)*6, sy=Math.cos(t*.43)*5;
  for(const [st,str] of (o.shake||[])){ const k=prog(t,st,st+.35); if(k>0&&k<1){ const a=(1-k)*str*22; sx+=Math.sin(t*93)*a; sy+=Math.cos(t*71)*a; } }
  return `translate(${540+sx} ${960+sy}) scale(${z}) translate(${-fx} ${-fy+(fy-960)*0})`; }
// Hand-drawn line wobble ("boil"): put boilDefs(t) inside <defs>, then filter="url(#boil)" on the drawing group.
function boilDefs(t){ const seed=Math.floor(t*8)%5+1; return `<filter id="boil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>`; }
// Progress bar along the bottom (keeps people watching to the end)
function progressBar(t){ const k=clamp(t/(T.dur||1)); return `<rect x="0" y="1904" width="1080" height="16" fill="#000" opacity=".12"/><rect x="0" y="1904" width="${1080*k}" height="16" fill="${Y}"/>`; }

function captions2(t){
  for(const sg of T.segs){
    if(t<sg.start-.05||t>sg.end+.3) continue;
    const W=sg.words, chunks=[]; let cur=[];
    for(const w of W){ const txt=cur.map(x=>x[0]).join(" "); if(cur.length&&(txt+" "+w[0]).length>17){chunks.push(cur);cur=[];} cur.push(w); } if(cur.length) chunks.push(cur);
    let ch=chunks[0]; for(const c of chunks) if(t>=c[0][1]-.05) ch=c;
    const k=pop(prog(t,ch[0][1]-.05,ch[0][1]+.12));
    let sp=""; for(const w of ch){ const emph=/^\*.*\*[^\w]*$/.test(w[0]); const word=w[0].replace(/\*/g,"").toUpperCase(); const now=t>=w[1]&&t<w[2]+.04;
      sp+=`<tspan fill="${now||emph?Y:"#fff"}" ${now?'font-size="86"':''}>${word} </tspan>`; }
    return `<g transform="translate(540 1715) scale(${0.85+0.15*k}) rotate(${(segAt(t)%2?1:-1)*1.2})"><text text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="76" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round">${sp}</text></g>`;
  }
  return "";
}

// ---------- v3: acting ----------
const POSES={
  idle:{l:[12,6],r:[12,6]}, point:{l:[12,6],r:[95,88]}, pointUp:{l:[12,6],r:[160,175]},
  up:{l:[150,165],r:[150,165]}, shrug:{l:[50,140],r:[50,140]}, think:{l:[22,-88],r:[75,-170]},
  facepalm:{l:[22,-88],r:[60,-150]}, crossed:{l:[22,-92],r:[22,-92]}, hips:{l:[42,-42],r:[42,-42]},
  wave:{l:[12,6],r:[100,150]}, present:{l:[70,100],r:[70,100]}
};
// keys: [[time,"pose"],...] -> arms, springy blend (overshoot) over 0.28 s; "wave" wiggles.
function poseAt(t,keys){ let prev=POSES[keys[0][1]], cur=POSES[keys[0][1]], t0=-9, name="idle";
  for(const [kt,n] of keys){ if(t>=kt){ prev=cur; cur=POSES[n]; t0=kt; name=n; } }
  const k=pop(prog(t,t0,t0+.28)); const mix=(a,b)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
  const arms={l:mix(prev.l,cur.l), r:mix(prev.r,cur.r)};
  if(name==="wave") arms.r=[arms.r[0],arms.r[1]+Math.sin(t*12)*24*k];
  return arms; }
// Squash & stretch jumps: jumps [[time,height]]. Wraps stick() output.
function actor(c,jumps){ let jy=0, sx=1, sy=1;
  for(const [jt,h] of (jumps||[])){
    const pre=prog(c.t,jt-.14,jt), air=prog(c.t,jt,jt+.5), land=prog(c.t,jt+.5,jt+.66);
    if(c.t>jt-.14&&c.t<jt){ const q=Math.sin(pre*Math.PI); sx+=.10*q; sy-=.12*q; }
    if(air>0&&air<1){ jy+=h*4*air*(1-air); sx-=.05; sy+=.08; }
    if(land>0&&land<1){ const q=Math.sin(land*Math.PI); sx+=.12*q; sy-=.14*q; }
  }
  const X=c.x, G=c.ground; return `<g transform="translate(${X} ${G-jy}) scale(${sx} ${sy}) translate(${-X} ${-G})">`+stick(c)+`</g>`; }

// Reaction effects (k = 0..1 visibility/scale)
function exclaim(x,y,k,ch){ if(k<=.01) return ""; return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${Math.sin(k*9)*6})"><text text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="150" fill="${Y}" stroke="${INK}" stroke-width="12" paint-order="stroke">${ch||"!"}</text></g>`; }
function sweat(x,y,k){ if(k<=.01) return ""; return `<g transform="translate(${x} ${y+k*20}) scale(${Math.min(1,k*1.5)})" opacity="${Math.min(1,(1-k)*3)}"><path d="M0 -30 Q22 0 14 14 Q0 28 -14 14 Q-22 0 0 -30Z" fill="#7cc7f0" stroke="${INK}" stroke-width="5"/></g>`; }
function stars(x,y,k,t){ if(k<=.01) return ""; let g=""; for(let i=0;i<3;i++){ const a=t*3+i*2.09; g+=`<g transform="translate(${x+Math.cos(a)*90} ${y+Math.sin(a)*30}) scale(${k}) rotate(${t*200})"><path d="M0 -24 L7 -7 L24 -7 L10 4 L15 22 L0 11 L-15 22 L-10 4 L-24 -7 L-7 -7Z" fill="${Y}" stroke="${INK}" stroke-width="4"/></g>`; } return g; }
function burst(x,y,k){ if(k<=.01||k>=1) return ""; let g=""; for(let i=0;i<10;i++){ const a=i*36*Math.PI/180, r1=60+k*80, r2=r1+40*(1-k); g+=`<line x1="${x+Math.cos(a)*r1}" y1="${y+Math.sin(a)*r1}" x2="${x+Math.cos(a)*r2}" y2="${y+Math.sin(a)*r2}" stroke="${INK}" stroke-width="9" stroke-linecap="round" opacity="${1-k}"/>`; } return g; }
// Speech bubble; tail points down toward (x+tx, y+ty)
function bubble(x,y,txt,k,tx,ty,fs){ if(k<=.01) return ""; fs=fs||58; const w=Math.max(160,txt.length*fs*.66+60), h=fs*1.7;
  tx=tx===undefined?-40:tx; ty=ty===undefined?110:ty;
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M${-w/2+30} ${-h/2} H${w/2-30} Q${w/2} ${-h/2} ${w/2} ${-h/2+30} V${h/2-30} Q${w/2} ${h/2} ${w/2-30} ${h/2} H${tx+30} L${tx} ${ty} L${tx-10} ${h/2} H${-w/2+30} Q${-w/2} ${h/2} ${-w/2} ${h/2-30} V${-h/2+30} Q${-w/2} ${-h/2} ${-w/2+30} ${-h/2}Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><text text-anchor="middle" y="${fs*.36}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${fs}" fill="${INK}">${txt}</text></g>`; }
const vis=(t,a,b,fade)=>pop(prog(t,a,a+.25))*(b===undefined?1:1-ease(prog(t,b,b+(fade||.2))));

// ---------- v4: reference look ----------
// put headDefs() inside <defs> when using stick({...,shade:true})
function headDefs(){ return `<radialGradient id="headShade" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".62" stop-color="#f3f3f3"/><stop offset="1" stop-color="#c9ccd3"/></radialGradient>
<radialGradient id="vign" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
<filter id="bgsoft"><feGaussianBlur stdDeviation="1.6"/><feColorMatrix type="saturate" values=".85"/></filter>`; }
// AI background picture (1080x1920 png next to the scene). dim: 0..1 darkening.
function bgImage(href,dim){ return `<image href="${href}" x="0" y="0" width="1080" height="1920" preserveAspectRatio="xMidYMid slice" filter="url(#bgsoft)"/>`+(dim?`<rect width="1080" height="1920" fill="#000" opacity="${dim}"/>`:""); }
function vignette(){ return `<rect width="1080" height="1920" fill="url(#vign)"/>`; }
function glow(x,y,r,color,k){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${.35*(k===undefined?1:k)}" filter="url(#glowblur)"/>`; }
