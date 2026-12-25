// Wow (try-it): you can't keep humming with your nose pinched
window.render=function(t){
  const notes=(x,y,k)=>[0,1,2].map(i=>{ const p=(t*.8+i*.33)%1; return `<text x="${x+i*40+Math.sin(t*3+i)*15}" y="${y-p*200}" ${MK} font-size="70" fill="${PUR}" opacity="${k*(1-p)}">♪</text>`; }).join("");
  const shots=[
  beat(0,"day",(t)=>({m:who(540,t,"sceptic",POSES.facepalm,{e:"wide",m:"flat",brow:1},{squash:Math.abs(Math.sin(t*5))*.08}),scr:ov(t,0,"try",1500,"TRY IT NOW!",120,RED)}),{z:1.12}),
  beat(1,"day",(t)=>{ const h=WF(1,"hum"); return {m:who(540,t,"sceptic",POSES.facepalm,{e:"shut",m:"flat"})+notes(600,850,t>h?1:0),scr:ov(t,1,"close",430,"MOUTH CLOSED",90,INK)+ov(t,1,"pinch",540,"PINCH YOUR NOSE",90,INK)+ov(t,1,"hum",650,"HUM!",130,PUR)}; }),
  beat(2,"day",(t)=>{ const st=WF(2,"stops"); return {m:who(540,t,"sceptic",POSES.facepalm,{e:t>st?"wide":"shut",m:"flat",brow:t>st?1:0},{squash:t>st?.1:0})+notes(600,850,t<st?1:0)+(t>st?ink(540,820,"...?",90,INK):""),scr:ov(t,2,"stops",430,"IT STOPS!",120,RED)}; }),
  beat(3,"day",(t)=>{ const bl=WF(3,"block"), blocked=t>bl; let f=`<circle r="260" fill="#fff" ${P5} stroke-width="10"/><circle cx="-90" cy="-60" r="22" fill="${INK}"/><circle cx="90" cy="-60" r="22" fill="${INK}"/><path d="M0 -40 Q-40 60 -10 80 Q20 90 40 70" fill="none" ${P5} stroke-width="8"/><path d="M-70 150 L70 150" ${P5} stroke-width="8"/>`;
    if(!blocked) for(let k=0;k<4;k++){ const p=(t*1.4+k*.25)%1; f+=`<path d="M${-10-p*120} ${95+p*90} q-20 10 -40 0" fill="none" stroke="#74c0fc" stroke-width="9" stroke-linecap="round" opacity="${1-p}"/><path d="M${30+p*120} ${95+p*90} q20 10 40 0" fill="none" stroke="#74c0fc" stroke-width="9" stroke-linecap="round" opacity="${1-p}"/>`; }
    else f+=`<path d="M-60 50 Q-80 100 -30 110 M60 50 Q80 100 30 110" fill="none" ${P5} stroke-width="10"/><ellipse cx="-55" cy="95" rx="30" ry="22" fill="#fff" ${P5}/><ellipse cx="55" cy="95" rx="30" ry="22" fill="#fff" ${P5}/>`+ink(200,-180,"?!",90,RED);
    return {m:g5(540,1120,1.05,0,f),scr:ov(t,3,"nose",430,"HUMMING = AIR OUT YOUR NOSE",64,INK)+ovc(t,3,"block",560,"BLOCK IT = NO AIR, NO HUM",58,"#fff",RED)}; },{y:1180}),
  beat(4,"day",(t)=>({m:who(330,t,"sceptic",POSES.facepalm,{e:"half",m:"smirk"})+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"honest",430,"DID YOU TRY IT? 😂",86,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("YOU CAN'T HUM WITH","YOUR NOSE PINCHED",PUR),S(1)-.15);
};
