// Useful: adult choking first aid (UK Resus Council / NHS: 5 back blows, 5 abdominal thrusts, call 999/112)
function hand(x,y,s,r){ return g5(x,y,s,r||0,`<path d="M-40 -30 Q-50 30 0 40 Q50 30 40 -30Z" fill="#fff" ${P5}/>`); }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:who(540,t,"sceptic",POSES.hold2,{e:"wide",m:"o",brow:1},{lean:.2,squash:Math.abs(Math.sin(t*10))*.06}),scr:ov(t,0,"choking",1500,"CAN'T SPEAK OR COUGH?",80,RED)}),{z:1.12}),
  beat(1,"indoor",(t)=>{ const n=Math.floor(Math.max(0,t-WF(1,"five"))*2.5), hit=Math.abs(Math.sin(t*8)); return {m:who(470,t,"sceptic","idle",{e:"wide",m:"o"},{lean:.4,squash:hit*.05})+who(720,t,"narrator",POSES.point,{e:"dot",m:"flat"},{flip:true})+hand(610,940-hit*20,.9),scr:ov(t,1,"forward",430,"LEAN THEM FORWARD",86,INK)+ovc(t,1,"back",560,`5 BACK BLOWS (${Math.min(5,n)})`,72,"#fff",RED)}; }),
  beat(2,"indoor",(t)=>({m:who(560,t,"sceptic","idle",{e:"wide",m:"o"},{lean:.25})+who(640,t,"narrator",POSES.hold,{e:"dot",m:"flat"},{flip:true,s:1.05})+`<path d="M590 ${1000-Math.abs(Math.sin(t*6))*40} l0 -50 l-20 20 m20 -20 l20 20" stroke="${RED}" stroke-width="8" fill="none"/>`,scr:ov(t,2,"stuck",430,"STILL STUCK?",96,INK)+ovc(t,2,"abdominal",560,"5 ABDOMINAL THRUSTS",68,"#fff",RED)+ov(t,2,"upwards",690,"IN & UP",90,RED)})),
  beat(3,"indoor",(t)=>({m:phone7(540,1100,1.2,"CALL",t>WF(3,"ambulance")?1:0),scr:ov(t,3,"switching",430,"KEEP SWITCHING",90,INK)+ov(t,3,"ambulance",560,"CALL AN AMBULANCE",86,RED)+flash(t,WF(3,"ambulance"))})),
  beat(4,"day",(t)=>({m:who(330,t,"sceptic","thumb",{e:"happy",m:"grin"})+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"known",430,"WOULD YOU HAVE KNOWN?",80,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("SOMEONE'S CHOKING?","DO THIS",RED),S(1)-.15);
};
