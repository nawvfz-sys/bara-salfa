/* طبقة موحدة لكل الألعاب: أصوات خفيفة، اهتزاز، حركة الانتقال، قصاصات الفوز، شريط الرجوع للألعاب */
(()=>{
/* تصفير سجل الألعاب: الكلمات والقوائم والبطاقات المستخدمة، والغرف القديمة. الاسم يبقى */
const PRE=["bs_","t10_","mf_","qb_","wk_","jr_","mw_","lg_","sh_","b6_","lf_u","sq_u","kw_u","db_u","mz_u","tl_u","jw_u","qd_u","dq_u","kr_u","ln_u"];
function wipe(){try{const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));
  ks.forEach(k=>{if(PRE.some(p=>k.startsWith(p))&&!k.endsWith("_me"))localStorage.removeItem(k)})}catch(e){}}
const EPOCH="2026-12-17-r1";
try{if(localStorage.getItem("games_epoch")!==EPOCH){wipe();localStorage.setItem("games_epoch",EPOCH)}}catch(e){}
/* الغرفة المهجورة تنقفل بعد نص ساعة: محد لمس الشاشة ولا فيه جوال ثاني فاتحها.
   - المحفوظة في الجوال (k_last وk_host): تنمسح هنا قبل ما تقرأها اللعبة أو الرئيسية، فما يبقى «غرفتك 12345» على غرفة مهجورة.
   - المفتوحة قدامه (Rooms.watch): ننبهه بعداد قصير، ولمسة وحدة تخليها. ولو كان الجوال نايم، العداد يعطي وقت نسمع فيه الباقين.
   أي لعبة جديدة تحفظ t:Date.now() مع _last. ‏shared/live.js وshared/party.js ينادون Rooms.heard() لكل رسالة من جوال ثاني */
let used=Date.now(),heardAt=0;
const Rooms=window.Rooms=Object.assign({TTL:30*60e3,WARN:40e3,
  each(f){try{Object.keys(localStorage).filter(k=>k.endsWith("_last")).forEach(k=>{let v=null;try{v=JSON.parse(localStorage.getItem(k))}catch(e){}if(v&&/^\d{5}$/.test(v.code))f(k.slice(0,-5),v)})}catch(e){}},
  drop(k){["_last","_host","_ans"].forEach(x=>{try{localStorage.removeItem(k+x)}catch(e){}})},
  save(k,v){v.t=Date.now();try{localStorage.setItem(k+"_last",JSON.stringify(v))}catch(e){}},
  // محفوظة بدون وقت (من نسخة قديمة): يبدأ عدها من الحين، يمكن اللعبة شغالة
  sweep(){Rooms.each((k,v)=>{if(!v.t)Rooms.save(k,v);else if(Date.now()-v.t>Rooms.TTL)Rooms.drop(k)})},
  // الغرفة مفتوحة: نجدد وقتها كل دقيقة
  touch(c){if(document.visibilityState==="visible"||Date.now()-heardAt<6e4)Rooms.each((k,v)=>{if(String(v.code)===String(c)&&Date.now()-(v.t||0)>6e4)Rooms.save(k,v)})},
  heard(){heardAt=used=Date.now()},
  // pagehide عشان ما تنحفظ من جديد وهي تنقفل
  close(...cs){const d=()=>Rooms.each((k,v)=>{if(cs.map(String).includes(String(v.code)))Rooms.drop(k)});d();addEventListener("pagehide",d);location.replace(location.pathname)},
  // codes(): أكواد الغرفة المفتوحة الحين أو null، وnet(): متصل؟ (بدون نت ما نسمع أحد، فما نحكم)
  watch(codes,net){let warn=0,el=null,shut=false;
    const say=t=>{if(!t){if(el)el.remove();el=null;return}
      if(!el){el=document.createElement("div");el.setAttribute("role","status");el.style.cssText="position:fixed;z-index:99;inset-inline:16px;bottom:24px;margin:auto;max-width:440px;box-sizing:border-box;padding:12px 16px;border-radius:16px;background:#2a1206;color:#ffe3c2;border:2px solid #ff9f43;font:700 16px/1.5 Tajawal,system-ui,sans-serif;text-align:center;direction:rtl";document.body.append(el)}
      el.textContent=t};
    ["pointerdown","keydown"].forEach(e=>addEventListener(e,()=>{used=Date.now()},true));
    setInterval(()=>{if(shut)return;const now=Date.now(),c=codes();
      if(!c){used=now;warn=0;return say("")}
      if(now-used<Rooms.TTL){warn=0;return say("")}
      if(!warn||!net())warn=now;
      const n=Math.ceil((warn+Rooms.WARN-now)/1000);
      if(n<=0){shut=true;return Rooms.close(...c)}
      say(`محد استخدم الغرفة من نص ساعة، بتنقفل بعد ${n} ثانية. المس الشاشة لو تبيها`)},1000)}},window.ROOMS_T||{});
