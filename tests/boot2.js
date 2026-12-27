const {chromium,devices}=require('playwright');const fs=require('fs');
const DEV=[['SE',devices['iPhone SE']],['13',devices['iPhone 13']],['15PM',devices['iPhone 15 Pro Max']],['GalS9',devices['Galaxy S9+']],['Pixel7',devices['Pixel 7']],['iPadMini',devices['iPad Mini']],['iPadProL',devices['iPad Pro 11 landscape']],['L1366',{viewport:{width:1366,height:768}}],['L1536',{viewport:{width:1536,height:864}}],['L1920',{viewport:{width:1920,height:1080}}]];
const html=fs.readFileSync('../app/index.html','utf8'); let bad=0;
(async()=>{const b=await chromium.launch();
for(const [dn,dev] of DEV) for(const own of [false,true]) for(const lang of ['en','ar']){
 const c=await b.newContext({...dev}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.route('http://localhost:8765/boot.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.addInitScript(([own,lang])=>{ localStorage.setItem('mm_me',JSON.stringify({name:'Mohannad Gohar',is_owner:own,title:'Senior Property Consultant',org:'MiddleMan',status:'active',can_team:true})); localStorage.setItem('mm_wel','done'); localStorage.setItem('mm_lang',lang); },[own,lang]);
 await p.goto('http://localhost:8765/boot.html'); await p.waitForTimeout(2500);
 const st=await p.evaluate(()=>!!document.getElementById('splash'));
 if(st||errs.length){ bad++; console.log(dn,own?'owner':'sales',lang,'splash='+st,errs.join(' | ')); } await c.close(); }
console.log('boot checks done, problems:',bad); await b.close();})();
