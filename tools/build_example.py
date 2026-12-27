import hashlib
s=open('v215.html').read(); old=hashlib.md5(s.encode()).hexdigest()
P=[]
P.append(("const ST_PTS={Qualify:10,Serious:25,Customer:100};",
"""const ST_PTS={Qualify:10,Serious:25,Customer:100};
/* v216: a client who becomes Customer any way (status menu) earns the deal points once */
function custPts(c,old){ if(!c||c.re!=='Customer'||old==='Customer') return; if(DB.acts.some(a=>a.c===c.id&&a.st==='Customer'&&!a.deleted)) return;
  const n=new Date(); DB.acts.push({id:'X'+Date.now(), c:c.id, d:today(), t:n.toTimeString().slice(0,5), a:'Note', dir:'', f:'🏆 Deal closed — status changed to Customer', flag:'', st:'Customer'}); setTimeout(()=>toast('🏆 Deal closed — +100 points'),350); }"""))
P.append(("    c.re=s; save(); toast(`✓ ${c.name||'Client'} → ${s==='None'?'Leads':s}`); render(); };",
"    const o0=c.re; c.re=s; custPts(c,o0); save(); toast(`✓ ${c.name||'Client'} → ${s==='None'?'Leads':s}`); render(); };"))
AR=[["🏆 Deal closed — +100 points","🏆 الديل اتقفل — كسبت 100 نقطة"]]
P.append(('["Filter","فلتر"]','["Filter","فلتر"],'+','.join('["%s","%s"]'%(x,y) for x,y in AR)))
for x,y in P:
    assert s.count(x)==1,(x[:90],s.count(x)); s=s.replace(x,y)
X=''.join(a+b for a,b in P); assert '$mmq$' not in X and '\\u' not in X
open('v216.html','w').write(s); open('../test/index.html','w').write(s)
new=hashlib.md5(s.encode()).hexdigest()
expr="html"
for x,y in P: expr=f"replace({expr},$mmq${x}$mmq$,$mmq${y}$mmq$)"
open('d216.sql','w').write(f"do $do$ declare h text; begin update public.app_code set html={expr}, version=216 where id=1 and version=215 and md5(html)='{old}' returning md5(html) into h; if h is null or h<>'{new}' then raise exception 'md5 mismatch: %', h; end if; end $do$;\nselect version, md5(html) from public.app_code where id=1;")
print(new,old)
