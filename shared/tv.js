/* شاشة العرض (تلفزيون، لابتوب، آيباد): تعرض للكل اللي يجوز للكل يشوفه، واللعب يبقى من الجوالات. صفحتها tv/.
   الشاشة ما تدخل غرفة اللعبة أبداً. المضيف يفتح لها قناة لحالها (estv/v1/<كود>/v)، ويرسل فيها بس اللي ترجعه view().
   فالأدوار والكلمات والتخمينات ما توصل للشاشة أصلاً، مو بس مخفية في الشكل.

   ينضاف بعد look.js وrooms/client.js وparty.js، وبعدها في اللعبة:
     TV.attach({g:"saar", H:()=>H, st:()=>st, isHost:()=>isHost, commit, active:()=>غرفة أصحاب بكود شغالة, view:s=>({…})})
     TV.push()   آخر commit، بعد ما تنشر اللعبة حالتها
     TV.card()   زر التشغيل عند المضيف في اللوبي، وTV.foot(st) تحت الشاشة وقت اللعب. اللي مو مضيف يرجع له نص فاضي

   view(s) تاخذ الحالة اللي عند كل اللاعبين، وترجع (كله اختياري، وكله نص عادي مو HTML):
     k     مفتاح المشهد: لو تغيّر تدخل الشاشة بحركة       tag   «السؤال 3 من 10»
     kick  سطر صغير فوق، big العنوان الكبير، sub سطر تحته، lines [أسطر]
     mk    دواير على الصورة: [[س، ص، نص العرض، نص الطول] بالمية …]
     img   صورة، bg خلفية المشهد (مسار من أصل الموقع بدون .webp)
     ms,dur  الباقي من الوقت وكامل الوقت بالملي ثانية
     cnt   [كم خلّص, من كم, "خمّن"]
     ppl   اللاعبين: TV.ppl(s, أرقامهم, p=>({s:1 خلّص | 0 باقي | "x" طلع, r:"كلمة تحت الاسم"}))
     rows  [{n,f,x:"تفصيل",v:"+3",hi:1}]  ترتيب (ومع tr:1 تطلع teams فوقه)      bars [{n,v,hi}] أصوات
     teams [{n,c:"#لون",v:نقاط,on:1 دوره,x:"سطر",m:TV.ppl(…)}] بدال ppl في ألعاب الفرق
     cd:1  عد 3 2 1 (مع ms)، ring:1 الوقت دائرة كبيرة، wide:1 العمود الجانبي أصغر
     pre   صورة نحمّلها قبل وقتها، والعناصر الكبيرة: who شخص، ws سؤال كلمة كلمة، line بار السعر، dial مقياس، cells كلمات، hex خلية، bd فئات ونقاط،
     opts خيارات، box أبواب «وزّع فلوسك»، top قائمة 10، env ظروف، cards بطاقات، sq مربعات، lad مزايدات، zm صورة تبعد، pch ملعب وتشكيلة، xo إكس أو، clu سطور مرقّمة، mt مباراة، dots، ans الجواب (ansK عنوانه)، n رقم، credit مصدر الصورة. بياناتها مشروحة عند B في tv/tv.js
     win   {t,s,art,pod:[{n,f,v,x:"اللي ينكتب بدل v"}]}
   لا تحط في view أي شي سري. الاختبار: .github/party-test/tv.js يفتش كل اللي وصل للشاشة. */
