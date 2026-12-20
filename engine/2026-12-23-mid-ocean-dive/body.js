function sub(x,y,s,t,light){ return (light?`<path d="M${x+100*s} ${y} L${x+620*s} ${y-180*s} L${x+620*s} ${y+180*s}Z" fill="#ffe066" opacity="${.5*light}"/>`:"")+g5(x,y,s,0,`<ellipse rx="150" ry="80" fill="#ffd43b" ${P5}/><rect x="-40" y="-120" width="80" height="50" rx="10" fill="#ffd43b" ${P5}/><circle cx="40" cy="0" r="40" fill="#a5d8ff" ${P5} stroke-width="6"/><circle cx="34" cy="-6" r="6" fill="${INK}"/><circle cx="52" cy="-6" r="6" fill="${INK}"/><path d="M30 14 Q42 22 54 14" stroke="${INK}" stroke-width="4" fill="none"/><path d="M-150 0 L-190 -40 L-190 40Z" fill="#ffa94d" ${P5}/><circle cx="-60" cy="0" r="16" fill="#fff" stroke="${INK}" stroke-width="5"/>`)+`<g transform="translate(${x-205*s} ${y}) rotate(${t*900})"><path d="M0 -30 L0 30 M-30 0 L30 0" ${P5} stroke-width="6"/></g>`; }
function bgCol(d){ const k=clamp(d/1000); const a=[116,192,252], b=[8,12,30]; return `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],Math.pow(k,.7)))).join(",")})`; }
function whale(x,y,s){ return g5(x,y,s,0,`<path d="M-200 0 Q-160 -90 40 -80 Q160 -70 200 0 Q160 60 0 60 Q-120 60 -200 0Z" fill="#495057" ${P5}/><path d="M200 0 L260 -50 L250 10 L270 60Z" fill="#495057" ${P5}/><circle cx="-130" cy="-14" r="8" fill="#fff"/>`); }
function wreck(x,y,s){ return g5(x,y,s,-6,`<path d="M-320 0 L300 0 L260 80 L-280 80Z" fill="#5c3d2e" ${P5}/><rect x="-200" y="-60" width="320" height="60" fill="#868e96" ${P5}/>`+[-140,-40,60].map(cx=>`<rect x="${cx-20}" y="-150" width="40" height="90" fill="#adb5bd" ${P5} stroke-width="6"/>`).join("")); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const k1=WF(1,"1000"), k2=WF(2,"3800");
  const depth=t=>t<s1?0:t<k1?lerp(0,1000,eio6(prog(t,s1,k1))):lerp(1000,3800,eio6(prog(t,k1+.3,k2)));
  const shots=[
  {t:0,kind:"sea",cam:[{t:0,x:540,y:1000,z:1.04},{t:s1,x:540,y:1060,z:1.14}],draw:(t)=>{
    const dv=WF(0,"dive"), dk=eio6(prog(t,dv,dv+.8));
    let m=`<rect x="-400" y="1150" width="1880" height="1300" fill="#4dabf7"/>`+sub(560,1110+dk*400,1,t,0);
    m+=g5(250,1130,.8,0,`<path d="M-200 -20 L200 -20 L160 40 L-170 40Z" fill="#fff" ${P5}/>`)+guy6({x:250,y:1100,s:.9,t,who:"sceptic",arms:poseAt6(t,[[0,"wave"]]),face:{e:"dot",m:"smile",look:[1,1]}});
    m+=pop5(800,900,vis(t,WF(0,"11")),counter7(800,900,"~11 km",90,BLU,"#fff"));
    return {m}; }},
  {t:s1,kind:"none",cam:[{t:s1,x:540,y:960,z:1},{t:s3,x:540,y:960,z:1.06}],draw:(t,lt)=>{
    const d=depth(t), dark=clamp((d-600)/400);
    let m=`<rect x="-400" y="-400" width="1880" height="2720" fill="${bgCol(d)}"/>`;
    for(let i=0;i<14;i++){ const y=((i*173-d*1.4)%2200+2200)%2200-200; m+=`<circle cx="${(i*263)%1080}" cy="${y}" r="${6+i%3*3}" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>`; }
    m+=whale(820,1500-(d-700)*1.2,.9)+wreck(560,1500-(d-3800)*1.0+(d>3700?0:0),1);
    m+=sub(360,860,1,t,dark);
    m+=counter7(540,520,fmt7(d)+" m",100,d>600?"#fff":INK,d>600?"#1b1f3b":"#fff");
    if(d>900) m+=pop5(540,680,vis(t,k1),ink(540,680,"NO SUNLIGHT",60,"#ffe066"));
    if(d>3500) m+=tag6(820,1180,640,1420,"TITANIC",Y,vis(t,k2),50);
    return {m}; }},
  {t:s3,kind:"none",cam:[{t:s3,x:540,y:960,z:1.04},{t:s4,x:540,y:960,z:1.12}],draw:(t)=>{
    const b=WF(3,"10935"), ev=WF(3,"everest"), sp=WF(3,"2");
    const d=lerp(3800,10935,eio6(prog(t,s3+.1,b)));
    let m=`<rect x="-400" y="-400" width="1880" height="2720" fill="#080c1e"/>`;
    if(t<ev){ m+=`<path d="M-400 1500 Q200 1440 540 1520 Q900 1600 1480 1480 L1480 2400 L-400 2400Z" fill="#343a40" ${P5}/>`+sub(540,lerp(600,1300,clamp((d-3800)/7135)),1,t,1)+counter7(540,520,fmt7(d)+" m",100,"#fff","#1b1f3b"); }
    else { const k=eio6(prog(t,ev,ev+1));
      m+=`<path d="M200 420 L200 1500 L880 1500 L880 420" fill="#1864ab" ${P5}/><path d="M200 420 L880 420" stroke="#74c0fc" stroke-width="10"/>`+ink(540,390,"SEA LEVEL",44,"#fff");
      m+=g5(540,420-500*(1-k),1,180,`<path d="M-300 0 L0 -${860} L300 0Z" fill="#adb5bd" ${P5}/><path d="M-90 -600 L0 -${860} L90 -600 L40 -640 L0 -600 L-40 -640Z" fill="#fff" ${P5} stroke-width="6"/>`);
      m+=tag6(880,1000,620,800,"EVEREST",Y,vis(t,ev),46)+pop5(540,1400,vis(t,sp),ink(540,1420,"+2 km SPARE",64,"#fff"));
      m+=`<path d="M210 1500 L870 1500" stroke="#ffe066" stroke-width="8"/>`; }
    return {m}; }},
  {t:s4,kind:"none",cam:[{t:s4,x:540,y:960,z:1.06},{t:END,x:540,y:940,z:1.16}],draw:(t)=>{
    const fo=WF(4,"follow");
    let m=`<rect x="-400" y="-400" width="1880" height="2720" fill="#080c1e"/><path d="M-400 1400 Q200 1340 540 1420 Q900 1500 1480 1380 L1480 2400 L-400 2400Z" fill="#343a40" ${P5}/>`;
    m+=g5(800,1420,1,0,`<path d="M0 0 L0 -300" ${P5}/><path d="M0 -300 L190 -260 L0 -220Z" fill="${RED}" ${P5} stroke-width="6"/>`)+ink(870,1060,"10,935 m",50,"#fff");
    m+=sub(400,1000,1.1,t,1)+pop5(540,640,vis(t,fo),sign(540,640,1,"FOLLOW +",66,Y,-5))+pop5(540,560,vis(t,S(4)+.1,fo),ink(540,560,"HOW DEEP WOULD YOU GO?",58,"#fff"));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THE OCEAN'S BOTTOM IS","11 KM DOWN",BLU),S(1)-.15);
};
