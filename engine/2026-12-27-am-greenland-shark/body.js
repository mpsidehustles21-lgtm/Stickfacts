// Weird Animal Fact #3: Greenland shark (length test)
function gshark(x,y,s,t,o){ o=o||{}; const sw=Math.sin(t*1.2)*6; let g=`<path d="M-300 0 Q-200 -110 60 -100 Q240 -90 320 -20 L420 -90 L400 0 L420 80 L320 20 Q240 90 60 90 Q-200 100 -300 0Z" fill="#6c7a89" ${P5}/>`+
  `<path d="M40 -98 L100 -170 L130 -92Z M-40 85 L-10 150 L40 88Z" fill="#5c6878" ${P5}/><path d="M-220 30 Q-160 50 -110 30" fill="none" stroke="${INK}" stroke-width="5"/>`+
  [0,1,2,3].map(i=>`<path d="M${-150+i*18} -40 l0 40" stroke="${INK}" stroke-width="4"/>`).join("")+`<circle cx="-230" cy="-30" r="12" fill="#dee2e6" ${P5} stroke-width="4"/>`;
  if(o.parasite) g+=`<path d="M-230 -18 q-6 30 4 50 q10 -20 4 -50" fill="#ffd8a8" stroke="${INK}" stroke-width="3"/>`;
  if(o.old) g+=`<path d="M-250 -60 q-30 -40 -10 -70 M-210 -70 q-10 -40 20 -60" fill="none" stroke="#f1f3f5" stroke-width="5"/>`;
  return g5(x,y,s,sw*.3,g); }
function tape(x,y,w,t,k){ return `<rect x="${x}" y="${y}" width="${w*k}" height="40" fill="${Y}" ${P5}/>`+[...Array(Math.floor(w*k/40))].map((_,i)=>`<path d="M${x+i*40} ${y} l0 ${i%5?14:26}" stroke="${INK}" stroke-width="3"/>`).join(""); }
function cake(x,y,s,n){ let g=`<rect x="-150" y="-80" width="300" height="100" rx="10" fill="#ffdeeb" ${P5}/>`; for(let i=0;i<n;i++) g+=`<path d="M${-130+i*(260/(n-1))} -80 l0 -50" stroke="${Y}" stroke-width="8"/><circle cx="${-130+i*(260/(n-1))}" cy="-140" r="8" fill="#ff922b"/>`; return g5(x,y,s,0,g); }
window.render=function(t){
  const ice="#0d2f45";
  const shots=[
  beat(0,"none",(t)=>({m:water(t,ice)+gshark(540,1150,1.25,t,{old:true})+cake(540,1450,.9,9),scr:ov(t,0,"older",1500,"400 YEARS OLD?!",110,Y)}),{z:1.12}),
  beat(1,"none",(t)=>({m:water(t,ice)+gshark(560,1120,1.1,t,{old:true}),scr:numSlam(t,1)+ovc(t,1,"four",430,"~400 YEARS",90,INK,Y)+ov(t,1,"longest",570,"LONGEST-LIVING BACKBONE",68,"#fff")})),
  beat(2,"none",(t)=>{ const cm=WF(2,"one"), ad=WF(2,"one",1); return {m:water(t,ice)+gshark(560,1080,1,t)+tape(180,1330,720,t,clamp((t-cm)*.6+.1)),scr:numSlam(t,2)+ov(t,2,"one",430,"1 CM A YEAR",100,"#fff")+ovc(t,2,"adults",560,"ADULT AT ~150",76,INK,Y)}; }),
  beat(3,"none",(t)=>({m:water(t,ice)+gshark(lerp(620,540,prog(t,S(3),E(3))),1120,1,t),scr:numSlam(t,3)+ov(t,3,"slower",430,"SLOWER THAN YOU WALK",80,"#fff")+ovc(t,3,"barely",560,"~1 KM/H",80,INK,Y)}),{dz:.05}),
  beat(4,"none",(t)=>({m:water(t,ice)+gshark(620,1120,1.6,t,{parasite:t>WF(4,"eyes")-.3}),scr:numSlam(t,4)+ov(t,4,"parasite",430,"PARASITE ON ITS EYE",80,"#fff")+ov(t,4,"anyway",560,"HUNTS ANYWAY",96,Y)}),{x:420,dz:.2}),
  beat(5,"indoor",(t)=>{ const tx=WF(5,"toxic"), de=WF(5,"delicacy"); return {m:g5(380,FL7-60,1,0,`<rect x="-140" y="-40" width="280" height="80" rx="40" fill="#fff" ${P5}/><rect x="-90" y="-80" width="180" height="60" rx="10" fill="#e9ecef" ${P5}/>`)+who(820,t,"sceptic",t>de?"hold2":"idle",t>de?{e:"x",m:"wavy",brow:1}:{e:"dot",m:"smile"}),
    scr:numSlam(t,5)+ov(t,5,"toxic",430,"TOXIC WHEN FRESH",90,RED)+ovc(t,5,"ferment",560,"FERMENTED FOR MONTHS",66,INK,Y)+ov(t,5,"delicacy",690,"A DELICACY?!",100,GRN)}; }),
  beat(6,"day",(t)=>({m:gshark(400,1100,.6,t)+who(840,t,"narrator",poseAt6(t,[[0,"point"],[WF(6,"follow"),"pointUp"]])),scr:ov(t,6,"which",430,"WHICH ONE GOT YOU?",84,RED)+followSign(t,6)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THIS SHARK MAY BE","400 YEARS OLD",BLU),S(1)-.15);
};
