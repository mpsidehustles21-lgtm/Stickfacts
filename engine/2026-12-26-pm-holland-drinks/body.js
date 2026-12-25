// Wow: an actor stocked a film set with his own (unnamed) drinks brand. No brand names, logos or costumes on screen.
function shelf(x,y,s,full,t){ let g=`<rect x="-280" y="-320" width="560" height="340" fill="#e9d8a6" ${P5}/><path d="M-280 -210 L280 -210 M-280 -100 L280 -100" ${P5}/>`;
  if(full) for(let r=0;r<3;r++) for(let i=0;i<9;i++) g+=`<rect x="${-260+i*58}" y="${-310+r*110}" width="40" height="${r?90:90}" rx="8" fill="#4dabf7" stroke="${INK}" stroke-width="4"/><rect x="${-260+i*58}" y="${-280+r*110}" width="40" height="22" fill="#fff"/>`;
  else for(let i=0;i<3;i++) g+=`<rect x="${-200+i*180}" y="-310" width="60" height="90" rx="6" fill="#ced4da" stroke="${INK}" stroke-width="4"/>`;
  return g5(x,y,s,0,g); }
function camera(x,y,s){ return g5(x,y,s,0,`<rect x="-90" y="-60" width="180" height="120" rx="12" fill="#343a40" ${P5}/><circle cx="-40" cy="-90" r="34" fill="#495057" ${P5}/><circle cx="40" cy="-90" r="34" fill="#495057" ${P5}/><path d="M90 -20 L150 -50 L150 40 L90 10Z" fill="#495057" ${P5}/><path d="M-20 60 L-60 200 M20 60 L60 200" ${P5}/>`); }
function cart(x,y,s){ return g5(x,y,s,0,`<path d="M-120 -100 L120 -100 L100 0 L-100 0Z" fill="none" ${P5}/><circle cx="-70" cy="30" r="20" fill="none" ${P5}/><circle cx="70" cy="30" r="20" fill="none" ${P5}/>`+[...Array(8)].map((_,i)=>`<rect x="${-100+i*25}" y="-150" width="20" height="55" rx="5" fill="#4dabf7" stroke="${INK}" stroke-width="3"/>`).join("")); }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:shelf(400,FL7-40,1,true,t)+camera(860,1150,.9)+who(700,t,"narrator","hips",{e:"happy",m:"smirk"},{s:1}),scr:ov(t,0,"own",1500,"FREE ADVERT?!",110,RED)}),{z:1.12}),
  beat(1,"indoor",(t)=>({m:g5(380,1150,1.6,0,`<rect x="-40" y="-110" width="80" height="220" rx="16" fill="#4dabf7" ${P5}/><rect x="-40" y="-40" width="80" height="50" fill="#fff" ${P5} stroke-width="4"/><text y="-5" text-anchor="middle" ${MK} font-size="22" fill="${INK}">0.0%</text>`)+who(800,t,"narrator","present"),scr:ov(t,1,"company",430,"HE CO-FOUNDED A DRINKS BRAND",64,INK)+ovc(t,1,"non",560,"ALCOHOL-FREE BEER",72,INK,Y)})),
  beat(2,"indoor",(t)=>({m:shelf(400,FL7-40,1,false,t)+camera(860,1150,.8)+who(700,t,"narrator","facepalm",{e:"wide",m:"o",brow:1},{s:1}),scr:ov(t,2,"reshoots",430,"RESHOOTS...",96,INK)+ov(t,2,"didn",560,"NONE OF HIS DRINKS!",86,RED)})),
  beat(3,"indoor",(t)=>{ const sh=WF(3,"shelves"); return {m:(t<sh?cart(lerp(150,420,prog(t,S(3),sh)),FL7-40,1.2)+who(lerp(320,600,prog(t,S(3),sh)),t,"sceptic","point",{e:"happy",m:"grin"},{legs:"run",lt:t}):shelf(400,FL7-40,1,true,t)),scr:ov(t,3,"brother",430,"SENT HIS BROTHER SHOPPING",72,INK)+ov(t,3,"shelves",560,"STRAIGHT ONTO THE SHELVES!",72,GRN)+flash(t,sh)}; }),
  beat(4,"indoor",(t)=>({m:shelf(400,FL7-40,1,true,t)+who(820,t,"narrator","shrug",{e:"happy",m:"smirk"}),scr:ov(t,4,"deal",430,"NOT A PAID DEAL",90,INK)+ovc(t,4,"plain",560,"HIDING IN PLAIN SIGHT",66,"#fff",RED)})),
  beat(5,"day",(t)=>({m:who(330,t,"sceptic","think",{e:"dot",m:"smile"})+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(5,"follow"),"pointUp"]])),scr:ov(t,5,"spotted",430,"WOULD YOU HAVE SPOTTED IT?",68,RED)+followSign(t,5)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("AN ACTOR SNUCK HIS","OWN DRINKS INTO A FILM",RED),S(1)-.15);
};
