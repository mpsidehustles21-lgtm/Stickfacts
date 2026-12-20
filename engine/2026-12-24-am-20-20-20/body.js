function laptop(x,y,s){ return g5(x,y,s,0,`<rect x="-150" y="-200" width="300" height="190" rx="12" fill="#343a40" ${P5}/><rect x="-130" y="-182" width="260" height="154" fill="#d0ebff"/><path d="M-180 -10 L180 -10 L200 20 L-200 20Z" fill="#adb5bd" ${P5}/>`); }
function desk(){ return `<rect x="80" y="1120" width="640" height="30" fill="#a9744f" ${P5}/><path d="M120 1150 L120 ${FL7} M680 1150 L680 ${FL7}" ${P5}/>`; }
function eye(x,y,r,open,t,o){ o=o||{}; const h=r*.62*open; return `<path d="M${x-r} ${y} Q${x} ${y-h*1.6} ${x+r} ${y} Q${x} ${y+h*1.6} ${x-r} ${y}Z" fill="${o.red?"#ffe3e3":"#fff"}" ${P5}/>`+(open>.15?`<circle cx="${x+(o.look||0)*r*.2}" cy="${y}" r="${r*.36*Math.min(1,open*1.4)}" fill="#4dabf7" stroke="${INK}" stroke-width="6"/><circle cx="${x+(o.look||0)*r*.2}" cy="${y}" r="${r*.16*Math.min(1,open*1.4)}" fill="${INK}"/>`:"")+(o.red?[...Array(4)].map((_,i)=>`<path d="M${x-r*.9+i*10} ${y-8+i*6} q${r*.15} ${-6} ${r*.3} 4" stroke="${RED}" stroke-width="4" fill="none"/>`).join(""):""); }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"indoor",cam:[{t:0,x:540,y:960,z:1.04},{t:s1,x:540,y:940,z:1.12}],draw:(t)=>{
    const a=WF(0,"20",0), b=WF(0,"20",1), c=WF(0,"20",2);
    let m=desk()+laptop(400,1120,1.1)+guy6({x:640,y:FL7,s:1.3,t,who:"narrator",flip:true,legs:"sit",arms:poseAt6(t,[[0,"point"],[b,"pointUp"]]),face:{e:"dot",m:"smile",look:[-1,0]}});
    m+=pop5(220,700,vis(t,a),counter7(220,700,"20 MIN",72,RED,"#fff"))+pop5(540,560,vis(t,b),counter7(540,560,"20 FT",72,BLU,"#fff"))+pop5(860,700,vis(t,c),counter7(860,700,"20 SEC",72,GRN,"#fff"));
    return {m}; }},
  {t:s1,kind:"day",cam:[{t:s1,x:540,y:960,z:1.04},{t:s2,x:560,y:940,z:1.12}],draw:(t)=>{
    const sx=WF(1,"6"); let m=ground7(t)+tree6(900,FL7,1.3,"#8ce99a")+guy6({x:200,y:FL7,s:1.25,t,who:"narrator",arms:poseAt6(t,[[0,"idle"],[sx,"point"]]),face:{e:"wide",m:"smile",look:[1,-.3]}});
    m+=`<path d="M260 1300 L${lerp(260,860,prog(t,sx-.3,sx+.4))} 1300" stroke="${RED}" stroke-width="8" stroke-dasharray="20 14"/>`+pop5(560,1240,vis(t,sx),ink(560,1250,"≈ 6 m",80,RED,{stroke:true}));
    m+=pop5(540,620,vis(t,WF(1,"focusing")),panel7(540,620,520,300,eye(540,620,150,1,t,{look:Math.sin(t*20)*.3})+ink(540,740,"WORKING NONSTOP",44,RED),"#fff"));
    return {m}; }},
  {t:s2,kind:"indoor",cam:[{t:s2,x:540,y:880,z:1.08},{t:s3,x:540,y:880,z:1.18}],draw:(t)=>{
    const bl=WF(2,"blink"), dr=WF(2,"dry"), op=t>bl-.1&&t<bl+.15?.1:1;
    let m=eye(540,820,300,op,t,{red:t>dr});
    m+=pop5(540,420,vis(t,WF(2,"less")),counter7(540,420,"BLINKS ↓",90,RED,"#fff"));
    if(t>dr) m+=pop5(840,1160,vis(t,dr),ink(840,1160,"SO DRY",70,INK,{stroke:true,r:-6}))+sweat(260,620,prog(t,dr,dr+1));
    return {m}; }},
  {t:s3,kind:"day",cam:[{t:s3,x:540,y:940,z:1.06},{t:s4,x:540,y:920,z:1.14}],draw:(t)=>{
    const re=WF(3,"relax"), dc=WF(3,"doctors");
    let m=ground7(t)+guy6({x:330,y:FL7,s:1.45,t,who:"narrator",arms:poseAt6(t,[[0,"up"],[re,"hips"]]),face:{e:"shut",m:"smile"},headTilt:-8});
    m+=pop5(330,760,vis(t,re),ink(330,760,"aaah",70,GRN,{stroke:true}));
    m+=pop5(780,FL7,vis(t,dc-.3),guy6({x:780,y:FL7,s:1.35,t,who:"sceptic",flip:true,arms:poseAt6(t,[[0,"thumb"]]),face:{e:"happy",m:"grin"}})+`<circle cx="780" cy="${FL7-370}" r="26" fill="#dee2e6" stroke="${INK}" stroke-width="5"/>`);
    m+=tag6(780,820,780,880,"EYE DOCTOR","#fff",vis(t,dc),44);
    return {m}; }},
  {t:s4,kind:"indoor",cam:[{t:s4,x:540,y:940,z:1.08},{t:END,x:560,y:920,z:1.18}],draw:(t)=>{
    const ch=WF(4,"checked"), fo=WF(4,"follow");
    let m=`<rect x="640" y="480" width="300" height="420" fill="#fff" ${P5}/>`+["E","F P","T O Z","L P E D"].map((r,i)=>`<text x="790" y="${590+i*90}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="${90-i*18}" fill="${INK}">${r}</text>`).join("");
    m+=guy6({x:350,y:FL7,s:1.55,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[fo,"pointUp"]]),face:{e:"dot",m:"smile",look:[1,-.4]}});
    m+=pop5(790,1060,vis(t,ch),sign(790,1060,1,"GET CHECKED",50,"#fff",4))+pop5(420,600,vis(t,fo),sign(420,600,1,"FOLLOW +",60,Y,-5));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("EVERY 20 MINUTES:","THE 20-20-20 RULE",BLU),S(1)-.15);
};
