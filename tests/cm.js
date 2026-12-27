const {chromium,devices}=require('playwright');const fs=require('fs');
const seed=JSON.parse(fs.readFileSync('seed.json','utf8')); const html=fs.readFileSync('../app/index.html','utf8');
// give client C77 two acts with times morning/evening
const id=seed.DB.clients[0].id; seed.DB.acts.push({id:'T1',c:id,d:'2026-12-21',t:'18:40',a:'WhatsApp',dir:'To',f:'Done: Call back to continue the offer — أهلاً Abdallah، معاك Mohannad'},{id:'T2',c:id,d:'2026-12-21',t:'10:15',a:'Call',dir:'To',dur:50,f:'Done: First call - Interested in 2 bedrooms in Somabay'});
const S=JSON.stringify(seed);
const DEV=[['SE',devices['iPhone SE']],['15PM',devices['iPhone 15 Pro Max']],['iPad',devices['iPad Mini']],['lap',{viewport:{width:1366,height:900}}]];
(async()=>{ const b=await chromium.launch();
 for(const [dn,dev] of DEV) for(const lang of ['en','ar']){
 const c=await b.newContext({...dev}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('http://localhost:8766/boot.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.addInitScript(([S,lang])=>{ localStorage.setItem('middleman_crm_v1',S); localStorage.setItem('mm_me',JSON.stringify({name:'M',is_owner:false,org:'Somabay',status:'active'})); localStorage.setItem('mm_wel','done'); localStorage.setItem('mm_lang',lang); localStorage.setItem('mm_brief','2099-01-01'); },[S,lang]);
 await p.goto('http://localhost:8766/boot.html'); await p.waitForFunction(()=>!document.getElementById('splash'),null,{timeout:60000});
 await p.evaluate((id)=>{ const g=document.getElementById('gate'); if(g) g.style.display='none'; sb=null; cmStart('Test',[byId(id)]); nav('calls'); },id);
 await p.waitForTimeout(500);
 await p.evaluate(()=>{ const d=document.querySelector('.cmx-more'); if(d){ d.open=true; d.scrollIntoView({block:'center'}); } });
 await p.waitForTimeout(300);
 const el=await p.$('.cmx-more'); if(el) await el.screenshot({path:`cm_${dn}_${lang}.png`});
 console.log(dn,lang,!!el,await p.evaluate(()=>[...document.querySelectorAll('.cmxt')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' | ')),errs.join('|'));
 await c.close(); }
 await b.close(); })();
