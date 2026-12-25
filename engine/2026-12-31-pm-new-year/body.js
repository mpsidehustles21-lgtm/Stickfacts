// Wow: New Year takes ~26 h (Kiribati Line Islands first at UTC+14, Baker Island last at UTC-12, American Samoa last inhabited at UTC-11)
function globe(x,y,s,t,k){ let g=`<circle r="260" fill="#4dabf7" ${P5}/><path d="M-120 -120 Q-60 -180 0 -140 Q40 -60 -40 -20 Q-140 0 -120 -120Z M60 40 Q140 10 180 80 Q140 180 60 140Z" fill="#69db7c" ${P5} stroke-width="5"/>`;
  g+=`<path d="M0 -260 A260 260 0 0 1 0 260 A${260*Math.abs(Math.cos(k*Math.PI))} 260 0 0 ${k<.5?0:1} 0 -260Z" fill="#0b1026" opacity=".45"/>`; return g5(x,y,s,0,g); }
function pin(x,y,s,txt,c,k){ return k>0?g5(x,y,s*k,0,`<path d="M0 0 Q-40 -60 0 -90 Q40 -60 0 0Z" fill="${c}" ${P5}/><text y="-110" text-anchor="middle" ${MK} font-size="42" fill="#fff" stroke="${INK}" stroke-width="2">${txt}</text>`):""; }
function fireworks(t,t0,x,y,c){ if(t<t0) return ""; const p=((t-t0)*.7)%1; let g=""; for(let i=0;i<12;i++){ const a=i*30*Math.PI/180; g+=`<path d="M${x+Math.cos(a)*p*80} ${y+Math.sin(a)*p*80} L${x+Math.cos(a)*p*160} ${y+Math.sin(a)*p*160}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity="${1-p}"/>`; } return g; }
window.render=function(t){
  const night=`<rect x="-400" y="-400" width="1880" height="2720" fill="#1b2b5e"/><rect x="-400" y="${FL7}" width="1880" height="900" fill="#2b3f7a"/><path d="M-400 ${FL7} L1480 ${FL7}" ${P5} stroke="#0b1026"/>`;
  const shots=[
  beat(0,"none",(t)=>({m:night+fireworks(t,0,250,880,Y)+fireworks(t,.4,830,820,"#ff8787")+fireworks(t,.8,540,760,"#74c0fc")+who(540,t,"narrator","up",{e:"happy",m:"grin"}),scr:ov(t,0,"twenty",1500,"26 HOURS!",130,Y)}),{z:1.12}),
  beat(1,"none",(t)=>({m:night+globe(540,1240,1.05,t,.1)+pin(730,1110,1.2,"FIRST!",GRN,clamp((t-WF(1,"first"))*3))+fireworks(t,WF(1,"midnight"),760,900,Y),scr:ov(t,1,"kiribati",430,"KIRIBATI (LINE ISLANDS)",72,"#fff")+ovc(t,1,"first",560,"FIRST TO MIDNIGHT",68,INK,Y)})),
  beat(2,"none",(t)=>({m:night+globe(540,1240,1.05,t,.85)+pin(360,1120,1.2,"LAST(ISH)",RED,clamp((t-WF(2,"last"))*3)),scr:ov(t,2,"samoa",430,"AMERICAN SAMOA",86,"#fff")+ovc(t,2,"day",560,"ABOUT A DAY LATER",66,INK,Y)})),
  beat(3,"none",(t)=>({m:night+water(t,"#0b2545")+g5(540,1150,1.4,0,`<ellipse rx="160" ry="40" fill="#e9d8a6" ${P5}/><path d="M-40 -30 L-40 -110 M-40 -110 Q0 -130 30 -100" fill="none" ${P5}/>`)+(t>WF(3,"last")?pin(540,1080,1.2,"LAST!",RED,1):""),scr:ov(t,3,"baker",430,"BAKER ISLAND",96,"#fff")+ovc(t,3,"uninhabited",560,"NOBODY LIVES THERE",66,INK,Y)})),
  beat(4,"none",(t)=>({m:night+fireworks(t,S(4),250,860,Y)+fireworks(t,S(4)+.5,830,820,"#ff8787")+who(540,t,"narrator",poseAt6(t,[[0,"up"],[WF(4,"follow"),"pointUp"]]),{e:"happy",m:"grin"})+confetti(t,S(4)),scr:ov(t,4,"happy",430,"HAPPY NEW YEAR!",100,Y)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("NEW YEAR LASTS","26 HOURS",Y),S(1)-.15);
};
