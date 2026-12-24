// HYPE SAMPLE: "Platypuses Are Weird..." 5 escalating facts, number slams, punch zooms.
const TEAL="#3bc9db", BROWN="#a9744f", BROWND="#8a5a3b";
function plat(x,y,s,t,o){ o=o||{}; const sw=Math.sin(t*4)*6, fl=o.flip?-1:1, k=o.glow||0;
  let g="";
  if(k>0) g+=`<ellipse cx="0" cy="-70" rx="330" ry="170" fill="${TEAL}" opacity="${.35*k}" filter="url(#b12)"/>`;
  const body=k>.5?"#63e6be":BROWN, dark=k>.5?"#20c997":BROWND, bill=k>.5?"#99e9f2":"#495057";
  // tail (flat paddle with cross-hatch)
  g+=`<g transform="rotate(${sw*.6} 170 -60)"><path d="M150 -90 Q300 -120 330 -60 Q300 0 150 -30Z" fill="${dark}" ${P5}/><path d="M200 -95 L210 -28 M250 -100 L258 -30 M180 -62 L320 -60" stroke="${INK}" stroke-width="3" opacity=".5"/></g>`;
  // back legs (+ venom spur)
  g+=`<path d="M90 -20 L110 20 L70 24 L150 24" fill="none" ${P5}/>`;
  if(o.spur) g+=`<path d="M108 6 L150 -8 L116 22Z" fill="${RED}" ${P5} stroke-width="4"/>`;
  // body
  g+=`<path d="M-170 -60 Q-160 -170 0 -165 Q160 -160 170 -60 Q170 10 0 10 Q-160 10 -170 -60Z" fill="${body}" ${P5}/>`;
  // front leg
  g+=`<path d="M-90 0 L-100 26 L-140 26 L-60 26" fill="none" ${P5}/>`;
  // head + bill
  g+=`<circle cx="-190" cy="-95" r="62" fill="${body}" ${P5}/>`;
  g+=`<path d="M-230 -110 Q-340 -130 -360 -90 Q-345 -55 -235 -72Z" fill="${bill}" ${P5}/><circle cx="-325" cy="-100" r="5" fill="${INK}"/><circle cx="-310" cy="-102" r="5" fill="${INK}"/>`;
  if(o.billGlow) g+=`<path d="M-230 -110 Q-340 -130 -360 -90 Q-345 -55 -235 -72Z" fill="${Y}" opacity="${o.billGlow*.8}" ${P5}/>`;
  // eye
  if(o.shut) g+=`<path d="M-215 -115 Q-200 -105 -185 -115" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else g+=`<circle cx="-200" cy="-115" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-204" cy="-114" r="7" fill="${INK}"/>`;
  if(o.sweat) for(let i=0;i<5;i++){ const p=((t*1.3+i*.37)%1); g+=`<path d="M${-110+i*60} ${-120+p*120} q-8 14 0 20 q8 -6 0 -20Z" fill="#fff" stroke="${INK}" stroke-width="3" opacity="${1-p}"/>`; }
  return g5(x,y+Math.sin(t*3)*3,s,0,`<g transform="scale(${fl} 1)">${g}</g>`); }
