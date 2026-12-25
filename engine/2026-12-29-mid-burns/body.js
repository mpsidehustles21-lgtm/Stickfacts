// Useful: burn first aid (NHS / St John: cool running water 20 min; no ice/butter; cling film; seek help for big/deep/face/hands)
function tap(x,y,s,t,on){ let g=`<path d="M-120 -60 L40 -60 L40 -20 L-80 -20 Z" fill="#adb5bd" ${P5}/><rect x="-140" y="-120" width="40" height="80" fill="#adb5bd" ${P5}/>`; if(on) for(let i=0;i<5;i++){ const p=(t*2+i*.2)%1; g+=`<path d="M${10+i%2*8} ${-10+p*260} l0 30" stroke="#4dabf7" stroke-width="10" stroke-linecap="round"/>`; } return g5(x,y,s,0,g); }
function timer20(x,y,s,t){ return g5(x,y,s,0,`<circle r="90" fill="#fff" ${P5}/><text y="22" text-anchor="middle" ${MK} font-size="64" fill="${BLU}">20</text><text y="70" text-anchor="middle" ${MK} font-size="30" fill="${INK}">MIN</text>`); }
function xm(x,y,s,k){ return k>0?g5(x,y,s*k,0,`<path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke="${RED}" stroke-width="22" stroke-linecap="round"/>`):""; }
function prop(x,y,s,kind){ const k={ice:`<rect x="-50" y="-50" width="100" height="100" rx="14" fill="#d0ebff" ${P5}/>`,butter:`<rect x="-70" y="-30" width="140" height="60" fill="#ffe066" ${P5}/>`,paste:`<path d="M-70 -20 L50 -20 L80 0 L50 20 L-70 20Z" fill="#fff" ${P5}/><rect x="70" y="-12" width="30" height="24" fill="#4dabf7" ${P5}/>`}[kind]; return g5(x,y,s,0,k); }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:shock(540,t,"sceptic",{arms:POSES.flail})+g5(320,1020,1,0,`<path d="M0 0 q-30 -60 0 -110 q30 50 0 110Z" fill="#ff922b" ${P5}/>`),scr:ov(t,0,"burn",1500,"OUCH!",150,RED)}),{z:1.12}),
  beat(1,"indoor",(t)=>({m:tap(420,1000,1.1,t,true)+who(620,t,"sceptic","hold",{e:"dot",m:"smile"})+timer20(880,1150,.9,t),scr:ov(t,1,"cool",430,"COOL RUNNING WATER",86,BLU)+ovc(t,1,"twenty",560,"A FULL 20 MINUTES",72,"#fff",BLU)})),
  beat(2,"indoor",(t)=>{ const i=WF(2,"ice"), b=WF(2,"butter"), p=WF(2,"toothpaste"); return {m:prop(250,1100,1.1,"ice")+xm(250,1100,1,clamp((t-i)*4))+prop(540,1100,1.1,"butter")+xm(540,1100,1,clamp((t-b)*4))+prop(830,1100,1.1,"paste")+xm(830,1100,1,clamp((t-p)*4)),scr:ov(t,2,"ice",430,"NO ICE · NO BUTTER",80,RED)+ov(t,2,"toothpaste",540,"NO TOOTHPASTE",80,RED)+ov(t,2,"just",680,"JUST WATER",100,BLU)}; }),
  beat(3,"indoor",(t)=>{ const cf=WF(3,"cling"); return {m:who(540,t,"narrator","hold2",{e:"dot",m:"smile"})+(t>cf?`<rect x="280" y="960" width="200" height="120" rx="10" fill="#e7f5ff" opacity=".7" ${P5}/>`:""),scr:ov(t,3,"rings",430,"RINGS & WATCHES OFF",80,INK)+ovc(t,3,"cling",560,"COVER WITH CLING FILM",64,INK,Y)}; }),
  beat(4,"indoor",(t)=>({m:phone7(540,1120,1.2,"CALL",t>WF(4,"medical")?1:0),scr:ov(t,4,"big",430,"BIG · DEEP · FACE · HANDS",70,INK)+ov(t,4,"medical",560,"GET MEDICAL HELP",90,RED)})),
  beat(5,"day",(t)=>({m:timer20(330,1100,1,t)+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(5,"follow"),"pointUp"]])),scr:ov(t,5,"twenty",430,"DID YOU KNOW: 20 MIN?",76,RED)+followSign(t,5)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("BURNED YOURSELF?","DO THIS, NOT ICE",BLU),S(1)-.15);
};
