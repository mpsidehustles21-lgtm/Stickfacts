// Shared doodle animals (from the 26-31 Dec Shorts) for long-form use
function gshark(x,y,s,t,o){ o=o||{}; const sw=Math.sin(t*1.2)*6; let g=`<path d="M-300 0 Q-200 -110 60 -100 Q240 -90 320 -20 L420 -90 L400 0 L420 80 L320 20 Q240 90 60 90 Q-200 100 -300 0Z" fill="#6c7a89" ${P5}/>`+
  `<path d="M40 -98 L100 -170 L130 -92Z M-40 85 L-10 150 L40 88Z" fill="#5c6878" ${P5}/><path d="M-220 30 Q-160 50 -110 30" fill="none" stroke="${INK}" stroke-width="5"/>`+
  [0,1,2,3].map(i=>`<path d="M${-150+i*18} -40 l0 40" stroke="${INK}" stroke-width="4"/>`).join("")+`<circle cx="-230" cy="-30" r="12" fill="#dee2e6" ${P5} stroke-width="4"/>`;
  if(o.parasite) g+=`<path d="M-230 -18 q-6 30 4 50 q10 -20 4 -50" fill="#ffd8a8" stroke="${INK}" stroke-width="3"/>`;
  if(o.old) g+=`<path d="M-250 -60 q-30 -40 -10 -70 M-210 -70 q-10 -40 20 -60" fill="none" stroke="#f1f3f5" stroke-width="5"/>`;
  return g5(x,y,s,sw*.3,g); }
function mantis(x,y,s,t,o){ o=o||{}; const pk=o.punch||0, cols=["#20c997","#51cf66","#fcc419","#ff922b","#ff6b6b","#4dabf7"]; let g="";
  // tail fan (right) -> segments -> head (left). Faces left; the club shoots left.
  g+=`<path d="M230 0 L320 -70 L340 0 L320 70Z" fill="#4dabf7" ${P5}/>`;
  for(let i=5;i>=0;i--) g+=`<ellipse cx="${200-i*62}" cy="${Math.sin(i*.6+t*2)*6}" rx="56" ry="${62+i*4}" fill="${cols[i]}" ${P5}/>`;
  g+=`<path d="M-150 -40 Q-260 -60 -280 0 Q-260 50 -150 40Z" fill="#20c997" ${P5}/>`;
  for(const [ex,ey] of [[-240,-150],[-200,-160]]) g+=`<path d="M-230 -40 L${ex} ${ey+20}" stroke="${INK}" stroke-width="7"/><ellipse cx="${ex}" cy="${ey}" rx="22" ry="30" fill="#ffd43b" ${P5} stroke-width="5"/><path d="M${ex-18} ${ey} L${ex+18} ${ey}" stroke="${INK}" stroke-width="6"/>`;
  g+=`<path d="M-270 -20 Q-330 -90 -360 -110 M-265 -10 Q-340 -50 -380 -50" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const cx=-250-pk*170, cy=70; g+=`<path d="M-180 50 L-220 110 L${cx+30} ${cy+20}" fill="none" stroke="#ff6b6b" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M-180 50 L-220 110 L${cx+30} ${cy+20}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" opacity=".0"/><circle cx="${cx}" cy="${cy+20}" r="30" fill="#ff6b6b" ${P5}/>`;
  if(pk>.8) g+=`<path d="M${cx-40} ${cy+20} l-60 -40 M${cx-40} ${cy+20} l-70 0 M${cx-40} ${cy+20} l-60 40" stroke="${Y}" stroke-width="10" stroke-linecap="round"/>`;
  for(let i=0;i<4;i++) g+=`<path d="M${120-i*60} 60 l-10 50" stroke="${INK}" stroke-width="6"/>`;
  return g5(x,y,s,0,g); }
function bubble(x,y,r,t,k){ return k>0?`<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="#e7f5ff" stroke-width="8"/>`+(k>.8?`<circle cx="${x}" cy="${y}" r="${r*.5}" fill="#fff9db" opacity="${(k-.8)*5}"/>`:""):""; }
function tardi(x,y,s,t,o){ o=o||{}; const tun=o.tun||0; if(tun>.5) return g5(x,y,s,Math.sin(t)*5,`<ellipse rx="120" ry="90" fill="#d8b48a" ${P5}/><path d="M-80 -20 Q0 -40 80 -20 M-90 20 Q0 0 90 20" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-30 -5 l15 10 M15 -5 l15 10" stroke="${INK}" stroke-width="5"/>`);
  let g=`<path d="M-200 0 Q-210 -120 -60 -130 Q100 -140 190 -60 Q230 0 190 60 Q100 130 -60 120 Q-210 110 -200 0Z" fill="#e9c9a0" ${P5}/>`;
  for(let i=0;i<4;i++){ const lx=-130+i*90, lw=Math.sin(t*6+i)*10; g+=`<path d="M${lx} 100 Q${lx+lw} 150 ${lx+10} 175" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${lx} 100 Q${lx+lw} 150 ${lx+10} 175" fill="none" stroke="#e9c9a0" stroke-width="13" stroke-linecap="round"/>`; }
  g+=`<path d="M-140 -60 Q-100 -80 -60 -60 M0 -80 Q40 -100 80 -80" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="160" cy="-40" r="10" fill="${INK}"/><circle cx="200" cy="-10" r="18" fill="#c29b74" ${P5} stroke-width="4"/><circle cx="200" cy="-10" r="6" fill="${INK}"/>`;
  if(o.helmet) g+=`<circle cx="120" cy="-30" r="150" fill="#d0ebff" opacity=".35" ${P5}/>`;
  return g5(x,y,s,Math.sin(t*2)*3,g); }
