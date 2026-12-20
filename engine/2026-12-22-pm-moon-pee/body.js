function moonG(t){ return `<path d="M-500 ${FL7-20} ${[...Array(22)].map((_,i)=>`Q${-460+i*100} ${FL7-40+H6(i)*30} ${-400+i*100} ${FL7-20}`).join(" ")} L1600 2600 L-500 2600Z" fill="#dee2e6" ${P5}/>`+[[120,1500,40],[700,1560,60],[400,1700,30],[950,1450,26]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.35}" fill="#ced4da" stroke="${INK}" stroke-width="5"/>`).join("")+`<g transform="translate(860 300)"><circle r="70" fill="#4dabf7" ${P5}/><path d="M-30 -30 q20 -10 30 10 q-10 20 -30 10Z" fill="#69db7c" stroke="${INK}" stroke-width="4"/></g>`; }
function astro(x,s,t,o){ return guy6({x,y:FL7,s,t,...o})+helmet7(x,FL7,s)+`<rect x="${x-26*s}" y="${FL7-200*s}" width="${52*s}" height="${70*s}" rx="${8*s}" fill="#f1f3f5" stroke="${INK}" stroke-width="5"/>`; }
function drop(x,y,s){ return g5(x,y,s,0,`<path d="M0 -40 Q30 0 22 18 Q0 40 -22 18 Q-30 0 0 -40Z" fill="#ffe066" ${P5} stroke-width="6"/>`); }
function flag(x,y,s,t){ let st=""; for(let i=0;i<5;i++) st+=`<rect x="0" y="${-200+i*20}" width="150" height="10" fill="${RED}"/>`; return g5(x,y,s,0,`<path d="M0 0 L0 -220" ${P5}/><rect x="0" y="-210" width="150" height="100" fill="#fff" ${P5} stroke-width="5"/>`+st+`<rect x="0" y="-210" width="60" height="50" fill="${BLU}" stroke="${INK}" stroke-width="4"/>`); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"space",cam:[{t:0,x:540,y:960,z:1.04},{t:s1,x:560,y:940,z:1.14}],draw:(t)=>{
    const st=WF(0,"step"), pe=WF(0,"pee");
    let m=moonG(t)+astro(300,1.3,t,{who:"narrator",arms:poseAt6(t,[[0,"wave"]]),legs:t<st?"walk":"stand",lt:t,face:{e:"happy",m:"grin"}});
    m+=`<ellipse cx="360" cy="${FL7+20}" rx="34" ry="12" fill="#adb5bd" opacity="${vis(t,st)}"/>`+tag6(300,1100,330,FL7+10,"FIRST STEP","#fff",vis(t,st),44);
    m+=astro(760,1.3,t,{who:"sceptic",flip:true,arms:poseAt6(t,[[0,"idle"],[pe,"hips"]]),face:t<pe?{e:"dot",m:"smile"}:{e:"shut",m:"smile"},squash:t>pe?Math.sin(t*3)*.06:0});
    m+=pop5(780,1100,vis(t,pe),tag6(780,1100,780,1150,"FIRST PEE",Y,1,44))+(t>pe?drop(900,900,1):"");
    return {m}; }},
  {t:s1,kind:"space",cam:[{t:s1,x:560,y:900,z:1.2},{t:s2,x:560,y:880,z:1.3}],draw:(t)=>{
    const gr=WF(1,"ground"), bg=WF(1,"bag");
    let m=moonG(t)+astro(560,1.5,t,{who:"sceptic",arms:poseAt6(t,[[0,"hips"],[bg,"thumb"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(320,1300,vis(t,gr),`<ellipse cx="320" cy="1330" rx="90" ry="26" fill="#ffe066" opacity=".6"/>`+ink(320,1310,"✗",150,RED,{stroke:true}));
    return {m,scr:pop5(860,1300,vis(t,bg),`<circle cx="860" cy="1300" r="150" fill="#e7f5ff" ${P5} stroke-width="9"/><path d="M810 1240 Q810 1380 860 1390 Q910 1380 910 1240Z" fill="#ffe066" ${P5}/>`+ink(860,1500,"IN A BAG",52,INK,{stroke:true}))}; }},
  {t:s2,kind:"indoor",cam:[{t:s2,x:540,y:900,z:1.05},{t:s3,x:540,y:880,z:1.14}],draw:(t)=>{
    let m=`<rect x="160" y="440" width="760" height="860" rx="14" fill="#1971c2" ${P5}/>`+[...Array(9)].map((_,i)=>`<path d="M${160+i*95} 440 L${160+i*95} 1300 M160 ${440+i*107} L920 ${440+i*107}" stroke="#74c0fc" stroke-width="2"/>`).join("");
    m+=g5(540,1150,1.6,0,`<circle cx="0" cy="-400" r="70" fill="none" stroke="#fff" stroke-width="5"/><path d="M0 -330 L0 -150 M0 -300 L-80 -200 M0 -300 L80 -200 M0 -150 L-60 0 M0 -150 L60 0" stroke="#fff" stroke-width="6" fill="none"/><path d="M0 -150 Q40 -120 50 -60" stroke="#ffe066" stroke-width="6" fill="none" stroke-dasharray="10 8"/><rect x="30" y="-70" width="44" height="70" rx="8" fill="none" stroke="#ffe066" stroke-width="6"/>`);
    m+=tag6(780,620,630,1060,"URINE COLLECTION",Y,vis(t,WF(2,"collection")),44)+ink(540,520,"APOLLO SUIT",56,"#fff");
    return {m}; }},
  {t:s3,kind:"indoor",cam:[{t:s3,x:540,y:960,z:1.04},{t:s4,x:540,y:960,z:1.12}],draw:(t)=>{
    const ow=WF(3,"own");
    let m=`<rect x="200" y="460" width="680" height="500" rx="20" fill="#343a40" ${P5}/><rect x="240" y="500" width="600" height="420" fill="#1b1f3b"/>`+`<g transform="translate(540 900) scale(.55) translate(-540 -1380)">${moonG(t)}${flag(380,FL7,1,t)}${astro(680,1,t,{who:"sceptic",arms:POSES.hips,face:{e:"shut",m:"smile"}})}</g>`;
    m+=pop5(540,440,vis(t,WF(3,"history")),ink(540,440,"HISTORY!",70,INK,{stroke:true}));
    [260,540,820].forEach((x,i)=>{ m+=guy6({x,y:FL7+200,s:1,t,who:i===1?"narrator":"sceptic",seed:i+3,arms:poseAt6(t,[[0,"cheer"]]),face:{e:"wide",m:"o"},legs:"stand"}); });
    m+=pop5(760,560,vis(t,ow),bub5(780,560,"...his own",1,50,[-60,90]));
    return {m}; }},
  {t:s4,kind:"space",cam:[{t:s4,x:540,y:960,z:1.1},{t:END,x:560,y:940,z:1.2}],draw:(t)=>{
    const fo=WF(4,"follow");
    let m=moonG(t)+flag(820,FL7,1,t)+astro(430,1.5,t,{who:"narrator",arms:poseAt6(t,[[0,"pointUp"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(540,620,vis(t,fo),sign(540,620,1,"FOLLOW +",66,Y,-5));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("FIRST STEP: ARMSTRONG","FIRST PEE: ALDRIN",RED),S(1)-.15);
};
