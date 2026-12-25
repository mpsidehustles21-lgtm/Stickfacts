// Weird Animal Fact #5: crows (Univ. of Washington mask study, tools, "funerals", gifts)
function crow(x,y,s,t,o){ o=o||{}; const fl=o.flap?Math.sin(t*14)*30:0, cw=o.caw&&Math.sin(t*9)>0; return g5(x,y,s*(o.flip?-1:1),0,
  `<path d="M-60 0 Q-70 -80 0 -90 Q60 -90 80 -40 L130 -30 L80 -10 Q70 30 20 40 L-80 60 L-120 90 L-90 40Z" fill="#212529" ${P5}/>`+
  `<path d="M-20 -30 Q-80 ${-60-fl} -140 ${-20-fl} Q-80 0 -20 10Z" fill="#343a40" ${P5}/>`+(cw?`<path d="M80 -40 L140 -60 M80 -20 L140 -5" stroke="${INK}" stroke-width="6"/>`:"")+
  `<circle cx="40" cy="-55" r="10" fill="#fff"/><circle cx="43" cy="-55" r="5" fill="${INK}"/>`+(o.angry?`<path d="M25 -75 L58 -65" stroke="#fff" stroke-width="6"/>`:"")+`<path d="M-10 40 L-20 90 M20 38 L20 90" stroke="${INK}" stroke-width="6"/>`); }
function mask(x,y,s){ return g5(x,y,s,0,`<ellipse rx="70" ry="90" fill="#e9ecef" ${P5}/><ellipse cx="-28" cy="-15" rx="16" ry="10" fill="${INK}"/><ellipse cx="28" cy="-15" rx="16" ry="10" fill="${INK}"/><path d="M-30 40 Q0 20 30 40" fill="none" ${P5}/>`); }
window.render=function(t){
  const shots=[
  beat(0,"day",(t)=>({m:who(540,t,"sceptic","up",{e:"wide",m:"o",brow:1})+crow(250,1000,.85,t,{caw:1,angry:1})+crow(830,960,.85,t,{caw:1,angry:1,flip:1})+crow(560,880,.7,t,{flap:1}),scr:ov(t,0,"grudge",1500,"THEY REMEMBER YOU",96,RED)}),{z:1.12}),
  beat(1,"day",(t)=>{ const yr=WF(1,"years"); return {m:who(560,t,"narrator",t>yr?"flail":"idle",{e:"dot",m:"smile"})+mask(560,FL7-400,.75)+(t>yr?crow(260,900,.9,t,{caw:1,angry:1})+crow(860,880,.9,t,{caw:1,angry:1,flip:1}):""),scr:numSlam(t,1)+ov(t,1,"mask",430,"THE MASK EXPERIMENT",80,INK)+ov(t,1,"years",560,"YEARS LATER: SCOLDED!",76,RED)}; }),
  beat(2,"day",(t)=>({m:crow(260,1150,.85,t,{caw:1})+crow(560,1110,.85,t,{angry:1})+crow(830,1150,.85,t,{angry:1,flip:1})+g5(260,1010,.6,0,`<text text-anchor="middle" ${MK} font-size="60" fill="${INK}">"THAT ONE!"</text>`),scr:numSlam(t,2)+ov(t,2,"taught",430,"THEY TAUGHT EACH OTHER",76,INK)+ovc(t,2,"hate",560,"WHO TO HATE",76,"#fff",RED)})),
  beat(3,"day",(t)=>{ const hk=WF(3,"hooks"); return {m:crow(420,1150,1.2,t)+`<path d="M560 1100 L700 ${t>hk?1040:1100} ${t>hk?"q30 -10 20 30":""}" fill="none" stroke="#a9744f" stroke-width="10" stroke-linecap="round"/>`+`<rect x="700" y="1150" width="140" height="200" fill="#d0ebff" opacity=".6" ${P5}/>`,scr:numSlam(t,3)+ov(t,3,"tools",430,"THEY MAKE TOOLS",96,INK)+ovc(t,3,"hooks",560,"STICKS → HOOKS",72,INK,Y)}; }),
  beat(4,"dusk",(t)=>({m:g5(540,1290,1,0,`<path d="M-90 0 Q-80 -50 0 -50 Q60 -50 90 -10 L-90 20Z" fill="#495057" ${P5}/><path d="M-20 -30 l10 10 m0 -10 l-10 10" stroke="#fff" stroke-width="4"/>`)+crow(250,1180,.8,t)+crow(830,1180,.8,t,{flip:1})+crow(400,1040,.6,t,{flip:1})+crow(700,1040,.6,t),scr:numSlam(t,4)+ov(t,4,"dead",430,"CROW 'FUNERALS'",96,INK)+ovc(t,4,"danger",560,"LEARNING THE DANGER",66,INK,Y)})),
  beat(5,"day",(t)=>({m:crow(380,1150,1,t)+[0,1,2].map(i=>`<circle cx="${520+i*40}" cy="1230" r="14" fill="${["#ffd43b","#4dabf7","#adb5bd"][i]}" ${P5} stroke-width="4"/>`).join("")+who(820,t,"sceptic","up",{e:"happy",m:"grin"}),scr:numSlam(t,5)+ov(t,5,"gifts",430,"LITTLE GIFTS!",110,GRN)})),
  beat(6,"day",(t)=>({m:crow(380,1100,.7,t,{caw:1})+who(840,t,"narrator",poseAt6(t,[[0,"point"],[WF(6,"follow"),"pointUp"]])),scr:ov(t,6,"nice",430,"BE NICE TO CROWS",90,RED)+followSign(t,6)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("CROWS NEVER FORGET","YOUR FACE",RED),S(1)-.15);
};