function egg(x,y,s,r){ return g5(x,y,s,r||0,`<ellipse rx="40" ry="52" fill="#fff9db" ${P5}/><path d="M-20 -20 q6 -6 12 0" stroke="${INK}" stroke-width="3" fill="none"/>`); }
function baby(x,y,s,t){ return g5(x,y+Math.abs(Math.sin(t*8))*-6,s,0,`<ellipse rx="60" ry="34" fill="#d8a47f" ${P5}/><path d="M-50 -12 Q-100 -14 -104 4 Q-96 16 -52 10Z" fill="#868e96" ${P5} stroke-width="5"/><circle cx="-38" cy="-12" r="5" fill="${INK}"/><path d="M-104 6 q10 10 16 2" stroke="${RED}" stroke-width="5" fill="none"/>`); }
function bolt(x,y,s,r){ return g5(x,y,s,r||0,`<path d="M0 -40 L-14 0 L6 0 L-6 40 L22 -8 L2 -8 L14 -40Z" fill="${Y}" ${P5} stroke-width="4"/>`); }
function shrimp(x,y,s,t){ return g5(x+Math.sin(t*3)*12,y,s,0,`<path d="M-40 0 Q0 -40 40 0 Q20 20 -10 14Z" fill="#ffa8a8" ${P5} stroke-width="5"/><path d="M40 0 L58 -12 M40 0 L60 6" ${P5} stroke-width="4"/><circle cx="26" cy="-6" r="4" fill="${INK}"/>`); }
function uvlamp(x,y,s,on){ return g5(x,y,s,-20,`<rect x="-40" y="-20" width="160" height="60" rx="10" fill="#343a40" ${P5}/><rect x="-60" y="-30" width="30" height="80" rx="6" fill="${PUR}" ${P5}/>`+(on?`<path d="M-60 -30 L-420 -260 L-420 330 L-60 50Z" fill="${PUR}" opacity=".18"/>`:"")); }
function xray(x,y,s,t,k){ // platypus outline + food tube with no stomach
  let g=`<path d="M-170 -60 Q-160 -170 0 -165 Q160 -160 170 -60 Q170 10 0 10 Q-160 10 -170 -60Z" fill="#1c2540" stroke="#a5d8ff" stroke-width="6"/><circle cx="-190" cy="-95" r="62" fill="#1c2540" stroke="#a5d8ff" stroke-width="6"/><path d="M-230 -110 Q-340 -130 -360 -90 Q-345 -55 -235 -72Z" fill="#1c2540" stroke="#a5d8ff" stroke-width="6"/>`;
  g+=`<path d="M-240 -92 Q-150 -80 -100 -80 Q0 -80 20 -60 Q60 -30 100 -70 Q130 -100 150 -60" fill="none" stroke="#ffd43b" stroke-width="16" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="${900*(1-k)}"/>`;
  const fx=lerp(-240,150,clamp(k)); g+=`<circle cx="${fx}" cy="${-80+Math.sin(k*9)*12}" r="14" fill="#ff922b" ${P5} stroke-width="4"/>`;
  return g5(x,y,s,0,g); }
// big number slam with shake: scale 2.4 -> 1, tilt, then a little bounce
function slam(t,t0,txt,col){ const lt=t-t0; if(lt<0) return ""; const k=clamp(lt/.16), sc=lerp(2.6,1,eio6(k))*(1+.06*Math.sin(clamp(lt-.16,0,.4)*25)*Math.exp(-lt*4)), r=lerp(-18,-6,k);
  return g5(170,470,sc,r,`<circle r="105" fill="${col||RED}" ${P5} stroke-width="8"/><text y="42" text-anchor="middle" ${MK} font-size="130" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">${txt}</text>`); }
