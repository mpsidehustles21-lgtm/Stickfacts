// Weird Animal Fact #4: mantis shrimp (length test)
function mantis(x,y,s,t,o){ o=o||{}; const pk=o.punch||0, cols=["#20c997","#51cf66","#fcc419","#ff922b","#ff6b6b","#4dabf7"]; let g="";
  // tail fan (right) -> segments -> head (left). Faces left; the club shoots left.
  g+=`<path d="M230 0 L320 -70 L340 0 L320 70Z" fill="#4dabf7" ${P5}/>`;
  for(let i=5;i>=0;i--) g+=`<ellipse cx="${200-i*62}" cy="${Math.sin(i*.6+t*2)*6}" rx="56" ry="${62+i*4}" fill="${cols[i]}" ${P5}/>`;
  g+=`<path d="M-150 -40 Q-260 -60 -280 0 Q-260 50 -150 40Z" fill="#20c997" ${P5}/>`;
  for(const [ex,ey] of [[-240,-150],[-200,-160]]) g+=`<path d="M-230 -40 L${ex} ${ey+20}" stroke="${INK}" stroke-width="7"/><ellipse cx="${ex}" cy="${ey}" rx="22" ry="30" fill="#ffd43b" ${P5} stroke-width="5"/><path d="M${ex-18} ${ey} L${ex+18} ${ey}" stroke="${INK}" stroke-width="6"/>`;
  g+=`<path d="M-270 -20 Q-330 -90 -360 -110 M-265 -10 Q-340 -50 -380 -50" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const cx=-250-pk*170, cy=70; g+=`<path d="M-180 50 L-220 110 L${cx+30} ${cy+20}" fill="none" stroke="#ff6b6b" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M-180 50 L-220 110 L${cx+30} ${cy+20}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" opacity=".0"/><circle cx="${cx}" cy="${cy+20}" r="30" fill="#ff6b6b" ${P5}/>`;
  if(pk>.8) g+=`<path d="M${cx-40} ${cy+20} l-60 -40 M${cx-40} ${cy+20} l-70 0 M${cx-40} ${cy+20} l-60 40" stroke="${Y}" stroke-width="10" stroke-linecap="round"/>`;
  for(let i=0;i<4;i++) g+=`<path d="M${120-i*60} 60 l-10 50" stroke="${INK}" stroke-width="6"/>`;
  return g5(x,y,s,0,g); }
function bubble(x,y,r,t,k){ return k>0?`<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="#e7f5ff" stroke-width="8"/>`+(k>.8?`<circle cx="${x}" cy="${y}" r="${r*.5}" fill="#fff9db" opacity="${(k-.8)*5}"/>`:""):""; }
function glass(x,y,s,crack){ let g=`<rect x="-160" y="-200" width="320" height="400" fill="#d0ebff" opacity=".5" ${P5}/>`; if(crack) g+=`<path d="M0 0 L60 -90 M0 0 L-70 -70 M0 0 L80 60 M0 0 L-50 100 M0 0 L-100 10" stroke="${INK}" stroke-width="5"/>`; return g5(x,y,s,0,g); }
function eyecol(x,y,n,col){ let g=""; for(let i=0;i<n;i++) g+=`<rect x="${x-n*22+i*44}" y="${y}" width="36" height="80" rx="8" fill="hsl(${i*360/n},80%,60%)" ${P5} stroke-width="4"/>`; return g; }
window.render=function(t){
  const sea="#0b4f6c";
  const shots=[
  beat(0,"none",(t)=>{ const pp=WF(0,"powerful"), k=clamp((t-pp)*6); return {m:water(t,sea)+mantis(640,1150,1.05,t,{punch:k})+bubble(230,1220,120,t,k),scr:ov(t,0,"powerful",1500,"POW!",150,Y)+flash(t,pp)}; },{z:1.12}),
  beat(1,"none",(t)=>{ const e=WF(1,"eighty"); return {m:water(t,sea)+mantis(640,1150,1,t,{punch:clamp((t-e)*6)}),scr:numSlam(t,1)+ovc(t,1,"eighty",430,"~80 KM/H",90,INK,Y)+ov(t,1,"blink",560,"FASTER THAN A BLINK",76,"#fff")}; }),
  beat(2,"none",(t)=>{ const bo=WF(2,"boil"), fl=WF(2,"flash"); return {m:water(t,sea)+mantis(680,1150,1,t,{punch:1})+bubble(260,1220,140,t,clamp((t-bo)*1.5)),scr:numSlam(t,2)+ov(t,2,"boil",430,"THE WATER 'BOILS'",86,"#fff")+ovc(t,2,"flash",560,"FLASH + SECOND HIT",66,INK,Y)+flash(t,fl)}; }),
  beat(3,"indoor",(t)=>{ const aq=WF(3,"aquarium"); return {m:glass(380,1120,1,t>aq+.3)+mantis(800,1150,.75,t,{punch:clamp((t-aq)*5)}),scr:numSlam(t,3)+ov(t,3,"aquarium",430,"CRACKS GLASS!",110,RED)+ovc(t,3,"plastic",560,"KEPT IN PLASTIC TANKS",62,INK,Y)}; }),
  beat(4,"indoor",(t)=>{ const sx=WF(4,"sixteen"), th=WF(4,"three"); return {m:(t>sx?eyecol(540,1000,12):"")+(t>th?eyecol(540,1200,3):""),scr:numSlam(t,4)+ov(t,4,"sixteen",430,"UP TO 16 COLOUR SENSORS",72,INK)+ov(t,4,"three",560,"YOU: 3",100,Y)}; },{z:1.15}),
  beat(5,"indoor",(t)=>{ const ws=WF(5,"worse"); return {m:`<rect x="250" y="980" width="200" height="200" fill="hsl(200,70%,55%)" ${P5}/><rect x="630" y="980" width="200" height="200" fill="hsl(204,70%,55%)" ${P5}/>`+ink(540,1100,"=?",80,INK)+(t>ws?who(540,FL7,"sceptic","hips",{e:"happy",m:"smirk"},{s:.8}):""),scr:numSlam(t,5)+ov(t,5,"worse",430,"WORSE THAN YOU!",100,RED)+ovc(t,5,"similar",560,"AT SIMILAR COLOURS",66,INK,Y)}; }),
  beat(6,"day",(t)=>({m:mantis(360,1100,.55,t,{punch:Math.abs(Math.sin(t*3))})+who(840,t,"narrator",poseAt6(t,[[0,"point"],[WF(6,"follow"),"pointUp"]])),scr:ov(t,6,"which",430,"WHICH ONE GOT YOU?",84,RED)+followSign(t,6)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THE STRONGEST PUNCH","IN THE OCEAN",RED),S(1)-.15);
};
