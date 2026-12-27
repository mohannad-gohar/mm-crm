const {chromium,devices}=require('playwright');const fs=require('fs');
const seed=JSON.parse(fs.readFileSync('seed.json','utf8')); const html=fs.readFileSync('../app/index.html','utf8');
seed.DB.clients.push({id:'P1',name:'Ahmed Samir',prefix:'Dr.',p1:'+201000000001'},{id:'P2',name:'Eng. Seif Mattar',prefix:'',p1:'+201000000002'},{id:'P3',name:'Dr Reham',p1:'+201000000003'},{id:'P4',name:'Mona Adel',prefix:'Actor',p1:'+201000000004'},{id:'P5',name:'Karim',prefix:'Eng.',p1:'+201000000005'},{id:'P6',name:'Hany Said',prefix:'Dr.Eng.',p1:'+201000000006'});
const S=JSON.stringify(seed);
const DEV=[['SE',devices['iPhone SE']],['15PM',devices['iPhone 15 Pro Max']],['iPad',devices['iPad Mini']],['lap',{viewport:{width:1366,height:900}}]];
(async()=>{ const b=await chromium.launch();
 for(const [dn,dev] of DEV) for(const lang of ['en','ar']) for(const old of [false,true]){
 if(old&&dn!=='15PM') continue;
 const c=await b.newContext({...dev}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('http://localhost:8766/boot.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.addInitScript(([S,lang,old])=>{ localStorage.setItem('middleman_crm_v1',S); localStorage.setItem('mm_me',JSON.stringify({name:'Mohannad Gohar',is_owner:false,org:'Somabay',status:'active'})); localStorage.setItem('mm_wel','done'); localStorage.setItem('mm_lang',lang); localStorage.setItem('mm_brief','2099-01-01'); if(old&&!localStorage.getItem('x')){ localStorage.setItem('mm_watpl',JSON.stringify([{id:'intro',k:'👋 Mine',t:'Hey {first}!'}])); localStorage.setItem('x','1'); } },[S,lang,old]);
 await p.goto('http://localhost:8766/boot.html'); await p.waitForFunction(()=>!document.getElementById('splash'),null,{timeout:60000});
 const r=await p.evaluate(()=>{ const g=document.getElementById('gate'); if(g) g.style.display='none'; sb=null;
   const out=['P1','P2','P3','P4','P5','P6'].map(id=>waFill('Hi {first} | أهلاً {first}'.split(' | ')[0],byId(id))+' / '+waFill('أهلاً {first}',byId(id)));
   return {out, n:waTpl().length, ids:waTpl().map(x=>x.id).join(',')}; });
 if(!old&&dn==='15PM') console.log(lang, r.out.join('\n'));
 console.log(dn,lang,old?'(had own list)':'', r.n, r.ids, errs.join('|'));
 await p.evaluate(()=>{ openC('P1'); }); await p.waitForTimeout(400);
 await p.evaluate(()=>{ const a=[...document.querySelectorAll('a[href*="wa.me/"]')].find(x=>x.offsetParent); a.click(); }); await p.waitForTimeout(500);
 await p.screenshot({path:`wa_${dn}_${lang}${old?'_old':''}.png`});
 await c.close(); }
 await b.close(); })();
