const {chromium,devices}=require('playwright');const fs=require('fs');
const seed=fs.readFileSync('seed.json','utf8'); const html=fs.readFileSync('../app/index.html','utf8');
const DEV=[['SE',devices['iPhone SE']],['15PM',devices['iPhone 15 Pro Max']],['iPad',devices['iPad Mini']],['lap',{viewport:{width:1366,height:900}}]];
(async()=>{ const b=await chromium.launch();
 for(const [dn,dev] of DEV) for(const lang of ['en','ar']){
 const c=await b.newContext({...dev}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('http://localhost:8766/boot.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.addInitScript(([seed,lang])=>{ localStorage.setItem('middleman_crm_v1',seed); localStorage.setItem('mm_me',JSON.stringify({name:'M',is_owner:true,org:'Somabay',status:'active'})); localStorage.setItem('mm_wel','done'); localStorage.setItem('mm_lang',lang); localStorage.setItem('mm_brief','2099-01-01'); },[seed,lang]);
 await p.goto('http://localhost:8766/boot.html'); await p.waitForFunction(()=>!document.getElementById('splash'),null,{timeout:60000});
 await p.evaluate(()=>{ const g=document.getElementById('gate'); if(g) g.style.display='none'; document.querySelectorAll('.modal').forEach(x=>x.remove()); nav('clients'); clF(1); });
 await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{ const S={}; for(const c of DB.clients) if(c.source) S[c.source]=(S[c.source]||0)+1; const top=Object.entries(S).sort((a,b)=>b[1]-a[1]); return [top[0],top[1]]; });
 // check two via real clicks
 for(const [src] of r){ const box=await p.$(`.srci input[data-v="${src.replace(/"/g,'\\"')}"]`); await box.scrollIntoViewIfNeeded(); await box.click(); await p.waitForTimeout(250); }
 const res=await p.evaluate(()=>({L:srcL(),n:filtered().length,want:DB.clients.filter(c=>srcL().includes(c.source)&&!(state.hideDup&&isDup(c))).length,chips:document.querySelectorAll('.clac').length,checked:document.querySelectorAll('.srci input:checked').length,ov:document.documentElement.scrollWidth>innerWidth+1}));
 await p.fill('#srq', r[1][0].slice(0,6)); await p.waitForTimeout(150);
 const vis=await p.evaluate(()=>[...document.querySelectorAll('.srci')].filter(l=>!l.classList.contains('hid')).length);
 await p.screenshot({path:`ms_${dn}_${lang}.png`});
 await p.evaluate(()=>clF(0)); await p.waitForTimeout(300); await p.screenshot({path:`msl_${dn}_${lang}.png`});
 await p.evaluate(()=>clFx('src:0')); const after=await p.evaluate(()=>srcL().length);
 console.log(dn,lang,JSON.stringify(res),'vis',vis,'afterRemove',after,errs.join('|')||'ok');
 await c.close(); } await b.close(); })();