function flash(t,t0){ const k=1-clamp((t-t0)/.12); return t>=t0&&k>0?`<rect x="0" y="0" width="1080" height="1920" fill="#fff" opacity="${k*.55}"/>`:""; }
// punch zoom keys for a shot: base cam + a kick on given times
function punch(c,t,ts){ let z=0; for(const a of ts){ const d=t-a; if(d>=0&&d<.35) z+=.09*Math.sin(Math.PI*clamp(d/.35))*(1-d/.35)*2; } c.z*=1+z; c.r=(c.r||0)+z*12*Math.sin(t*40); return c; }
function txt(t,a,y,str,fs,col){ return pop5(540,y,vis(t,a),ink(540,y,str,fs,col,{stroke:true})); }
window.render=function(t){
  const s=[0,1,2,3,4,5,6,7].map(i=>S(i)-.1), END=T.dur;
  const n=[WF(1,"number"),WF(2,"number"),WF(3,"number"),WF(4,"number"),WF(5,"number")];
  const shots=[
  {t:0,kind:"day",cam:[{t:0,x:540,y:1160,z:1.12},{t:s[1],x:540,y:1150,z:1.04}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(0,"weirdest"),WF(0,"five")]);
    const gl=.6+.4*Math.sin(t*5);
    let m=uvlamp(860,880,.9,true)+plat(560,1310,1.05,t,{glow:gl});
    m+=guy6({x:890,y:FL7,s:1.0,t,who:"sceptic",flip:true,arms:POSES.up,face:{e:"wide",m:"scream",brow:1},squash:Math.abs(Math.sin(t*12))*.1});
    return {m,scr:pop5(540,1500,vis(t,WF(0,"five")),counter7(540,1500,"5 WEIRD FACTS",76,"#fff",RED))}; }},
  {t:s[1],kind:"indoor",cam:[{t:s[1],x:540,y:1160,z:1.15},{t:s[2],x:540,y:1180,z:1.3}],draw:(t,lt,cam)=>{ punch(cam,t,[n[0],WF(1,"eggs")]);
    const eg=WF(1,"eggs"), up=eio6(prog(t,eg-.15,eg+.35));
    let m=plat(470,1330-up*70,1.05,t,{})+egg(390,1370,1.1,-8)+egg(520,1380,1.1,10);
    m+=guy6({x:900,y:FL7,s:1.15,t,who:"sceptic",flip:true,arms:POSES.facepalm,face:{e:"wide",m:"o",brow:1}});
    return {m,scr:slam(t,n[0],"#1")+flash(t,n[0])+txt(t,n[0]+.3,660,"A MAMMAL...",96,INK)+txt(t,eg,780,"THAT LAYS EGGS!",96,RED)}; }},
  {t:s[2],kind:"indoor",cam:[{t:s[2],x:540,y:1170,z:1.2},{t:s[3],x:540,y:1180,z:1.32}],draw:(t,lt,cam)=>{ punch(cam,t,[n[1],WF(2,"gross")]);
    const sw=WF(2,"sweats"), gr=WF(2,"gross");
    let m=plat(470,1300,1.05,t,{sweat:t>sw-.2})+(t>sw+.6?baby(330,1360,.9,t)+baby(600,1370,.85,t+1):"");
    m+=guy6({x:910,y:FL7,s:1.1,t,who:"sceptic",flip:true,arms:POSES.hold2,face:{e:"x",m:"wavy",brow:1},lean:t>gr?-14:0,squash:t>gr?.15:0});
    return {m,scr:slam(t,n[1],"#2")+flash(t,n[1])+txt(t,sw,660,"MILK = SWEAT",100,INK)+txt(t,gr,800,"GROSS!",130,GRN)}; }},
  {t:s[3],kind:"space",cam:[{t:s[3],x:560,y:1160,z:1.25},{t:s[4],x:560,y:1150,z:1.35}],draw:(t,lt,cam)=>{ punch(cam,t,[n[2],WF(3,"stomach")]);
    const st=WF(3,"stomach"), fo=WF(3,"food"), k=prog(t,fo,S(3)+(E(3)-S(3))*.95);
    let m=xray(600,1260,1.25,t,k);
    m+=guy6({x:300,y:FL7+40,s:.9,t,who:"narrator",arms:POSES.point,face:{e:"wide",m:"grin"}}).replace(/stroke="#111"/g,'stroke="#fff"');
    return {m,scr:slam(t,n[2],"#3")+flash(t,n[2])+txt(t,st,680,"NO STOMACH?!",110,"#ff6b6b")}; }},
  {t:s[4],kind:"none",cam:[{t:s[4],x:540,y:1120,z:1.25},{t:s[5],x:520,y:1110,z:1.4}],draw:(t,lt,cam)=>{ punch(cam,t,[n[3],WF(4,"electric")]);
    const sh=WF(4,"shut"), el=WF(4,"electric"), gl=clamp((t-el)*3)*(.6+.4*Math.sin(t*18));
    let m=`<rect x="-400" y="-400" width="1880" height="2720" fill="#0b4f6c"/>`;
    for(let i=0;i<14;i++){ const p=(t*.25+i*.13)%1; m+=`<circle cx="${80+i*70}" cy="${1700-p*1400}" r="${8+i%3*4}" fill="none" stroke="#a5d8ff" stroke-width="3" opacity="${.6*(1-p)}"/>`; }
    m+=plat(640,1200,.9,t,{shut:t>sh-.1,billGlow:gl})+shrimp(200,1130,1.1,t);
    if(t>el) for(let i=0;i<3;i++) m+=bolt(270+i*40,1120+Math.sin(t*20+i)*20,.8,i*25);
    return {m,scr:slam(t,n[3],"#4")+flash(t,n[3])+pop5(540,680,vis(t,sh),counter7(540,680,"EYES SHUT",90,INK,Y))+pop5(540,820,vis(t,el),counter7(540,820,"FEELS ELECTRICITY ⚡",64,INK,"#fff"))}; }},
  {t:s[5],kind:"day",cam:[{t:s[5],x:540,y:1160,z:1.2},{t:WF(5,"spike"),x:620,y:1290,z:1.55},{t:s[6],x:620,y:1270,z:1.6}],draw:(t,lt,cam)=>{ punch(cam,t,[n[4],WF(5,"venom"),WF(5,"days")]);
    const vn=WF(5,"venom"), sp=WF(5,"spike"), dy=WF(5,"days"), ow=t>sp+.5;
    let m=plat(470,1320,1.05,t,{spur:true});
    m+=guy6({x:820,y:FL7,s:.95,t,who:"sceptic",flip:true,arms:ow?POSES.up:POSES.point,face:ow?{e:"x",m:"scream",brow:1}:{e:"dot",m:"smile"},lean:ow?Math.sin(t*30)*8:0});
    let scr=slam(t,n[4],"#5")+flash(t,n[4])+pop5(400,660,vis(t,vn),ink(400,660,"VENOM!",140,RED,{stroke:true}))+(ow?pop5(330,820,vis(t,sp+.5),ink(330,820,"OW!!",110,RED,{stroke:true})):"");
    if(t>dy-.1) scr+=calendar(880,480,1.0,"PAIN",["MON","TUE","WED","THU","FRI"][Math.min(4,Math.floor((t-dy)*5))],6);
    return {m,scr}; }},
  {t:s[6],kind:"space",cam:[{t:s[6],x:540,y:1170,z:1.1},{t:s[7],x:540,y:1220,z:1.3}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(6,"glows")]);
    const uv=WF(6,"uv"), gw=WF(6,"glows"), gl=clamp((t-gw+.15)*3);
    let m=`<rect x="-400" y="-400" width="1880" height="2720" fill="#120c2a"/>`+uvlamp(880,900,.9,t>uv-.2)+plat(480,1280,1.15,t,{glow:gl});
    m+=guy6({x:880,y:FL7,s:1.0,t,who:"sceptic",flip:true,arms:POSES.up,face:{e:"wide",m:"o",brow:1}}).replace(/stroke="#111"/g,'stroke="#e5dbff"');
    return {m,scr:txt(t,gw,680,"IT GLOWS!",130,TEAL)+flash(t,gw)}; }},
  {t:s[7],kind:"day",cam:[{t:s[7],x:540,y:1160,z:1.02},{t:END,x:540,y:1150,z:1.12}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(7,"weirdest"),WF(7,"follow")]);
    const se=WF(7,"send"), fo=WF(7,"follow");
    let m=plat(440,1310,1.05,t,{glow:.6+.4*Math.sin(t*5)});
    m+=guy6({x:850,y:FL7,s:1.0,t,who:"narrator",flip:true,arms:poseAt6(t,[[0,"point"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}});
    return {m,scr:txt(t,se,620,"SEND THIS TO",84,INK)+txt(t,WF(7,"weirdest"),730,"YOUR WEIRDEST FRIEND",76,RED)+pop5(540,860,vis(t,fo),sign(540,860,1,"FOLLOW +",70,Y,-4))}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("PLATYPUSES ARE","WEIRD...",RED),S(1)-.15);
};