Rooms.sweep();
const KEY="games_sound";
const FX=window.FX={on:localStorage.getItem(KEY)!=="0",view:null,reset:wipe};

/* اسمين متشابهين في نفس الغرفة: الثاني يصير «ريم 2». المضيف يستدعيها لما أحد يدخل أو يغيّر اسمه */
window.uniqName=(players,pid,name)=>{
  const key=s=>String(s||"").trim().replace(/\s+/g," ").toLowerCase();
  const taken=n=>players.some(x=>x.pid!==pid&&key(x.name)===key(n));
  const base=name.slice(0,15).trim(),cur=(players.find(x=>x.pid===pid)||{}).name||"";
  // اللي أخذ رقم يبقى عليه، عشان اسمه ما يتغير وسط اللعب
  if(cur.startsWith(base+" ")&&/^\d+$/.test(cur.slice(base.length+1))&&!taken(cur))return cur;
  if(!taken(name))return name;
  let i=2;while(taken(base+" "+i))i++;return base+" "+i;
};

/* إحصائيات الزوار (GoatCounter): بدون كوكيز وبدون بيانات شخصية. غيّر الرمز هنا لو تغيّر الحساب */
const GC="nawvfz";
const gcq=[];
FX.track=(name,once)=>{
  try{if(once){const k="gc_"+name+"_"+once;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}}catch(e){}
  gcq.push(nth(name));gcFlush();gaEvent(name);phEvent(name);
};
/* GoatCounter يحسب نفس الاسم مرة وحدة لكل زيارة (حوالي 8 ساعات). عشان نعد الغرف نفسها، الغرفة الثانية من نفس الجهاز
   تنرسل باسم «… (2)» والثالثة «… (3)» لين 20. مجموعها = عدد الغرف. ونفس الشي لبداية اللعب ودخول اللاعبين */
const NTH=/ · (غرفة جديدة|بدأ اللعب|خلصت|شاشة وحدة|جوال واحد|لاعب دخل غرفة|أونلاين: غرفة جديدة|أونلاين: بدأ اللعب|جَمعة جديدة|لقى خصم|بدأت أول لعبة|كمّلوا التحدي|انتهى بانسحاب|غرفة لعبة)$/;
function nth(name){
  if(!NTH.test(name))return name;
  try{const o=JSON.parse(localStorage.getItem("gc_nth")||"{}"),now=Date.now(),v=o[name]&&now-o[name].t<8*36e5?o[name]:{n:0,t:now};
    v.n++;o[name]=v;localStorage.setItem("gc_nth",JSON.stringify(o));return v.n>1?name+" ("+Math.min(v.n,20)+")":name}catch(e){return name}
}
/* Google Analytics (GA4): نفس الأحداث بأسماء إنجليزية، واسم اللعبة في game */
const GA="G-1BFHVRN0KE"; /* خاصية «Estraha (playestraha.com)» في حساب Robez */
const GA_EV={"غرفة جديدة":"room_created","لاعب دخل غرفة":"player_joined","بدأ اللعب":"game_started","خلصت":"game_finished",
  "بحث عن لاعبين":"online_search","أونلاين: لقى ناس":"online_matched","أونلاين: غرفة جديدة":"online_room_created","أونلاين: بدأ اللعب":"online_game_started","أونلاين: اندمج":"online_room_merged",
  "لقى خصم":"duel_matched","لقى خصم بعد البحث":"duel_search_matched","بدأت أول لعبة":"duel_started","كمّلوا التحدي":"duel_completed","انتهى بانسحاب":"duel_forfeited","غرفة لعبة":"duel_game_room"};
