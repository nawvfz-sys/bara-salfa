/* طبقة موحدة لكل الألعاب: أصوات خفيفة، اهتزاز، حركة الانتقال، قصاصات الفوز، شريط الرجوع للألعاب */
(()=>{
/* تصفير سجل الألعاب: الكلمات والقوائم والبطاقات المستخدمة، والغرف القديمة. الاسم يبقى */
const PRE=["bs_","t10_","mf_","qb_","wk_","jr_","mw_","lg_","sh_","b6_"];
function wipe(){try{const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));
  ks.forEach(k=>{if(PRE.some(p=>k.startsWith(p))&&!k.endsWith("_me"))localStorage.removeItem(k)})}catch(e){}}
const EPOCH="2026-12-17-r1";
try{if(localStorage.getItem("games_epoch")!==EPOCH){wipe();localStorage.setItem("games_epoch",EPOCH)}}catch(e){}
const KEY="games_sound";
const FX=window.FX={on:localStorage.getItem(KEY)!=="0",view:null,reset:wipe};

/* إحصائيات الزوار (GoatCounter): بدون كوكيز وبدون بيانات شخصية. غيّر الرمز هنا لو تغيّر الحساب */
const GC="nawvfz";
const gcq=[];
FX.track=(name,once)=>{
  try{if(once){const k="gc_"+name+"_"+once;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}}catch(e){}
  gcq.push(name);gcFlush();gaEvent(name);
};
/* Google Analytics (GA4): نفس الأحداث بأسماء إنجليزية، واسم اللعبة في game */
const GA="G-YYW7DBGJCZ";
const GA_EV={"غرفة جديدة":"room_created","لاعب دخل غرفة":"player_joined","بدأ اللعب":"game_started"};
function gaEvent(name){try{if(!window.gtag)return;const [g,e]=String(name).split(" · ");
  if(e&&GA_EV[e])gtag("event",GA_EV[e],{game:g});else gtag("event",String(name).replace(/[^a-z0-9_]/gi,"_").slice(0,40)||"event")}catch(e){}}
function gcFlush(){const g=window.goatcounter;if(!g||!g.count)return;
  while(gcq.length){const n=gcq.shift();try{g.count({path:n,title:n,event:true})}catch(e){}}}
if(!/^(localhost|127\.|192\.168\.|$)|githack\.com$/.test(location.hostname)&&location.protocol.startsWith("http")){
  window.goatcounter=window.goatcounter||{};
  const sc=document.createElement("script");sc.async=true;sc.src="https://gc.zgo.at/count.js";
  sc.setAttribute("data-goatcounter",`https://${GC}.goatcounter.com/count`);
  sc.onload=()=>setTimeout(gcFlush,50);
  (document.head||document.documentElement).append(sc);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag("js",new Date());gtag("config",GA);
  const ga=document.createElement("script");ga.async=true;ga.src="https://www.googletagmanager.com/gtag/js?id="+GA;
  (document.head||document.documentElement).append(ga);
}
let ctx=null;
function ac(){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume()}catch(e){ctx=null}return ctx}
function tone(f,d,type,vol,when,to){
  if(!FX.on)return;const c=ac();if(!c)return;
  try{const t=c.currentTime+(when||0),o=c.createOscillator(),g=c.createGain();
    o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.06,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}catch(e){}
}
// ضربة قصيرة على حديد: ضجيج مفلتر فوقه رنة
let nb=null;
function clank(when,vol,f){
  if(!FX.on)return;const c=ac();if(!c)return;
  try{if(!nb){nb=c.createBuffer(1,c.sampleRate*.12,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4)}
    const t=c.currentTime+(when||0),n=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();
    n.buffer=nb;q.type="bandpass";q.frequency.value=f||420;q.Q.value=1.4;g.gain.value=vol||.5;n.connect(q);q.connect(g);g.connect(c.destination);n.start(t)}catch(e){}
  tone((f||420)*.42,.16,"sine",(vol||.5)*.22,when);tone((f||420)*2.76,.2,"sine",(vol||.5)*.03,when);
}
const S={
  tap(){clank(0,.16,900)},
  knock(){clank(0,.55,380);clank(.15,.7,360)},
  latch(){clank(0,.4,700);clank(.09,.5,300)},
  creak(){tone(190,.5,"sawtooth",.012,.02,310);clank(0,.35,520)},
  shut(){clank(.3,.8,240)},
  whoosh(){clank(0,.3,520);tone(240,.2,"sine",.035,.02,480)},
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
  const cols=["#f2b21b","#d8392b","#12968c","#2456c4","#f390a6","#f6f3e9"];
  const P=Array.from({length:n},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*13-4,
    r:Math.random()*7+6,a:Math.random()*6,va:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0],s:Math.random()*3|0}));
  const t0=performance.now();
  (function f(t){const e=t-t0;g.clearRect(0,0,W,H);
    for(const p of P){p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;
      g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.max(0,1-e/2600);g.fillStyle=p.c;
      const r=p.r*.6;g.beginPath();if(p.s===0){g.moveTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.lineTo(-r,0)}else if(p.s===1){g.moveTo(-r,r*.7);g.lineTo(0,-r);g.lineTo(r,r*.7)}else g.arc(0,0,r*.8,0,7);g.fill();g.restore()}
    if(e<2700)requestAnimationFrame(f);else cv.remove()})(t0);
};

