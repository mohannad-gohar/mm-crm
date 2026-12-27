const {chromium,devices}=require('playwright');const fs=require('fs');
const V=process.argv[2]||'208', OUT=process.argv[3]||'b', ACT=process.argv[4]||'';
const seed=fs.readFileSync('seed.json','utf8'); const html=fs.readFileSync('../app/index.html','utf8');
const DEV=[['SE',devices['iPhone SE']],['15PM',devices['iPhone 15 Pro Max']],['iPad',devices['iPad Mini']],['lap',{viewport:{width:1366,height:768}}]];
(async()=>{ const b=await chromium.launch();
 for(const [dn,dev] of DEV) for(const lang of ['en','ar']) for(const own of [false,true]){
 const c=await b.newContext({...dev}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('http://localhost:8766/boot.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.addInitScript(([seed,lang,own])=>{ if(!sessionStorage.getItem('s')){ localStorage.setItem('middleman_crm_v1',seed); sessionStorage.setItem('s','1'); } localStorage.setItem('mm_me',JSON.stringify({name:'Mohannad Gohar',is_owner:own,org:'Somabay',status:'active',can_team:true})); localStorage.setItem('mm_wel','done'); localStorage.setItem('mm_lang',lang); localStorage.setItem('mm_brief','2099-01-01'); localStorage.setItem('mm_recent',JSON.stringify(['C1','C2','C3','C4'])); },[seed,lang,own]);
 await p.goto('http://localhost:8766/boot.html'); await p.waitForFunction(()=>!document.getElementById('splash'),null,{timeout:60000});
 await p.evaluate((own)=>{ const g=document.getElementById('gate'); if(g) g.style.display='none'; const q=new Proxy(function(){},{get:(t,k)=>k==='then'?((r)=>r({data:[],error:null})):q,apply:()=>q}); sb={rpc:()=>Promise.resolve({data:null,error:null}),from:()=>q,auth:{getSession:()=>Promise.resolve({data:{session:null}})},channel:()=>q,storage:{from:()=>q}}; if(typeof ME!=='undefined'&&ME) ME.is_owner=own; nav('clients'); },own);
 await p.waitForTimeout(500);
 if(ACT) { await p.evaluate(ACT); await p.waitForTimeout(400); }
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
 await p.screenshot({path:`${OUT}_${dn}_${lang}_${own?'o':'s'}.png`});
 console.log(dn,lang,own?'owner':'sales','overflow:',ov,'errs:',errs.join('|'));
 await c.close(); }
 await b.close(); })();
