function tablet(x,y,s,k){ return g5(x,y,s,-4,`<rect x="-170" y="-130" width="340" height="260" rx="12" fill="#f1e3c6" ${P5}/><path d="M-120 -70 q20 -30 40 0 M-60 -80 l0 50 M-40 -80 l30 50 M30 -60 q20 -40 50 0 q-20 30 -50 0" ${P5} stroke-width="6" fill="none"/>`)+(k>.01?ink(x,y+80*s,"MIU = CAT",54*s,INK,{hl:true}):""); }
function mummy(x,y,s){ let g=`<path d="M-40 0 Q-50 -120 -30 -170 Q0 -230 30 -170 Q50 -120 40 0Z" fill="#f1e3c6" ${P5} stroke-width="6"/><path d="M-30 -200 L-34 -250 L-10 -215 M30 -200 L34 -250 L10 -215" fill="#f1e3c6" ${P5} stroke-width="6"/>`;
  for(let i=0;i<6;i++) g+=`<path d="M-44 ${-20-i*28} Q0 ${-10-i*28} 44 ${-30-i*28}" stroke="${INK}" stroke-width="3" fill="none" opacity=".5"/>`;
  return g5(x,y,s,0,g+`<circle cx="-12" cy="-190" r="5" fill="${INK}"/><circle cx="12" cy="-190" r="5" fill="${INK}"/>`); }
function bastet(x,y,s){ return g5(x,y,s,0,`<rect x="-90" y="-20" width="180" height="40" fill="#e9b949" ${P5}/><path d="M-50 -20 L-40 -300 L40 -300 L50 -20Z" fill="#e9b949" ${P5}/><g transform="translate(0 -380)"><path d="M-62 -30 L-56 -110 L-14 -58 M62 -30 L56 -110 L14 -58" fill="#e9b949" ${P5}/><ellipse rx="72" ry="62" fill="#e9b949" ${P5}/><circle cx="-26" cy="-8" r="9" fill="${INK}"/><circle cx="26" cy="-8" r="9" fill="${INK}"/><path d="M-6 14 L6 14 L0 22Z" fill="${INK}"/></g><circle cx="0" cy="-180" r="34" fill="none" stroke="${INK}" stroke-width="7"/>`); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const mw=(t,a)=>clamp(Math.sin(clamp((t-a)/.5)*Math.PI));
  const shots=[
  {t:0,kind:"desert",cam:[{t:0,x:540,y:960,z:1.05},{t:s1,x:560,y:940,z:1.15}],draw:(t)=>{
    const mi=WF(0,"miu"); let m=hills6(FL7-10,26,"#ffe8cc",7,true)+cat7(620,FL7,1.3,t,{mouth:mw(t,mi)});
    m+=pop5(820,800,vis(t,mi),bub5(820,800,"MIU!",1,80,[-60,90]))+tablet(250,980,1.1,vis(t,mi));
    return {m}; }},
  {t:s1,kind:"desert",cam:[{t:s1,x:540,y:960,z:1.1},{t:s2,x:540,y:940,z:1.2}],draw:(t)=>{
    const no=WF(1,"noise"); let m=hills6(FL7-10,26,"#ffe8cc",7,true)+cat7(760,FL7,1.1,t,{mouth:mw(t,no)+mw(t,S(1)+.1)});
    m+=guy6({x:330,y:FL7,s:1.45,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[no,"shrug"]]),face:t<no?{e:"happy",m:"grin"}:{e:"dot",m:"smile",look:[1,0]},nod:t<WF(1,"yes")+.6?Math.abs(Math.sin(t*14))*6:0});
    m+=pop5(820,820,vis(t,no),bub5(820,820,"miu",1,64,[-40,80]))+pop5(460,600,vis(t,no+.4),ink(460,600,"= THE NOISE",58,RED,{stroke:true}));
    return {m}; }},
  {t:s2,kind:"indoor",grade:["#ffd8a8",.18],cam:[{t:s2,x:540,y:900,z:1.06},{t:s3,x:540,y:880,z:1.14}],draw:(t)=>{
    let m=`<rect x="120" y="420" width="840" height="${FL7-420}" fill="#f1e3c6" ${P5}/>`+[...Array(4)].map((_,i)=>`<path d="M${180+i*200} 480 q20 -30 40 0 M${220+i*200} 520 l0 50" ${P5} stroke-width="5" fill="none" opacity=".5"/>`).join("");
    m+=bastet(700,FL7,1.25)+tag6(700,500,700,560,"BASTET",Y,vis(t,WF(2,"bastet")),52);
    m+=guy6({x:300,y:FL7,s:1.35,t,who:"sceptic",arms:poseAt6(t,[[0,"idle"],[WF(2,"loved"),"present"]]),face:{e:"wide",m:"o",look:[1,-1]}});
    return {m}; }},
  {t:s3,kind:"indoor",grade:["#868e96",.25],cam:[{t:s3,x:540,y:960,z:1.06},{t:s4,x:540,y:960,z:1.14}],draw:(t)=>{
    const mu=WF(3,"mummified"); let m="";
    for(let i=0;i<6;i++){ const x=130+i*164; m+=pop5(x,FL7,vis(t,mu-.3+i*.08),mummy(x,FL7,1.3+(i%2)*.2)); }
    m+=pop5(540,700,vis(t,WF(3,"offerings")),sign(540,700,1,"OFFERINGS",62,"#fff",-4));
    m+=pop5(540,520,vis(t,WF(3,"huge")),ink(540,520,"HUGE NUMBERS",70,INK,{stroke:true}));
    return {m}; }},
  {t:s4,kind:"indoor",cam:[{t:s4,x:540,y:940,z:1.08},{t:END,x:560,y:920,z:1.18}],draw:(t)=>{
    const me=WF(4,"meows"), fo=WF(4,"follow");
    let m=`<rect x="520" y="1160" width="460" height="220" rx="30" fill="#4dabf7" ${P5}/><rect x="540" y="1060" width="420" height="120" rx="30" fill="#74c0fc" ${P5}/>`+cat7(760,1180,.9,t,{mouth:mw(t,me)+mw(t,WF(4,"name"))});
    m+=pop5(760,800,vis(t,me),bub5(760,800,"MIU = ME",1,56,[-50,90]));
    m+=guy6({x:300,y:FL7,s:1.5,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(430,600,vis(t,fo),sign(430,600,1,"FOLLOW +",62,Y,-5));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("ANCIENT EGYPTIAN FOR CAT:",'"MIU"',RED),S(1)-.15);
};
