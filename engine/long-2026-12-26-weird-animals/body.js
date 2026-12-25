// Long-form 16:9: 25 Weird Animal Facts. The 9:16 doodle world is drawn as usual, then a horizontal band of it is scaled to 1920x1080.
const BK=1920/1080, BY=850;
function lineAt(t){ let i=0; for(let k=0;k<T.segs.length;k++) if(t>=T.segs[k].start-.12) i=k; return i; }
function jIn(i){ let j=0; for(let k=i-1;k>=0&&LM[k].ch===LM[i].ch;k--) j++; return j; }
function chStart(i){ let k=i; while(k>0&&LM[k-1].ch===LM[i].ch) k--; return k; }
function flash16(t,t0){ const k=1-clamp((t-t0)/.14); return t>=t0&&k>0?`<rect width="1920" height="1080" fill="#fff" opacity="${k*.7}"/>`:""; }
function badge16(t,t0,n){ const lt=t-t0; if(lt<0) return ""; const k=clamp(lt/.18), sc=lerp(2.4,1,eio6(k)); return g5(150,150,sc,-6,`<circle r="92" fill="${RED}" ${P5}/>`+ink(0,30,"#"+n,n>9?74:90,"#fff")); }
function ANIMAL(key,t,j,x,y,s){ const o={}; switch(key){
  case "octopus": return octo(x,y,s,t,{hearts:j>=0});
  case "wombat": return wombat(x,y,s,t,{cubes:j>=1?Math.min(9,Math.floor((t*3)%12)):j===0?3:0});
  case "otter": return otter(x,y,s*.85,t,{two:true,hold:j<2,rock:j===2});
  case "koala": return koala(x,y,s*.9,t,{print:j>=0});
  case "flamingo": return flamingo(x-120,y,s,t,{})+(j>=1?flamingo(x+160,y+80,s*.55,t+1,{grey:true}):"");
  case "butterfly": return butterfly(x,y-120,s*.8,t,{feet:j>=0});
  case "sloth": return sloth(x,y+60,s*.9,t);
  case "shrimp": return shrimp(x,y-80,s*.95,t,{heart:true});
  case "hummingbird": return hummer(x,y-160,s,t,{back:j>=0});
  case "elephant": return elephant(x+60,y,s*.8,t,{feet:j===2});
  case "cat": return cat(x,y+40,s,t)+(j===2?g5(x-260,y+120,1,0,`<path d="M-60 0 L60 0 L40 -70 L-40 -70Z" fill="#ffdeeb" ${P5}/><path d="M-40 -70 Q0 -110 40 -70" fill="#fff" ${P5}/>`):"");
  case "owl": return owl(x,y-40,s*.9,t,{turn:j>=1});
  case "seastar": return seastar(x,y,s,t,{eyes:j>=1});
  case "giraffe": return giraffe(x+80,y+170,s*.95,t,j===0)+(j===0?g5(x-60,y-205,1,0,`<path d="M0 0 Q-60 20 -80 70" fill="none" stroke="#5f3dc4" stroke-width="22" stroke-linecap="round"/>`):"");
  case "lizard": return lizard(x+60,y+60,s*.85,t,{squirt:j<=1});
  case "puffer": return puffer(x,y+40,s,t,{art:j>=1});
  case "jelly": return jelly(x,y-120,s*.9,t,{baby:j===1});
  case "shark": return gshark(x,y-60,s*.95,t,{old:true});
  case "bee": return bee(x,y-120,s*.9,t,{dance:j<2});
  case "penguin": return penguin(x,y-40,s*.9,t,{pebble:j===0})+(j===0?penguin(x-300,y,s*.75,t+.5,{}):"");
  case "dolphin": return dolphin(x,y-60,s*.9,t,{whistle:j===1});
  case "woodpecker": return woodpecker(x,y-60,s*.85,t,{tongue:j===0});
  case "cow": return cow(x,y+20,s*.75,t,{two:j===1});
  case "mantis": { const k=Math.abs(Math.sin(t*2.2)); return mantis(x+80,y-40,s*.9,t,{punch:k>.85?1:0})+(j===1?bubble(x-170,y+20,110,t,clamp((t*1.3)%1.2)):""); }
  case "tardigrade": return tardi(x,y-40,s*.95,t,{helmet:j<2});
  } return ""; }
const NP=["present","point","pointUp","think","hips","shrug","up"];
window.render=function(t){
  const i=lineAt(t), m=LM[i], j=jIn(i), c0=chStart(i), ts=T.segs[c0].start-.12, lt=t-ts, li0=T.segs[i].start;
  const isFact=m.ch>0&&m.ch<26, n=m.ch;
  let z=1+.05*clamp(lt/22); for(const w of T.segs[i].words) if(w[0].indexOf("*")>=0){ const d=t-w[1]; if(d>=0&&d<.35) z+=.035*Math.sin(Math.PI*d/.35); }
  const wIn=c0>0?1-clamp(lt/.18):0, cam={x:540,y:960+(z-1)*400,z};
  const ax=430, ay=1150;
  let mw=ANIMAL(m.an,t,isFact?j:0,ax,ay,1);
  const sayN=poseAt6(t,[[ts,NP[n%7]],[li0,NP[(n+i)%7]]]);
  mw+=guy6({x:900,y:FL7,s:1.05,t,who:"narrator",flip:true,arms:sayN,face:{e:"happy",m:i%2?"grin":"smile"}});
  if(isFact&&j===1) mw+=guy6({x:120,y:FL7,s:.95,t,who:"sceptic",arms:POSES.up,face:{e:"wide",m:"scream",brow:1},squash:Math.abs(Math.sin(t*10))*.06*(1-clamp((t-li0)/1.5))});
  if(isFact&&j===2) mw+=guy6({x:120,y:FL7,s:.95,t,who:"sceptic",arms:POSES.think,face:{e:"dot",m:"smirk"}});
  let g=`<defs>${doodleDefs(t)}${filters6()}${defs7()}</defs>`;
  let w=`<g transform="scale(${BK}) translate(0 ${-BY})"><g filter="url(#ink)">`+world7(t,cam,m.kind)+layer6(cam,1,mw)+`</g></g>`;
  g+=wIn>.02?`<g transform="translate(${wIn*300} 0)" filter="url(#whip)">${w}</g>`:w;
  // screen layer
  const lab=m.lab, fs=Math.min(84,1500*84/tw(lab,84));
  g+=pop5(960,120,vis(t,li0),ink(960,140,lab,fs,j===1?RED:INK,{stroke:true}));
  if(isFact) g+=badge16(t,T.segs[c0].start,n)+flash16(t,T.segs[c0].start);
  if(m.ch===0&&j===0) g+=pop5(960,215,vis(t,li0+.6),ink(960,225,"(BUT ARE TRUE)",70,RED,{stroke:true}));
  g+=g5(1780,60,.8,3,`<rect x="-120" y="-34" width="240" height="60" rx="10" fill="${Y}" ${P5} stroke-width="5"/>`+ink(0,10,"STICK FACTS",34,INK));
  if(isFact) g+=ink(1780,1050,`${n} / 25`,40,"#fff",{stroke:true});
  window.CAP_Y=1010; window.CAP_FS=56; window.CAP_CHARS=34;
  g+=`<g transform="translate(420 0)">${caps5(t,1010)}</g>`;
  g+=`<rect x="0" y="1072" width="${1920*t/T.dur}" height="8" fill="${RED}"/>`;
  document.getElementById("s").innerHTML=g;
};
