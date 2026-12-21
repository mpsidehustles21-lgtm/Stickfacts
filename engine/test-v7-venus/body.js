window.CAP_WORDS=2; window.CAP_CHARS=12; window.CAP_FS=104; window.CAP_Y=1570;
const VC="#f3c37a";
function venus(x,y,r,rot){ let g=`<circle cx="${x}" cy="${y}" r="${r}" fill="${VC}" ${P5} stroke-width="${Math.max(4,r*.06)}"/>`;
  for(let i=0;i<4;i++){ const yy=y-r*.6+i*r*.4, off=((rot*r*.9+i*r*.7)%(r*2.4))-r*1.2; g+=`<path d="M${x+off-r*.35} ${yy} Q${x+off} ${yy-r*.1} ${x+off+r*.35} ${yy}" fill="none" stroke="#d9963f" stroke-width="${r*.08}" stroke-linecap="round"/>`; }
  return `<g><clipPath id="vc${Math.round(r)}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#vc${Math.round(r)})">${g}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" ${P5} stroke-width="${Math.max(4,r*.06)}"/></g>`; }
function sun(x,y,r,t){ let g=""; for(let i=0;i<12;i++){ const a=i*Math.PI/6+t*.4; g+=`<path d="M${x+Math.cos(a)*r*1.15} ${y+Math.sin(a)*r*1.15} L${x+Math.cos(a)*r*1.45} ${y+Math.sin(a)*r*1.45}" stroke="#fcc419" stroke-width="${r*.09}" stroke-linecap="round"/>`; }
  return g+`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd43b" ${P5} stroke-width="${Math.max(4,r*.05)}"/>`; }
