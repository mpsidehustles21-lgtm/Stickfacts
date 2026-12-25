// Useful: free trials are built for you to forget. Hype style + voice D.
function trap(x,y,s,t,snap){ const a=snap?0:-150; return g5(x,y,s,0,`<rect x="-170" y="-30" width="340" height="60" rx="8" fill="#e9b872" ${P5}/><path d="M-120 -30 L120 -30" stroke="${INK}" stroke-width="4"/>`+
  `<g transform="rotate(${a} -110 -32)"><path d="M-110 -32 L110 -32 L110 -36 L-110 -36Z" fill="none" stroke="#868e96" stroke-width="10"/><path d="M-110 -34 L-110 -34" stroke="#868e96"/></g><circle cx="-110" cy="-32" r="12" fill="#adb5bd" ${P5} stroke-width="4"/>`); }
function ticket(x,y,s,r,txt){ return g5(x,y,s,r||0,`<rect x="-120" y="-55" width="240" height="110" rx="14" fill="${Y}" ${P5}/><circle cx="-120" cy="0" r="16" fill="${PAPER}" ${P5} stroke-width="4"/><circle cx="120" cy="0" r="16" fill="${PAPER}" ${P5} stroke-width="4"/><text y="16" text-anchor="middle" ${MK} font-size="44" fill="${INK}">${txt}</text>`); }
function wallet(x,y,s,open){ return g5(x,y,s,0,`<rect x="-110" y="-70" width="220" height="140" rx="18" fill="#a9744f" ${P5}/><path d="M-110 -20 L110 -20" stroke="${INK}" stroke-width="5"/>`+(open?`<path d="M-90 -70 L-70 -110 L90 -110 L70 -70" fill="#8ce99a" ${P5} stroke-width="5"/>`:"")+`<circle cx="80" cy="15" r="12" fill="${Y}" ${P5} stroke-width="4"/>`); }
function btn(x,y,s,txt,col,press){ return g5(x,y+(press?10:0),s,0,`<rect x="-170" y="-60" width="340" height="120" rx="30" fill="${col}" ${P5} stroke-width="8"/><text y="22" text-anchor="middle" ${MK} font-size="62" fill="#fff" stroke="${INK}" stroke-width="4" paint-order="stroke">${txt}</text>`); }
window.render=function(t){
  const s=[0,1,2,3,4,5].map(i=>S(i)-.1), END=T.dur;
  const shots=[
  {t:0,kind:"indoor",cam:[{t:0,x:540,y:1220,z:1.35},{t:s[1],x:540,y:1210,z:1.25}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(0,"forgetting")]);
    const fg=WF(0,"forgetting"), snap=t>fg+.1, reach=prog(t,0,fg);
    let m=trap(480,FL7-10,1.5,t,snap)+(snap?"":ticket(480,FL7-125,1.25,-6,"FREE"));
    m+=guy6({x:lerp(860,760,reach),y:FL7,s:1.15,t,who:"sceptic",flip:true,arms:snap?POSES.up:POSES.point,lean:snap?-10:12*reach,face:snap?{e:"x",m:"scream",brow:1}:{e:"happy",m:"grin"},squash:snap?.15:0});
    return {m,scr:(snap?txt(t,fg+.1,1520,"SNAP!",130,RED)+flash(t,fg+.1):"")}; }},
  {t:s[1],kind:"indoor",cam:[{t:s[1],x:540,y:1210,z:1.30},{t:s[2],x:540,y:1220,z:1.45}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(1,"free"),WF(1,"payments")]);
    const fr=WF(1,"free"), en=WF(1,"ends"), py=WF(1,"payments"), d=Math.min(30,1+Math.floor(prog(t,fr,en)*29));
    let m=calendar(330,1150,1.4,"TRIAL DAY",d,-4)+wallet(760,1250,1.2,t>py);
    if(t>py) for(let i=0;i<6;i++){ const p=((t-py)*1.2+i*.17)%1; m+=coin(760+Math.sin(i*2)*60+p*(i%2?160:-160),1150-p*420+p*p*300,1.3,p*300); }
    return {m,scr:txt(t,fr,440,"FREE...",110,GRN)+txt(t,py,570,"THEN YOU PAY",100,RED)}; }},
  {t:s[2],kind:"indoor",cam:[{t:s[2],x:540,y:1220,z:1.35},{t:s[3],x:540,y:1230,z:1.47}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(2,"month"),WF(2,"use")]);
    const mo=WF(2,"month"), us=WF(2,"use"), n=Math.min(12,Math.floor(Math.max(0,t-mo)*4)+1);
    let m=phone7(330,1120,1.2,"APP?")+`<path d="M250 1000 l30 -30 M330 980 l10 -40 M410 1000 l-20 -40" stroke="#adb5bd" stroke-width="5"/>`;
    m+=guy6({x:820,y:FL7,s:1.1,t,who:"sceptic",flip:true,arms:POSES.facepalm,face:{e:"half",m:"wavy"},slump:.6});
    return {m,scr:pop5(540,420,vis(t,mo),counter7(540,420,"MONTH "+n+": PAID AGAIN",70,"#fff",RED))+txt(t,us,550,"NEVER USED IT",86,INK)}; }},
  {t:s[3],kind:"day",cam:[{t:s[3],x:540,y:1220,z:1.30},{t:s[4],x:540,y:1210,z:1.45}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(3,"trick"),WF(3,"reminder"),WF(3,"two")]);
    const tr=WF(3,"trick"), re=WF(3,"reminder"), tw2=WF(3,"two"), ring=t>re?Math.sin(t*40)*8:0;
    let m=g5(380,1150,1.5,ring,`<circle r="80" fill="#fff" ${P5}/><path d="M0 0 L0 -50 M0 0 L35 20" ${P5}/><path d="M-70 -60 L-40 -90 M70 -60 L40 -90" ${P5} stroke-width="10"/>`);
    m+=guy6({x:820,y:FL7,s:1.15,t,who:"narrator",flip:true,arms:poseAt6(t,[[0,"pointUp"],[re,"point"]]),face:{e:"happy",m:"grin"}});
    return {m,scr:slam(t,tr,"!",Y)+flash(t,tr)+txt(t,re,440,"SET A REMINDER",96,INK)+pop5(540,560,vis(t,tw2),counter7(540,560,"2 DAYS BEFORE IT ENDS",66,INK,Y))}; }},
  {t:s[4],kind:"indoor",cam:[{t:s[4],x:540,y:1180,z:1.30},{t:s[5],x:540,y:1180,z:1.40}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(4,"keep"),WF(4,"cancel")]);
    const kp=WF(4,"keep"), cn=WF(4,"cancel"), dn=WF(4,"done");
    let m=btn(310,820,.85,"KEEP",GRN,t>kp&&t<kp+.4)+btn(770,820,.85,"CANCEL",RED,t>cn&&t<cn+.4);
    m+=guy6({x:540,y:FL7,s:1.1,t,who:"sceptic",arms:poseAt6(t,[[0,"think"],[kp,"point"],[dn,"up"]]),face:t>dn?{e:"happy",m:"grin"}:{e:"dot",m:"flat"},legs:t>dn?"jump":"stand"});
    return {m,scr:(t>dn?txt(t,dn,440,"DONE!",130,GRN)+confetti(t,dn):"")}; }},
  {t:s[5],kind:"day",cam:[{t:s[5],x:540,y:1220,z:1.25},{t:END,x:540,y:1210,z:1.35}],draw:(t,lt,cam)=>{ punch(cam,t,[WF(5,"send"),WF(5,"follow")]);
    const se=WF(5,"send"), fo=WF(5,"follow");
    let m=phone7(330,1150,1.1,"SEND")+guy6({x:820,y:FL7,s:1.15,t,who:"narrator",flip:true,arms:poseAt6(t,[[0,"point"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}});
    return {m,scr:txt(t,s[5]+.1,420,"HOW MANY DO",86,INK)+txt(t,s[5]+.5,530,"YOU PAY FOR?",86,RED)+pop5(540,670,vis(t,fo),sign(540,670,1,"FOLLOW +",70,Y,-4))}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("FREE TRIALS WANT","YOU TO FORGET",RED),S(1)-.15);
};