const PH={roles:"whoosh",pick:"whoosh",ready:"whoosh",play:"go",night:"night",morning:"morning",vote:"alert",verdict:"drum",reveal:"drum",done:"win",over:"win"};
const WIN={done:1,over:1};
/* تنادى من render لما تتغير الشاشة */
FX.change=(view,st,prev,host)=>{
  FX.view=view;
  if(!prev)return; // أول رسم
  const app=document.getElementById("app");
  if(app){app.classList.remove("fx-in");void app.offsetWidth;app.classList.add("fx-in");clearTimeout(FX._t);FX._t=setTimeout(()=>{app.querySelectorAll(":scope>.pop").forEach(e=>e.classList.remove("pop"));app.classList.remove("fx-in")},700)}
  const ph=view==="room"&&st?st.phase:null;
  if(ph&&PH[ph])FX.sound(PH[ph]);else FX.sound("whoosh");
  if(ph&&!host)FX.buzz(ph==="vote"||ph==="night"?[60,50,60]:50);
  if(ph&&WIN[ph])setTimeout(()=>FX.confetti(),250);
};

/* ---------- أي لعبة هذي؟ يحدد لون الباب في fx.css ---------- */
const seg=location.pathname.replace(/\/index\.html$/,"/").split("/").filter(Boolean).pop()||"";
const root=document.documentElement;
const GAME=FX.game=window.Doors&&Doors.D[seg]?seg:root.dataset.g||"";
if(GAME)root.dataset.g=GAME;
FX.door=cls=>window.Doors?Doors.html(GAME,cls):"";
const calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- البوابة ----------
   من الرئيسية: الباب يكبر لين ياخذ الشاشة، وصفحة اللعبة تبدأ بنفس الباب وينفتح.
   والرجوع بالعكس: الباب ينقفل، والرئيسية تبدأ بنفس الباب ويصغر لمكانه. */
const GK="gate";
const mark=id=>{try{sessionStorage.setItem(GK,id)}catch(e){}};
const took=()=>{try{const v=sessionStorage.getItem(GK);sessionStorage.removeItem(GK);return v}catch(e){return null}};
FX.gate={mark,took,make(id,cls){const d=document.createElement("div");d.className="gate "+(cls||"");d.innerHTML=Doors.html(id);root.append(d);return d}};
if(GAME&&!calm()){
  const nav=(performance.getEntriesByType("navigation")[0]||{}).type;
  const from=took();
  if(from===GAME||nav==="navigate"){const g=FX.gate.make(GAME);
    const open=()=>{g.classList.add("go-open");if(from)S.creak();setTimeout(()=>g.remove(),1000)};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>requestAnimationFrame(open));else open();
    setTimeout(()=>g.remove(),4000)}
}
// رابط التجربة (githack) ما يفتح المجلدات لحالها، فنكمّل الرابط بـ index.html
FX.preview=/githack\.com$/.test(location.hostname);
if(FX.preview)["pointerover","touchstart","click"].forEach(t=>addEventListener(t,e=>{
  const a=e.target.closest&&e.target.closest("a[href]"),h=a&&a.getAttribute("href");
  if(h&&/\/$/.test(h)&&!/^https?:/.test(h))a.setAttribute("href",h+"index.html")},{capture:true,passive:true}));
