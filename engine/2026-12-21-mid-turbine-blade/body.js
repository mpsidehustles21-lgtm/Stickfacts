window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"day",cam:[{t:0,x:600,y:900,z:1.05},{t:s1,x:620,y:860,z:1.15}],draw:(t)=>{
    const bl=WF(0,"black"), sw=WF(0,"70")-.8;
    let m=turbine7(700,720,1,t,{rpm:.35,blk:t>bl});
    m+=guy6({x:300,y:FL7,s:1.4,t,who:"narrator",arms:poseAt6(t,[[0,"hold"],[bl,"pointUp"]]),face:{e:"happy",m:"grin",look:[1,-1]}});
    m+=g5(450,FL7,1,0,`<path d="M-50 -90 L50 -90 L40 0 L-40 0Z" fill="#dee2e6" ${P5} stroke-width="6"/><ellipse cx="0" cy="-90" rx="50" ry="14" fill="${INK}" ${P5} stroke-width="5"/><path d="M-50 -90 Q0 -150 50 -90" fill="none" ${P5} stroke-width="5"/>`);
    const bx=lerp(-100,560,prog(t,.2,sw)), by=640+Math.sin(t*3)*20, esc=eio6(prog(t,sw,sw+1)), X=bx-esc*360, Yb=by+esc*80;
    m+=bird7(X,Yb,1.8,t,"#ffd8a8",esc>.3);
    if(esc>0) m+=pop5(X,Yb+130,vis(t,sw+.2),ink(X,Yb+140,"NOPE!",70,RED,{stroke:true,r:-8}));
    m+=pop5(880,1140,vis(t,WF(0,"70")),counter7(880,1140,"-70%",100,GRN,Y));
    return {m:ground7(t)+m}; }},
  {t:s1,kind:"day",cam:[{t:s1,x:540,y:960,z:1},{t:s2,x:560,y:930,z:1.1}],draw:(t)=>{
    const f=WF(1,"four"); let m="";
    [180,430,680,930].forEach((x,i)=>{ m+=turbine7(x,860,.55,t,{rpm:.3,a0:i*40,blk:t>f+i*.25}); m+=pop5(x,1300,vis(t,f+i*.25),ink(x,1310,""+(i+1),70,INK,{stroke:true})); });
    m+=pop5(540,500,vis(t,WF(1,"norway")),tag6(540,480,540,520,"TRIAL IN NORWAY","#fff",1,50));
    m+=guy6({x:860,y:FL7+40,s:1.05,t,who:"narrator",flip:true,arms:poseAt6(t,[[0,"point"],[f,"cheer"]]),face:{e:"happy",m:"grin"}});
    return {m:ground7(t)+m}; }},
  {t:s2,kind:"day",cam:[{t:s2,x:540,y:900,z:1.08},{t:s3,x:540,y:880,z:1.16}],draw:(t)=>{
    const k=eio6(prog(t,WF(2,"fell"),WF(2,"70")+.4)); let m=`<rect x="140" y="460" width="800" height="900" rx="20" fill="#fff" ${P5}/><path d="M220 1230 L880 1230" ${P5}/>`;
    m+=`<rect x="270" y="${1230-560}" width="200" height="560" fill="#dee2e6" ${P5}/>`+ink(370,1300,"ALL WHITE",40,INK)+turbine7(370,620,.17,t,{rpm:.3});
    const h=560*(1-.7*k); m+=`<rect x="620" y="${1230-h}" width="200" height="${h}" fill="#b2f2bb" ${P5}/>`+ink(720,1300,"ONE BLACK",40,INK)+turbine7(720,1230-h-60,.17,t,{rpm:.3,blk:true});
    m+=pop5(720,560,vis(t,WF(2,"70")),counter7(720,560,"-70%",100,GRN,Y));
    m+=guy6({x:960,y:FL7+60,s:1,t,who:"sceptic",flip:true,arms:poseAt6(t,[[0,"crossed"],[WF(2,"70"),"up"]]),face:t<WF(2,"70")?{e:"half",m:"flat",look:[-1,-.5]}:{e:"wide",m:"o",brow:1}});
    return {m:ground7(t)+m}; }},
  {t:s3,kind:"day",grade:["#a5d8ff",.15],cam:[{t:s3,x:540,y:820,z:1.2},{t:s4,x:540,y:820,z:1.32}],draw:(t)=>{
    const sw=WF(3,"one"), sm=1-eio6(prog(t,sw,sw+.4)); let m=turbine7(540,860,1.1,t,{rpm:1.6,smear:sm*.9,blk:t>sw});
    const by=480+Math.sin(t*3)*16; m+=bird7(260+Math.min(t-s3,1.2)*80,by+60,2,t,"#ffd8a8",false);
    m+=pop5(330,380,vis(t,WF(3,"blur"),sw),bub5(330,380,"???",1,70,[-40,80]))+pop5(360,380,vis(t,WF(3,"see")),ink(380,390,"I SEE IT!",70,GRN,{stroke:true,r:-6}));
    m+=tag6(740,1240,640,1000,t<sw?"BLUR":"EASY TO SEE",t<sw?"#fff":Y,vis(t,WF(3,"blur")),46);
    return {m:ground7(t)+m}; }},
  {t:s4,kind:"day",cam:[{t:s4,x:540,y:920,z:1.1},{t:END,x:560,y:900,z:1.2}],draw:(t)=>{
    const fo=WF(4,"follow");
    let m=turbine7(820,700,.6,t,{rpm:.3,blk:true});
    m+=guy6({x:380,y:FL7,s:1.5,t,who:"narrator",arms:poseAt6(t,[[0,"hold"],[fo,"pointUp"]]),face:{e:"dot",m:"smile",look:[1,0]}});
    m+=pop5(520,1000,vis(t,S(4)+.1,fo),sign(520,1000,1,"SMALL TRIAL",54,"#fff",-5));
    m+=pop5(540,560,vis(t,fo),sign(540,560,1,"FOLLOW +",64,Y,-5));
    return {m:ground7(t)+m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("ONE BLACK BLADE","= 70% FEWER BIRD DEATHS",RED),S(1)-.15);
};
