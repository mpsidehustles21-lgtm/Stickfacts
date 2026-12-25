// ---------- lib7: shot-list driver + shared props for the 2026-12-21..24 batch ----------
// Load after lib.js, lib5.js, lib6.js. Keeps the v6 living-doodle look (paper, doodle stick figures,
// parallax, washes) and adds: whip transitions with motion blur between shots, a big hook title on
// frame 1, simple backgrounds by kind, and reusable doodle props.
const WF=(i,s,n)=>{ n=n||0; for(const w of T.segs[i].words){ if(w[0].toLowerCase().replace(/[^a-z0-9-]/g,"").indexOf(s)===0){ if(n--===0) return w[1]; } } console.log("WF miss",i,s); return T.segs[i].start; };
const toS=(cam,d,x,y)=>{ const z=1+(cam.z-1)*d; return [540+(x-(540+(cam.x-540)*d))*z, 960+(y-(960+(cam.y-960)*d))*z]; };
const FL7=1380;
function defs7(){ return `<filter id="whip" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="46 0"/></filter>`; }

// ---- backgrounds ----
function sky7(top,bot){ return `<defs><linearGradient id="sk7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect x="-400" y="-400" width="1880" height="2720" fill="url(#sk7)"/>`; }
function world7(t,cam,kind,dof){ let g="";
  if(kind==="day"){ g+=sky7("#d0ebff","#f1f8ff"); g+=layer6(cam,.05,`<circle cx="860" cy="330" r="150" fill="url(#glow6)"/><circle cx="860" cy="330" r="70" fill="#ffe066" ${P5}/>`+cloud6(240+Math.sin(t*.2)*20,360,1)+cloud6(700,560,.7));
    g+=layer6(cam,.25,hills6(1060,150,"#c3e6cb",11,false),dof?12:0); g+=layer6(cam,.5,hills6(1200,90,"#b2f2bb",23,true)+[-100,140,960,1160].map((x,i)=>tree6(x,1220,.8+H6(i)*.4,"#8ce99a")).join(""),dof?7:0); }
  else if(kind==="dusk"){ g+=sky7("#c5d0f0","#f6e7f0"); g+=layer6(cam,.05,stars6(t,18,5)+moon6(860,330,60));
    g+=layer6(cam,.25,hills6(1020,150,"#c5d0e6",11,false),dof?12:0); g+=layer6(cam,.5,hills6(1180,90,"#b2dfc0",23,true)+[-120,120,980,1160].map((x,i)=>pine6(x,1200,.9+H6(i)*.5,"#8fcfa5")).join(""),dof?7:0); }
  else if(kind==="space"){ g+=sky7("#1b1f3b","#2b2f5b"); g+=layer6(cam,.05,stars6(t,40,9).replace(/stroke="#[0-9a-f]+"/g,'stroke="#fff"')); }
  else if(kind==="sea"){ g+=sky7("#d0ebff","#e7f5ff"); g+=layer6(cam,.05,cloud6(250,380,.9)+cloud6(820,300,.6));
    g+=layer6(cam,.4,`<path d="M-600 1150 ${[...Array(24)].map((_,i)=>`Q${-560+i*100} ${1130+Math.sin(t*2+i)*8} ${-500+i*100} 1150`).join(" ")} L1800 2600 L-600 2600Z" fill="#74c0fc" ${P5}/>`,dof?7:0); }
  else if(kind==="indoor"){ g+=`<rect x="-400" y="-400" width="1880" height="2720" fill="#fff4e6"/>`+layer6(cam,.6,`<rect x="-400" y="${FL7}" width="1880" height="900" fill="#e9d8a6" ${P5}/><path d="M-400 ${FL7+60} L1480 ${FL7+60} M-400 ${FL7+160} L1480 ${FL7+160}" stroke="${INK}" stroke-width="4" opacity=".3"/>`); }
  else if(kind==="desert"||kind==="savanna"){ g+=sky7("#ffe8cc","#fff4e6"); g+=layer6(cam,.05,`<circle cx="900" cy="640" r="160" fill="url(#glow6)"/><circle cx="900" cy="640" r="70" fill="#ffd43b" ${P5}/>`);
    g+=(kind==="desert"?layer6(cam,.3,pyr7(250,1150,1.1)+pyr7(620,1180,.7),dof?7:0):"")+layer6(cam,.5,hills6(1250,60,"#ffd8a8",5,true),dof?4:0); }
  else g+=`<rect x="-400" y="-400" width="1880" height="2720" fill="${PAPER}"/>`;
  return g; }
function ground7(t,col){ return hills6(FL7-10,26,col||"#b2f2bb",7,true)+grass6(140,FL7+10,1.1,t)+grass6(900,FL7+10,.9,t); }