function giraffe(x,y,s,t,eat){ const nk=eat?-10:0; return g5(x,y,s,0,`<path d="M-80 -150 L-80 0 M-40 -150 L-40 0 M50 -150 L50 0 M90 -150 L90 0" ${P5} stroke-width="10"/><ellipse cx="5" cy="-180" rx="120" ry="55" fill="#ffd43b" ${P5}/>`+
  `<g transform="rotate(${nk} -80 -200)"><path d="M-90 -200 L-150 -440 L-110 -450 L-50 -210Z" fill="#ffd43b" ${P5}/><ellipse cx="-160" cy="-460" rx="45" ry="28" fill="#ffd43b" ${P5}/><circle cx="-160" cy="-470" r="6" fill="${INK}"/><path d="M-145 -490 l0 -25 M-125 -488 l4 -24" ${P5} stroke-width="6"/>`+(eat?`<path d="M-205 -455 q12 8 0 16" stroke="${INK}" stroke-width="4" fill="none"/>`:"")+`</g>`+
  [[-30,-190],[40,-170],[0,-205],[-120,-330]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="13" fill="#e8590c" opacity=".7"/>`).join("")); }
function acacia(x,y,s,t,bitter){ const c=bitter?"#9c6b3f":"#69db7c"; return g5(x,y,s,0,`<path d="M-10 0 L-6 -220 Q-60 -260 -120 -270 M-6 -220 Q40 -270 110 -280 M-6 -150 L10 -220" fill="none" ${P5} stroke-width="12"/>`+
  `<path d="M-230 -270 Q-200 -340 -60 -340 Q20 -380 120 -350 Q240 -340 230 -280 Q100 -250 -40 -260 Q-180 -250 -230 -270Z" fill="${c}" ${P5}/>`+(bitter?`<text x="0" y="-285" text-anchor="middle" ${MK} font-size="40" fill="#fff">YUCK</text>`:"")); }
function axo(x,y,s,t,o){ o=o||{}; const leg=o.leg===undefined?1:o.leg, w=Math.sin(t*3)*6; let g=`<path d="M60 0 Q260 ${-20+w} 330 ${10+w} Q260 50 60 40Z" fill="#fcc2d7" ${P5}/>`;
  g+=`<path d="M-40 40 L-60 ${40+90*leg} M80 40 L90 ${40+90*leg}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-30 40 L-10 130 M100 40 L120 130" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  g+=`<ellipse cx="40" cy="10" rx="140" ry="55" fill="#fcc2d7" ${P5}/><ellipse cx="-110" cy="-10" rx="90" ry="70" fill="#fcc2d7" ${P5}/>`;
  for(const sy of [-1,1]) for(let i=0;i<3;i++) g+=`<path d="M-120 ${-10+sy*40} q${-40+i*10} ${sy*(30+i*20)} ${-60+i*30} ${sy*(70+i*15)}" fill="none" stroke="#f06595" stroke-width="12" stroke-linecap="round"/>`;
  g+=`<circle cx="-150" cy="-25" r="9" fill="${INK}"/><circle cx="-80" cy="-25" r="9" fill="${INK}"/><path d="M-150 15 Q-115 40 -80 15" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  if(o.heart) g+=`<path d="M20 0 c-20 -30 -60 -5 -30 25 l30 25 l30 -25 c30 -30 -10 -55 -30 -25Z" fill="${RED}" stroke="${INK}" stroke-width="4" opacity="${.6+.4*Math.sin(t*8)}"/>`;
  return g5(x,y,s,0,g); }
function crow(x,y,s,t,o){ o=o||{}; const fl=o.flap?Math.sin(t*14)*30:0, cw=o.caw&&Math.sin(t*9)>0; return g5(x,y,s*(o.flip?-1:1),0,
  `<path d="M-60 0 Q-70 -80 0 -90 Q60 -90 80 -40 L130 -30 L80 -10 Q70 30 20 40 L-80 60 L-120 90 L-90 40Z" fill="#212529" ${P5}/>`+
  `<path d="M-20 -30 Q-80 ${-60-fl} -140 ${-20-fl} Q-80 0 -20 10Z" fill="#343a40" ${P5}/>`+(cw?`<path d="M80 -40 L140 -60 M80 -20 L140 -5" stroke="${INK}" stroke-width="6"/>`:"")+
  `<circle cx="40" cy="-55" r="10" fill="#fff"/><circle cx="43" cy="-55" r="5" fill="${INK}"/>`+(o.angry?`<path d="M25 -75 L58 -65" stroke="#fff" stroke-width="6"/>`:"")+`<path d="M-10 40 L-20 90 M20 38 L20 90" stroke="${INK}" stroke-width="6"/>`); }
