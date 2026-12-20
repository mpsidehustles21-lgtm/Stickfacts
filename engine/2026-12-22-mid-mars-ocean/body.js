function mars(x,y,r){ return `<circle cx="${x}" cy="${y}" r="${r*1.5}" fill="url(#glow6)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#e8590c" ${P5}/>`+[[-.3,-.2,.18],[.25,.1,.12],[-.05,.4,.1],[.35,-.4,.08]].map(([a,b,c])=>`<circle cx="${x+a*r}" cy="${y+b*r}" r="${c*r}" fill="#d9480f" stroke="${INK}" stroke-width="5"/>`).join(""); }
function earth(x,y,r){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="#4dabf7" ${P5}/><path d="M${x-r*.5} ${y-r*.5} q${r*.3} ${-r*.1} ${r*.5} ${r*.2} q${-r*.1} ${r*.4} ${-r*.4} ${r*.3}Z M${x+r*.2} ${y+r*.1} q${r*.4} 0 ${r*.5} ${r*.3} q${-r*.3} ${r*.3} ${-r*.5} ${r*.1}Z" fill="#69db7c" stroke="${INK}" stroke-width="5"/>`; }
function grid(x,y,w,n,cells){ let g=`<rect x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}" fill="#fff" ${P5} stroke-width="10"/>`; const c=w/n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++) g+=`<rect x="${x-w/2+i*c}" y="${y-w/2+j*c}" width="${c}" height="${c}" fill="${cells(i,j)}"/>`;
  return g+`<rect x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}" fill="none" ${P5} stroke-width="10"/>`; }
