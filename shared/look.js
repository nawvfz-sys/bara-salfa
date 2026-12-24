/* قطع وحركة الشكل الموحد (shared/look.css). القواعد والأمثلة في shared/LOOK.md.
   ينضاف بعد gsap.min.js وfx.js:  <script src="../shared/look.js" data-g="bara"></script>
   الحركة كلها زينة: لو ما تحمّلت GSAP أو الجوال على «تقليل الحركة» تطلع الشاشة على شكلها الأخير، والأزرار تنضغط من أول لحظة */
(function(){
  const me=document.currentScript,GAME=me.dataset.g||"";
  document.documentElement.classList.add("lk",document.querySelector('link[href*="theme.css"]')?"th":"nt"); // th: لعبة لها ثيم خاص
  const BASE=new URL("look-art/",me.src).href,V="5";
  const G=window.gsap,calm=matchMedia("(prefers-reduced-motion: reduce)").matches,on=!!G&&!calm;
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const all=(r,s)=>r?[...r.querySelectorAll(s)]:[];

  /* ---------- الرسومات ---------- */
  const src=n=>`${BASE}${n}.webp?v=${V}`;
  const art=(n,c="")=>`<img class="lk-art ${c}" src="${src(n)}" width="560" height="560" alt="" draggable="false">`;
  const say=(n=GAME,c="")=>art(n,"lk-say lk-bob "+c);
  // ساحة الصفحة الرئيسية: مشهد اللعبة كامل (card-art/<اللعبة>.webp، نفس صورة البطاقة) والاسم فوقه. الاسم الطويل يصغر عشان ما ينكسر
  const hero=(t,o={})=>{const w=Math.max(...t.split(" ").map(x=>x.replace(/[\u064b-\u0652]/g,"").length)),k=w>6?"l":w>5||t.length>11?"m":"";
    const bare=/bare/.test(o.cls||""),pic=bare?art(o.art||GAME,"lk-bob"):`<img class="lk-sc" src="${new URL("card-art/"+(o.art||GAME)+".webp",me.src).href}?v=${V}" width="1200" height="800" alt="" draggable="false">`;
    return`<div class="lk-stage lk-hero ${bare?"":"sc "}${o.cls||""}" ${o.c?`style="--c:${o.c}"`:""}>${bare?"":pic}<div class="in"><h1 class="out-t ${k}">${t}</h1>${bare?pic:""}</div></div>${o.lead?`<p class="lk-lead">${o.lead}</p>`:""}`};
  // شاشة الفوز: t العنوان، s سطر تحته، c لون، pod الأعمدة
  const win=o=>`<div class="lk-stage lk-win" ${o.art===GAME?"data-nowin ":""}${o.c?`style="--c:${o.c}"`:""}>${o.x||""}<div class="in"><h2 class="t out-t">${o.t}</h2>${o.s?`<p class="s">${o.s}</p>`:""}${art(o.art||GAME+"_win","lk-bob")}${o.pod?podium(o.pod):""}</div></div>`;

  /* ---------- وجوه اللعيبة ---------- */
  const N=16,h=s=>{let x=7;for(const c of String(s))x=(x*31+c.codePointAt(0))>>>0;return x};
  const faces=new Map();
  function faceOf(n){n=String(n).trim();if(faces.has(n))return faces.get(n);let i=h(n)%N,u=new Set(faces.values());for(let k=0;k<N&&u.has(i);k++)i=(i+1)%N;faces.set(n,i);return i}
  const xy=n=>{const i=faceOf(n);return`--x:${i%4};--y:${i/4|0}`};
  const face=n=>`<span class="lk-f" style="${xy(n)}"></span>`;
  const nameIn=li=>{const e=li.querySelector(".nm");if(!e)return"";let t="";for(const c of e.childNodes)if(c.nodeType===3)t+=c.data;return t.trim()};
  function dress(app){
    for(const av of all(app,".list>li>.av:not(.lk-av)")){
      const n=nameIn(av.parentNode);if(!n||/^(ال)?فريق /.test(n))continue; // دواير الفرق تبقى بلونها
      const tc=av.style.background,t=av.textContent.trim(),letter=n.startsWith(t);
      av.style.cssText=xy(n)+(tc?`;--tc:${tc}`:"");av.classList.add("lk-av");if(tc)av.classList.add("tm");av.innerHTML=t&&!letter?`<i>${esc(t)}</i>`:"";
    }
  }
  // أعمدة النتيجة: أول 3 (أو كل الفرق). r=[{n الاسم, v النقاط, c لون الفريق}]
  function podium(r){
    const a=r.slice().sort((x,y)=>y.v-x.v).slice(0,r.some(x=>x.c)?4:3),top=Math.max(1,a[0]?a[0].v:1);
    const o=a.length===3?[a[1],a[0],a[2]]:a,C=["#d99a10","#2f6fe2","#1f8f52","#c2417c"];
    return`<div class="lk-pod">${o.map(x=>{const i=a.indexOf(x),one=x.v===a[0].v;return`<div class="${one?"one":""}">${x.c?"":face(x.n)}<div class="bar" style="--h:${Math.round(82+Math.max(0,x.v)/top*70)}px;--b:${x.c||C[i]}"><b class="num" data-to="${x.v}">${x.v}</b><span class="n">${esc(x.n)}</span></div></div>`}).join("")}</div>`}

  /* ---------- الحركة ---------- */
  function rise(els,o={}){if(on&&els.length)G.from(els,Object.assign({y:26,scale:.95,duration:.38,ease:"back.out(1.7)",stagger:.045,clearProps:"transform"},o))}
  function pop(els,o={}){if(on&&els.length)G.from(els,Object.assign({scale:0,duration:.55,ease:"back.out(2)",stagger:.08,clearProps:"transform"},o))}
  function count(el,to,from=0,o={}){
    if(!el)return;if(!on||from===to){el.textContent=to;return}
    const x={v:from};G.to(x,{v:to,duration:o.d||.8,delay:o.delay||0,ease:"power2.out",onUpdate(){el.textContent=Math.round(x.v)},onComplete(){el.textContent=to}});
    if(getComputedStyle(el).display!=="inline")G.fromTo(el,{scale:1.35},{scale:1,duration:.6,delay:o.delay||0,ease:"back.out(3)",clearProps:"transform"});
  }
  function flip(el){if(on&&el)G.fromTo(el,{rotationY:88,transformPerspective:900,scale:.94},{rotationY:0,scale:1,duration:.5,ease:"back.out(1.5)",clearProps:"transform"})}
  function shake(el){if(on&&el)G.fromTo(el,{x:-9},{x:0,duration:.5,ease:"elastic.out(1.6,.2)",clearProps:"transform"})}
  // دخول الشاشة، مرة وحدة لكل مرحلة
  function enter(app){
    if(!on||!app)return;
    const st=app.querySelector(".lk-stage"),kids=[...app.children].filter(e=>!e.matches(".top,.fx-bar,.lk-stage,.pop"));
    if(st){rise(all(st,".in>.lk-art"),{y:150,duration:.55});pop(all(st,"h1,.t"),{duration:.55});
      if(st.matches(".lk-win")){G.from(all(st,".bar"),{scaleY:.05,duration:.6,stagger:.12,delay:.2,ease:"back.out(1.6)",clearProps:"transform"});pop(all(st,".lk-f"),{delay:.45});
        all(st,"[data-to]").forEach((e,i)=>count(e,+e.dataset.to,0,{delay:.25+i*.1}))}}
    rise(kids.slice(0,9),{delay:st?.12:0});
    pop(all(app,".lk-say"),{delay:.1});
    rise(all(app,".picks>*,.cats>*,.opts>*,[data-lk-grid]>*").slice(0,30),{y:18,stagger:.025,delay:.08});
  }
  // النقاط تعد لين الرقم الجديد بدل ما تنط
  const last=new Map();
  function points(app){
    for(const e of all(app,".list .pts,.sb .pts,[data-lk-pts]")){
      const t=e.textContent.trim();if(!/^-?\d+$/.test(t))continue;
      const box=e.closest("li,[data-lk-key]")||e.parentNode,k=(box.dataset.lkKey||nameIn(box)||box.textContent.replace(/[-+]?\d+/g,"").trim()).slice(0,40);if(!k)continue;
      const v=+t,p=last.get(k);last.set(k,v);if(p!=null&&p!==v&&v!==0)count(e,v,p,{delay:.15});
    }
  }
  const FX=window.FX;
  if(FX&&FX.change){const old=FX.change;FX.change=(view,st,prev,host)=>{
    for(const p of st&&st.players||[])faceOf(p.name); // نفس الترتيب عند الكل، فكل لاعب وجهه واحد في كل الجوالات
    old(view,st,prev,host);enter(document.getElementById("app"))}}
  function boot(){const app=document.getElementById("app");if(!app)return;
    new MutationObserver(()=>{dress(app);points(app)}).observe(app,{childList:true});dress(app);if(app.querySelector(".lk-hero"))enter(app)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
  // سفاري ما يشغّل :active بالأزرار إلا كذا
  document.addEventListener("touchstart",()=>{},{passive:true});

  window.Look={G,on,art,src,say,hero,win,podium,face,faceOf,xy,rise,pop,count,flip,shake,enter};
})();
