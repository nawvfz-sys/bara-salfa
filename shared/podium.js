/* منصة تتويج 1v1 (الشكل في podium.css). تحتاج match.js لفلتر الأسماء.
     Podium.html(top,{n:5,rank:ترتيبي,me:حسابي,total})   top من board/worker.js: [{n,p,w,s,b}]
     Podium.play(el)   حركة الدخول وعدّ النقاط أول ما تنشاف، مرة وحدة
     Podium.flip(el,run)   run يعيد رسم الترتيب، واللي تغيّر مكانه ينتقل له بنعومة */
(function(){
  const BASE=new URL("duel-art/",document.currentScript.src).href,V="dae61f95",calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
  const name=n=>window.Match&&!Match.bad(n,"name")?esc(n):"لاعب";
  const fire=n=>n>1?`<span class="pd-f" role="img" aria-label="ستريك ${+n}"><svg viewBox="0 0 46 54" aria-hidden="true"><path d="M25 3c2 9 15 14 15 30a17 17 0 0 1-34 0c0-8 4-12 7-17 1 5 3 7 5 8 0-8 1-15 7-21z" fill="#ff7a1a"/><path d="M24 24c1 5 7 7 7 14a8 8 0 0 1-16 0c0-4 2-6 4-8 1 2 2 3 3 3 0-3 0-6 2-9z" fill="#ffd84d"/></svg>${+n}</span>`:"";
  const url=k=>`${BASE}${k}.webp?v=${V}`,ART=["gold","silver","bronze"];
  // مفتاح ثابت لكل لاعب بين تحديثين، عشان ينتقل لمكانه الجديد. ممكن اسمين نفس الشي، فنعدّهم
  const keys=l=>{const c={};return l.map(x=>{c[x.n]=(c[x.n]||0)+1;return esc(x.n)+"|"+c[x.n]})};
  function html(top,o={}){
    const n=o.n||5,l=top.slice(0,n),k=keys(l),free=l.length;
    const pod=ART.map((a,i)=>{const x=l[i];return`<li class="${x?o.rank===i+1?"me":"":"no"}"${x?` data-k="${k[i]}"`:""}><span class="pd-g"><img src="${url(a)}" width="480" height="480" alt="">${x?`<u style="--m:url(${url(a)})"></u>`:""}<em>${i+1}</em></span><div class="pd-b">${x?`<strong dir="auto">${name(x.n)}</strong><b><span data-c="${+x.p}">${+x.p}</span><small>نقطة</small></b>${fire(x.s)}`:`<strong>المركز فاضي</strong>${i===free?"<small>تاخذه؟</small>":""}`}</div></li>`}).join("");
    const row=(x,i,key,me)=>`<li class="${me?"me":""}" style="--i:${Math.min(i-3,12)}" data-k="${key}"${me?' id="pdMe"':""}><span class="n">${i}</span><span class="nm" dir="auto">${name(x.n)}${me?" (أنت)":""}</span>${fire(x.s)}<span class="p" data-c="${+x.p}" title="نقطة">${+x.p}</span></li>`;
    let rows=l.slice(3).map((x,i)=>row(x,i+4,k[i+3],o.rank===i+4)).join("");
    for(let i=Math.max(4,free+1);i<=Math.min(n,5);i++)rows+=`<li class="no" style="--i:${i-3}"><span class="n">${i}</span><span class="nm">${i===free?"المركز فاضي، تاخذه؟":"فاضي"}</span></li>`;
    if(o.me&&o.rank>free)rows+=`${o.rank>free+1?'<li class="gap" aria-hidden="true">•••</li>':""}${row(o.me,o.rank,"me",true)}`;
    return`<div class="pd-l" aria-hidden="true"><i></i><b></b><b></b></div>${o.head||""}<ol class="pd-p" aria-label="أول 3">${pod}</ol>${o.mid||""}<ol class="pd-r" start="4">${rows}</ol>`}

  function count(el,from,to,delay,d=900){if(calm||from===to){el.textContent=to;return}
    const t0=performance.now()+delay;el.textContent=from;
    (function f(t){if(!el.isConnected)return;const k=Math.min(1,Math.max(0,(t-t0)/d));el.textContent=Math.round(from+(to-from)*(1-(1-k)**4));if(k<1)requestAnimationFrame(f)})(t0-delay)}
  function play(el){if(!el||calm)return;el.classList.add("pre");let done=false;
    const go=()=>{if(done)return;done=true;io.disconnect();el.classList.remove("pre");el.classList.add("in");
      el.querySelectorAll(".pd-p [data-c]").forEach((e,i)=>count(e,0,+e.dataset.c,[660,460,300][i]));
      // بعد الدخول ينشال الكلاس، عشان أي رسم ثاني ما يعيد الحركة
      setTimeout(()=>el.classList.remove("in"),2400)};
    const io=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting))go()},{threshold:.25});io.observe(el.querySelector(".pd-p")||el)}
  function flip(el,run){
    const snap=()=>{const m={};el.querySelectorAll("[data-k]").forEach(e=>{const r=e.getBoundingClientRect(),c=e.querySelector("[data-c]");m[e.dataset.k]={e,x:r.left,y:r.top+scrollY,c:c||null,v:c?+c.dataset.c:0}});return m};
    const a=calm?{}:snap();run();if(calm)return;const b=snap();
    for(const k in b){const n=b[k],o=a[k];
      if(!o){n.e.animate([{opacity:0,transform:"translateX(36px)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.2,1.1,.4,1)"});continue}
      const dx=o.x-n.x,dy=o.y-n.y;if(Math.abs(dx)+Math.abs(dy)>1){n.e.style.zIndex=3;n.e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:750,easing:"cubic-bezier(.3,1.2,.4,1)"}).onfinish=()=>{n.e.style.zIndex=""}}
      if(n.c&&n.v!==o.v){count(n.c,o.v,n.v,250,700);n.c.animate([{transform:"scale(1)"},{transform:"scale(1.35)"},{transform:"scale(1)"}],{duration:600,delay:250})}}}
  window.Podium={html,play,flip,name,fire,esc};
})();