function arc(x,y,r,a0,a1,col,w){ const p=(a)=>[x+Math.cos(a)*r,y+Math.sin(a)*r]; const [x0,y0]=p(a0),[x1,y1]=p(a1); const big=Math.abs(a1-a0)>Math.PI?1:0, sw=a1>a0?1:0;
  return `<path d="M${x0} ${y0} A${r} ${r} 0 ${big} ${sw} ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; }
function cake(x,y,s,t){ return g5(x,y,s,0,`<rect x="-120" y="-90" width="240" height="90" rx="14" fill="#ffc9c9" ${P5} stroke-width="6"/><rect x="-100" y="-160" width="200" height="70" rx="12" fill="#fff" ${P5} stroke-width="6"/><path d="M0 -160 L0 -210" ${P5} stroke-width="8"/><path d="M0 -215 Q${-12+Math.sin(t*20)*4} -235 0 -255 Q${12+Math.sin(t*20)*4} -235 0 -215Z" fill="#ff922b" stroke="${INK}" stroke-width="4"/>`); }
window.render=function(t){
  const L=(i)=>S(i)-.1, END=T.dur, d0=WF(0,"year"), sp=WF(1,"243"), lp=WF(2,"225"), bw=WF(3,"backwards"), we=WF(3,"west"), bd=WF(4,"birthday"), en=WF(4,"ended");
  const shots=[
  // 1: frame-1 action: Venus already spinning, sceptic already gasping
  {t:0,kind:"space",cam:[{t:0,x:540,y:900,z:1.25},{t:d0,x:560,y:920,z:1.1}],draw:(t)=>{
    let m=venus(540,880,300,t*.25);
    m+=guy6({x:820,y:1430,s:.95,t,who:"sceptic",flip:true,arms:POSES.up,face:{e:"wide",m:"scream",brow:1},squash:Math.abs(Math.sin(t*14))*.06});
    return {m}; }},
  // 2: "year" -> day vs year race bars
  {t:d0-.15,kind:"indoor",cam:[{t:d0-.15,x:540,y:960,z:1.2},{t:L(1),x:520,y:940,z:1.05}],draw:(t)=>{
    const k=eio6(prog(t,d0-.1,d0+.6));
    let m=ink(300,640,"1 DAY",80,INK)+`<rect x="160" y="700" width="${120+760*k}" height="90" rx="18" fill="${VC}" ${P5} stroke-width="6"/>`;
    m+=ink(300,960,"1 YEAR",80,INK)+`<rect x="160" y="1020" width="${120+700*k}" height="90" rx="18" fill="#74c0fc" ${P5} stroke-width="6"/>`;
    m+=pop5(880,880,vis(t,d0+.4),ink(880,900,"DAY WINS?!",56,RED,{stroke:true}));
    return {m}; }},
  // 3: "spin" -> Venus slowly turning, narrator bored
  {t:L(1),kind:"space",cam:[{t:L(1),x:540,y:900,z:1.3},{t:sp,x:540,y:920,z:1.15}],draw:(t)=>{
    let m=venus(540,820,260,t*.06)+arc(540,820,330,-2.4,-.8,"#fff",10)+`<path d="M${540+Math.cos(-.8)*330} ${820+Math.sin(-.8)*330} l-34 -6 l14 32Z" fill="#fff"/>`;
    m+=guy6({x:300,y:1430,s:.9,t,who:"narrator",arms:POSES.crossed,face:{e:"dot",m:"smile",look:[1,-1]}});
    return {m}; }},
  // 4: "243" -> giant counter + calendar pages flying
  {t:sp-.1,kind:"indoor",tr:"cut",cam:[{t:sp-.1,x:540,y:960,z:1.35},{t:L(2),x:540,y:960,z:1.15}],draw:(t)=>{
    const n=Math.round(243*clamp(prog(t,sp-.1,sp+.9)));
    let m=pop5(540,760,vis(t,sp-.1),counter7(540,780,String(n),200,INK,VC))+ink(540,960,"EARTH DAYS",70,INK);
    for(let i=0;i<6;i++){ const q=((t-sp)*1.4+i/6)%1; if(t>sp) m+=g5(i<3?120+i*40+q*30:960-(i-3)*40-q*30,1250-q*700,.6+q*.3,q*90-30,`<rect x="-50" y="-60" width="100" height="120" rx="8" fill="#fff" ${P5} stroke-width="5"/><path d="M-30 -20 L30 -20 M-30 10 L30 10" ${P5} stroke-width="4"/>`); }
    m+=guy6({x:860,y:1430,s:.8,t,who:"sceptic",flip:true,arms:POSES.facepalm,face:{e:"x",m:"o"}});
    return {m}; }},
  // 5: "lap" -> Venus zooms round the Sun
  {t:L(2),kind:"space",cam:[{t:L(2),x:540,y:900,z:.95},{t:lp,x:540,y:900,z:1.05}],draw:(t)=>{
    const a=-Math.PI/2+(t-L(2))*3.2;
    let m=`<ellipse cx="540" cy="900" rx="400" ry="400" fill="none" stroke="#868e96" stroke-width="5" stroke-dasharray="14 16"/>`+sun(540,900,120,t);
    for(let i=1;i<6;i++) m+=`<circle cx="${540+Math.cos(a-i*.12)*400}" cy="${900+Math.sin(a-i*.12)*400}" r="${40-i*6}" fill="${VC}" opacity="${.5-i*.08}"/>`;
    m+=venus(540+Math.cos(a)*400,900+Math.sin(a)*400,55,t);
    return {m}; }},
  // 6: "225" -> counter stops short + LAP DONE flag
  {t:lp-.1,kind:"indoor",tr:"cut",cam:[{t:lp-.1,x:540,y:960,z:1.3},{t:L(3),x:540,y:940,z:1.15}],draw:(t)=>{
    const n=Math.round(225*clamp(prog(t,lp-.1,lp+.6)));
    let m=counter7(540,640,"SPIN: 243",80,INK,VC)+pop5(540,900,vis(t,lp-.1),counter7(540,920,"LAP: "+n,150,INK,"#74c0fc"));
    m+=pop5(540,1120,vis(t,lp+.7),sign(540,1150,1,"YEAR DONE FIRST",56,Y,-4));
    return {m}; }},
  // 7: "backwards" -> spin arrow flips
  {t:L(3),kind:"space",cam:[{t:L(3),x:540,y:900,z:1.1},{t:we-.2,x:540,y:880,z:1.25}],draw:(t)=>{
    const f=eio6(prog(t,bw,bw+.4)), sgn=1-2*f;
    let m=venus(540,860,240,-t*.3*f+t*.3*(1-f));
    m+=g5(540,860,1,0,`<g transform="scale(${sgn} 1)">${arc(0,0,320,-2.6,-.6,f>.5?RED:"#fff",12)}<path d="M${Math.cos(-.6)*320} ${Math.sin(-.6)*320} l-36 -4 l12 34Z" fill="${f>.5?RED:"#fff"}"/></g>`);
    m+=pop5(540,450,vis(t,bw),ink(540,460,"BACKWARDS",110,RED,{stroke:true}));
    return {m}; }},
  // 8: "west" -> on the surface, sun rising on the W side, sceptic confused
  {t:we-.2,kind:"indoor",cam:[{t:we-.2,x:540,y:960,z:1.2},{t:L(4),x:560,y:980,z:1.05}],draw:(t)=>{
    const r=eio6(prog(t,we-.2,we+1));
    let m=sun(230,1300-420*r,80,t)+`<rect x="-200" y="1300" width="1480" height="400" fill="#e9b872"/><path d="M-200 1300 L1280 1300" ${P5}/>`+sign(230,560,1,"W",70,Y,0)+sign(850,560,1,"E",70,"#fff",0);
    m+=guy6({x:700,y:FL7,s:1.15,t,who:"sceptic",arms:POSES.think,face:{e:"wide",m:"o",look:[-1,-1],brow:1}});
    m+=pop5(760,740,vis(t,we+.4),ink(760,750,"???",90,RED));
    return {m}; }},
  // 9: "birthday" -> party, cake
  {t:L(4),kind:"indoor",cam:[{t:L(4),x:540,y:980,z:1.25},{t:en-.2,x:540,y:960,z:1.1}],draw:(t)=>{
    let m=cake(540,1300,1.2,t)+guy6({x:260,y:FL7,s:1.05,t,who:"narrator",arms:POSES.up,face:{e:"happy",m:"grin"}})+guy6({x:830,y:FL7,s:1.05,t,who:"sceptic",flip:true,arms:POSES.shrug,face:{e:"dot",m:"o"}});
    m+=pop5(540,620,vis(t,bd),ink(540,640,"HAPPY BIRTHDAY",90,PUR,{stroke:true}));
    return {m}; }},
  // 10: "ended" -> Venus spin progress bar stuck at 93%
  {t:en-.2,kind:"space",tr:"cut",cam:[{t:en-.2,x:540,y:900,z:1.35},{t:L(5),x:540,y:900,z:1.2}],draw:(t)=>{
    const p=Math.round(lerp(88,93,clamp(prog(t,en-.2,en+.8))));
    let m=venus(540,780,200,t*.05)+`<rect x="190" y="1050" width="700" height="70" rx="35" fill="#343a40" stroke="#fff" stroke-width="6"/><rect x="200" y="1060" width="${680*p/100}" height="50" rx="25" fill="${VC}"/>`;
    m+=ink(540,1200,"DAY 1: "+p+"%",70,"#fff");
    return {m}; }},
  // 11: follow ask, loops back to the spinning Venus
  {t:L(5),kind:"space",cam:[{t:L(5),x:540,y:900,z:1.05},{t:END,x:540,y:900,z:1.25}],draw:(t)=>{
    const fo=WF(5,"follow");
    let m=venus(540,640,190,t*.25)+guy6({x:360,y:FL7,s:1.25,t,who:"narrator",arms:poseAt6(t,[[0,"wave"],[fo+.3,"pointUp"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(760,1000,vis(t,fo),sign(760,1000,1,"FOLLOW +",72,Y,-5));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("A DAY ON VENUS","IS LONGER THAN ITS YEAR",RED),d0+.1);
};
