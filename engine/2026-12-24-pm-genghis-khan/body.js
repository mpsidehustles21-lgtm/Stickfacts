function tiny(x,y,s,col){ return `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-46" r="12" fill="${col||"#fff"}" stroke="${INK}" stroke-width="4"/><path d="M0 -34 L0 -12 M0 -28 L-12 -18 M0 -28 L12 -18 M0 -12 L-9 0 M0 -12 L9 0" stroke="${col&&col!=="#fff"?col:INK}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`; }
function hat(x,y,s){ return g5(x,y,s,0,`<path d="M-50 0 Q-46 -70 0 -80 Q46 -70 50 0Z" fill="${RED}" ${P5} stroke-width="6"/><rect x="-58" y="-12" width="116" height="26" rx="12" fill="#a9744f" ${P5} stroke-width="6"/><circle cy="-86" r="10" fill="${Y}" stroke="${INK}" stroke-width="4"/>`); }
function tree(t,k,x0,y0,depth){ let g=""; const lv=[[x0,y0]]; let cur=[[x0,y0]];
  for(let d=1;d<=depth;d++){ const nx=[]; const q=clamp(k*depth-(d-1)); if(q<=0) break;
    cur.forEach(([x,y],i)=>{ for(const s of [-1,1]){ const w=420/Math.pow(1.9,d), X=x+s*w, Y=y+150; g+=`<path d="M${x} ${y} L${lerp(x,X,q)} ${lerp(y,Y,q)}" stroke="#a9744f" stroke-width="${10-d}" stroke-linecap="round"/>`; if(q>=1){ nx.push([X,Y]); g+=tiny(X,Y+10,.7-d*.06); } } }); cur=nx; }
  return g; }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"day",cam:[{t:0,x:540,y:960,z:1.02},{t:s1,x:540,y:960,z:1.1}],draw:(t)=>{
    const hi=WF(0,"genghis"), one=WF(0,"200"); let m=`<rect x="110" y="560" width="860" height="860" rx="20" fill="#fff" ${P5}/>`;
    for(let i=0;i<200;i++){ const x=150+(i%14)*60, y=660+Math.floor(i/14)*52; if(i===87) continue; m+=tiny(x,y,.75); }
    const k=vis(t,one); m+=pop5(150+(87%14)*60,660+6*52,1+k*.8,tiny(150+(87%14)*60,660+6*52,.75,RED));
    m+=pop5(830,1500,vis(t,hi),hat(830,1500,1.4)+ink(830,1620,"GENGHIS KHAN",44,INK,{stroke:true}));
    return {m:ground7(t)+m}; }},
  {t:s1,kind:"indoor",cam:[{t:s1,x:540,y:920,z:1.06},{t:s2,x:540,y:900,z:1.14}],draw:(t)=>{
    const ch=WF(1,"y-chromosome"), pc=WF(1,"8");
    let m=guy6({x:260,y:FL7,s:1.35,t,who:"sceptic",arms:poseAt6(t,[[0,"hold"],[pc,"pointUp"]]),face:{e:"wide",m:"o"}})+`<rect x="160" y="${FL7-330}" width="200" height="190" fill="#fff" ${P5} stroke-width="6"/>`;
    m+=pop5(380,560,vis(t,WF(1,"2003")),ink(380,560,"2003",80,INK,{hl:true}));
    m+=pop5(760,620,vis(t,ch),panel7(760,620,300,260,`<path d="M700 520 L760 620 L820 520 M760 620 L760 720" stroke="${BLU}" stroke-width="26" stroke-linecap="round" fill="none"/>`,"#e7f5ff"))+tag6(760,820,760,760,"SAME Y PATTERN",Y,vis(t,ch),40);
    m+=pop5(720,1100,vis(t,pc),`<path d="M520 1000 Q620 930 760 960 Q900 940 960 1030 Q920 1160 780 1180 Q620 1200 540 1120Z" fill="#ffd8a8" ${P5}/><path d="M520 1000 Q560 980 600 990 Q610 1080 560 1120 Q530 1090 520 1000Z" fill="${RED}" opacity=".8"/>`+ink(740,1080,"~8% OF MEN",50,INK,{stroke:true}));
    return {m}; }},
  {t:s2,kind:"day",cam:[{t:s2,x:540,y:960,z:1.1},{t:s3,x:540,y:1000,z:.95}],draw:(t)=>{
    const k=eio6(prog(t,s2+.1,WF(2,"million")+.2)); let m=ground7(t);
    for(let i=0;i<120;i++){ const x=40+(i%20)*52+(Math.floor(i/20)%2)*26, y=1050+Math.floor(i/20)*60; m+=tiny(x,y,.9,i%9===0?RED:undefined); }
    m+=counter7(540,620,fmt7(16e6*k),110,RED,"#fff")+pop5(540,800,vis(t,WF(2,"men")),ink(540,800,"MEN",80,INK,{stroke:true}));
    return {m}; }},
  {t:s3,kind:"day",cam:[{t:s3,x:540,y:960,z:1.04},{t:s4,x:540,y:940,z:1.12}],draw:(t)=>{
    const pr=WF(3,"proven"), rl=WF(3,"relatives"); let m=ground7(t)+hat(540,520,1)+tiny(540,640,1.6);
    m+=tree(t,prog(t,s3+.2,rl+.3),540,660,3);
    [[260,600],[820,600]].forEach(([x,y],i)=>{ m+=pop5(x,y,vis(t,rl),tiny(x,y,1.2)+hat(x,y-75,.55)); });
    m+=pop5(540,1300,vis(t,pr),`<g transform="rotate(-10 540 1300)"><rect x="300" y="1240" width="480" height="120" rx="10" fill="none" stroke="${RED}" stroke-width="10"/><text x="540" y="1330" text-anchor="middle" ${MK} font-size="72" fill="${RED}">NOT PROVEN</text></g>`);
    return {m}; }},
  {t:s4,kind:"day",cam:[{t:s4,x:540,y:960,z:1.06},{t:END,x:540,y:940,z:1.14}],draw:(t)=>{
    const fo=WF(4,"follow"); let m=ground7(t)+hat(540,480,.8)+tiny(540,580,1.3)+tree(t,1,540,600,4);
    m+=guy6({x:860,y:FL7,s:1.3,t,who:"narrator",flip:true,arms:poseAt6(t,[[0,"present"],[fo,"pointUp"]]),face:t<fo?{e:"happy",m:"grin"}:{e:"dot",m:"smile"},nod:t<fo?Math.abs(Math.sin(t*14))*5:0});
    m+=pop5(300,1260,vis(t,S(4)),sign(300,1260,1,"SOME FAMILY TREE",48,"#fff",-4))+pop5(700,1120,vis(t,fo),sign(700,1120,1,"FOLLOW +",60,Y,-5));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("1 IN 200 MEN","MAY BE RELATED TO HIM",RED),S(1)-.15);
};
