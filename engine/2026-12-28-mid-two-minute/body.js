// Useful: the two-minute rule
function pile(x,y,s,n){ let g=""; for(let i=0;i<n;i++) g+=`<rect x="${-120+(i%3)*10}" y="${-i*44}" width="240" height="40" rx="6" fill="${["#fff","#ffe066","#d0ebff","#ffc9c9"][i%4]}" ${P5} stroke-width="4"/>`; return g5(x,y,s,0,g); }
function timer2(x,y,s,t,k){ const a=k*360; return g5(x,y,s,0,`<circle r="90" fill="#fff" ${P5}/><path d="M0 0 L0 -90 A90 90 0 ${a>180?1:0} 1 ${Math.sin(a*Math.PI/180)*90} ${-Math.cos(a*Math.PI/180)*90}Z" fill="${GRN}" opacity=".6"/><text y="18" text-anchor="middle" ${MK} font-size="50" fill="${INK}">2:00</text>`); }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:pile(380,FL7,1.3,9)+who(820,t,"sceptic","facepalm",{e:"half",m:"wavy"},{slump:.6}),scr:ov(t,0,"procrastination",1500,"TOO MUCH TO DO?",100,RED)}),{z:1.12}),
  beat(1,"indoor",(t)=>({m:timer2(380,1100,1.5,t,prog(t,S(1),E(1)))+who(820,t,"narrator","pointUp"),scr:ov(t,1,"two",430,"UNDER 2 MINUTES?",90,INK)+ov(t,1,"now",560,"DO IT NOW!",120,GRN)})),
  beat(2,"indoor",(t)=>{ const r=WF(2,"reply"), c=WF(2,"cup"), co=WF(2,"coat"); return {m:who(540,t,"sceptic",poseAt6(t,[[0,"point"],[c,"hold"],[co,"up"]]),{e:"happy",m:"grin"}),scr:ov(t,2,"reply",430,"✓ REPLY",86,GRN)+ov(t,2,"cup",540,"✓ DISHES",86,GRN)+ov(t,2,"coat",650,"✓ COAT",86,GRN)}; }),
  beat(3,"indoor",(t)=>{ const fl=WF(3,"feels"); return {m:pile(540,FL7,1.4,Math.max(1,10-Math.floor(Math.max(0,t-fl)*3))),scr:ov(t,3,"mountain",430,"A 'MOUNTAIN'...",96,INK)+ovc(t,3,"lots",560,"= LOTS OF 2-MINUTE JOBS",62,INK,Y)}; }),
  beat(4,"day",(t)=>({m:timer2(330,1100,1,t,(t*.3)%1)+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"thing",430,"WHAT'S YOURS?",96,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THE 2-MINUTE RULE","KILLS PROCRASTINATION",GRN),S(1)-.15);
};
