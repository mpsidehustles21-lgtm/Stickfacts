// Wow: Marie Curie's notebooks are still radioactive (2 Nobels in 2 sciences)
function notebook(x,y,s,t,glow){ let g=(glow?`<circle r="200" fill="#8ce99a" opacity="${.3+.15*Math.sin(t*6)}" filter="url(#b12)"/>`:"")+`<rect x="-120" y="-150" width="240" height="300" rx="10" fill="#e9d8a6" ${P5}/><path d="M-90 -100 L90 -100 M-90 -60 L70 -60 M-90 -20 L80 -20 M-90 20 L60 20" stroke="#868e96" stroke-width="5"/>`;
  if(glow) g+=`<g transform="translate(70 90) scale(.6)"><circle r="18" fill="${INK}"/>`+[0,120,240].map(a=>`<path d="M0 0 L${Math.cos((a-30)*Math.PI/180)*80} ${Math.sin((a-30)*Math.PI/180)*80} A80 80 0 0 1 ${Math.cos((a+30)*Math.PI/180)*80} ${Math.sin((a+30)*Math.PI/180)*80}Z" fill="${Y}" ${P5} stroke-width="4"/>`).join("")+`</g>`;
  return g5(x,y,s,Math.sin(t*2)*3,g); }
function medal(x,y,s,txt){ return g5(x,y,s,0,`<path d="M-30 -140 L0 -60 L30 -140" fill="none" stroke="${RED}" stroke-width="14"/><circle r="70" fill="${Y}" ${P5}/><text y="16" text-anchor="middle" ${MK} font-size="40" fill="${INK}">${txt}</text>`); }
function leadbox(x,y,s,open){ return g5(x,y,s,0,`<rect x="-170" y="-90" width="340" height="180" rx="10" fill="#868e96" ${P5}/><text y="20" text-anchor="middle" ${MK} font-size="50" fill="#fff">LEAD</text>`+(open?"":`<rect x="-180" y="-120" width="360" height="40" rx="8" fill="#adb5bd" ${P5}/>`)); }
window.render=function(t){
  const shots=[
  beat(0,"indoor",(t)=>({m:notebook(540,1120,1.4,t,true)+shock(880,t,"sceptic",{s:.9}),scr:ov(t,0,"still",1500,"STILL RADIOACTIVE!",100,GRN)}),{z:1.12}),
  beat(1,"indoor",(t)=>{ const ph=WF(1,"physics"), ch=WF(1,"chemistry"); return {m:(t>ph?medal(330,1050,1.4,"1903"):"")+(t>ch?medal(750,1050,1.4,"1911"):""),scr:ov(t,1,"two",430,"2 NOBEL PRIZES",100,INK)+ovc(t,1,"only",560,"ONLY PERSON IN 2 SCIENCES",58,INK,Y)}; }),
  beat(2,"indoor",(t)=>({m:g5(380,1150,1,0,`<rect x="-60" y="-80" width="120" height="160" rx="20" fill="#e3fafc" ${P5}/><rect x="-60" y="-10" width="120" height="90" rx="10" fill="#8ce99a" opacity="${.6+.3*Math.sin(t*6)}"/>`)+who(800,t,"narrator","hold",{e:"dot",m:"smile"}),scr:ov(t,2,"radium",430,"RADIUM & POLONIUM",80,GRN)+ov(t,2,"no",560,"NO PROTECTION",96,RED)})),
  beat(3,"indoor",(t)=>{ const wv=WF(3,"waiver"); return {m:leadbox(380,FL7-90,1.1,true)+notebook(380,FL7-260,.8,t,true)+who(820,t,"sceptic",t>wv?"hold":"idle",{e:"wide",m:"o"}),scr:ov(t,3,"lead",430,"LEAD-LINED BOXES",90,INK)+ovc(t,3,"waiver",560,"SIGN A WAIVER FIRST",66,"#fff",RED)}; }),
  beat(4,"day",(t)=>({m:notebook(330,1150,.8,t,true)+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(4,"follow"),"pointUp"]])),scr:ov(t,4,"sign",430,"WOULD YOU SIGN IT?",86,RED)+followSign(t,4)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("HER NOTEBOOKS ARE","STILL RADIOACTIVE",GRN),S(1)-.15);
};