function gaEvent(name){try{if(!window.gtag)return;const [g,e]=String(name).split(" · ");
  if(e&&GA_EV[e])gtag("event",GA_EV[e],{game:g});else gtag("event",String(name).replace(/[^a-z0-9_]/gi,"_").slice(0,40)||"event")}catch(e){}}
/* PostHog: نفس أحداث GA وفتح الصفحات، وتسجيل الجلسات لنسبة بسيطة من الزيارات (تحت).
   PHKEY = مفتاح المشروع العام (phc_…)، وPH_HOST حسب منطقة الحساب: us أو eu. لو المفتاح فاضي ما يشتغل شي */
const PHKEY="phc_D3KHHjckgwioUVxM85PUt6Sr7grzUHL9tLHaBn4qbjgA",PH_HOST="eu";
const phq=[];
function phEvent(name){if(!PHKEY)return;const [g,e]=String(name).split(" · ");
  phq.push(e&&GA_EV[e]?[GA_EV[e],{game:g}]:["site_event",{name:String(name)}]);phFlush()}
function phFlush(){const p=window.posthog;if(!p||!p.__loaded)return;
  while(phq.length){const a=phq.shift();try{p.capture(a[0],a[1])}catch(e){}}}
/* كود الغرفة يكون في الرابط (‎#12345 أو ‎?party=)، فنشيل كل شي بعد المسار إلا utm */
function phUrl(u){try{const x=new URL(u);if(x.host!==location.host)return u;
  [...x.searchParams.keys()].forEach(k=>{if(!k.startsWith("utm_"))x.searchParams.delete(k)});x.hash="";return x.href}catch(e){return u}}
function phClean(ev){if(!ev)return ev;
  [ev.properties,ev.$set,ev.$set_once,ev.properties&&ev.properties.$set,ev.properties&&ev.properties.$set_once].forEach(o=>{
    if(o)for(const k in o)if(typeof o[k]==="string"&&/^https?:/.test(o[k]))o[k]=phUrl(o[k])});return ev}
/* تسجيل الجلسات (Session replay). REC = نسبة الزيارات اللي تتسجل: 0.02 يعني 2%، و0 يطفيه.
   المجاني 5000 تسجيل بالشهر. للتجربة: افتح الموقع بـ ‎?replay=1 وتتسجل زيارتك أكيد.
   كل نص مخفي بنجوم إلا النص الثابت المكتوب في كود الصفحة نفسها، فالأسماء والأكواد وأي شي جديد ينخفي لحاله */
const REC=0.02;
function recPick(){try{const k="ph_rec";
  if(/[?&]replay=1(&|$)/.test(location.search))sessionStorage.setItem(k,"1");
  else if(!sessionStorage.getItem(k))sessionStorage.setItem(k,Math.random()<REC?"1":"0");
  return sessionStorage.getItem(k)==="1"}catch(e){return false}}
