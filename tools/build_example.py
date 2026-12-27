import hashlib
s=open('v214.html').read(); old=hashlib.md5(s.encode()).hexdigest()
P=[]
P.append(("    if(state.src && c.source!==state.src) return false;","    if(state.src && !srcL().includes(c.source)) return false;"))
P.append(("function srcShort(s){ return (s||'').replace(' - MMD',''); }","function srcShort(s){ return (s||'').replace(' - MMD',''); }\nfunction srcL(){ return String(state.src||'').split('\\n').filter(Boolean); }"))
P.append(("if(state.src) AC.push(['src','📍 '+srcShort(state.src)]);","srcL().forEach((s,i)=>AC.push(['src:'+i,'📍 '+srcShort(s)]));"))
P.append(("function clFx(k){ if(k==='hd')","function clFx(k){ if(/^src:\\d+$/.test(k)){ const L=srcL(); L.splice(+k.slice(4),1); state.src=L.join('\\n'); state.page=0; state.ml=0; return render(); } if(k==='hd')"))
OLDSEL="""<div class="fshl">Source</div><select id="src"><option value="">All Sources</option>${sources.map(s=>opt(s,state.src,srcShort(s))).join('')}</select>"""
NEWSEL="""${(()=>{ const SL=srcL(), SC={}; for(const c of DB.clients){ if(c.source) SC[c.source]=(SC[c.source]||0)+1; } const ord=[...SL.filter(x=>sources.includes(x)),...sources.filter(x=>!SL.includes(x))], q=(state.srq||'').toLowerCase();
       return `<div class="fshl">Source${SL.length?` <span class="srcn">${SL.length} selected</span><button type="button" class="srcx" onclick="state.src='';state.page=0;render()">Clear</button>`:''}</div>
       <div class="srcb"><input id="srq" class="srcq" placeholder="Search sources…" value="${esc(state.srq||'')}" autocomplete="off"><div class="srcl">${ord.map(x=>`<label class="srci${q&&!srcShort(x).toLowerCase().includes(q)?' hid':''}"><input type="checkbox" data-v="${esc(x)}" ${SL.includes(x)?'checked':''}><span>${esc(srcShort(x))}</span><em>${SC[x]||0}</em></label>`).join('')}</div></div>`; })()}"""
P.append((OLDSEL,NEWSEL))
P.append(("  const hd=document.getElementById('hd'); if(hd) hd.onchange=","""  const sq=document.getElementById('srq'); if(sq) sq.oninput=()=>{ state.srq=sq.value; const q=sq.value.toLowerCase(); document.querySelectorAll('.srci').forEach(l=>l.classList.toggle('hid',!!q&&!l.textContent.toLowerCase().includes(q))); };
  const sl=document.querySelector('.srcl'); if(sl){ sl.scrollTop=state.srT||0; sl.onscroll=()=>{ state.srT=sl.scrollTop; }; sl.querySelectorAll('input').forEach(b=>b.onchange=()=>{ const L=srcL().filter(x=>x!==b.dataset.v); if(b.checked) L.push(b.dataset.v); state.src=L.join('\\n'); state.page=0; state.ml=0; render(); }); }
  const hd=document.getElementById('hd'); if(hd) hd.onchange="""))
P.append(("if(state.src) p.push(srcShort(state.src));","if(state.src){ const L=srcL(); p.push(L.length>1?L.length+' sources':srcShort(L[0])); }"))
CSS="""
/* v215: pick several sources */
.srcn{text-transform:none;letter-spacing:0;font-weight:700;color:#B07D1A;margin-inline-start:6px}
.srcx{float:right;border:0;background:none;color:#8A7F6A;font-weight:700;font-size:12px;text-transform:none;letter-spacing:0;padding:0;min-height:0;height:auto;margin:0;cursor:pointer;text-decoration:underline}
.rtl .srcx{float:left}
.srcb{border:1px solid #E6DFCF;border-radius:12px;background:#fff;overflow:hidden}
.srcb input.srcq{display:block;width:100%!important;box-sizing:border-box;height:44px;border:0!important;border-bottom:1px solid #EFE9DC!important;border-radius:0!important;padding:0 12px;font-size:15px;margin:0;background:#FBF9F4;outline:none}
.srcl{max-height:248px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.srci{display:flex;align-items:center;gap:10px;padding:0 12px;min-height:44px;border-bottom:1px solid #F3EFE6;cursor:pointer;font-size:14.5px;color:#1B1813;margin:0}
.srci:last-child{border-bottom:0}.srci.hid{display:none}
.srci input{width:20px!important;height:20px;min-height:0;flex-shrink:0;margin:0;accent-color:#C8922A}
.srci span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.srci em{font-style:normal;font-size:12px;color:#8A8F99;flex-shrink:0}
.srci:has(input:checked){background:#FFF8EA;font-weight:600}
"""
P.append(("/* v212: merged tabs */",CSS+"/* v212: merged tabs */"))
AR=[["Search sources…","دوّر على سورس…"],["# selected","# متحدد"],["# sources","# سورس"]]
P.append(('["Filter","فلتر"]','["Filter","فلتر"],'+','.join('["%s","%s"]'%(x,y) for x,y in AR)))
for x,y in P:
    assert s.count(x)==1,(x[:90],s.count(x)); s=s.replace(x,y)
X=''.join(a+b for a,b in P); assert '$mmq$' not in X and '\\u' not in X
open('v215.html','w').write(s); open('../test/index.html','w').write(s)
new=hashlib.md5(s.encode()).hexdigest()
expr="html"
for x,y in P: expr=f"replace({expr},$mmq${x}$mmq$,$mmq${y}$mmq$)"
open('d215.sql','w').write(f"do $do$ declare h text; begin update public.app_code set html={expr}, version=215 where id=1 and version=214 and md5(html)='{old}' returning md5(html) into h; if h is null or h<>'{new}' then raise exception 'md5 mismatch: %', h; end if; end $do$;\nselect version, md5(html) from public.app_code where id=1;")
print(new,old)