window.render=function(t){
  const s1=S(1)-.1,s2=S(2)-.1,s3=S(3)-.1,s4=S(4)-.1,END=T.dur;
  const shots=[
  {t:0,kind:"space",cam:[{t:0,x:540,y:900,z:1.04},{t:s1,x:540,y:880,z:1.12}],draw:(t)=>{
    let m=mars(290,900,190)+`<g filter="url(#b12)">${earth(800,900,190)}</g>`;
    m+=tag6(290,1160,290,1090,"MARS: SHARP",Y,vis(t,WF(0,"mars")),46)+tag6(790,1160,800,1090,"SEAFLOOR: ???","#fff",vis(t,WF(0,"ocean")),40);
    m+=guy6({x:540,y:1640,s:1.2,t,who:"narrator",arms:poseAt6(t,[[0,"shrug"]]),face:{e:"wide",m:"o",brow:1}});
    return {m}; }},
  {t:s1,kind:"space",cam:[{t:s1,x:540,y:900,z:1.08},{t:s2,x:540,y:900,z:1.25}],draw:(t)=>{
    let m=mars(540,1500,500).replace(/fill="url\(#glow6\)"/,'fill="none"');
    m+=panel7(540,760,620,620,`<rect x="250" y="470" width="580" height="580" fill="#e8590c"/><circle cx="540" cy="760" r="170" fill="#d9480f" ${P5}/><circle cx="540" cy="760" r="110" fill="#c2410c" stroke="${INK}" stroke-width="5"/>`+g5(700,960,.5,0,`<rect x="-60" y="-50" width="120" height="50" fill="#dee2e6" ${P5}/><circle cx="-40" cy="10" r="18" fill="${INK}"/><circle cx="40" cy="10" r="18" fill="${INK}"/><path d="M0 -50 L0 -110 M-20 -110 L30 -110" ${P5}/>`),"#e8590c");
    m+=pop5(540,400,vis(t,WF(1,"5")),counter7(540,400,"5 m PER PIXEL",80,INK,Y));
    return {m}; }},
  {t:s2,kind:"sea",cam:[{t:s2,x:540,y:960,z:1.06},{t:s3,x:540,y:960,z:1.16}],draw:(t)=>{
    let m=grid(540,780,620,3,(i,j)=>["#1864ab","#1971c2","#1c7ed6","#1864ab","#1971c2","#1c7ed6","#1971c2","#1864ab","#1c7ed6"][i*3+j]);
    m+=pop5(540,780,vis(t,WF(2,"floor")),ink(540,810,"???",150,"#fff",{stroke:true}));
    m+=pop5(540,400,vis(t,WF(2,"15")),counter7(540,400,"1.5 km PER PIXEL",76,RED,"#fff"));
    m+=guy6({x:300,y:FL7+60,s:1.2,t,who:"sceptic",arms:poseAt6(t,[[0,"think"]]),face:{e:"half",m:"wavy",look:[1,-1]},lean:-8});
    return {m}; }},
  {t:s3,kind:"sea",cam:[{t:s3,x:540,y:1420,z:.92},{t:s4,x:540,y:1440,z:.98}],draw:(t,lt)=>{
    const sx=lerp(100,980,clamp(lt/(s4-s3))); let m=`<rect x="-400" y="1150" width="1880" height="1200" fill="#1864ab"/>`;
    m+=`<path d="M-400 1760 ${[...Array(20)].map((_,i)=>`Q${-350+i*100} ${1700+H6(i)*60} ${-300+i*100} 1760`).join(" ")} L1500 2400 L-400 2400Z" fill="#343a40" ${P5}/>`;
    m+=`<rect x="0" y="1700" width="${sx}" height="140" fill="#ffd43b" opacity=".55"/>`;
    m+=[...Array(5)].map((_,i)=>`<path d="M${200+i*160} 1170 L${220+i*160} 1320" stroke="#fff3bf" stroke-width="22" opacity=".5"/>`).join("")+pop5(540,1340,vis(t,WF(3,"light")),ink(540,1350,"LIGHT STOPS HERE",50,"#fff",{stroke:false}));
    m+=`<path d="M${sx} 1170 L${sx-180} 1760 L${sx+180} 1760Z" fill="#a5d8ff" opacity="${vis(t,WF(3,"sound"))*.45}"/>`;
    for(let i=0;i<3;i++){ const r=((lt*1.4+i/3)%1); m+=`<path d="M${sx-260*r} ${1170+560*r} Q${sx} ${1200+600*r} ${sx+260*r} ${1170+560*r}" fill="none" stroke="#fff" stroke-width="6" opacity="${(1-r)*vis(t,WF(3,"sound"))}"/>`; }
    m+=ship7(sx,1130,.9)+pop5(540,1000,vis(t,WF(3,"strip")),ink(540,1000,"ONE STRIP AT A TIME",62,INK,{stroke:true,hl:true}));
    return {m}; }},
  {t:s4,kind:"sea",cam:[{t:s4,x:540,y:960,z:1.08},{t:END,x:540,y:940,z:1.18}],draw:(t)=>{
    const fo=WF(4,"follow"), q=vis(t,WF(4,"quarter"));
    let m=`<circle cx="540" cy="760" r="260" fill="#1864ab" ${P5}/><path d="M540 760 L540 500 A260 260 0 0 1 800 760Z" fill="#ffd43b" opacity="${q}" ${P5}/>`+pop5(660,640,q,ink(660,660,"1/4",70,INK,{stroke:true}));
    m+=guy6({x:230,y:FL7+80,s:1.3,t,who:"narrator",arms:poseAt6(t,[[0,"point"],[fo,"pointUp"]]),face:{e:"happy",m:"grin"}});
    m+=pop5(760,1180,vis(t,WF(4,"part")),sign(760,1180,1,"PART 2: DIVE!",54,"#a5d8ff",-5))+pop5(760,1360,vis(t,fo),sign(760,1360,1,"FOLLOW +",60,Y,4));
    return {m}; }},
  ];
  document.getElementById("s").innerHTML=run7(t,shots,hook7("MARS IS BETTER MAPPED","THAN OUR OCEAN FLOOR",BLU),S(1)-.15);
};
