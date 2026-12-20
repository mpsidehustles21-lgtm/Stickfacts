function board(inner){ return `<rect x="110" y="440" width="860" height="560" rx="16" fill="#2b8a3e" ${P5}/><rect x="90" y="420" width="900" height="600" rx="22" fill="none" stroke="#a9744f" stroke-width="22"/>`+inner; }
function chalk(x,y,txt,fs,k){ return k>.01?`<text x="${x}" y="${y}" text-anchor="middle" ${HD} font-size="${fs}" fill="#fff" opacity="${clamp(k)}">${txt}</text>`:""; }
function timeline(t,a,b,yrs,rate){ // bag doubles when the year counter reaches yrs
  const k=eio6(prog(t,a,b)), yr=Math.round(k*yrs); let m=`<path d="M160 1300 L860 1300" ${P5}/>`;
  for(let i=0;i<=yrs;i++){ const x=160+i*700/yrs; m+=`<path d="M${x} 1280 L${x} 1320" ${P5} stroke-width="5"/>`; }
  const x=160+k*700, dbl=k>=1;
  m+=dbl?mbag7(x-90,1160,1.2,"$2k")+mbag7(x+80,1160,1.2,"$2k"):mbag7(x,1160,1.2+k*.3,"$1k");
  m+=counter7(540,640,`YEAR ${yr}`,90,INK,"#fff")+ink(540,800,`${rate}% A YEAR`,70,GRN,{hl:true});
  if(dbl) m+=pop5(x-20,960,vis(t,b),ink(x-20,960,"x2!",100,RED,{stroke:true}));
  return m; }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"indoor",cam:[{t:0,x:540,y:860,z:1.08},{t:s1,x:540,y:840,z:1.16}],draw:(t)=>{
    let m=board(chalk(540,600,"72",150,vis(t,WF(0,"72")-.1))+chalk(540,760,"÷ interest rate",80,vis(t,WF(0,"interest")))+chalk(540,900,"= years to double",80,vis(t,WF(0,"years"))));
    const d=WF(0,"double");
    m+=t<d?mbag7(780,1260,.9,"$"):mbag7(700,1260,.9,"$")+mbag7(860,1260,.9,"$");
    m+=pop5(780,1120,vis(t,d),ink(780,1120,"x2",80,RED,{stroke:true}));
    m+=guy6({x:170,y:FL7+60,s:1.05,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[d,"cheer"]]),face:{e:"happy",m:"grin",look:[1,-.6]}});
    return {m}; }},
  {t:s1,kind:"day",cam:[{t:s1,x:540,y:920,z:1.06},{t:s2,x:540,y:900,z:1.12}],draw:(t)=>({m:ground7(t)+timeline(t,WF(1,"thats"),WF(1,"12")+.1,12,6)+pop5(540,480,vis(t,WF(1,"72")),ink(540,480,"72 ÷ 6 = 12",80,INK,{stroke:true}))})},
  {t:s2,kind:"day",cam:[{t:s2,x:540,y:920,z:1.1},{t:s3,x:540,y:900,z:1.16}],draw:(t)=>({m:ground7(t)+timeline(t,s2+.1,WF(2,"9")+.1,9,8)+pop5(540,480,vis(t,WF(2,"9")),ink(540,480,"72 ÷ 8 = 9",80,INK,{stroke:true}))})},
  {t:s3,kind:"dusk",grade:["#ffa8a8",.22],cam:[{t:s3,x:540,y:960,z:1.05},{t:s4,x:540,y:940,z:1.15}],draw:(t)=>{
    const a=WF(3,"doubles"), k=eio6(prog(t,a,WF(3,"3")+.3)), owe=1000*(1+k);
    let m=monster(720,1250,1.5+.6*k,.4+.5*Math.abs(Math.sin(t*4)),t,"CARD 24%");
    m+=counter7(700,560,"OWED $"+fmt7(owe),80,RED,"#fff")+pop5(700,700,vis(t,WF(3,"3")),ink(700,700,"72 ÷ 24 = 3 YEARS",58,INK,{stroke:true,hl:true}));
    m+=guy6({x:230,y:FL7,s:1.3,t,who:"sceptic",arms:poseAt6(t,[[0,"idle"],[WF(3,"debt"),"flail"]]),face:{e:"wide",m:"scream",brow:1},lean:12});
    return {m:ground7(t,"#c5d0e6")+m}; }},
  {t:s4,kind:"day",cam:[{t:s4,x:540,y:920,z:1.1},{t:END,x:560,y:900,z:1.2}],draw:(t)=>{
    const fo=WF(4,"follow");
    let m=guy6({x:400,y:FL7,s:1.6,t,who:"narrator",arms:poseAt6(t,[[0,"hold"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(580,1000,vis(t,S(4)+.1,fo),sign(580,1000,1,"ROUGH GUIDE",58,"#fff",-5));
    m+=pop5(560,600,vis(t,fo),sign(560,600,1,"FOLLOW +",64,Y,-5))+mbag7(860,1300,.8,"$");
    return {m:ground7(t)+m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("72 ÷ YOUR RATE","= YEARS TO DOUBLE",GRN),S(1)-.15);
};