// ---- shot driver: whip pan with motion blur around every cut ----
// shots: [{t, kind, cam:[{t,x,y,z}...] (absolute times), draw(t,lt,cam)->{m,fg,scr}, grade:[col,a], dof}]
function run7(t,shots,hookSvg,hookEnd){
  let i=0; shots.forEach((s,j)=>{ if(t>=s.t) i=j; }); const s=shots[i], next=shots[i+1];
  const cam=cam6(t,s.cam); const lt=t-s.t;
  const pk=1+.035*(1-ease(prog(t,s.t,s.t+.22))); cam.z*=pk;
  const wIn=(s.tr==="cut"||i===0)?0:1-clamp(lt/.16), wOut=next&&next.tr!=="cut"?clamp((t-(next.t-.12))/.12):0, wk=Math.max(wIn,wOut);
  const dx=wOut>0?-wOut*260:wIn*260;
  const d=s.draw(t,lt,cam)||{};
  let g=`<defs>${doodleDefs(t)}${filters6()}${defs7()}</defs>`;
  let w=`<g filter="url(#ink)">`+world7(t,cam,s.kind,s.dof)+layer6(cam,1,d.m||"")+(d.fg?layer6(cam,1.6,d.fg,7):"")+`</g>`;
  if(s.grade) w+=grade6(s.grade[0],s.grade[1]); w+=vignette6(.75)+(d.scr||"");
  g+=wk>.02?`<g transform="translate(${dx} 0)" filter="url(#whip)" opacity="${1-wk*.25}">${w}</g>`:w;
  if(hookSvg) g+=pop5(540,330,1-ease(prog(t,hookEnd-.3,hookEnd)),hookSvg);
  g+=brand5()+caps5(t,1720)+progress5(t);
  return g; }
function hook7(a,b,colB){ const fa=Math.min(96,960*96/tw(a,96)), fb=Math.min(112,980*112/tw(b,112)); return ink(540,300,a,fa,INK,{stroke:true})+ink(540,300+fa*.3+fb*.95,b,fb,colB||RED,{stroke:true,ul:INK}); }