const recNorm=t=>t.replace(/\s+/g," ").trim();
const recSafe=new Set();let recRead=0;
// نص الصفحة قبل ما تشتغل أكوادها: كله ثابت وما فيه شي من اللاعبين. لازم تنقرا أول ما يتحمل هذا الملف
function recStatic(){const w=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){const n=w.currentNode;if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))recSafe.add(recNorm(n.data))}}
function recText(t){
  // النص الثابت داخل القوالب: اللي بين > و< بدون ${}
  if(!recRead&&document.readyState!=="loading"){recRead=1;
    document.querySelectorAll("script:not([src])").forEach(x=>{for(const m of x.textContent.matchAll(/>([^<>{}$`]+)(?=<)/g))recSafe.add(recNorm(m[1]))})}
  return recSafe.has(recNorm(t))||!/[\p{L}\p{N}]/u.test(t)?t:t.replace(/\S/g,"*");
}
const recAttr=(n,v)=>/^(data-|aria-label|title$|alt$|value$|placeholder$|content$|srcset$)/.test(n)?"*":/^(href|src|action|xlink:href)$/.test(n)&&!v.startsWith("#")?recUrl(v):v;
// موقعنا: المسار بس. غيره: اسم الموقع بس، لأن كود الغرفة يكون في رابط السيرفر والواتساب
function recUrl(u){try{const x=new URL(u,location.href);return x.host===location.host?x.origin+x.pathname:x.origin}catch(e){return"*"}}
const recOpts={maskAllInputs:true,maskTextSelector:"*",maskTextFn:recText,maskAttributeFn:recAttr,maskAllElementAttributes:false,
  blockSelector:".ch-p,.ch-pop,.qr-ov,.qr-img",recordHeaders:false,recordBody:false,captureCanvas:{recordCanvas:false},captureJsonLd:false,
  maskCapturedNetworkRequestFn:q=>{q.name=recUrl(q.name);return q}};
function phLoad(){
  if(!PHKEY)return;
  const rec=recPick();if(rec)recStatic();
  const s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src=`https://${PH_HOST}-assets.i.posthog.com/static/array.js`;
  s.onload=()=>{try{posthog.init(PHKEY,{api_host:`https://${PH_HOST}.i.posthog.com`,defaults:"2026-08-30",person_profiles:"identified_only",
    capture_pageview:true,autocapture:false,rageclick:false,capture_heatmaps:false,capture_dead_clicks:false,capture_exceptions:false,disable_session_recording:!rec,session_recording:recOpts,enable_recording_console_log:false,disable_surveys:true,advanced_disable_flags:!rec,advanced_disable_feature_flags:true,
    before_send:phClean});phFlush()}catch(e){}};
  (document.head||document.documentElement).append(s);
}
/* كم شخص أونلاين (online/worker.js): الصفحة الظاهرة ترسل نبضة كل 30 ثانية، فيها رقم عشوائي للمتصفح وبس. لو فشلت ما يصير شي */
let beatId="",beatAt=0;
function beat(){try{
  if(document.visibilityState!=="visible"||Date.now()-beatAt<5e3)return;beatAt=Date.now();
  if(!beatId){try{beatId=localStorage.getItem("on_id")||""}catch(e){}
    if(!/^[a-z0-9]{12,20}$/.test(beatId)){beatId=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>(b%36).toString(36)).join("");try{localStorage.setItem("on_id",beatId)}catch(e){}}}
  fetch("https://rooms.playestraha.com/online",{method:"POST",mode:"no-cors",credentials:"omit",body:beatId}).catch(()=>{})}catch(e){}}
function gcFlush(){const g=window.goatcounter;if(!g||!g.count)return;
  while(gcq.length){const n=gcq.shift();try{g.count({path:n,title:n,event:true})}catch(e){}}}
if(!/^(localhost|127\.|192\.168\.|[^/]*\.workers\.dev$|$)/.test(location.hostname)&&location.protocol.startsWith("http")){
  window.goatcounter=window.goatcounter||{};
  const sc=document.createElement("script");sc.async=true;sc.src="https://gc.zgo.at/count.js";
  sc.setAttribute("data-goatcounter",`https://${GC}.goatcounter.com/count`);
  sc.onload=()=>setTimeout(gcFlush,50);
  (document.head||document.documentElement).append(sc);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag("js",new Date());gtag("config",GA);
  const ga=document.createElement("script");ga.async=true;ga.src="https://www.googletagmanager.com/gtag/js?id="+GA;
  (document.head||document.documentElement).append(ga);
  phLoad();
  beat();setInterval(beat,3e4);document.addEventListener("visibilitychange",beat);
  /* sw.js يحفظ ملفات الموقع في الجوال، ويشتغل بعد ما تخلص الصفحة. رابطه بدون بصمة، عشان إطفاؤه يكون بتعديله لحاله.
     SWP: كم جوال من كل 100 يشتغل عنده، والباقي ينمسح منه لو كان فيه. للتجربة في جوال واحد: ‎?sw=1 يشغله فيه و‎?sw=0 يطفيه */
  try{const SWP=0,sw=navigator.serviceWorker,L=localStorage,q=/[?&]sw=([01])\b/.exec(location.search);
    let n=q?q[1]==="1"?-1:100:parseInt(L.getItem("sw_n"));if(isNaN(n))n=Math.random()*100|0;L.setItem("sw_n",n);
    if(sw)addEventListener("load",()=>setTimeout(()=>(n<SWP?sw.register(new URL(`../sw.js`,HERE),{updateViaCache:"none"})
      :sw.getRegistration().then(r=>r&&r.unregister().then(()=>caches.delete("es-v1")))).catch(()=>{}),n<SWP?2e3:0))}catch(e){}
}
/* سفاري يخلي الشاشة بيضا والصفحة جاهزة وراها لين يخلص كل شي (الخطوط والإحصائيات)، لو الصفحة ما فيها صورة كبيرة مثل الجَمعة ورابط الغرفة.
   رسمة شفافة 40×40 تنضاف وتنشال على طول، وتكفي يعرض الصفحة أول ما تجهز. الشرط في WebKit: checkAndDispatchDidReachVisuallyNonEmptyState.
   بس لمتصفحات أبل (كل متصفحات الآيفون)، والأندرويد ما يتغير عليه شي */
if(/^Apple/.test(navigator.vendor))document.addEventListener("DOMContentLoaded",()=>{try{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");
  s.setAttribute("aria-hidden","true");s.style.cssText="position:fixed;top:0;left:0;width:40px;height:40px;pointer-events:none";
  document.body.append(s);s.getBoundingClientRect();s.remove()}catch(e){}});
let ctx=null;
function ac(){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume()}catch(e){ctx=null}return ctx}
function tone(f,d,type,vol,when,to){
  if(!FX.on)return;const c=ac();if(!c)return;
  try{const t=c.currentTime+(when||0),o=c.createOscillator(),g=c.createGain();
    o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.06,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}catch(e){}
}
const S={
  msg(){tone(988,.08,"sine",.08);tone(1480,.16,"sine",.08,.08)},
  tap(){tone(620,.06,"triangle",.035)},
  whoosh(){tone(260,.22,"sine",.05,0,780)},
  go(){tone(523,.12,"triangle",.06);tone(784,.18,"triangle",.06,.1)},
  alert(){tone(740,.1,"square",.03);tone(988,.14,"square",.03,.12)},
  drum(){[0,.07,.14,.21].forEach((w,i)=>tone(120+i*10,.08,"triangle",.08,w));tone(660,.3,"triangle",.06,.32,880)},
  night(){tone(330,.5,"sine",.06,0,165);tone(247,.6,"sine",.04,.2,124)},
  morning(){[784,988,1175].forEach((f,i)=>tone(f,.14,"sine",.05,i*.09))},
  win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,"triangle",.06,i*.09))},
  good(){tone(880,.09,"triangle",.06);tone(1320,.16,"triangle",.06,.08)},
  bad(){tone(220,.28,"sawtooth",.04,0,110)}
};
FX.sound=n=>S[n]&&S[n]();
FX.buzz=p=>{if(FX.on)try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* قصاصات احتفال */
FX.confetti=(n=140)=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const cv=document.createElement("canvas");cv.className="fx-conf";document.body.append(cv);
  const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;
  const g=cv.getContext("2d");g.scale(dpr,dpr);
  const cols=["#ffc93c","#e2462f","#24c2a8","#7b5cff","#ff4d6d","#ffffff"];
  const P=Array.from({length:n},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*13-4,
    r:Math.random()*6+4,a:Math.random()*6,va:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0],s:Math.random()<.5}));
  const t0=performance.now();
  (function f(t){const e=t-t0;g.clearRect(0,0,W,H);
    for(const p of P){p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;
      g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.max(0,1-e/2600);g.fillStyle=p.c;
      if(p.s)g.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);else{g.beginPath();g.arc(0,0,p.r/2.4,0,7);g.fill()}g.restore()}
    if(e<2700)requestAnimationFrame(f);else cv.remove()})(t0);
};

