const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const T=JSON.parse(fs.readFileSync(process.cwd()+'/timing.json'));const mode=process.argv[2]||'stills';
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+process.cwd()+'/'+(process.argv[3]||'scene.html')+'#'+encodeURIComponent(JSON.stringify(T)));
 if(mode==='stills'){for(const t of (process.env.STILLS||'0.8,2.5,5.5,8.5').split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`still_${t}.png`});}}
 else{fs.mkdirSync('fr',{recursive:true});const n=Math.ceil(T.dur*30);
  for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`fr/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});}}
 await b.close();})();
