// growth curve: y = base^day, drawn to k (0..1 of the year)
function curve(x0,y0,w,h,base,k,col,ymax){ let d=""; const n=60; for(let i=0;i<=n;i++){ const q=i/n*k, v=Math.pow(base,q*365); d+=(i?" L":"M")+(x0+q*w).toFixed(1)+" "+(y0-Math.min(v/ymax,1.05)*h).toFixed(1); }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`; }
function axes(x0,y0,w,h){ return `<path d="M${x0} ${y0-h-30} L${x0} ${y0} L${x0+w+30} ${y0}" fill="none" ${P5}/>`+ink(x0+w/2,y0+70,"1 YEAR",48,INK)+ink(x0-10,y0+70,"DAY 1",36,INK); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const X0=170,Y0=1260,GW=760,GH=600;
  const shots=[
  {t:0,kind:"day",cam:[{t:0,x:540,y:960,z:1.06},{t:s1,x:560,y:900,z:1.16}],draw:(t)=>{
    const k=eio6(prog(t,.15,WF(0,"37")+.3)), v=Math.pow(1.01,k*365), px=X0+k*GW, py=Y0-Math.min(v/38,1.05)*GH;
    let m=`<rect x="120" y="470" width="860" height="900" rx="20" fill="#fff" ${P5}/>`+axes(X0,Y0,GW,GH)+curve(X0,Y0,GW,GH,1.01,k,GRN,38);
    m+=guy6({x:px,y:py+10,s:.75,t,who:"narrator",legs:k<1?"run":"stand",lt:t,arms:poseAt6(t,[[0,"run"],[WF(0,"37"),"cheer"]]),face:{e:"happy",m:"grin"},lean:-8});
    m+=pop5(760,620,vis(t,WF(0,"37")),counter7(760,620,"x"+Math.max(1,Math.floor(v)),110,GRN,Y));
    return {m:ground7(t)+m}; }},
  {t:s1,kind:"indoor",cam:[{t:s1,x:540,y:900,z:1.1},{t:s2,x:540,y:860,z:1.2}],draw:(t,lt)=>{
    const kk=prog(t,WF(1,"multiplied"),WF(1,"37")), day=Math.round(1+364*kk), v=Math.pow(1.01,day);
    let m=`<rect x="110" y="420" width="860" height="560" rx="16" fill="#2b8a3e" ${P5}/><rect x="90" y="400" width="900" height="600" rx="22" fill="none" stroke="#a9744f" stroke-width="22"/>`;
    m+=`<text x="540" y="560" text-anchor="middle" ${HD} font-size="96" fill="#fff">1.01 × 1.01 × ...</text>`;
    m+=`<text x="540" y="700" text-anchor="middle" ${HD} font-size="80" fill="#fff" opacity="${vis(t,WF(1,"multiplied"))}">day ${day}: ${v.toFixed(2)}</text>`;
    m+=pop5(540,880,vis(t,WF(1,"37")),`<text x="540" y="890" text-anchor="middle" ${MK} font-size="110" fill="${Y}">≈ 37.8</text>`);
    m+=guy6({x:230,y:FL7,s:1.25,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[WF(1,"37"),"present"]]),face:t<WF(1,"thats")+.6?{e:"happy",m:"grin"}:{e:"dot",m:"smile",look:[1,-.6]},nod:t<WF(1,"thats")+.5?Math.abs(Math.sin(t*14))*6:0});
    m+=guy6({x:860,y:FL7,s:1.25,t,who:"sceptic",flip:true,arms:poseAt6(t,[[0,"crossed"],[WF(1,"37"),"up"]]),face:t<WF(1,"37")?{e:"half",m:"flat",look:[-1,-.5]}:{e:"wide",m:"o",brow:1}});
    return {m}; }},
  {t:s2,kind:"day",cam:[{t:s2,x:540,y:1000,z:1.05},{t:s3,x:560,y:960,z:1.15}],draw:(t,lt)=>{
    const lap=Math.floor(lt/2.2), cx=-300+((lt%2.2)/2.2)*1700, tm=(81.512-lap*0.01).toFixed(3);
    let m=`<path d="M-400 1300 L1500 1300 L1500 1560 L-400 1560Z" fill="#868e96" ${P5}/><path d="M-400 1430 ${[...Array(12)].map((_,i)=>`M${-400+i*170} 1430 l90 0`).join(" ")}" stroke="#fff" stroke-width="10"/>`;
    m+=`<rect x="420" y="1240" width="14" height="80" fill="${INK}"/>`+[...Array(6)].map((_,i)=>`<rect x="${434+(i%2)*0}" y="${1240+i*10}" width="0" height="0"/>`).join("");
    m+=`<path d="M430 1240 l60 0 l0 40 l-60 0" fill="#fff" ${P5} stroke-width="4"/><path d="M430 1240 h20 v20 h-20z M470 1240 h20 v20 h-20z M450 1260 h20 v20 h-20z" fill="${INK}"/>`;
    m+=car7(cx,1440,1,t,RED)+motion(cx-260,1400,180,-1,1);
    m+=panel7(540,700,620,300,ink(540,660,"LAP "+(lap+1),58,INK)+`<text x="540" y="790" text-anchor="middle" ${MK} font-size="110" fill="${RED}">${tm.replace(/^81/,"1:21")}</text>`,"#fff");
    m+=pop5(540,500,vis(t,WF(2,"hundredths")),tag6(540,500,540,550,"-0.01 s EVERY LAP",Y,1,48));
    return {m:hills6(1260,40,"#b2f2bb",7,true)+m}; }},
  {t:s3,kind:"dusk",grade:["#8c9be0",.25],cam:[{t:s3,x:540,y:960,z:1.06},{t:s4,x:540,y:1000,z:1.14}],draw:(t)=>{
    const k=eio6(prog(t,WF(3,"worse"),WF(3,"nothing")+.3)), v=Math.pow(.99,k*365), px=X0+k*GW, py=Y0-v*GH*.9;
    let m=`<rect x="120" y="470" width="860" height="900" rx="20" fill="#fff" ${P5}/>`+axes(X0,Y0,GW,GH);
    let d=""; for(let i=0;i<=60;i++){ const q=i/60*k; d+=(i?" L":"M")+(X0+q*GW).toFixed(1)+" "+(Y0-Math.pow(.99,q*365)*GH*.9).toFixed(1); }
    m+=`<path d="${d}" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>`;
    m+=guy6({x:px,y:py+10,s:.75,t,who:"sceptic",legs:"stand",arms:poseAt6(t,[[0,"idle"],[WF(3,"worse"),"flail"],[WF(3,"nothing"),"slump"]]),face:{e:k>.6?"x":"wide",m:k>.6?"wavy":"o"},lean:20*k,slump:k});
    m+=pop5(760,620,vis(t,WF(3,"nothing")),counter7(760,620,"x"+v.toFixed(2),100,RED,"#fff"));
    m+=pop5(540,560,vis(t,WF(3,"ways")),ink(540,560,"BOTH WAYS",64,INK,{hl:true}));
    return {m:ground7(t,"#c5d0e6")+m}; }},
  {t:s4,kind:"day",cam:[{t:s4,x:540,y:900,z:1.12},{t:END,x:560,y:880,z:1.22}],draw:(t)=>{
    const fo=WF(4,"follow");
    let m=guy6({x:420,y:FL7,s:1.6,t,who:"narrator",arms:poseAt6(t,[[0,"hold"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"},headTilt:t>fo?-10:0});
    m+=pop5(720,720,vis(t,S(4)+.2,fo),sign(720,720,1,"1% TODAY",64,"#b2f2bb",-6));
    m+=pop5(720,560,vis(t,fo),sign(720,560,1,"FOLLOW +",64,Y,-5));
    m+=guy6({x:860,y:FL7,s:1.3,t,who:"sceptic",flip:true,arms:poseAt6(t,[[0,"crossed"],[fo,"thumb"]]),face:{e:"dot",m:"smile",look:[-1,0]}});
    return {m:ground7(t)+m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("1% BETTER A DAY","= 37x A YEAR",GRN),S(1)-.15);
};
