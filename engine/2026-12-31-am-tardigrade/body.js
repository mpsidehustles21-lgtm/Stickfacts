// Weird Animal Fact #7: tardigrades (FOTON-M3 2007 TARDIS experiment, tun state, near absolute zero lab tests)
function tardi(x,y,s,t,o){ o=o||{}; const tun=o.tun||0; if(tun>.5) return g5(x,y,s,Math.sin(t)*5,`<ellipse rx="120" ry="90" fill="#d8b48a" ${P5}/><path d="M-80 -20 Q0 -40 80 -20 M-90 20 Q0 0 90 20" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-30 -5 l15 10 M15 -5 l15 10" stroke="${INK}" stroke-width="5"/>`);
  let g=`<path d="M-200 0 Q-210 -120 -60 -130 Q100 -140 190 -60 Q230 0 190 60 Q100 130 -60 120 Q-210 110 -200 0Z" fill="#e9c9a0" ${P5}/>`;
  for(let i=0;i<4;i++){ const lx=-130+i*90, lw=Math.sin(t*6+i)*10; g+=`<path d="M${lx} 100 Q${lx+lw} 150 ${lx+10} 175" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${lx} 100 Q${lx+lw} 150 ${lx+10} 175" fill="none" stroke="#e9c9a0" stroke-width="13" stroke-linecap="round"/>`; }
  g+=`<path d="M-140 -60 Q-100 -80 -60 -60 M0 -80 Q40 -100 80 -80" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="160" cy="-40" r="10" fill="${INK}"/><circle cx="200" cy="-10" r="18" fill="#c29b74" ${P5} stroke-width="4"/><circle cx="200" cy="-10" r="6" fill="${INK}"/>`;
  if(o.helmet) g+=`<circle cx="120" cy="-30" r="150" fill="#d0ebff" opacity=".35" ${P5}/>`;
  return g5(x,y,s,Math.sin(t*2)*3,g); }
function ruler(x,y,s){ return g5(x,y,s,0,`<rect x="-200" y="0" width="400" height="50" fill="#fff3bf" ${P5}/>`+[...Array(11)].map((_,i)=>`<path d="M${-200+i*40} 0 l0 ${i%5?18:32}" stroke="${INK}" stroke-width="4"/>`).join("")+`<text x="-200" y="90" ${MK} font-size="34" fill="${INK}">0</text><text x="170" y="90" ${MK} font-size="34" fill="${INK}">1mm</text>`); }
function thermo(x,y,s,k){ return g5(x,y,s,0,`<rect x="-30" y="-220" width="60" height="300" rx="30" fill="#fff" ${P5}/><circle cy="110" r="55" fill="#4dabf7" ${P5}/><rect x="-14" y="${80-220*(1-k)}" width="28" height="${220*(1-k)}" fill="#4dabf7"/>`); }
window.render=function(t){
  const space=(t)=>`<rect x="-400" y="-400" width="1880" height="2720" fill="#0b1026"/>`+[...Array(40)].map((_,i)=>`<circle cx="${(i*197)%1080}" cy="${(i*311)%1900}" r="${2+i%3}" fill="#fff" opacity="${.4+.4*Math.sin(t*2+i)}"/>`).join("");
  const shots=[
  beat(0,"none",(t)=>({m:space(t)+tardi(540,1100,1.4,t,{helmet:true}),scr:ov(t,0,"survived",1500,"SURVIVED SPACE?!",110,Y)}),{z:1.12}),
  beat(1,"paper",(t)=>({m:tardi(540,1020,1.2,t)+(t>WF(1,"half")?ruler(540,1300,1.1):""),scr:numSlam(t,1)+ov(t,1,"water",430,"'WATER BEARS'",96,INK)+ovc(t,1,"half",560,"~0.5 MM LONG",76,INK,Y)})),
  beat(2,"none",(t)=>({m:space(t)+g5(780,820,1,20,`<rect x="-120" y="-60" width="240" height="120" rx="20" fill="#adb5bd" ${P5}/><rect x="-260" y="-25" width="120" height="50" fill="#4dabf7" ${P5}/><rect x="140" y="-25" width="120" height="50" fill="#4dabf7" ${P5}/>`)+tardi(380,1150,.9,t,{helmet:true}),scr:numSlam(t,2)+ov(t,2,"space",430,"2007: OUT IN SPACE",86,"#fff")+ovc(t,2,"ten",560,"10 DAYS · MANY SURVIVED",58,INK,Y)})),
  beat(3,"savanna",(t)=>{ const tn=WF(3,"tun"), wt=WF(3,"water"); const k=t<tn?0:t<wt?1:0; return {m:tardi(540,1100,1.3,t,{tun:k})+(t>wt?`<path d="M300 1250 Q540 1220 780 1250" stroke="#4dabf7" stroke-width="14" fill="none"/>`:""),scr:numSlam(t,3)+ov(t,3,"dry",430,"DRIES OUT...",96,INK)+ovc(t,3,"tun",560,"A 'TUN'",80,INK,Y)+ov(t,3,"life",690,"ADD WATER: ALIVE!",80,GRN)}; }),
  beat(4,"indoor",(t)=>({m:thermo(300,1100,1.2,prog(t,S(4),WF(4,"zero")+.5))+tardi(700,1100,.9,t),scr:numSlam(t,4)+ovc(t,4,"absolute",430,"NEAR ABSOLUTE ZERO",72,"#fff",BLU)+ov(t,4,"radiation",570,"+ HUGE RADIATION",80,RED)})),
  beat(5,"day",(t)=>({m:g5(540,1250,1.6,0,`<path d="M-200 40 Q-150 -60 -60 -30 Q0 -90 80 -40 Q170 -70 210 40Z" fill="#69db7c" ${P5}/>`)+tardi(540,1080,.4,t)+who(880,t,"sceptic","up",{e:"wide",m:"o"},{s:.9}),scr:numSlam(t,5)+ov(t,5,"everywhere",430,"ALMOST EVERYWHERE",86,INK)+ovc(t,5,"moss",560,"EVEN IN YOUR MOSS",66,INK,Y)})),
  beat(6,"day",(t)=>({m:tardi(370,1100,.55,t)+who(840,t,"narrator",poseAt6(t,[[0,"point"],[WF(6,"follow"),"pointUp"]])),scr:ov(t,6,"which",430,"WHICH ONE GOT YOU?",84,RED)+followSign(t,6)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THIS TINY ANIMAL","SURVIVED SPACE",PUR),S(1)-.15);
};
