// Wow: acacia trees warn each other (tannins + ethylene, giraffes walk into the wind)
function acacia(x,y,s,t,bitter){ const c=bitter?"#9c6b3f":"#69db7c"; return g5(x,y,s,0,`<path d="M-10 0 L-6 -220 Q-60 -260 -120 -270 M-6 -220 Q40 -270 110 -280 M-6 -150 L10 -220" fill="none" ${P5} stroke-width="12"/>`+
  `<path d="M-230 -270 Q-200 -340 -60 -340 Q20 -380 120 -350 Q240 -340 230 -280 Q100 -250 -40 -260 Q-180 -250 -230 -270Z" fill="${c}" ${P5}/>`+(bitter?`<text x="0" y="-285" text-anchor="middle" ${MK} font-size="40" fill="#fff">YUCK</text>`:"")); }
function giraffe(x,y,s,t,eat){ const nk=eat?-10:0; return g5(x,y,s,0,`<path d="M-80 -150 L-80 0 M-40 -150 L-40 0 M50 -150 L50 0 M90 -150 L90 0" ${P5} stroke-width="10"/><ellipse cx="5" cy="-180" rx="120" ry="55" fill="#ffd43b" ${P5}/>`+
  `<g transform="rotate(${nk} -80 -200)"><path d="M-90 -200 L-150 -440 L-110 -450 L-50 -210Z" fill="#ffd43b" ${P5}/><ellipse cx="-160" cy="-460" rx="45" ry="28" fill="#ffd43b" ${P5}/><circle cx="-160" cy="-470" r="6" fill="${INK}"/><path d="M-145 -490 l0 -25 M-125 -488 l4 -24" ${P5} stroke-width="6"/>`+(eat?`<path d="M-205 -455 q12 8 0 16" stroke="${INK}" stroke-width="4" fill="none"/>`:"")+`</g>`+
  [[-30,-190],[40,-170],[0,-205],[-120,-330]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="13" fill="#e8590c" opacity=".7"/>`).join("")); }
function gas(t,x0,x1,y,k){ let g=""; for(let i=0;i<8;i++){ const p=((t*.4+i*.125)%1)*k; g+=`<path d="M${lerp(x0,x1,p)} ${y+Math.sin(p*9+i)*30} q20 -20 40 0 q20 20 40 0" fill="none" stroke="#b197fc" stroke-width="6" opacity="${.8*(1-p)}"/>`; } return g; }
function wind(x,y,t){ return [0,1,2].map(i=>`<path d="M${x+((t*200+i*120)%300)} ${y+i*50} l120 0 m-20 -14 l20 14 l-20 14" fill="none" stroke="#74c0fc" stroke-width="7" stroke-linecap="round"/>`).join(""); }
window.render=function(t){
  const shots=[
  beat(0,"savanna",(t)=>({m:acacia(300,FL7,1,t,false)+acacia(800,FL7,.9,t,false)+gas(t,350,760,980,1)+shock(560,t,"sceptic",{s:.9}),scr:ov(t,0,"warn",1500,"TREES TALK?!",120,PUR)}),{z:1.15}),
  beat(1,"savanna",(t)=>{ const tn=WF(1,"tannins"); return {m:acacia(380,FL7,1.1,t,t>tn)+giraffe(780,FL7,1,t,true),scr:ov(t,1,"giraffe",430,"CHOMP!",110,INK)+ovc(t,1,"tannins",560,"BITTER TANNINS",76,"#fff",BROWN6)}; }),
  beat(2,"savanna",(t)=>{ const et=WF(2,"ethylene"); return {m:acacia(250,FL7,.9,t,true)+acacia(850,FL7,.8,t,false)+gas(t,300,820,900,clamp((t-et)*.8+.2))+wind(380,1180,t),scr:ov(t,2,"ethylene",430,"A WARNING GAS",96,PUR)+ovc(t,2,"wind",560,"ETHYLENE ON THE WIND",64,INK,Y)}; }),
  beat(3,"savanna",(t)=>{ const bt=WF(3,"bitter"); return {m:acacia(250,FL7,.9,t,true)+acacia(800,FL7,.9,t,t>bt)+giraffe(560,FL7,.7,t,false),scr:ov(t,3,"bitter",430,"BITTER TOO!",110,RED)+ov(t,3,"before",560,"BEFORE THE GIRAFFE ARRIVES",64,INK)}; }),
  beat(4,"savanna",(t)=>({m:wind(80,1000,t)+giraffe(lerp(700,380,prog(t,S(4),E(4))),FL7,.85,t,false)+acacia(900,FL7,.7,t,true)+acacia(150,FL7,.8,t,false),scr:ov(t,4,"into",430,"WALK INTO THE WIND",88,BLU)+ovc(t,4,"message",560,"TREES THAT DIDN'T GET THE MESSAGE",50,INK,Y)}),{dx:-40}),
  beat(5,"day",(t)=>({m:acacia(330,FL7,.9,t,false)+who(820,t,"narrator",poseAt6(t,[[0,"point"],[WF(5,"follow"),"pointUp"]])),scr:ov(t,5,"trees",430,"DID YOU KNOW?",96,RED)+followSign(t,5)}),{z:1.15}),
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("THESE TREES","WARN EACH OTHER",GRN),S(1)-.15);
};
const BROWN6="#9c6b3f";
