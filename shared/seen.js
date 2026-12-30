/* الأسئلة اللي مرت على اللاعب المسجّل، محفوظة في حسابه (board/worker.js، جدول seen). fx.js يحمّله بس لو فيه جلسة.
   كل لعبة تحفظ أسئلتها في متصفح اللاعب مثل قبل، وهذا الملف يشوف وش زاد ويوصله للسيرفر. القائمة تزيد بس، وما ينشال منها شي أبد.
   أول تسجيل: اللي في الجوال ينضاف على اللي في الحساب، وما يمسح واحد الثاني. والخروج ما يمسح شي من الجوال.
   ألعاب R.pick تقرأ القائمة من جديد كل مرة، وباقي الألعاب تعيد قراءتها مع FX.keep. واللي ما تسويها نقارن مع آخر شي كتبته هي، مو مع المدموج.
     sy = {t:الجلسة, v:{مفتاح:رقم نسخة السيرفر}, h:{مفتاح:بصمة المحلي}, o:{مفتاح:{a:[زاد]}}} */
(function(){
  if(window.Seen)return;
  const KEY=/^(wk_used|jr_used2|sh_used|t10_used|pr_used|bs_used|qb_used|mw_used|sc_used|b6_used|qk_seen|[a-z0-9]{1,8}_u_\w{1,24})$/;
  const get=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
  const put=(k,s)=>{try{localStorage.setItem(k,s);return true}catch(e){return false}};
  const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))|0;return h+"."+s.length};
  const URL_=window.BOARD_URL||"https://rooms.playestraha.com/board";
  /* القائمة أي شكل: [..] أو [[..],[..]] أو {قسم:[..]}. نفردها لعناصر «قسم + قيمة» ونرجّعها لنفس الشكل */
  const flat=s=>{let v;try{v=JSON.parse(s||"null")}catch(e){}const m=new Map(),add=(p,x)=>m.set(p+"\t"+JSON.stringify(x),1);
    if(Array.isArray(v))v.forEach((x,i)=>Array.isArray(x)?x.forEach(y=>add("#"+i,y)):add("",x));
    else if(v&&typeof v==="object")for(const k in v)if(Array.isArray(v[k]))v[k].forEach(y=>add(k,y));return m};
  const build=(k,m)=>{const nest=k==="qk_seen",obj=k==="bs_used"||k==="sc_used",o=nest?[[],[],[]]:obj?{}:[];
    for(const x of m.keys()){const i=x.indexOf("\t"),p=x.slice(0,i),v=JSON.parse(x.slice(i+1));if(nest){const a=o[+p.slice(1)];a&&a.push(v)}else if(obj)(o[p]=o[p]||[]).push(v);else o.push(v)}return JSON.stringify(o)};
  const apply=(m,o)=>{(o.a||[]).forEach(x=>{m.delete(x);m.set(x,1)});return m};
  const game={},full={};let sy=null,busy=null;
  const ses=()=>String(get("du_tok")||"").slice(0,12);
  // القائمة المدموجة انكتبت: اللعبة تاخذها
  const give=k=>{const f=window.FX&&FX.kept&&FX.kept[k];if(f)try{f()}catch(e){return}if(f||/_u_/.test(k))game[k]=full[k];dispatchEvent(new Event("saw"))};
  const save=()=>put("sy",JSON.stringify(sy));
  const local=()=>{const l=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KEY.test(k))l.push(k)}return l};
  // الجديد، واللي مر مرة ثانية فصار في الآخر (الترتيب من الأقدم للأحدث). كل قسم لحاله
  const tail=(was,now)=>{const g=m=>{const r={};for(const x of m.keys()){const p=x.slice(0,x.indexOf("\t"));(r[p]=r[p]||[]).push(x)}return r},A=g(was),B=g(now);
    return Object.keys(B).flatMap(p=>{let j=0;for(const x of A[p]||[])if(B[p][j]===x)j++;return B[p].slice(j)})};
  const note=(k,a)=>{const A=new Set(sy.o[k]&&sy.o[k].a);a.forEach(x=>{A.delete(x);A.add(x)});sy.o[k]={a:[...A]}};
  function begin(){
    const t=ses();sy=get("sy");if(!sy||sy.t!==t)sy={t,v:{},h:{},o:{}};
    const first=window.__seen0||{};window.__seen0=null;
    for(const k of new Set([...local(),...Object.keys(first)])){const s=k in first?first[k]:localStorage.getItem(k);game[k]=s;
      // المحلي مو نفس اللي زامنّاه (أول مرة، أو الصفحة تسكّرت قبل ندمج): نعتبره كله جديد ونطلب نسخة السيرفر
      if(sy.h[k]!==hash(s)){note(k,[...flat(s).keys()]);delete sy.v[k]}full[k]=s}
    for(const k in sy.v)if(!(k in full))delete sy.v[k]; // انمسحت من الجوال: نطلبها من الحساب
    save()}
  function collect(){let ch=false;
    for(const k of local()){const s=localStorage.getItem(k);if(s===full[k]||s===game[k])continue;
      const a=tail(flat(game[k]),flat(s));
      game[k]=s;if(a.length)note(k,a);const f=build(k,apply(flat(full[k]),{a}));full[k]=f;put(k,f);give(k);sy.h[k]=hash(f);ch=true}
    if(ch)save();return ch}
  // نسخة السيرفر وصلت: ندمج عليها اللي ما انرسل، ومعه اللي انكتب وحنا ننتظر الرد (collect أول، وإلا نكتب فوقه ويضيع)
  function take(r){collect();for(const k in r)if(KEY.test(k)){const m=flat(r[k].d);if(sy.o[k])apply(m,sy.o[k]);
    // في الجوال ومو في الحساب (قاعدة البيانات رجعت لنسخة قديمة): يبقى وينرفع
    const a=[...flat(full[k]).keys()].filter(x=>!m.has(x));if(a.length){note(k,a);apply(m,{a})}
    const f=build(k,m);full[k]=f;if(!put(k,f))continue;give(k);sy.v[k]=r[k].v;sy.h[k]=hash(f)}save()}
  const dirty=()=>Object.keys(sy.o).filter(k=>sy.o[k].a.length);
  // تغيّر الحساب وحنا ننتظر: النسخ اللي معنا للحساب الأول، فما نرسلها للثاني. المزامنة الجاية تبدأ من جديد
  async function send(body,last){if(sy.t!==ses())throw new Error("seen acc");const s=JSON.stringify({k:"seen",token:get("du_tok"),have:sy.v,...body});
    const r=await fetch(URL_,{method:"POST",body:s,keepalive:!!last&&s.length<60000});if(!r.ok)throw new Error("seen "+r.status);return r.json()}
  async function run(last){
    if(!get("du_tok"))return;
    if(sy.t!==ses()){for(const k in full){delete full[k];delete game[k]}begin()} // سجّل بحساب ثاني في نفس الصفحة
    collect();
    if(!last)take((await send({})).seen||{});
    for(let n=0;n<3;n++){const ks=dirty();if(!ks.length)return;const p={},was={};let size=0;
      for(const k of ks){if(size>4e5)break;size+=full[k].length;p[k]={v:sy.v[k]||0,d:full[k]};was[k]=JSON.stringify(sy.o[k])}
      const j=await send({put:p},last);
      // ok = السيرفر عنده full كامل: نحفظ بصمته، وإلا نرفع وننزّل كل القوائم مرة ثانية في الصفحة الجاية
      for(const k in j.ok||{}){sy.v[k]=j.ok[k];sy.h[k]=hash(full[k]);if(JSON.stringify(sy.o[k])===was[k])delete sy.o[k]}
      save();if(j.seen)take(j.seen)}}
  const sync=last=>busy=(busy||Promise.resolve()).catch(()=>{}).then(()=>run(last));
  begin();sync().catch(()=>{});
  let at=Date.now();setInterval(()=>{if(collect()||dirty().length)if(Date.now()-at>45000){at=Date.now();sync(true).catch(()=>{})}},4000);
  document.addEventListener("visibilitychange",()=>{if(document.hidden){collect();if(dirty().length){at=Date.now();sync(true).catch(()=>{})}}});
  addEventListener("pagehide",()=>collect());
  window.Seen={sync,_:()=>({sy,full,game})};
})();
