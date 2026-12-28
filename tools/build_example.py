import hashlib
s=open('v216.html').read()
P=[
(".replace(/\\.?0+$/,'')+'M'; if(n>=1e3)", ".replace(/(\\.\\d*?)0+$/,'$1').replace(/\\.$/,'')+'M'; if(n>=1e3)"),
("function mtBook(id){",
r"""/* v217: yearly sales target (set by the owner on Team) */
function tgCard(){ if(!ME||ME.is_owner) return ''; const y=today().slice(0,4), T=+((ME.targets||{})[y])||0;
  const D=DB.clients.filter(c=>c.deal&&c.deal.price&&!isDup(c)&&String(c.deal.d||'').slice(0,4)===y), A=D.reduce((s,c)=>s+(+c.deal.price||0),0), n=D.length;
  const ns=L2(n===1?'sale':'sales',n===1?'بيعة':'بيعات');
  if(!T) return `<div class="comc tgc"><div class="comh">🎯 ${L2('My target','تارجتي')} ${y}<span>${L2('not set yet','لسه متحددش')}</span></div><div class="comempty">${L2('Your manager sets your yearly sales target here.','مديرك هيحط تارجت المبيعات السنوي هنا.')} ${L2('So far','لحد دلوقتي')}: <bdi class="tgb">${fmtM(A)} EGP</bdi> · <bdi>${n} ${ns}</bdi></div></div>`;
  const p=Math.min(100,Math.round(A/T*100)), left=Math.max(0,T-A), done=A>=T, dl=Math.max(0,Math.ceil((new Date(+y,11,31,23,59)-new Date())/864e5));
  return `<div class="comc tgc"><div class="comh">🎯 ${L2('My target','تارجتي')} ${y}<span class="tgp">${p}%</span></div>
   <div class="gbar tgbar"><i style="width:${p}%"></i></div>
   <div class="coms tgs"><div><b>${fmtM(A)}</b><span>${L2('Sold of','اتباع من')} ${fmtM(T)}</span></div><div><b>${done?'🎉':fmtM(left)}</b><span>${done?L2('Target hit!','حققت التارجت!'):L2('Left','فاضل')}</span></div><div><b>${n}</b><span>${ns}</span></div></div>
   <div class="comempty">${done?L2('Amazing year — keep going 🚀','سنة جامدة — كمّل 🚀'):L2(dl+' days left in '+y,'فاضل '+dl+' يوم في '+y)} · EGP</div></div>`; }
function mtBook(id){"""),
("${comCard()}","${comCard()}${tgCard()}"),
("""<button onclick="saveMemberTitle('${p.id}')">Save</button></div></div>""",
"""<button onclick="saveMemberTitle('${p.id}')">Save</button></div></div>
      ${(()=>{ const y=+today().slice(0,4), tg=p.targets||{}; return [y,y+1].map(yy=>`<div class="tmf"><span>🎯 ${L2('Target','التارجت')} ${yy}</span><div class="tmf-v"><input id="tg_${p.id}_${yy}" inputmode="decimal" placeholder="${L2('e.g. 100M','مثلاً 100M')}" value="${tg[yy]?fmtM(tg[yy]):''}" style="flex:1;min-width:0"><button onclick="saveMemberTarget('${p.id}',${yy})">Save</button></div></div>`).join(''); })()}"""),
("async function saveBoss(id,b){",
"""async function saveMemberTarget(id,y){ const el=document.getElementById('tg_'+id+'_'+y); if(!el) return; const raw=el.value.trim(), v=raw?dealNum(raw):0; const m=TEAM.members.find(x=>x.id===id)||{};
  if(raw&&!v) return toast('Write the target like 100M or 100000000');
  if(!confirm(v?`Set ${m.name}'s ${y} target to ${fmtM(v)} EGP?`:`Remove ${m.name}'s ${y} target?`)) return;
  const {error}=await sb.rpc('set_member_target',{p_owner:id,p_year:y,p_amount:v||null}); if(error){ toast(error.message); return; }
  toast('Target saved ✓'); TEAM=null; loadTeam(); }
async function saveBoss(id,b){"""),
("Object.assign(window,{resetScreen,changePw,decideReset,saveMemberTitle,","Object.assign(window,{resetScreen,changePw,decideReset,saveMemberTitle,saveMemberTarget,"),
(".comempty{font-size:13px;color:#BFAE87}",".comempty{font-size:13px;color:#BFAE87} .tgs{grid-template-columns:repeat(3,minmax(0,1fr))}.tgs div{padding:9px 10px;min-width:0}.tgs b{font-size:20px;white-space:nowrap}.tgbar{height:10px;border-radius:6px;margin:10px 0 2px}.tgp{font-size:15px!important;font-weight:800!important;color:#F3D88B!important}.tgb{color:#F3D88B;font-weight:800}"),
('["Filter","فلتر"]','["Filter","فلتر"],["Target saved ✓","التارجت اتحفظ ✓"],["Write the target like 100M or 100000000","اكتب التارجت كده 100M أو 100000000"]'),
]
for a,b in P:
    assert s.count(a)==1,(a[:60],s.count(a)); assert '$mmq$' not in a+b and '\\u' not in a+b
    s=s.replace(a,b)
open('v217.html','w').write(s); open('../test/index.html','w').write(s)
old=hashlib.md5(open('v216.html','rb').read()).hexdigest(); new=hashlib.md5(s.encode()).hexdigest()
expr='html'
for a,b in P: expr=f"replace({expr},$mmq${a}$mmq$,$mmq${b}$mmq$)"
open('d217.sql','w').write(f"""do $do$ declare n text; begin
update public.app_code set html={expr}, version=217 where id=1 and version=216 and md5(html)='{old}';
if not found then raise exception 'live version changed'; end if;
select md5(html) into n from public.app_code where id=1; if n<>'{new}' then raise exception 'md5 mismatch %',n; end if; end $do$;""")
print(new)
