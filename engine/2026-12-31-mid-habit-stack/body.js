// Useful: habit stacking for New Year's resolutions
function mug(x,y,s,t){ return g5(x,y,s,0,`<rect x="-60" y="-70" width="120" height="140" rx="14" fill="#fff" ${P5}/><path d="M60 -30 Q110 -30 110 10 Q110 40 60 40" fill="none" ${P5}/>`+[0,1].map(i=>`<path d="M${-20+i*40} -90 q-14 -30 0 -60" fill="none" stroke="#adb5bd" stroke-width="6" opacity="${.5+.5*Math.sin(t*3+i)}"/>`).join("")); }
function block(x,y,s,txt,c,k){ return k>0?g5(x,y-(1-k)*200,s,0,`<rect x="-200" y="-55" width="400" height="110" rx="16" fill="${c}" ${P5}/><text y="18" text-anchor="middle" ${MK} font-size="46" fill="${INK}">${txt}</text>`):""; }
window.render=function(t){
  const shots=[
  beat(0,"day",(t)=>({m:calendar(540,1020,1.1,"JAN","1",0)+who(860,t,"narrator","point",{e:"happy",m:"grin"},{s:1}),scr:ov(t,0,"resolution",1500,"KEEP YOUR RESOLUTION",86,RED)}),{z:1.12}),
  beat(1,"indoor",(t)=>({m:block(540,1180,1.2,"OLD HABIT",Y,1)+block(540,1040,1.2,"+ NEW HABIT",GRN,clamp((t-WF(1,"tie"))*3)),scr:ov(t,1,"already",430,"TIE IT TO SOMETHING",80,INK)+ovc(t,1,"already",560,"YOU ALREADY DO",72,INK,Y)})),
  beat(2,"indoor",(t)=>{ const pu=WF(2,"ten"), br=WF(2,"brush"), pg=WF(2,"one"); return {m:t<br?mug(330,1100,1.2,t)+who(760,t,"sceptic",t>pu?POSES.up:POSES.idle,{e:"happy",m:"grin"},{squash:t>pu?Math.abs(Math.sin(t*6))*.15:0}):who(540,t,"sceptic",t>pg?"hold":"idle",{e:"dot",m:"smile"}),scr:(t<br?ov(t,2,"coffee",430,"COFFEE → 10 PUSH-UPS",76,INK):ov(t,2,"brush",430,"TEETH → 1 PAGE",86,INK))}; }),
  beat(3,"indoor",(t)=>({m:block(540,1180,1.2,"OLD HABIT",Y,1)+block(540,1040,1.2,"NEW HABIT",GRN,1)+g5(800,960,1,0,`<path d="M0 -60 Q40 -60 40 -20 L40 20 L-40 20 L-40 -20 Q-40 -60 0 -60Z M-50 20 L50 20 L60 40 L-60 40Z" fill="${Y}" ${P5}/>`),scr:ov(t,3,"reminder",430,"THE OLD ONE = THE REMINDER",66,INK)+ovc(t,3,"willpower",560,"NO WILLPOWER NEEDED",66,"#fff",GRN)})),
  beat(4,"day",(t)=>({m:mug(330,1100,1,t)+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"stack",430,"WHAT WILL YOU STACK?",80,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("KEEP YOUR","RESOLUTION",GRN),S(1)-.15);
};