(function(){
"use strict";
const NS=/\.workers\.dev$/.test(location.hostname)?"estv/v9/":"estv/v1/",KEY="est_tv",FRESH=45*60e3,ALIVE=50e3;
const Q=new URLSearchParams(location.search);
const BROKERS=Q.get("broker")?[Q.get("broker")]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const ls={get(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},set(v){try{v?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)}catch(e){}}};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const me=Math.random().toString(36).slice(2,10);
let synced=0,O=null,cl=[],on="",seen=0,n=0,lastHi=0,idle=0;
const H=()=>O&&O.isHost()&&O.H()||null;
const live=()=>{try{return!!H()&&!!O.active()}catch(e){return false}};
const addr=()=>location.host.replace(/^www\./,"")+"/tv";
const url=c=>new URL("../tv/#"+c,location.href).href;

function open(c){close();on=c;
  for(const u of BROKERS){let x;try{x=mqtt.connect(u,{clientId:"tvh_"+me+Math.random().toString(36).slice(2,6),clean:true,reconnectPeriod:4000,connectTimeout:8000,keepalive:30})}catch(e){continue}
    x.on("connect",()=>{x.subscribe([NS+c+"/hi"],{qos:0});send()});
    x.on("message",(t,p)=>{if(on!==c||!/\/hi$/.test(t)||!live())return;const now=Date.now(),was=now-seen<ALIVE;seen=now;ls.set({c,t:now});if(!was){state();try{window.FX&&FX.track&&FX.track("شاشة العرض · "+O.g,c)}catch(e){}}
      if(now-lastHi>900){lastHi=now;send()}});
    x.on("error",()=>{});cl.push(x)}}
function close(){cl.forEach(x=>{try{x.end(true)}catch(e){}});cl=[];on="";seen=0}
let last="";
// بدون الوقت الباقي: نعرف لو تغيّر شي بالمشهد نفسه
const sig=v=>JSON.stringify(Object.assign({},v,{ms:v.ms>0?1:0}));
// أشياء تطلع مع الوقت بدون ما أحد يضغط (ظرف التلميح، السؤال كلمة كلمة): نشوف المشهد كل شوي ونرسله لو تغيّر
setInterval(()=>{if(!on||Date.now()-seen>ALIVE||!live()||!H().scr)return;let v;try{v=O.view(O.st())}catch(e){return}if(sig(v)!==last)send()},350);
function put(v){const p=JSON.stringify(v);cl.forEach(x=>{if(x.connected)x.publish(NS+on+"/v",p,{qos:1})})}
function send(){
  if(!on||!O||!O.isHost())return;const h=O.H();if(!h||!h.scr)return;let v;
  if(h.phase==="ended"||!live())v={wait:1};
  else{try{v=O.view(O.st())}catch(e){console.error(e);return}last=sig(v);
    const p=window.Party&&Party.code&&!window.PARTY_LOBBY;v.code=p?Party.code:h.code;v.url=p?new URL("../party/#"+Party.code,location.href).href:location.origin+location.pathname+"#"+h.code}
  v.g=O.g;v.i=me;v.q=++n;put(v)}
// المضيف الحالي هو اللي يغذي الشاشة. لو انتقلت الغرفة لغيره، الجديد يفتح نفس القناة لأن الكود محفوظ في الحالة
function loop(){
  if(!live()){if(on&&(!H()||H().phase!=="ended"||++idle>3))close();return}idle=0;
  const h=H();
  // الجَمعة: المضيف يمكن شغّل الشاشة أو طفاها وهو داخل لعبة، فنمشي على آخر شي سواه
  if(O.g==="party"&&!synced){synced=1;const s=ls.get();if(s&&Date.now()-s.t<FRESH&&(h.scr||0)!==s.c){h.scr=s.c;O.commit()}}
  if(h.scr===undefined){const s=ls.get();h.scr=s&&s.c&&Date.now()-s.t<FRESH?s.c:0;if(h.scr)O.commit()}
  if(h.scr&&on!==h.scr){open(h.scr);if(!(ls.get()||{}).c)ls.set({c:h.scr,t:Date.now()})}else if(!h.scr&&on)close();
  state()}
function state(){const e=document.querySelector("[data-tvs]");if(!e)return;const y=Date.now()-seen<ALIVE;const t=y?"✓ الشاشة شغالة":"ننتظر الشاشة تفتح";if(e.textContent!==t){e.textContent=t;e.className=y?"y":""}}

const css=document.createElement("style");css.textContent=`
.tvc{margin:14px 0;padding:14px 16px;border:3px dashed var(--ol,#f7efe2);border-radius:22px;text-align:center}
.tvc b.a{display:block;direction:ltr;font:400 27px/1.25 Lalezar,Tajawal,sans-serif;overflow-wrap:anywhere}
.tvc b.n{display:block;direction:ltr;font:400 46px/1.1 Lalezar,Tajawal,sans-serif;letter-spacing:.14em}
.tvc p{margin:4px 0}.tvc span[data-tvs]{font-weight:800;opacity:.8}.tvc span.y{color:#5fe08a;opacity:1}
.tvc .r{display:flex;gap:8px;margin-top:8px}.tvc .r button{flex:1;margin:0;min-height:48px;font-size:16px;padding:6px 8px}`;
document.head.append(css);
function card(){
  if(!live())return"";const c=H().scr;
  if(!c)return`<button type="button" class="wide" data-tv="on">📺 اعرضوا اللعبة على التلفزيون</button>`;
  if(Date.now()-seen<ALIVE&&H().phase!=="lobby")return`<div class="tvc">📺 <span data-tvs class="y">✓ الشاشة شغالة</span><div class="r"><button type="button" data-tv="off">اطفي الشاشة</button></div></div>`;
  return`<div class="tvc"><p>📺 افتحوا هالرابط بمتصفح التلفزيون أو اللابتوب</p><b class="a">${esc(addr())}</b><p>واكتبوا كود الشاشة</p><b class="n">${esc(c)}</b><p>${Date.now()-seen<ALIVE?'<span data-tvs class="y">✓ الشاشة شغالة</span>':"<span data-tvs>ننتظر الشاشة تفتح</span>"}</p><div class="r"><button type="button" data-tv="open">افتحها بهالجهاز</button><button type="button" data-tv="off">اطفي الشاشة</button></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-tv]");if(!b||!live())return;const h=H(),d=b.dataset.tv;
  if(d==="open"){window.open(url(h.scr),"_blank","noopener");return}
  if(d==="on"){const s=ls.get();h.scr=s&&s.c&&Date.now()-s.t<FRESH?s.c:window.Party&&Party.code||h.code;open(h.scr)}
  if(d==="off"){put({wait:1,off:1,g:O.g,i:me,q:++n});h.scr=0;ls.set({c:0,t:Date.now()});setTimeout(()=>{if(H()&&!H().scr)close()},300)}
  O.commit();
  // الألعاب اللي ترسم جزء من الشاشة بس: نبدّل البطاقة بنفسنا
  const x=b.isConnected&&(b.closest(".tvc")||b);if(x)x.outerHTML=card()});

// الألعاب اللي ما فيها look.js: وجه لكل اسم بنفس الطريقة، وبدون تكرار
const faces=new Map();
function faceOf(s,n){for(const x of[...(s.players||[]),{name:n}]){const k=String(x.name).trim();if(faces.has(k))continue;let i=7;for(const c of k)i=(i*31+c.charCodeAt(0))>>>0;i%=16;const u=new Set(faces.values());for(let j=0;j<16&&u.has(i);j++)i=(i+1)%16;faces.set(k,i)}return faces.get(String(n).trim())}
const nmOf=(s,p)=>s.names&&s.names[p]||((s.players||[]).find(y=>y.pid===p)||{}).name||"لاعب";
window.TV={card,push:send,
  names:(s,l)=>{l=l.map(p=>nmOf(s,p));return l.length>1?l.slice(0,-1).join("، ")+" و"+l[l.length-1]:l[0]||""},
  // الترتيب من النقاط. d اللي زاد هالجولة
  rank(s,sc,d,x){const r=[...new Set([...(s.players||[]).map(y=>y.pid),...Object.keys(sc||{})])].map(p=>[p,(sc||{})[p]||0]).sort((a,b)=>b[1]-a[1]),t=r.length?r[0][1]:0;
    return r.map(([p,v])=>Object.assign(TV.one(s,p),{v:(+v).toLocaleString("en-US"),hi:t>0&&v===t?1:0,x:x&&x(p)||(d&&d[p]?(d[p]>0?"+":"")+d[p].toLocaleString("en-US")+" هالجولة":"")}))},
  // شاشة الفوز من النقاط
  win(s,sc,o){const r=Object.entries(sc||{}).filter(([p,v])=>v>0).sort((a,b)=>b[1]-a[1]),w=r.filter(x=>x[1]===r[0][1]).map(x=>x[0]);
    return{tag:"النتيجة",win:Object.assign({t:!w.length?"محد جاب نقاط":w.length>1?"تعادل!":"فاز "+nmOf(s,w[0]),s:w.length>1?TV.names(s,w):""},r.length?{pod:r.slice(0,3).map(([p,v])=>Object.assign(TV.one(s,p),{v}))}:{},o),rows:TV.rank(s,sc)}},
  // فرق: l=[{n,c}]، sc نقاطهم، of(لاعب) رقم فريقه
  teams(s,l,sc,o){o=o||{};const of=o.of||(x=>x.team);return l.map((t,i)=>({n:t.n,c:t.c,v:sc?sc[i]||0:undefined,on:o.on===i?1:0,x:o.x?o.x(i):"",m:TV.ppl(s,(s.players||[]).filter(x=>of(x)===i&&!(o.not&&o.not(x.pid))).map(x=>x.pid),o.f)}))},
  // فوز فريق: l=[{n,c,v}]
  teamWin(l,s){const r=l.slice().sort((a,b)=>b.v-a.v),w=r.filter(x=>x.v===r[0].v);return{tag:"النتيجة",win:{t:w.length>1?"تعادل!":"فاز "+w[0].n+"!",s:s||(w.length>1?w.map(x=>x.n).join(" و"):""),pod:r.slice(0,3)}}},
  // المضيف وقت اللعب: نفس الزر تحت الشاشة
  foot(st){return st&&st.phase!=="lobby"&&st.phase!=="ended"?card():""},
  attach(o){O=o;setInterval(loop,1000);loop()},
  // نص عادي من HTML
  txt(h){const d=document.createElement("div");d.innerHTML=h;return d.textContent},
  one(s,p){const x=(s.players||[]).find(y=>y.pid===p),n=s.names&&s.names[p]||x&&x.name||"لاعب";return{n,f:window.Look?Look.faceOf(n):faceOf(s,n)}},
  ppl(s,l,f){return l.map(p=>Object.assign(TV.one(s,p),(s.off||[]).includes(p)?{off:1}:{},f?f(p):{}))}};
})();
