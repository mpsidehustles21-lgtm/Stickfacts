// Body "why": your nose runs when you cry (tears drain via the tear ducts into the nose)
function bigface(x,y,s,t,o){ o=o||{}; let g=`<circle r="300" fill="#fff" ${P5} stroke-width="10"/>`;
  g+=`<ellipse cx="-110" cy="-60" rx="60" ry="40" fill="#fff" ${P5}/><circle cx="-110" cy="-60" r="22" fill="${INK}"/><ellipse cx="110" cy="-60" rx="60" ry="40" fill="#fff" ${P5}/><circle cx="110" cy="-60" r="22" fill="${INK}"/>`;
  g+=`<path d="M0 -20 Q-30 70 -10 90 Q10 100 30 85" fill="none" ${P5} stroke-width="8"/><path d="M-90 170 Q0 ${o.sad?130:210} 90 170" fill="none" ${P5} stroke-width="8"/>`;
  if(o.duct){ const k=o.duct; g+=`<circle cx="-55" cy="-55" r="9" fill="${RED}"/><circle cx="55" cy="-55" r="9" fill="${RED}"/>`+`<path d="M-55 -55 Q-40 20 -14 80 M55 -55 Q40 20 22 80" fill="none" stroke="#4dabf7" stroke-width="12" stroke-dasharray="300" stroke-dashoffset="${300*(1-k)}" stroke-linecap="round"/>`; }
  if(o.tears) for(let i=0;i<4;i++){ const p=((t*1.4+i*.25)%1); g+=`<path d="M${-150} ${-30+p*220} q-12 20 0 28 q12 -8 0 -28Z M${150} ${-30+p*220} q-12 20 0 28 q12 -8 0 -28Z" fill="#74c0fc" stroke="${INK}" stroke-width="3" opacity="${1-p}"/>`; }
  if(o.drip){ const p=(t*1.2)%1; g+=`<path d="M0 ${95+p*120} q-14 24 0 34 q14 -10 0 -34Z" fill="#a5d8ff" stroke="${INK}" stroke-width="3"/>`; }
  return g5(x,y,s,0,g); }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:bigface(540,1100,1.1,t,{sad:true,tears:true,drip:true}),scr:ov(t,0,"runs",1520,"WHY THE NOSE?!",110,BLU)}),{z:1.1,y:1160}),
  beat(1,"indoor",(t)=>{ const ho=WF(1,"holes"); return {m:bigface(540,1100,1.15,t,{duct:clamp((t-ho)*2)*.3}),scr:ov(t,1,"all",430,"TEARS: ALL DAY",96,BLU)+ovc(t,1,"holes",560,"TINY DRAIN HOLES",72,INK,Y)}; },{y:1160}),
  beat(2,"indoor",(t)=>({m:bigface(540,1100,1.15,t,{duct:clamp(.3+prog(t,S(2),E(2))*.9)}),scr:ov(t,2,"duct",430,"A TUBE...",100,INK)+ov(t,2,"nose",560,"INTO YOUR NOSE!",110,RED)}),{y:1160,dz:.2}),
  beat(3,"indoor",(t)=>({m:bigface(540,1100,1.1,t,{duct:1,tears:true,drip:true,sad:true}),scr:ovc(t,3,"much",430,"TOO MUCH TO DRAIN",72,"#fff",BLU)+ov(t,3,"nose",570,"DRIP!",130,BLU)}),{y:1160}),
  beat(4,"indoor",(t)=>({m:bigface(540,1100,1.1,t,{duct:1,drip:true,sad:true}),scr:ov(t,4,"crying",430,"YOUR NOSE IS CRYING",86,RED)}),{y:1160}),
  beat(5,"day",(t)=>({m:who(330,t,"sceptic","hold2",{e:"shut",m:"wavy"})+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(5,"follow"),"pointUp"]])),scr:ov(t,5,"films",430,"CRY AT FILMS? 😭",86,BLU)+followSign(t,5)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("WHY YOUR NOSE RUNS","WHEN YOU CRY",BLU),S(1)-.15);
};
