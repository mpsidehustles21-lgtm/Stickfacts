// Wow: the first mobile phone call (3 April 1973) went to a rival. Hype style + voice D. No brand names on screen.
function brick(x,y,s,r){ return g5(x,y,s,r||0,`<rect x="-40" y="-130" width="80" height="260" rx="14" fill="#dee2e6" ${P5}/><path d="M-10 -130 L-10 -210" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><rect x="-26" y="-100" width="52" height="30" rx="4" fill="#495057" ${P5} stroke-width="4"/>`+
  [0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${-26+j*19}" y="${-50+i*26}" width="14" height="16" rx="3" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join("")).join("")); }
function deskphone(x,y,s,t,ring){ const r=ring?Math.sin(t*50)*6:0; let g=`<rect x="-90" y="-40" width="180" height="80" rx="16" fill="${RED}" ${P5}/><path d="M-100 -50 Q0 -110 100 -50 L80 -30 Q0 -70 -80 -30Z" fill="${RED}" ${P5}/>`;
  if(ring) g+=`<path d="M-130 -90 l-30 -20 M130 -90 l30 -20 M-140 -40 l-36 0 M140 -40 l36 0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  return g5(x,y,s,r,g); }
function city(t){ let g=""; const H=[420,560,380,640,470,520,360,600]; for(let i=0;i<8;i++){ const x=-80+i*160, h=H[i]; g+=`<rect x="${x}" y="${1200-h}" width="140" height="${h}" fill="${["#ced4da","#dee2e6","#adb5bd"][i%3]}" ${P5}/>`;
  for(let r=0;r<Math.floor(h/90);r++) for(let c=0;c<3;c++) g+=`<rect x="${x+18+c*40}" y="${1200-h+30+r*90}" width="24" height="34" fill="#fff3bf" stroke="${INK}" stroke-width="3"/>`; } return g; }
window.render=function(t){
  const s=[0,1,2,3,4].map(i=>S(i)-.1), END=T.dur;
  const shots=[
  {t:0,kind:"day",cam:[{t:0,x:540,y:1220,z:1.32},{t:s[1],x:540,y:1210,z:1.20}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(0,"mobile"),WF(0,"brag")]);
    const br=WF(0,"brag");
    let m=guy6({x:330,y:FL7,s:1.2,t,who:"narrator",arms:POSES.hips,face:{e:"happy",m:"smirk",brow:-.5},lean:-6})+brick(285,FL7-330,.8,-15);
    m+=guy6({x:840,y:FL7,s:1.0,t,who:"sceptic",flip:true,arms:t>br?POSES.facepalm:POSES.idle,face:t>br?{e:"wide",m:"scream",brow:1}:{e:"dot",m:"flat"}})+`<rect x="640" y="${FL7-150}" width="260" height="24" fill="#a9744f" ${P5}/><path d="M670 ${FL7-126} L670 ${FL7} M870 ${FL7-126} L870 ${FL7}" ${P5} stroke-width="9"/>`+deskphone(700,FL7-190,.7,t,true);
    return {m,scr:txt(t,br,1520,"A BRAG!",130,RED)}; }},
  {t:s[1],kind:"none",cam:[{t:s[1],x:540,y:1220,z:1.22},{t:s[2],x:600,y:1230,z:1.37}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(1,"1973"),WF(1,"brick")]);
    const yr=WF(1,"1973"), bk=WF(1,"brick"), wx=lerp(220,640,prog(t,s[1],s[2]));
    let m=`<rect x="-400" y="-400" width="1880" height="2720" fill="#e7f5ff"/>`+layer6(cam,.6,city(t))+`<rect x="-400" y="1200" width="1880" height="900" fill="#ced4da" ${P5}/><path d="M-400 1290 L1480 1290" stroke="#fff" stroke-width="10" stroke-dasharray="60 40"/>`;
    m+=guy6({x:wx,y:FL7,s:1.15,t,lt:t,who:"narrator",legs:"walk",arms:POSES.idle,face:{e:"happy",m:"grin"}})+brick(wx-40,FL7-320,.9,-12);
    return {m,scr:slam(t,yr,"1973",BLU)+flash(t,yr)+(t>bk?pop5(540,630,vis(t,bk),counter7(540,630,"PHONE = A BRICK",80,INK,Y)):"")}; }},
  {t:s[2],kind:"indoor",cam:[{t:s[2],x:540,y:1210,z:1.27},{t:s[3],x:540,y:1220,z:1.42}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(2,"rival")]);
    const rv=WF(2,"rival"), ring=t>s[2]+.3;
    let m=`<rect x="420" y="${FL7-190}" width="560" height="30" fill="#a9744f" ${P5}/><path d="M460 ${FL7-160} L460 ${FL7} M940 ${FL7-160} L940 ${FL7}" ${P5} stroke-width="10"/>`+deskphone(780,FL7-230,1,t,ring);
    m+=guy6({x:560,y:FL7,s:1.1,t,who:"sceptic",arms:t>rv?POSES.up:POSES.think,face:t>rv?{e:"wide",m:"o",brow:1}:{e:"dot",m:"smile"},squash:t>rv?.1:0});
    m+=brick(200,1150,1.1,-10)+`<path d="M260 980 Q420 860 600 980" fill="none" stroke="${Y}" stroke-width="8" stroke-dasharray="20 16" stroke-dashoffset="${-t*80}"/>`;
    return {m,scr:txt(t,s[2]+.2,480,"WHO DID HE CALL?",86,INK)+txt(t,rv,720,"HIS RIVAL!",130,RED)+flash(t,rv)}; }},
  {t:s[3],kind:"indoor",cam:[{t:s[3],x:540,y:1210,z:1.27},{t:s[4],x:540,y:1210,z:1.42}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(3,"kilo"),WF(3,"half")]);
    const kg=WF(3,"kilo"), hf=WF(3,"half"), bat=1-prog(t,hf-.3,E(3));
    let m=g5(360,FL7-40,1.2,0,`<rect x="-130" y="-30" width="260" height="70" rx="12" fill="#dee2e6" ${P5}/><rect x="-60" y="-10" width="120" height="34" rx="6" fill="#fff" ${P5} stroke-width="4"/><text y="17" text-anchor="middle" ${MK} font-size="30" fill="${INK}">${t>kg?"1 KG":"0.0"}</text>`)+brick(360,FL7-230,1.1,0);
    m+=g5(780,1080,1.3,0,`<rect x="-70" y="-120" width="140" height="240" rx="14" fill="#fff" ${P5}/><rect x="-25" y="-140" width="50" height="20" rx="5" fill="${INK}"/><rect x="-54" y="${104-208*bat}" width="108" height="${208*bat}" rx="8" fill="${bat>.3?GRN:RED}"/>`);
    return {m,scr:txt(t,kg,530,"ABOUT A KILO",100,INK)+pop5(540,670,vis(t,hf),counter7(540,670,"BATTERY: ~30 MIN",76,"#fff",RED))}; }},
  {t:s[4],kind:"day",cam:[{t:s[4],x:540,y:1220,z:1.22},{t:END,x:540,y:1210,z:1.32}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(4,"first"),WF(4,"follow")]);
    const fo=WF(4,"follow");
    let m=guy6({x:330,y:FL7,s:1.15,t,who:"narrator",arms:poseAt6(t,[[0,"think"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}})+brick(285,FL7-330,.8,-15);
    m+=g5(770,1150,1,0,`<rect x="-60" y="-110" width="120" height="220" rx="20" fill="#343a40" ${P5}/><rect x="-48" y="-92" width="96" height="176" rx="8" fill="#a5d8ff"/>`)+ink(770,1330,"TODAY",50,INK);
    return {m,scr:txt(t,s[4]+.1,490,"WHO WOULD YOU",86,INK)+txt(t,s[4]+.5,600,"CALL FIRST?",100,RED)+pop5(540,730,vis(t,fo),sign(540,730,1,"FOLLOW +",70,Y,-4))}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("FIRST MOBILE CALL","WAS A BRAG",RED),S(1)-.15);
};
