// Wow: botanically bananas are berries, strawberries aren't
function banana(x,y,s,r){ return g5(x,y,s,r||0,`<path d="M-120 -40 Q0 100 130 -60 Q140 -40 120 -20 Q0 140 -130 -20Z" fill="#ffd43b" ${P5}/><path d="M125 -55 l15 -15" ${P5}/>`); }
function straw(x,y,s,r){ let g=`<path d="M0 90 Q-90 20 -70 -40 Q0 -70 70 -40 Q90 20 0 90Z" fill="#fa5252" ${P5}/><path d="M-50 -45 L-20 -80 L0 -55 L20 -80 L50 -45" fill="#51cf66" ${P5}/>`; for(let i=0;i<9;i++) g+=`<ellipse cx="${-40+(i%3)*40}" cy="${-10+Math.floor(i/3)*30}" rx="5" ry="8" fill="#ffd43b"/>`; return g5(x,y,s,r||0,g); }
function fruit(x,y,s,c){ return g5(x,y,s,0,`<circle r="60" fill="${c}" ${P5}/>`); }
function badge(x,y,s,txt,c){ return g5(x,y,s,-6,`<rect x="-150" y="-45" width="300" height="90" rx="20" fill="${c}" ${P5}/><text y="20" text-anchor="middle" ${MK} font-size="52" fill="#fff">${txt}</text>`); }
window.render=function(t){
  const shots=[
  beat(0,"day",(t)=>{ const ar=WF(0,"arent"); return {m:banana(330,1050,1.4,-10)+straw(780,1050,1.4)+(t>WF(0,"berries")?badge(330,1250,1,"BERRY ✓",GRN):"")+(t>ar?badge(780,1250,1,"NOT ✗",RED):""),scr:ov(t,0,"arent",1500,"WAIT, WHAT?!",120,RED)}; },{z:1.12}),
  beat(1,"day",(t)=>({m:g5(330,1100,1.4,0,`<path d="M0 0 L0 120" stroke="#2f9e44" stroke-width="10"/><circle r="40" fill="#ffd43b" ${P5}/>`+[0,72,144,216,288].map(a=>`<ellipse cx="${Math.cos(a*Math.PI/180)*60}" cy="${Math.sin(a*Math.PI/180)*60}" rx="34" ry="22" fill="#fff" ${P5} stroke-width="4" transform="rotate(${a} ${Math.cos(a*Math.PI/180)*60} ${Math.sin(a*Math.PI/180)*60})"/>`).join(""))+g5(780,1100,1.4,0,`<circle r="80" fill="#fcc2d7" ${P5}/><ellipse cx="-20" cy="0" rx="10" ry="16" fill="${INK}"/><ellipse cx="20" cy="10" rx="10" ry="16" fill="${INK}"/>`),scr:ov(t,1,"one",430,"FROM ONE FLOWER",90,INK)+ovc(t,1,"inside",560,"SEEDS INSIDE",76,INK,Y)})),
  beat(2,"day",(t)=>{ const b=WF(2,"bananas"), g=WF(2,"grapes"), to=WF(2,"tomatoes"), av=WF(2,"avocados"); return {m:(t>b?banana(250,1000,.9):"")+(t>g?fruit(560,960,1,"#9775fa"):"")+(t>to?fruit(830,1000,1,"#fa5252"):"")+(t>av?g5(540,1250,1.3,0,`<ellipse rx="70" ry="95" fill="#5c940d" ${P5}/><ellipse cy="15" rx="48" ry="68" fill="#d8f5a2"/><circle cy="30" r="28" fill="#a9744f" ${P5}/>`):""),scr:ov(t,2,"avocados",430,"ALL BERRIES!",110,GRN)}; }),
  beat(3,"day",(t)=>({m:straw(540,1100,2.2,Math.sin(t*3)*4)+(t>WF(3,"count")?badge(540,1330,1.1,"DISQUALIFIED",RED):""),scr:ov(t,3,"outside",430,"SEEDS ON THE OUTSIDE",80,INK)})),
  beat(4,"day",(t)=>({m:banana(300,1050,1,Math.sin(t*5)*10)+straw(540,1000,.9,-Math.sin(t*5)*10)+who(820,t,"narrator",poseAt6(t,[[0,"shrug"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"chaos",430,"BOTANY IS CHAOS",96,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("BANANAS ARE BERRIES","STRAWBERRIES AREN'T",Y),S(1)-.15);
};
