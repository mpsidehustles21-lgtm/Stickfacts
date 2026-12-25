window.render=function(t){ t=1.3;
  let g=`<defs>${doodleDefs(0)}${filters6()}</defs><rect width="1920" height="1080" fill="#ffe066"/>`;
  for(let i=0;i<14;i++) g+=`<path d="M960 640 L${960+Math.cos(i*.45)*2200} ${640+Math.sin(i*.45)*2200} L${960+Math.cos(i*.45+.22)*2200} ${640+Math.sin(i*.45+.22)*2200}Z" fill="#ffd43b"/>`;
  g+=`<g filter="url(#ink)">`+octo(330,780,1.25,t,{hearts:1})+wombat(1280,880,.9,t,{cubes:6})+axo(820,930,.9,t)+guy6({x:1700,y:1070,s:1.3,t,who:"narrator",flip:true,arms:POSES.up,face:{e:"wide",m:"scream",brow:1}})+`</g>`;
  g+=ink(960,170,"25 WEIRD ANIMAL FACTS",138,INK,{stroke:true})+ink(960,330,"THAT SOUND FAKE",150,RED,{stroke:true,ul:INK});
  g+=g5(1640,470,1,8,`<rect x="-190" y="-70" width="380" height="120" rx="18" fill="#fff" ${P5}/>`+ink(0,20,"100% TRUE",66,GRN));
  document.getElementById("s").innerHTML=g; };
