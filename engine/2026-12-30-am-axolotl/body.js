// Weird Animal Fact #6: axolotl
function axo(x,y,s,t,o){ o=o||{}; const leg=o.leg===undefined?1:o.leg, w=Math.sin(t*3)*6; let g=`<path d="M60 0 Q260 ${-20+w} 330 ${10+w} Q260 50 60 40Z" fill="#fcc2d7" ${P5}/>`;
  g+=`<path d="M-40 40 L-60 ${40+90*leg} M80 40 L90 ${40+90*leg}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-30 40 L-10 130 M100 40 L120 130" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  g+=`<ellipse cx="40" cy="10" rx="140" ry="55" fill="#fcc2d7" ${P5}/><ellipse cx="-110" cy="-10" rx="90" ry="70" fill="#fcc2d7" ${P5}/>`;
  for(const sy of [-1,1]) for(let i=0;i<3;i++) g+=`<path d="M-120 ${-10+sy*40} q${-40+i*10} ${sy*(30+i*20)} ${-60+i*30} ${sy*(70+i*15)}" fill="none" stroke="#f06595" stroke-width="12" stroke-linecap="round"/>`;
  g+=`<circle cx="-150" cy="-25" r="9" fill="${INK}"/><circle cx="-80" cy="-25" r="9" fill="${INK}"/><path d="M-150 15 Q-115 40 -80 15" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  if(o.heart) g+=`<path d="M20 0 c-20 -30 -60 -5 -30 25 l30 25 l30 -25 c30 -30 -10 -55 -30 -25Z" fill="${RED}" stroke="${INK}" stroke-width="4" opacity="${.6+.4*Math.sin(t*8)}"/>`;
  return g5(x,y,s,0,g); }
window.render=function(t){
  const tank="#3bc9db";
  const shots=[
  beat(0,"none",(t)=>({m:water(t,"#1098ad")+axo(560,1260,1.5,t)+`<text x="540" y="1480" text-anchor="middle" ${MK} font-size="70" fill="#fff">*sparkle*</text>`,scr:ov(t,0,"anything",1500,"REGROWS ANYTHING",100,"#fff")}),{z:1.12}),
  beat(1,"none",(t)=>{ const gb=WF(1,"grows"); return {m:water(t,"#1098ad")+axo(560,1260,1.4,t,{leg:t<WF(1,"leg")?1:t<gb?0:clamp((t-gb)*.8)}),scr:numSlam(t,1)+ov(t,1,"leg",430,"LOST A LEG?",96,"#fff")+ovc(t,1,"no",560,"GROWS BACK · NO SCAR",64,INK,Y)}; }),
  beat(2,"none",(t)=>({m:water(t,"#1098ad")+axo(560,1260,1.4,t,{heart:t>WF(2,"heart")}),scr:numSlam(t,2)+ov(t,2,"heart",430,"HEART",96,RED)+ov(t,2,"spinal",540,"SPINAL CORD",86,"#fff")+ov(t,2,"brain",650,"BRAIN!",110,Y)})),
  beat(3,"none",(t)=>({m:water(t,"#1098ad")+axo(560,1260,1.5,t),scr:numSlam(t,3)+ov(t,3,"baby",430,"A BABY FOREVER",96,"#fff")+ovc(t,3,"gills",560,"THE FRILLS = GILLS",66,INK,Y)}),{dz:.25}),
  beat(4,"savanna",(t)=>({m:axo(540,1250,1,t)+g5(540,900,1,0,`<path d="M-150 60 L-120 -60 L0 -100 L120 -60 L150 60Z" fill="#e8590c" opacity=".25" ${P5}/>`),scr:numSlam(t,4)+ov(t,4,"xolotl",430,"NAMED AFTER XOLOTL",80,INK)+ovc(t,4,"god",560,"AN AZTEC GOD",72,INK,Y)})),
  beat(5,"none",(t)=>{ const ce=WF(5,"critically"); return {m:`<rect x="-400" y="-400" width="1880" height="2720" fill="${t>ce?"#868e96":"#e3fafc"}"/>`+axo(560,1260,1.1,t)+(t<ce?[0,1,2,3].map(i=>axo(200+i*230,1500,.3,t+i)).join(""):""),scr:numSlam(t,5)+ov(t,5,"millions",430,"MILLIONS IN TANKS...",80,INK)+ovc(t,5,"critically",560,"WILD: CRITICALLY ENDANGERED",54,"#fff",RED)}; }),
  beat(6,"day",(t)=>({m:axo(380,1100,.6,t)+who(840,t,"narrator",poseAt6(t,[[0,"point"],[WF(6,"follow"),"pointUp"]])),scr:ov(t,6,"which",430,"WHICH ONE GOT YOU?",84,RED)+followSign(t,6)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THIS ANIMAL REGROWS","ALMOST ANYTHING",PUR),S(1)-.15);
};