/* الضغطة ما تضيع: لو وصل جواب لاعب ثاني وإصبعك على زر، الشاشة كانت تنرسم من جديد ويروح الزر من تحت إصبعك.
   render تسأل أول: FX.hold(render, مفتاح الشاشة). ترجع 1 = فيه إصبع على الشاشة ونفس المفتاح، فلا ترسم الحين وأنا أناديك لما يرفع.
   أكثر تأخير 700 جزء من الثانية. لو تغيّر المفتاح (مرحلة، سؤال) ترسم على طول مثل قبل */
let hTill=0,hT=0,hF,hK;
const hAt=()=>{hT=setTimeout(hF,Math.max(0,hTill-performance.now())+1)};
const hCut=ms=>{hTill=Math.min(hTill,performance.now()+ms);if(hT){clearTimeout(hT);hAt()}};
FX.hold=(f,k)=>{clearTimeout(hT);hT=0;if(k===hK&&performance.now()<hTill){hF=f;hAt();return 1}hK=k;return 0};
addEventListener("pointerdown",()=>{if(!hT)hTill=performance.now()+700},{capture:true,passive:true}); // فيه رسمة تنتظر؟ إصبع ثاني ما يمددها
for(const n of["pointerup","pointercancel"])addEventListener(n,()=>hCut(120),{capture:true,passive:true}); // الضغطة نفسها توصل بعد رفع الإصبع بشوي
addEventListener("click",()=>hCut(0),true);

