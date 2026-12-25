// Wow (try-it): you can't keep humming with your nose pinched
window.render=function(t){
  const notes=(x,y,k)=>[0,1,2].map(i=>{ const p=(t*.8+i*.33)%1; return `<text x="${x+i*40+Math.sin(t*3+i)*15}" y="${y-p*200}" ${MK} font-size="70" fill="${PUR}" opacity="${k*(1-p)}">♪</text>`; }).join("");
  const shots=[
  beat(0,"day",(t)=>({m:who(540,t,"sceptic",POSES.facepalm,{e:"wide",m:"flat",brow:1},{squash:Math.abs(Math.sin(t*5))*.08}),scr:ov(t,0,"try",1500,"TRY IT NOW!",120,RED)}),{z:1.12}),
  beat(1,"day",(t)=>{ const h=WF(1,"hum"); return {m:who(540,t,"sceptic",POSES.facepalm,{e:"shut",m:"flat"})+notes(600,850,t>h?1:0),scr:ov(t,1,"close",430,"MOUTH CLOSED",90,INK)+ov(t,1,"pinch",540,"PINCH YOUR NOSE",90,INK)+ov(t,1,"hum",650,"HUM!",130,PUR)}; }),
  beat(2,"day",(t)=>{ const st=WF(2,"stops"); return {m:who(540,t,"sceptic",POSES.facepalm,{e:t>st?"wide":"shut",m:"flat",brow:t>st?1:0},{squash:t>st?.1:0})+notes(600,850,t<st?1:0)+(t>st?ink(540,820,"...?",90,INK):""),scr:ov(t,2,"stops",430,"IT STOPS!",120,RED)}; }),
  beat(3,"day",(t)=>({m:g5(540,1050,1.6,0,`<path d="M0 -120 Q-40 60 -10 90 Q20 100 40 80" fill="#fff" ${P5} stroke-width="8"/>`+[0,1,2].map(i=>{ const p=(t*1.3+i*.33)%1; return `<path d="M${-10+p*80} ${90+p*40} l20 0" stroke="#74c0fc" stroke-width="8" stroke-linecap="round" opacity="${1-p}"/>`; }).join("")+`<path d="M-70 40 L80 40" stroke="${RED}" stroke-width="14" opacity="${t>WF(3,"block")?1:0}"/>`),scr:ov(t,3,"nose",430,"HUMMING = AIR OUT YOUR NOSE",64,INK)+ovc(t,3,"block",560,"BLOCK IT = NO AIR, NO HUM",58,"#fff",RED)}),{y:1180}),
  beat(4,"day",(t)=>({m:who(330,t,"sceptic",POSES.facepalm,{e:"half",m:"smirk"})+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"honest",430,"DID YOU TRY IT? 😂",86,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("YOU CAN'T HUM WITH","YOUR NOSE PINCHED",PUR),S(1)-.15);
};
