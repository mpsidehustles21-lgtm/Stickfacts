// Useful: seizure first aid (standard first-aid guidance). Calm, respectful; hype style kept light.
function lying(x,y,t,shake,side){ const j=shake?Math.sin(t*38)*6:0; return `<g transform="translate(${x+j} ${y}) rotate(${side?-80:-90})">`+guy6({x:0,y:0,s:1,t,who:"sceptic",arms:side?POSES.hold:POSES.up,face:{e:side?"shut":"wide",m:side?"flat":"o"},life:shake?1:.3,legs:side?"sit":"stand"})+`</g>`; }
function watch(x,y,s,t,run){ const a=run?t*120:0; return g5(x,y,s,0,`<circle r="80" fill="#fff" ${P5}/><rect x="-16" y="-110" width="32" height="26" rx="6" fill="${INK}"/><path d="M0 0 L${Math.sin(a*Math.PI/180)*60} ${-Math.cos(a*Math.PI/180)*60}" ${P5} stroke="${RED}"/><circle r="8" fill="${INK}"/>`); }
function pillow(x,y,s){ return g5(x,y,s,0,`<path d="M-80 -30 Q0 -55 80 -30 Q95 0 80 30 Q0 50 -80 30 Q-95 0 -80 -30Z" fill="#d0ebff" ${P5}/>`); }
function chair(x,y,s,r){ return g5(x,y,s,r||0,`<path d="M-50 0 L-50 -110 M50 0 L50 -110 M-60 -110 L60 -110 L60 -130 L-60 -130Z M-50 -200 L-50 -110" fill="#a9744f" ${P5}/>`); }
function xmark(x,y,s,k){ return k>0?g5(x,y,s*k,0,`<path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>`):""; }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:lying(560,FL7-30,t,true)+who(880,t,"narrator","up",{e:"wide",m:"o",brow:1}),scr:ov(t,0,"seizure",1500,"WHAT DO YOU DO?",100,RED)}),{z:1.15}),
  beat(1,"indoor",(t)=>{ const tm=WF(1,"time"), hd=WF(1,"hard"), he=WF(1,"head"); return {m:lying(600,FL7-30,t,true)+(t>he?pillow(380,FL7-40,.8):"")+chair(t>hd?lerp(520,980,clamp((t-hd)*2)):520,FL7,1)+watch(860,1080,.8,t,t>tm),
    scr:ov(t,1,"time",430,"1. TIME IT",96,INK)+ov(t,1,"hard",540,"2. MOVE HARD THINGS",80,INK)+ov(t,1,"head",650,"3. CUSHION THE HEAD",80,BLU)}; }),
  beat(2,"indoor",(t)=>{ const dn=WF(2,"down"), mo=WF(2,"mouth"); return {m:lying(560,FL7-30,t,true)+xmark(400,1100,1,clamp((t-dn)*4))+xmark(720,1100,1,clamp((t-mo)*4)),
    scr:ov(t,2,"down",430,"DON'T HOLD THEM DOWN",80,RED)+ov(t,2,"mouth",550,"NOTHING IN THEIR MOUTH",76,RED)}; }),
  beat(3,"indoor",(t)=>{ const sd=WF(3,"side"); return {m:lying(560,FL7-30,t,t<sd-.5,t>sd)+who(880,t,"narrator","hold",{e:"dot",m:"smile"},{legs:"sit"}),
    scr:ov(t,3,"side",430,"ROLL ONTO THEIR SIDE",80,INK)+ovc(t,3,"stay",560,"STAY UNTIL THEY'RE AWAKE",62,INK,Y)}; }),
  beat(4,"indoor",(t)=>{ const fv=WF(4,"five"), am=WF(4,"ambulance"); return {m:watch(330,1100,1.3,t,true)+phone7(760,1120,1.1,"CALL",t>am?1:0),
    scr:ovc(t,4,"five",430,"OVER 5 MINUTES?",76,"#fff",RED)+ov(t,4,"ambulance",570,"CALL AN AMBULANCE",86,RED)+flash(t,am)}; }),
  beat(5,"day",(t)=>({m:who(330,t,"narrator",poseAt6(t,[[0,"point"],[WF(5,"follow"),"pointUp"]]))+phone7(780,1150,1,"SEND"),scr:ov(t,5,"known",430,"WOULD YOU HAVE KNOWN?",80,RED)+followSign(t,5)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("SOMEONE HAS A","SEIZURE: DO THIS",RED),S(1)-.15);
};
