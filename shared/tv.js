/* شاشة العرض (تلفزيون، لابتوب، آيباد): تعرض للكل اللي يجوز للكل يشوفه، واللعب يبقى من الجوالات. صفحتها tv/.
   الشاشة ما تدخل غرفة اللعبة أبداً. المضيف يفتح لها قناة لحالها (estv/v1/<كود>/v)، ويرسل فيها بس اللي ترجعه view().
   فالأدوار والكلمات والتخمينات ما توصل للشاشة أصلاً، مو بس مخفية في الشكل.

   ينضاف بعد look.js وrooms/client.js وparty.js، وبعدها في اللعبة:
     TV.attach({g:"saar", H:()=>H, st:()=>st, isHost:()=>isHost, commit, active:()=>غرفة أصحاب بكود شغالة, view:s=>({…})})
     TV.push()   آخر commit، بعد ما تنشر اللعبة حالتها
     TV.card()   زر التشغيل عند المضيف، في اللوبي ووقت اللعب. اللي مو مضيف يرجع له نص فاضي

   view(s) تاخذ الحالة اللي عند كل اللاعبين، وترجع (كله اختياري، وكله نص عادي مو HTML):
     k     مفتاح المشهد: لو تغيّر تدخل الشاشة بحركة       tag   «السؤال 3 من 10»
     kick  سطر صغير فوق، big العنوان الكبير، sub سطر تحته، lines [أسطر]
     img   صورة، bg خلفية المشهد (مسار من أصل الموقع بدون .webp)
     ms,dur  الباقي من الوقت وكامل الوقت بالملي ثانية
     cnt   [كم خلّص, من كم, "خمّن"]
     ppl   اللاعبين: TV.ppl(s, أرقامهم, p=>({s:1 خلّص | 0 باقي | "x" طلع, r:"كلمة تحت الاسم"}))
     price {v:"4,499", u:"ريال", wait:3600}  رقم يلف ثم يوقف. والترتيب يطلع بعده
     rows  [{n,f,x:"تفصيل",v:"+3",hi:1}]  ترتيب      bars [{n,v,hi}] أصوات
     win   {t,s,art,pod:[{n,f,v}]}
   لا تحط في view أي شي سري. الاختبار: .github/party-test/tv.js يفتش كل اللي وصل للشاشة. */
(function(){
"use strict";
const NS=/\.workers\.dev$/.test(location.hostname)?"estv/v9/":"estv/v1/",KEY="est_tv",FRESH=45*60e3,ALIVE=50e3;
const Q=new URLSearchParams(location.search);
const BROKERS=Q.get("broker")?[Q.get("broker")]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const ls={get(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},set(v){try{v?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)}catch(e){}}};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const me=Math.random().toString(36).slice(2,10);
let O=null,cl=[],on="",seen=0,n=0,lastHi=0,idle=0;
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
function put(v){const p=JSON.stringify(v);cl.forEach(x=>{if(x.connected)x.publish(NS+on+"/v",p,{qos:1})})}
function send(){
  if(!on||!O||!O.isHost())return;const h=O.H();if(!h||!h.tv)return;let v;
  if(h.phase==="ended"||!live())v={wait:1};
  else{try{v=O.view(O.st())}catch(e){console.error(e);return}
    const p=window.Party&&Party.code&&!window.PARTY_LOBBY;v.code=p?Party.code:h.code;v.url=p?new URL("../party/#"+Party.code,location.href).href:location.origin+location.pathname+"#"+h.code}
  v.g=O.g;v.i=me;v.q=++n;put(v)}
// المضيف الحالي هو اللي يغذي الشاشة. لو انتقلت الغرفة لغيره، الجديد يفتح نفس القناة لأن الكود محفوظ في الحالة
function loop(){
  if(!live()){if(on&&(!H()||H().phase!=="ended"||++idle>3))close();return}idle=0;
  const h=H();
  if(h.tv===undefined){const s=ls.get();h.tv=s&&s.c&&Date.now()-s.t<FRESH?s.c:0;if(h.tv)O.commit()}
  if(h.tv&&on!==h.tv){open(h.tv);if(!ls.get())ls.set({c:h.tv,t:Date.now()})}else if(!h.tv&&on)close();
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
  if(!live())return"";const c=H().tv;
  if(!c)return`<button type="button" class="wide" data-tv="on">📺 اعرضوا اللعبة على التلفزيون</button>`;
  if(Date.now()-seen<ALIVE&&H().phase!=="lobby")return`<div class="tvc">📺 <span data-tvs class="y">✓ الشاشة شغالة</span><div class="r"><button type="button" data-tv="off">اطفي الشاشة</button></div></div>`;
  return`<div class="tvc"><p>📺 افتحوا هالرابط بمتصفح التلفزيون أو اللابتوب</p><b class="a">${esc(addr())}</b><p>واكتبوا كود الشاشة</p><b class="n">${esc(c)}</b><p><span data-tvs>ننتظر الشاشة تفتح</span></p><div class="r"><button type="button" data-tv="open">افتحها بهالجهاز</button><button type="button" data-tv="off">اطفي الشاشة</button></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-tv]");if(!b||!live())return;const h=H(),d=b.dataset.tv;
  if(d==="open"){window.open(url(h.tv),"_blank","noopener");return}
  if(d==="on"){const s=ls.get();h.tv=s&&s.c&&Date.now()-s.t<FRESH?s.c:h.code;open(h.tv)}
  if(d==="off"){put({wait:1,off:1,g:O.g,i:me,q:++n});h.tv=0;ls.set(null);setTimeout(()=>{if(H()&&!H().tv)close()},300)}
  O.commit()});

window.TV={card,push:send,
  attach(o){O=o;setInterval(loop,1000);loop()},
  // نص عادي من HTML
  txt(h){const d=document.createElement("div");d.innerHTML=h;return d.textContent},
  one(s,p){const x=(s.players||[]).find(y=>y.pid===p),n=s.names&&s.names[p]||x&&x.name||"لاعب";return{n,f:window.Look?Look.faceOf(n):undefined}},
  ppl(s,l,f){return l.map(p=>Object.assign(TV.one(s,p),(s.off||[]).includes(p)?{off:1}:{},f?f(p):{}))}};
})();
