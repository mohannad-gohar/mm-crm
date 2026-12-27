function mk(){ const S=['Serious','Qualify','No Answer','Not Interested','',''], src=['BY Client SB - Bahaa','SB Client SB - Sakneen','Property Hills Client SB - Mohamed Gammal','Navigate Client SB - Jamila'];
 const C=[],A=[]; const d=(k)=>{const t=new Date(2026,11,21-k);return t.toISOString().slice(0,10)};
 for(let i=0;i<3250;i++){ C.push({id:'C'+i,name:'Client '+i+' '+['Ahmed','Sara','Mona','Omar','Nevin'][i%5],p1:'+2010'+String(10000000+i),re:S[i%6],source:src[i%4],next:i%3?'Call back':'',due:i%3?d(i%40-20):'',notes:'note '+i,country:'Egyptian',want:{b:['1'],n:'',t:[],area:'Red Sea'},created:d(i%300),tags:''}); }
 for(let i=0;i<2400;i++){ A.push({id:'X'+i,c:'C'+(i*7%3250),d:d(i%200),t:'12:00',a:['Call','WhatsApp','Note'][i%3],dir:'To',f:'feedback '+i+' lorem ipsum dolor sit amet',flag:''}); }
 return {DB:{clients:C,acts:A},SY:{c:{},a:{}},Q:{c:{},a:{},ad:{},cd:{}},lastPull:'2026-12-21T00:00:00Z'}; }

require('fs').writeFileSync('seed.json',JSON.stringify(mk()));
