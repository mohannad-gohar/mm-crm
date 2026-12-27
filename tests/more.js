const {chromium,devices}=require('playwright');const fs=require('fs');
const seed=fs.readFileSync('seed.json','utf8'); const html=fs.readFileSync('../app/index.html','utf8');
const DEV=[['SE',devices['iPhone SE']],['15PM',devices['iPhone 15 Pro Max']],['iPad',devices['iPad Mini']],['lap',{viewport:{width:1366,height:900}}]];
const SC={more:"moreSheet()",board:"nav('board')",game:"nav('gamev')",offer:"offerOpen()",calc:"calcOpen()"};
(async()=>{ const b=await chromium.launch();
 for(const [dn,dev] of DEV) for(const lang of ['en','ar']) for(const own of [false,true]){
 const c=await b.newContext({...dev}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('http://localhost:8766/boot.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.addInitScript(([seed,lang,own])=>{ localStorage.setItem('middleman_crm_v1',seed); localStorage.setItem('mm_me',JSON.stringify({name:'Mohannad Gohar',is_owner:own,org:'Somabay',status:'active',can_team:true})); localStorage.setItem('mm_wel','done'); localStorage.setItem('mm_lang',lang); localStorage.setItem('mm_brief','2099-01-01'); },[seed,lang,own]);
 await p.goto('http://localhost:8766/boot.html'); await p.waitForFunction(()=>!document.getElementById('splash'),null,{timeout:60000});
 await p.evaluate((own)=>{ const g=document.getElementById('gate'); if(g) g.style.display='none'; const q=new Proxy(function(){},{get:(t,k)=>k==='then'?((r)=>r({data:[],error:null})):q,apply:()=>q}); sb={rpc:()=>Promise.resolve({data:[],error:null}),from:()=>q,auth:{getSession:()=>Promise.resolve({data:{session:null}})},channel:()=>q,storage:{from:()=>q}}; if(ME) ME.is_owner=own; },own);
 for(const [k,js] of Object.entries(SC)){ if(own&&k!=='more') continue;
   await p.evaluate(()=>{ document.querySelectorAll('.modal').forEach(x=>x.remove()); nav('dash'); });
   await p.evaluate(js); await p.waitForTimeout(500);
   const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
   await p.screenshot({path:`m_${k}_${dn}_${lang}_${own?'o':'s'}.png`}); if(ov) console.log('OVERFLOW',k,dn,lang); }
 console.log(dn,lang,own,errs.join('|')||'ok'); await c.close(); }
 await b.close(); })();
