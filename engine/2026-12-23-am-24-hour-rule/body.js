function meter(x,y,k,lab){ return `<rect x="${x-60}" y="${y-420}" width="120" height="420" rx="20" fill="#fff" ${P5}/><rect x="${x-46}" y="${y-14-392*k}" width="92" height="${392*k}" rx="12" fill="${k>.5?RED:"#ffa94d"}"/>`+ink(x,y+70,lab,50,INK); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"indoor",cam:[{t:0,x:540,y:940,z:1.08},{t:s1,x:540,y:920,z:1.16}],draw:(t)=>{
    const w=WF(0,"wait"), hr=prog(t,w,S(1)-.2);
    let m=phone7(640,1020,1.25,"BUY NOW",Math.abs(Math.sin(t*6))*(t<w?1:0));
    m+=guy6({x:330,y:FL7,s:1.45,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[w,"hips"]]),face:t<w?{e:"wide",m:"grin",look:[1,0]}:{e:"dot",m:"flat",look:[1,-.5]},lean:t<w?-12:0});
    m+=pop5(900,800,vis(t,WF(0,"24")),clock7(900,800,.9,hr*24)+ink(900,930,"24 h",64,RED,{stroke:true}));
    return {m}; }},
  {t:s1,kind:"indoor",cam:[{t:s1,x:540,y:960,z:1.05},{t:s2,x:540,y:940,z:1.12}],draw:(t)=>{
    const k=1-eio6(prog(t,WF(1,"fades")-.4,WF(1,"fast")+.6));
    let m=meter(760,1200,k,"THE URGE")+guy6({x:330,y:FL7,s:1.45,t,who:"narrator",arms:poseAt6(t,[[0,"cheer"],[WF(1,"fades"),"idle"]]),face:k>.5?{e:"wide",m:"grin"}:{e:"half",m:"flat"},squash:k>.5?Math.abs(Math.sin(t*10))*.2:0,legs:k>.5?"jump":"stand"});
    return {m}; }},
  {t:s2,kind:"day",cam:[{t:s2,x:540,y:920,z:1.08},{t:s3,x:540,y:900,z:1.16}],draw:(t)=>{
    const a=WF(2,"want"), r=WF(2,"rush");
    let m=guy6({x:540,y:FL7,s:1.45,t,who:"narrator",arms:poseAt6(t,[[0,"think"]]),face:{e:"dot",m:"flat",look:[t<r?-1:1,-1]}});
    m+=pop5(330,720,vis(t,a),bub5(330,720,"REALLY WANT IT?",1,46,[60,120]))+pop5(800,620,vis(t,r),bub5(800,620,"JUST THE RUSH?",1,46,[-60,120]));
    m+=pop5(800,860,vis(t,r),`<path d="M790 770 L760 860 L800 860 L780 950 L850 840 L810 840 L840 770Z" fill="#ffe066" ${P5} stroke-width="5"/>`);
    return {m:ground7(t)+m}; }},
  {t:s3,kind:"dusk",grade:["#8c9be0",.2],cam:[{t:s3,x:540,y:940,z:1.06},{t:s4,x:540,y:920,z:1.14}],draw:(t)=>{
    const rm=WF(3,"reminder"), tm=WF(3,"tomorrow");
    let m=phone7(300,980,1.2,"BASKET",0)+pop5(300,880,vis(t,S(3)),`<path d="M240 850 L360 850 L340 920 L260 920Z" fill="#ffd8a8" ${P5} stroke-width="5"/>`);
    m+=pop5(760,600,vis(t,rm),clock7(760,600,1,8)+`<path d="M700 520 l-30 -30 M820 520 l30 -30" ${P5}/>`+ink(760,760,"TOMORROW",56,INK,{stroke:true,hl:true}));
    m+=guy6({x:760,y:FL7,s:1.3,t,who:"narrator",arms:POSES.idle,face:{e:"shut",m:"smile"},headTilt:20,legs:"stand"})+pop5(880,1000,vis(t,tm),ink(880,1000,"zzz",60,INK));
    return {m}; }},
  {t:s4,kind:"day",cam:[{t:s4,x:540,y:920,z:1.1},{t:END,x:560,y:900,z:1.2}],draw:(t)=>{
    const fo=WF(4,"follow"), mo=WF(4,"money");
    let m=guy6({x:380,y:FL7,s:1.6,t,who:"narrator",arms:poseAt6(t,[[0,"present"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(780,1200,vis(t,mo),mbag7(780,1200,1.1,"SAVED")+sparkle(780,1150,1,t));
    m+=pop5(560,600,vis(t,fo),sign(560,600,1,"FOLLOW +",66,Y,-5));
    return {m:ground7(t)+m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("DON'T NEED IT?","WAIT 24 HOURS",RED),S(1)-.15);
};
