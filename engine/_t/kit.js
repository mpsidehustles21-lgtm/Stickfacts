// KIT (2026-12-25): quick shot builders on top of the hype helpers. One beat per script line.
function starsOf(i){ return T.segs[i].words.filter(w=>w[0].indexOf("*")>=0).map(w=>w[1]); }
function beat(i,kind,draw,o){ o=o||{}; const t0=i?S(i)-.1:0, t1=i+1<T.segs.length?S(i+1)-.1:T.dur, z=o.z||1.27, y=o.y||1220, x=o.x||540;
  return {t:t0,kind,dof:o.dof,cam:[{t:t0,x,y,z},{t:t1,x:x+(o.dx||0),y:y+(o.dy||0),z:z+(o.dz===undefined?.12:o.dz)}],grade:o.grade,
    draw:(t,lt,cam)=>{ punch(cam,t,starsOf(i)); return draw(t,t0,t1,cam)||{}; }}; }
function ov(t,i,w,y,str,fs,col,n){ fs=fs||96; fs=Math.min(fs,990*fs/tw(str,fs)); return txt(t,WF(i,w,n),y,str,fs,col||INK); }
function ovc(t,i,w,y,str,fs,col,bg){ const a=WF(i,w); fs=fs||68; fs=Math.min(fs,930*fs/(tw(str,fs)+60)); return pop5(540,y,vis(t,a),counter7(540,y,str,fs||68,col||INK,bg||Y)); }
function who(x,t,w,arms,face,o){ return guy6(Object.assign({x,y:FL7,s:1.1,t,who:w,flip:x>540,arms:typeof arms==="string"?POSES[arms]:arms,face:face||{e:"happy",m:"grin"}},o||{})); }
function shock(x,t,w,o){ return who(x,t,w,"up",{e:"wide",m:"scream",brow:1},Object.assign({squash:Math.abs(Math.sin(t*12))*.1},o||{})); }
function followSign(t,i){ const fo=WF(i,"follow"); return pop5(540,700,vis(t,fo),sign(540,700,1,"FOLLOW +",70,Y,-4)); }
function numSlam(t,i){ const w=T.segs[i].words; for(const x of w){ const b=x[0].toLowerCase().replace(/[^a-z]/g,""); if(b==="number"){ const nx=w[w.indexOf(x)+1]; const n={one:1,two:2,three:3,four:4,five:5}[(nx?nx[0]:"").toLowerCase().replace(/[^a-z]/g,"")]; if(n) return slam(t,x[1],"#"+n)+flash(t,x[1]); } } return ""; }
function water(t,col){ let g=`<rect x="-400" y="-400" width="1880" height="2720" fill="${col||"#0b4f6c"}"/>`; for(let i=0;i<14;i++){ const p=(t*.25+i*.13)%1; g+=`<circle cx="${80+i*70}" cy="${1700-p*1400}" r="${8+i%3*4}" fill="none" stroke="#a5d8ff" stroke-width="3" opacity="${.6*(1-p)}"/>`; } return g; }
function snowfall(t,n){ let g=""; for(let i=0;i<(n||30);i++){ const p=(t*.08+i*.033)%1; g+=`<circle cx="${(i*137)%1080+Math.sin(t+i)*20}" cy="${300+p*1300}" r="${3+i%3*2}" fill="#e9ecef" opacity=".7"/>`; } return g; }