document.addEventListener("click",e=>{
  const a=e.target.closest(".fx-bar a");if(!a||!GAME||calm()||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();mark(GAME);S.shut();FX.gate.make(GAME,"go-shut");setTimeout(()=>location.href=a.href,430);
});
addEventListener("pageshow",e=>{if(e.persisted)document.querySelectorAll(".gate").forEach(g=>g.remove())});

/* ---------- لمسات على الشاشات بعد كل رسم ---------- */
const ico=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SPK='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>';
const snd=()=>ico(SPK+(FX.on?'<path d="M15.500 9.200a4 4 0 0 1 0 5.600M18.300 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'));
FX.sndIcon=snd;
/* الإيموجي في أول الأزرار والوسوم يصير رمز مرسوم بنفس خط الموقع */
const IC={"🎲":'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="3"/>',
"📱":'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.300h2"/>',"📺":'<rect x="2.500" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
"📋":'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 15.500a2 2 0 0 1-1-1.800V5a2 2 0 0 1 2-2h8.500a2 2 0 0 1 1.800 1"/>',"📤":'<path d="M12 15V3.500M7.500 8L12 3.500 16.500 8M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
"🔊":SPK+'<path d="M15.500 9.200a4 4 0 0 1 0 5.600M18.300 6.500a8 8 0 0 1 0 11"/>',"🔔":'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 21h4" fill="currentColor"/>',
"👀":'<path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800" fill="currentColor"/>',"🔄":'<path d="M20 11a8 8 0 0 0-14.500-3.500L3.500 10M3.500 4.500V10H9M4 13a8 8 0 0 0 14.500 3.500l2-2.500M20.500 19.500V14H15"/>',
"⏸":'<path d="M8.500 5v14M15.500 5v14" stroke-width="4"/>',"▶":'<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>',"⏹":'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',"⏭":'<path d="M5 5v14l10-7zM19 5v14" fill="currentColor"/>',
"🌙":'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" fill="currentColor"/>',"☀️":'<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19"/>',"❌":'<path d="M6 6l12 12M18 6L6 18" stroke-width="3.400"/>',
"🏆":'<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3.500c0 3 1.500 4.500 3.700 4.700M17 6h3.500c0 3-1.500 4.500-3.700 4.700M12 15v4M8 20.500h8" fill="none"/>',"🌒":'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" fill="currentColor"/>',"🌅":'<path d="M6 16a6 6 0 0 1 12 0z" fill="currentColor"/><path d="M2 20h20M12 4v2.500M4 8l1.800 1.800M20 8l-1.800 1.800"/>',"🚫":'<circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/>',"🏁":'<path d="M5 21V4M5 4h14l-3 4.500 3 4.500H5"/>'};
const ICR=new RegExp("^\\s*("+Object.keys(IC).join("|")+")\\uFE0F?\\s*","u");
const ICE=/\s*(🚫)\s*$/u;
function icons(app){app.querySelectorAll("button").forEach(b=>{const t=b.lastChild;if(!t||t.nodeType!==3)return;const m=ICE.exec(t.data);if(!m)return;
  t.data=t.data.slice(0,m.index)+" ";b.insertAdjacentHTML("beforeend",ico(IC[m[1]]).replace("<svg ",'<svg class="ic" '))});
  app.querySelectorAll("button,.tag,summary,.moon,.av,.big,.msg,.cnt span,div[style*='font-size:54px']").forEach(b=>{const t=b.firstChild;if(!t||t.nodeType!==3)return;const m=ICR.exec(t.data);if(!m)return;
  t.data=t.data.slice(m[0].length);b.insertAdjacentHTML("afterbegin",ico(IC[m[1]]).replace("<svg ",'<svg class="ic" '));if(!t.data)t.remove()})}
let inRoom=0,lastRole="";
function dress(){
  const app=document.getElementById("app");if(!app)return;
  // شريط "كل الألعاب" وزر الصوت في الصفحة الرئيسية لكل لعبة
  if(FX.view==="home"&&!app.querySelector(".fx-bar")){const d=document.createElement("div");d.className="fx-bar";
    d.innerHTML=`<a href="../">${ico('<path d="M9 6l6 6-6 6"/>')}كل الألعاب</a><button type="button" data-fx-snd aria-label="الصوت" aria-pressed="${FX.on}">${snd()}</button>`;
    app.prepend(d)}
  if(window.Doors)app.querySelectorAll(".reveal").forEach(r=>{
    if(r.dataset.fx)return;r.dataset.fx=1;
    if(r.classList.contains("pop")){ // الدور ينكشف: الباب ينفتح عنه (مرة، مو مع كل تحديث للشاشة)
      const k=r.textContent;if(calm()||k===lastRole)return;lastRole=k;const v=document.createElement("span");v.className="veil";v.innerHTML=Doors.html(GAME);r.append(v);S.creak();FX.buzz(25);setTimeout(()=>v.remove(),760)
    }else if(r.firstElementChild)r.firstElementChild.insertAdjacentHTML("afterbegin",Doors.html(GAME));
  });
  icons(app);
  if(!app.querySelector(".reveal.pop"))lastRole="";
  // أحد دخل الغرفة: يدق الباب
  const n=app.querySelector(".code")?app.querySelectorAll(".list li .nm").length:0;
  if(n>inRoom&&inRoom){S.knock();FX.buzz([30,60,30])}
  inRoom=n;
}
document.addEventListener("DOMContentLoaded",()=>{
  const app=document.getElementById("app");if(!app)return;
  new MutationObserver(dress).observe(app,{childList:true});dress();
});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-fx-snd]");if(!b||b.closest(".pt-bar"))return;
  FX.on=!FX.on;localStorage.setItem(KEY,FX.on?"1":"0");b.innerHTML=snd();b.setAttribute("aria-pressed",FX.on);if(FX.on){FX.sound("good");FX.buzz(20)}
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
  ["qrcode.min.js","qr.js"].forEach(f=>{const s=document.createElement("script");s.async=false;s.src=new URL(f,HERE).href;document.head.append(s)});
});
/* نقرة خفيفة على كل زر */
document.addEventListener("pointerdown",e=>{
  ac();const b=e.target.closest("button,a.link,.fx-bar a");if(!b||b.disabled||b.hasAttribute("data-fx-snd"))return;
  FX.sound("tap");FX.buzz(8);
},{passive:true});
})();
