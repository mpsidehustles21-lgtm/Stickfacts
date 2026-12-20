function stadium(x,y,s,o){ o=o||{}; return g5(x,y,s,0,`<ellipse rx="460" ry="300" fill="${o.dark?"none":"#ced4da"}" ${P5} stroke-width="10"/><ellipse rx="380" ry="230" fill="${o.dark?"none":"#adb5bd"}" ${P5} stroke-width="6"/><rect x="-300" y="-170" width="600" height="340" rx="20" fill="${o.dark?"none":"#69db7c"}" ${P5} stroke-width="6"/><path d="M0 -170 L0 170" stroke="${o.dark?"#495057":"#fff"}" stroke-width="6"/><circle r="70" fill="none" stroke="${o.dark?"#495057":"#fff"}" stroke-width="6"/>`); }
function marble(x,y,r){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}" stroke="${INK}" stroke-width="${Math.max(3,r*.25)}"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.25}" fill="#fff" opacity=".8"/>`; }
function electrons(t,x,y,rx,ry,n){ let g=""; for(let i=0;i<n;i++){ const a=t*(1.5+i*.3)+i*2.1; g+=`<circle cx="${x+Math.cos(a)*rx}" cy="${y+Math.sin(a)*ry}" r="12" fill="#4dabf7" stroke="${INK}" stroke-width="4"/>`; } return g; }
function cube(x,y,s){ return g5(x,y,s,0,`<path d="M-60 -40 L0 -70 L60 -40 L0 -10Z" fill="#fff" ${P5} stroke-width="6"/><path d="M-60 -40 L0 -10 L0 60 L-60 30Z" fill="#f1f3f5" ${P5} stroke-width="6"/><path d="M60 -40 L0 -10 L0 60 L60 30Z" fill="#dee2e6" ${P5} stroke-width="6"/>`); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"day",cam:[{t:0,x:540,y:960,z:2.6},{t:WF(0,"stadium")-.6,x:540,y:960,z:2.4},{t:S(1)-.2,x:540,y:1000,z:1}],draw:(t)=>{
    const st=WF(0,"stadium");
    let m=stadium(540,1000,1)+marble(540,1000,8);
    m+=guy6({x:610,y:1000,s:.28,t,who:"narrator",arms:poseAt6(t,[[0,"point"]]),face:{e:"happy",m:"grin",look:[-1,1]}});
    m+=pop5(540,940,vis(t,WF(0,"marble"),st),ink(540,950,"MARBLE",22,INK,{stroke:true}))+tag6(540,640,540,700,"WHOLE ATOM",Y,vis(t,st),56);
    return {m}; }},
  {t:s1,kind:"indoor",cam:[{t:s1,x:540,y:920,z:1.06},{t:s2,x:540,y:900,z:1.14}],draw:(t)=>{
    const ms=WF(1,"mass"), k=eio6(prog(t,ms-.2,ms+.6));
    let m=`<path d="M540 1300 L540 700" ${P5}/><path d="M430 1300 L650 1300" ${P5}/>`+g5(540,700,1,-18*k,`<path d="M-320 0 L320 0" ${P5}/><path d="M-320 0 L-380 140 L-260 140Z M320 0 L260 140 L380 140Z" fill="none" ${P5} stroke-width="5"/>`+marble(-320,110,30)+ink(320,110,"(empty)",40,INK));
    m+=pop5(540,480,vis(t,ms),counter7(540,480,"99.9% OF THE MASS",62,RED,Y));
    return {m}; }},
  {t:s2,kind:"space",cam:[{t:s2,x:540,y:960,z:1},{t:s3,x:540,y:960,z:1.08}],draw:(t)=>{
    const em=WF(2,"empty"), el=WF(2,"electrons");
    let m=stadium(540,1000,1,{dark:true}).replace(/stroke="#111"/g,'stroke="#868e96"')+marble(540,1000,8);
    m+=pop5(540,640,vis(t,em),ink(540,650,"EMPTY SPACE",90,"#fff"));
    if(t>el-.3) m+=electrons(t,540,1000,460,300,5);
    m+=tag6(860,1400,900,1180,"ELECTRONS","#a5d8ff",vis(t,el),46);
    return {m}; }},
  {t:s3,kind:"indoor",cam:[{t:s3,x:540,y:940,z:1.04},{t:s4,x:540,y:960,z:1.18}],draw:(t)=>{
    const sq=WF(3,"squeeze"), cu=WF(3,"sugar"), k=prog(t,sq,cu+.2); let m="";
    for(let i=0;i<18;i++){ const sx=100+(i%6)*175, sy=700+Math.floor(i/6)*230, q=clamp(k*1.4-i*.03), x=lerp(sx,540,eio6(q)), y=lerp(sy,1300,eio6(q)), s=lerp(.55,.05,eio6(q));
      if(q<.98) m+=guy6({x,y,s,t,who:i%2?"sceptic":"narrator",seed:i,arms:POSES.flail,face:{e:"wide",m:"o"},legs:"stand"}); }
    m+=cube(540,1320,1.2)+pop5(540,520,vis(t,cu),counter7(540,520,"ALL OF US = 1 SUGAR CUBE",50,INK,Y));
    return {m}; }},
  {t:s4,kind:"indoor",cam:[{t:s4,x:540,y:960,z:1.1},{t:END,x:540,y:940,z:1.18}],draw:(t)=>{
    const he=WF(4,"heavy"), fo=WF(4,"follow");
    let m=guy6({x:420,y:FL7,s:1.35,t,who:"sceptic",arms:POSES.hold2,face:{e:"x",m:"scream",brow:1},squash:.2+Math.abs(Math.sin(t*20))*.1,lean:Math.sin(t*30)*3})+cube(420,FL7-215,1.1);
    m+=pop5(420,800,vis(t,he),ink(420,800,"SO HEAVY",80,RED,{stroke:true}));
    m+=guy6({x:840,y:FL7,s:1.35,t,who:"narrator",flip:true,arms:poseAt6(t,[[0,"shrug"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}})+pop5(760,560,vis(t,fo),sign(760,560,1,"FOLLOW +",60,Y,-5));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("NUCLEUS = A MARBLE?","ATOM = A STADIUM",PUR),S(1)-.15);
};