// ---- props ----
function pyr7(x,y,s){ return g5(x,y,s,0,`<path d="M-220 0 L0 -230 L220 0Z" fill="#ffd8a8" ${P5}/><path d="M0 -230 L60 0" stroke="${INK}" stroke-width="5" opacity=".4"/><path d="M-150 -50 L150 -50 M-90 -110 L90 -110 M-40 -170 L40 -170" stroke="${INK}" stroke-width="4" opacity=".3"/>`); }
function counter7(x,y,txt,fs,col,bg){ fs=fs||90; const w=tw(txt,fs)+60; return `<rect x="${x-w/2}" y="${y-fs*.95}" width="${w}" height="${fs*1.35}" rx="16" fill="${bg||"#fff"}" ${P5}/>`+`<text x="${x}" y="${y+fs*.05}" text-anchor="middle" ${MK} font-size="${fs}" fill="${col||INK}">${txt}</text>`; }
function panel7(x,y,w,h,inner,col){ return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="22" fill="${col||"#fff"}" ${P5} stroke-width="9"/>`+inner; }
function fmt7(n){ return Math.round(n).toLocaleString("en-US"); }
// race car (plain doodle, no livery, no logos)
function car7(x,y,s,t,col){ const sp=t*30; return g5(x,y,s,0,`<path d="M-200 -20 L-170 -60 L-60 -70 L-20 -110 L60 -110 L90 -70 L190 -60 L210 -20 Z" fill="${col||RED}" ${P5}/><path d="M-30 -104 L50 -104 L70 -72 L-50 -72Z" fill="#a5d8ff" ${P5} stroke-width="5"/><path d="M-230 -70 L-190 -70 L-190 -30" fill="none" ${P5}/>`+[-130,130].map(wx=>`<g transform="translate(${wx} -10) rotate(${sp*57})"><circle r="44" fill="#343a40" ${P5}/><path d="M-30 0 L30 0 M0 -30 L0 30" stroke="#868e96" stroke-width="6"/></g>`).join("")); }
// wind turbine; blk = one blade black; rpm = turns/s; smear 0..1 adds blur arcs
function turbine7(x,y,s,t,o){ o=o||{}; const a=t*(o.rpm||.5)*360+(o.a0||0); let b="";
  for(let i=0;i<3;i++){ const col=o.blk&&i===0?INK:"#fff"; b+=`<g transform="rotate(${a+i*120})"><path d="M-10 -10 Q-26 -200 0 -330 Q20 -200 12 -10Z" fill="${col}" ${P5} stroke-width="6"/></g>`; }
  const sm=o.smear?`<circle r="230" fill="none" stroke="#fff" stroke-width="160" opacity="${o.smear*.55}"/>`:"";
  return g5(x,y,s,0,`<path d="M-26 700 L-12 0 L12 0 L26 700Z" fill="#f1f3f5" ${P5}/>`+sm+b+`<circle r="26" fill="#dee2e6" ${P5} stroke-width="6"/>`); }
// doodle bird (flap)
function bird7(x,y,s,t,col,flip){ const f=Math.sin(t*14)*30; return g5(x,y,s*(flip?-1:1),0,`<path d="M-40 0 Q0 -24 44 -4 Q20 22 -30 14Z" fill="${col||"#ffd8a8"}" ${P5} stroke-width="6"/><path d="M44 -4 l22 6 l-22 6" fill="#f08c00" ${P5} stroke-width="4"/><circle cx="28" cy="-6" r="4.5" fill="${INK}"/><path d="M-6 -6 Q-20 ${-50-f} 10 ${-60-f*.6}" fill="none" ${P5} stroke-width="6"/>`); }
// money bag with amount
function mbag7(x,y,s,txt){ return g5(x,y,s,0,`<path d="M-70 -50 Q-110 60 -50 80 L50 80 Q110 60 70 -50 Z" fill="#b2f2bb" ${P5}/><path d="M-34 -52 L-52 -90 L52 -90 L34 -52Z" fill="#b2f2bb" ${P5}/><text y="38" text-anchor="middle" ${MK} font-size="${txt&&txt.length>3?44:60}" fill="${INK}">${txt||"$"}</text>`); }
// clock with hands
function clock7(x,y,s,h){ const a=h*30; return g5(x,y,s,0,`<circle r="80" fill="#fff" ${P5}/>`+[...Array(12)].map((_,i)=>`<path d="M0 -66 L0 -56" transform="rotate(${i*30})" stroke="${INK}" stroke-width="5"/>`).join("")+`<path d="M0 0 L0 -40" transform="rotate(${a})" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L0 -60" transform="rotate(${a*12})" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="${INK}"/>`); }
// phone with a button
function phone7(x,y,s,btn,press){ return g5(x,y,s,0,`<rect x="-90" y="-170" width="180" height="340" rx="26" fill="#343a40" ${P5}/><rect x="-74" y="-140" width="148" height="270" rx="10" fill="#fff"/><rect x="-50" y="-110" width="100" height="90" rx="8" fill="#ffd8a8" ${P5} stroke-width="4"/><rect x="-60" y="${40+(press||0)*6}" width="120" height="54" rx="12" fill="${RED}" ${P5} stroke-width="5"/><text y="${76+(press||0)*6}" text-anchor="middle" ${MK} font-size="26" fill="#fff">${btn||"BUY"}</text>`); }
// cat (sitting); o.mouth open 0..1
function cat7(x,y,s,t,o){ o=o||{}; const tl=Math.sin(t*3)*18; return g5(x,y,s*(o.flip?-1:1),0,`<path d="M60 -10 Q${130+tl} -40 ${110+tl} -130" fill="none" ${P5} stroke-width="12"/><path d="M-70 0 Q-80 -120 -20 -150 Q50 -160 70 -90 Q80 -30 70 0Z" fill="${o.col||"#ffc078"}" ${P5}/><g transform="translate(-10 -190)"><path d="M-62 -30 L-56 -100 L-14 -58 M62 -30 L56 -100 L14 -58" fill="${o.col||"#ffc078"}" ${P5}/><ellipse rx="70" ry="58" fill="${o.col||"#ffc078"}" ${P5}/><circle cx="-26" cy="-8" r="8" fill="${INK}"/><circle cx="26" cy="-8" r="8" fill="${INK}"/><path d="M-6 10 L6 10 L0 18Z" fill="#f783ac"/>`+((o.mouth||0)>.1?`<ellipse cx="0" cy="30" rx="12" ry="${6+o.mouth*12}" fill="${INK}"/>`:`<path d="M-14 24 Q-7 32 0 24 Q7 32 14 24" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`)+`<path d="M-40 18 L-90 10 M-40 26 L-88 32 M40 18 L90 10 M40 26 L88 32" stroke="${INK}" stroke-width="4"/></g>`); }
// simple ship
function ship7(x,y,s){ return g5(x,y,s,0,`<path d="M-200 -40 L200 -40 L160 30 L-170 30Z" fill="#e03131" ${P5}/><rect x="-110" y="-110" width="170" height="70" fill="#fff" ${P5}/><rect x="0" y="-160" width="40" height="50" fill="#343a40" ${P5}/><circle cx="-80" cy="-74" r="10" fill="#a5d8ff" stroke="${INK}" stroke-width="4"/><circle cx="-40" cy="-74" r="10" fill="#a5d8ff" stroke="${INK}" stroke-width="4"/>`); }
// space helmet bubble over a guy6 head (head is ~ y-250*s from feet)
function helmet7(x,y,s){ return `<circle cx="${x}" cy="${y-286*s}" r="${64*s}" fill="#e7f5ff" fill-opacity=".18" stroke="#dee2e6" stroke-width="9"/><path d="M${x-40*s} ${y-310*s} Q${x-26*s} ${y-334*s} ${x-4*s} ${y-340*s}" stroke="#a5d8ff" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
// spine column of n bones
function spine7(x,y,n,h,col){ let g=""; const step=h/n; for(let i=0;i<n;i++) g+=`<rect x="${x-34}" y="${y-(i+1)*step+4}" width="68" height="${step-8}" rx="10" fill="${col||"#fff"}" ${P5} stroke-width="5"/>`; return g; }
