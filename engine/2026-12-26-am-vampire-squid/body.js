// Weird Animal Fact #2: vampire squid (length test, voice D, hype style)
function vsquid(x,y,s,t,o){ o=o||{}; const cl=o.cloak||0, sw=Math.sin(t*2.5)*8, glow=o.glow||0; let g="";
  if(glow) g+=`<circle cx="0" cy="-40" r="260" fill="#4dabf7" opacity="${.25*glow}" filter="url(#b12)"/>`;
  // webbed arms (open) or cloak (flipped over the body, spikes outside)
  if(cl<.5){ g+=`<path d="M-120 40 Q-200 180 -150 260 Q-60 200 0 270 Q60 200 150 260 Q200 180 120 40Z" fill="#7a1f2b" ${P5}/>`;
    for(let i=0;i<6;i++){ const a=-110+i*44; g+=`<path d="M${a*.8} 60 Q${a*1.2+sw} 200 ${a*1.25} ${250+Math.sin(t*3+i)*10}" fill="none" stroke="${INK}" stroke-width="5"/>`; } }
  g+=`<path d="M-130 40 Q-150 -170 0 -210 Q150 -170 130 40Z" fill="#9b2335" ${P5}/>`;
  g+=`<path d="M-120 -120 Q-220 -170 -200 -80 Q-170 -70 -125 -80Z M120 -120 Q220 -170 200 -80 Q170 -70 125 -80Z" fill="#9b2335" ${P5} transform="rotate(${Math.sin(t*4)*5})"/>`;
  for(const sx of [-1,1]) g+=`<circle cx="${sx*55}" cy="-10" r="34" fill="#a5d8ff" ${P5}/><circle cx="${sx*55}" cy="-6" r="16" fill="${INK}"/><circle cx="${sx*55-8}" cy="-16" r="6" fill="#fff"/>`;
  if(cl>=.5){ g+=`<path d="M-170 60 Q-230 -160 0 -250 Q230 -160 170 60 Q0 120 -170 60Z" fill="#5c1520" ${P5}/>`;
    for(let i=0;i<9;i++){ const a=-150+i*37, yy=-100-Math.cos((a/170)*1.4)*120; g+=`<path d="M${a} ${yy} l${-10+i%2*20} -40" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`; }
    g+=`<circle cx="-40" cy="30" r="14" fill="#a5d8ff" ${P5} stroke-width="4"/><circle cx="40" cy="30" r="14" fill="#a5d8ff" ${P5} stroke-width="4"/>`; }
  return g5(x,y+Math.sin(t*2)*10,s,o.r||0,g); }
function msnow(t,n,fall){ let g=""; for(let i=0;i<(n||40);i++){ const p=(t*(fall||.06)+i*.025)%1; g+=`<path d="M${(i*131)%1080} ${200+p*1400} l8 6 l-4 8 l-8 -4z" fill="#f1f3f5" opacity=".8"/>`; } return g; }
window.render=function(t){
  const deep=c=>water(t,c||"#081c33");
  const shots=[
  beat(0,"none",(t,a,b)=>({m:deep()+msnow(t,30)+vsquid(640,1200,1.3,t,{glow:.6+.4*Math.sin(t*4)})+shock(230,t,"sceptic",{s:1}),scr:ov(t,0,"not",1500,"NOT A SQUID?!",110,"#ff8787")}),{z:1.15}),
  beat(1,"none",(t,a,b)=>({m:deep("#0b2545")+vsquid(560,1260,1.2,t)+`<path d="M200 1450 Q560 1350 900 1450" fill="none" stroke="#adb5bd" stroke-width="6" stroke-dasharray="20 14"/>`,
    scr:numSlam(t,1)+ov(t,1,"squid",430,"NOT A SQUID",92,"#fff")+ov(t,1,"octopus",540,"NOT AN OCTOPUS",86,"#ffd43b")+ovc(t,1,"last",680,"LAST OF ITS KIND",72,INK,Y)})),
  beat(2,"none",(t,a,b)=>{ const ms=WF(2,"marine"); return {m:deep()+msnow(t,60,.1)+vsquid(560,1260,1.2,t)+(t>ms?`<path d="M480 1380 Q300 1000 260 600 M640 1380 Q820 1000 860 620" fill="none" stroke="#e9ecef" stroke-width="4" stroke-dasharray="8 8"/>`:""),
    scr:numSlam(t,2)+ov(t,2,"blood",430,"NO BLOOD!",110,"#ff8787")+ovc(t,2,"marine",560,"IT EATS 'MARINE SNOW'",64,INK,"#fff")+ov(t,2,"slime",690,"(GLUED WITH SLIME)",70,"#a5d8ff")}; }),
  beat(3,"none",(t,a,b)=>{ let m=deep("#04101f")+vsquid(560,1260,1.1,t); for(let i=0;i<3;i++) m+=g5(160+i*380,560+Math.sin(t+i)*30,.8,0,`<path d="M-60 0 Q0 -40 60 0 Q0 40 -60 0Z M60 0 L100 -30 L100 30Z" fill="#495057" ${P5}/>`)+(t>WF(3,"no")?ink(160+i*380,500,"✗",80,RED):"");
    return {m,scr:numSlam(t,3)+ovc(t,3,"no",430,"ALMOST NO OXYGEN",72,"#fff",RED)+ov(t,3,"hundreds",560,"600-900 M DOWN",90,"#a5d8ff")}; }),
  beat(4,"none",(t,a,b)=>{ const io=WF(4,"inside"); return {m:deep()+vsquid(540,1280,1.05,t,{cloak:t>io?1:0})+(t>io?"":shock(880,t,"sceptic",{s:1})),
    scr:numSlam(t,4)+ov(t,4,"scared",430,"SCARED?",100,"#fff")+ov(t,4,"inside",560,"INSIDE OUT!",120,"#ff8787")+ovc(t,4,"cloak",700,"SPIKY CLOAK",72,INK,Y)}; }),
  beat(5,"none",(t,a,b)=>{ const hl=WF(5,"hell"); let m=deep(t>hl?"#3b0a0a":"#081c33")+vsquid(540,1250,1.15,t,{glow:t>hl?1:0});
    return {m,scr:numSlam(t,5)+ovc(t,5,"vampire",430,"VAMPYROTEUTHIS INFERNALIS",48,"#fff",INK)+ov(t,5,"vampire",570,"\"VAMPIRE SQUID",90,"#ff8787")+ov(t,5,"hell",690,"FROM HELL\"",110,RED)+flash(t,hl)}; },{dz:.25}),
  beat(6,"day",(t,a,b)=>({m:vsquid(380,1150,.9,t)+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(6,"follow"),"pointUp"]])),scr:ov(t,6,"which",430,"WHICH ONE GOT YOU?",84,RED)+followSign(t,6)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THE VAMPIRE SQUID","ISN'T A SQUID",RED),S(1)-.15);
};
