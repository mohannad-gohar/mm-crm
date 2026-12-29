import hashlib
s=open('v217.html').read()
AR=[["last contact #d ago","آخر تواصل من # يوم"],["never contacted","متكلمش قبل كده"],["→ to client","→ للعميل"],
["Due now, by topic","المطلوب دلوقتي، حسب الموضوع"],["Loading the race… 🏁","بنحمل السباق… 🏁"],["+ # more","+ # كمان"],["+# more","+# كمان"],
["See all # ›","شوف الكل # ›"],["…and # more","…و # كمان"],["No activity logged yesterday — fresh start today 💪","مفيش نشاط اتسجل امبارح — بداية جديدة النهارده 💪"],
["Only the owner can merge clients.","دمج العملاء مش متاح لحسابك."],["Only the admin can import clients.","الأدمن بس اللي يقدر يستورد عملاء."],
["e.g. Send Coral Coves offer","مثلاً ابعت عرض Coral Coves"],["Max level 👑","أعلى مستوى 👑"],["Max level reached 👑","وصلت لأعلى مستوى 👑"]]
arjs=','.join('["%s","%s"]'%(a,b) for a,b in AR)
P=[
("[/^(\\d+) pts to (.+)$/,","[/^([\\d,]+) pts to (.+)$/,"),
("<bdi class=\"tgb\">${fmtM(A)} EGP</bdi>","<bdi class=\"tgb\">${fmtM(A)} ${L2('EGP','جنيه')}</bdi>"),
("L2(dl+' days left in '+y,'فاضل '+dl+' يوم في '+y)} · EGP</div>","L2(dl+' days left in '+y,'فاضل '+dl+' يوم في '+y)} · ${L2('EGP','جنيه')}</div>"),
('["Fridays","الجمع"]','["Fridays","أيام الجمعة"]'),
('["Label","النوع"]','["Label","التصنيف"]'),
('["Filter","فلتر"]','["Filter","فلتر"],'+arjs),
]
for a,b in P:
    assert s.count(a)==1,(a[:60],s.count(a)); assert '$mmq$' not in a+b and '\\u' not in a+b
    s=s.replace(a,b)
open('v218.html','w').write(s); open('../test/index.html','w').write(s)
old=hashlib.md5(open('v217.html','rb').read()).hexdigest(); new=hashlib.md5(s.encode()).hexdigest()
expr='html'
for a,b in P: expr=f"replace({expr},$mmq${a}$mmq$,$mmq${b}$mmq$)"
open('d218.sql','w').write(f"""do $do$ declare n text; begin
update public.app_code set html={expr}, version=218 where id=1 and version=217 and md5(html)='{old}';
if not found then raise exception 'live version changed'; end if;
select md5(html) into n from public.app_code where id=1; if n<>'{new}' then raise exception 'md5 mismatch %',n; end if; end $do$;""")
print(old,new)
