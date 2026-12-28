/* الأسئلة اللي مرت على اللاعب المسجّل، محفوظة في حسابه (board/worker.js، جدول seen). fx.js يحمّله بس لو فيه جلسة.
   كل لعبة تحفظ أسئلتها في متصفح اللاعب مثل قبل، وهذا الملف يقارن وش زاد ووش انشال (لما تخلص الأسئلة اللعبة تبدأ من جديد) ويوصله للسيرفر.
   اللعبة تقرأ قائمتها مرة وحدة أول ما تفتح وتكتبها كاملة، فالمقارنة دايم مع آخر شي كتبته هي، مو مع المدموج.
     sy = {t:الجلسة, v:{مفتاح:رقم نسخة السيرفر}, h:{مفتاح:بصمة المحلي}, o:{مفتاح:{a:[زاد],d:[انشال]}}} */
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
  const apply=(m,o)=>{(o.d||[]).forEach(x=>m.delete(x));(o.a||[]).forEach(x=>m.set(x,1));return m};
  const game={},full={};let sy=null,busy=null;
  const save=()=>put("sy",JSON.stringify(sy));
  const local=()=>{const l=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KEY.test(k))l.push(k)}return l};
  const note=(k,a,d)=>{const o=sy.o[k]=sy.o[k]||{a:[],d:[]},A=new Set(o.a),D=new Set(o.d);a.forEach(x=>{A.add(x);D.delete(x)});d.forEach(x=>{D.add(x);A.delete(x)});o.a=[...A];o.d=[...D]};
  function begin(){
    const t=String(get("du_tok")||"").slice(0,12);sy=get("sy");if(!sy||sy.t!==t)sy={t,v:{},h:{},o:{}};
    const first=window.__seen0||{};
    for(const k of new Set([...local(),...Object.keys(first)])){const s=k in first?first[k]:localStorage.getItem(k);game[k]=s;
      // المحلي مو نفس اللي زامنّاه (أول مرة، أو الصفحة تسكّرت قبل ندمج): نعتبره كله جديد ونطلب نسخة السيرفر
      if(sy.h[k]!==hash(s)){note(k,[...flat(s).keys()],[]);delete sy.v[k]}full[k]=s}
    save()}
  function collect(){let ch=false;
    for(const k of local()){const s=localStorage.getItem(k);if(s===full[k]||s===game[k])continue;
      const was=flat(game[k]),now=flat(s),a=[...now.keys()].filter(x=>!was.has(x)),d=[...was.keys()].filter(x=>!now.has(x));
      game[k]=s;note(k,a,d);const f=build(k,apply(flat(full[k]),{a,d}));full[k]=f;put(k,f);sy.h[k]=hash(f);ch=true}
    if(ch)save();return ch}
  // نسخة السيرفر وصلت: ندمج عليها اللي ما انرسل
  function take(r){for(const k in r)if(KEY.test(k)){const m=flat(r[k].d);if(sy.o[k])apply(m,sy.o[k]);const f=build(k,m);full[k]=f;if(!put(k,f))continue;sy.v[k]=r[k].v;sy.h[k]=hash(f)}save()}
  const dirty=()=>Object.keys(sy.o).filter(k=>sy.o[k].a.length||sy.o[k].d.length);
  async function send(body,last){const s=JSON.stringify({k:"seen",token:get("du_tok"),have:sy.v,...body});
    const r=await fetch(URL_,{method:"POST",body:s,keepalive:!!last&&s.length<60000});if(!r.ok)throw new Error("seen "+r.status);return r.json()}
  async function run(last){
    if(!get("du_tok"))return;collect();
    if(!last)take((await send({})).seen||{});
    for(let n=0;n<3;n++){const ks=dirty();if(!ks.length)return;const p={},was={};let size=0;
      for(const k of ks){if(size>4e5)break;size+=full[k].length;p[k]={v:sy.v[k]||0,d:full[k]};was[k]=JSON.stringify(sy.o[k])}
      const j=await send({put:p},last);
      for(const k in j.ok||{}){sy.v[k]=j.ok[k];if(JSON.stringify(sy.o[k])===was[k])delete sy.o[k]}
      save();if(j.seen)take(j.seen)}}
  const sync=last=>busy=(busy||Promise.resolve()).catch(()=>{}).then(()=>run(last));
  begin();sync().catch(()=>{});
  let at=Date.now();setInterval(()=>{if(collect()||dirty().length)if(Date.now()-at>45000){at=Date.now();sync(true).catch(()=>{})}},4000);
  document.addEventListener("visibilitychange",()=>{if(document.hidden){collect();if(dirty().length){at=Date.now();sync(true).catch(()=>{})}}});
  addEventListener("pagehide",()=>collect());
  window.Seen={sync,_:()=>({sy,full,game})};
})();