const PH={roles:"whoosh",pick:"whoosh",ready:"whoosh",play:"go",night:"night",morning:"morning",vote:"alert",verdict:"drum",reveal:"drum",done:"win",over:"win"};
const WIN={done:1,over:1};
/* تنادى من render لما تتغير الشاشة */
FX.change=(view,st,prev,host)=>{
  FX.view=view;
  if(!prev)return; // أول رسم
  const app=document.getElementById("app");
  if(app){app.classList.remove("fx-in");void app.offsetWidth;app.classList.add("fx-in");clearTimeout(FX._t);FX._t=setTimeout(()=>app.classList.remove("fx-in"),700)}
  const ph=view==="room"&&st?st.phase:null;
  if(ph&&PH[ph])FX.sound(PH[ph]);else FX.sound("whoosh");
  if(ph&&!host)FX.buzz(ph==="vote"||ph==="night"?[60,50,60]:50);
  if(ph&&WIN[ph])setTimeout(()=>{document.querySelector("[data-nowin]")||FX.confetti()},250);
};

/* شريط "كل الألعاب" وزر الصوت في الصفحة الرئيسية لكل لعبة */
const home=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`;
function bar(){
  const app=document.getElementById("app");if(!app)return;
  const want=FX.view==="home";const have=app.querySelector(".fx-bar");
  if(want&&!have){const d=document.createElement("div");d.className="fx-bar";
    d.innerHTML=`<a href="../" aria-label="كل الألعاب">${home}كل الألعاب</a><button type="button" data-fx-snd aria-label="الصوت">${FX.on?"🔊":"🔇"}</button>`;
    app.prepend(d)}
}
document.addEventListener("DOMContentLoaded",()=>{
  const app=document.getElementById("app");if(!app)return;
  new MutationObserver(bar).observe(app,{childList:true});bar();
});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-fx-snd]");if(!b)return;
  FX.on=!FX.on;localStorage.setItem(KEY,FX.on?"1":"0");b.textContent=FX.on?"🔊":"🔇";if(FX.on){FX.sound("good");FX.buzz(20)}
});
/* الأرقام اللي تنكتب من كيبورد عربي تتحول إنجليزي بنفس الخانة */
function enDigits(e){
  const i=e.target;if(e.isComposing||!i||!/^(INPUT|TEXTAREA)$/.test(i.tagName)||!/[٠-٩]/.test(i.value))return;
  const s=i.selectionStart,n=i.selectionEnd;i.value=i.value.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  try{i.setSelectionRange(s,n)}catch(x){}
}
document.addEventListener("input",enDigits,true);document.addEventListener("compositionend",enDigits,true);
/* QR كود للانضمام في كل صفحة فيها كود غرفة: shared/qr.js */
const HERE=(document.currentScript||{}).src;
document.addEventListener("DOMContentLoaded",()=>{
  if(!HERE||!document.getElementById("app"))return;
  ["qrcode.min.js?v=47dbed15","qr.js?v=dae52d4d"].forEach(f=>{const s=document.createElement("script");s.async=false;s.src=new URL(f,HERE).href;document.head.append(s)});
});
/* المسجّل: الأسئلة اللي مرت عليه تنحفظ في حسابه (shared/seen.js). الضيف ما يتحمّل له شي */
// لعبة تقرأ قائمتها مرة وحدة أول ما تفتح: FX.keep(المفتاح, دالة تعيد قراءتها). تنادى لما توصل أسئلة من حسابه وهو داخل اللعبة
FX.kept={};FX.keep=(k,f)=>{FX.kept[k]=f};
FX.seen=()=>{if(window.Seen)return void Seen.sync().catch(()=>{});const s=document.createElement("script");s.src=new URL("seen.js?v=1f94df0b",HERE).href;document.head.append(s)};
try{if(HERE&&localStorage.getItem("du_tok")&&(window.BOARD_URL||location.hostname==="playestraha.com")){
  // نسخة من القوائم قبل ما تكتب عليها اللعبة
  const c=window.__seen0={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/_(used2?|seen|u_\w+)$/.test(k)&&!/^(du|pt)_/.test(k))c[k]=localStorage.getItem(k)}FX.seen()}}catch(e){}
/* كتب كود غلط: بعد ثانيتين ونص نقول له يتأكد ونرجّع له الزر، والبحث يكمل للمهلة العادية. ولو لقى الغرفة يدخل على طول.
   b زر الدخول، up هل السيرفر متصل، stop توقف البحث أول ما يعدّل الكود. بس للي كتب الكود بنفسه، مو للي نقلته الجَمعة أو المباراة */
let sub=0;document.addEventListener("submit",()=>{sub=performance.now()},true);
FX.look=(b,up,stop)=>{const t0=performance.now();if(t0-sub>300||!b.form)return;let on=0;const f=b.form;
  const iv=setInterval(()=>{const now=performance.now();if(!b.isConnected||!b.disabled)return clearInterval(iv);
    if(!up())return void(on=0);on=on||now;if(now-t0<2500||now-on<1500)return;
    clearInterval(iv);b.disabled=false;b.textContent="ادخل";
    const p=f.querySelector(".err")||document.createElement("p");p.className="err";p.setAttribute("role","status");p.textContent="للحين ما لقينا الغرفة. تأكد من الكود.";if(!p.isConnected)b.before(p);
    f.addEventListener("input",stop,{once:true})},250)};
/* نقرة خفيفة على كل زر */
document.addEventListener("pointerdown",e=>{
  ac();const b=e.target.closest("button,a.link,.fx-bar a");if(!b||b.disabled||b.hasAttribute("data-fx-snd"))return;
  FX.sound("tap");FX.buzz(8);
},{passive:true});
})();
