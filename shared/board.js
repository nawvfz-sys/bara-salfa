/* ليدر بورد 1v1: الترتيب والستريك والإنجازات. ينضاف بعد shared/duel.js وarena.js وpodium.js وaccount.js، والسيرفر board/worker.js.
   اللعب ما يحتاج تسجيل. لو السيرفر مقفل أو ما رد، ما يطلع شي من هالملف والصفحة تشتغل عادي.
     Board.home()    المنصة وأول 5 للصفحة الرئيسية
     Board.page()    الترتيب كامل، ويتحدث كل 20 ثانية وهو مفتوح
     Board.result()  بعد المباراة: كم مركز طلعت، الستريك، والإنجاز
     Board.after(v)  بعد كل رسم للصفحة، v الشاشة المفتوحة */
(function(){
  const D=window.Duel,AR=window.Arena,A=window.Acct,P=window.Podium;if(!D||!AR||!A||!P)return;
  const ls=D.ls,num=AR.num,nm=P.name,tok=A.tok,on=()=>!!A.cid;
  let cb=()=>{},R=null,shownFor="",poll=0;

  /* ---------- الكلام ---------- */
  const cnt=(n,one,two,few,many)=>n===1?one:n===2?two:`${num(n)} ${n%100>=3&&n%100<=10?few:many}`;
  const wins=n=>cnt(n,"فوز واحد","فوزين","مرات فوز","مرة فوز");
  const places=n=>cnt(n,"مركز واحد","مركزين","مراكز","مركز");
  const ACH=[[3,"مولّع","#e59a5c"],[5,"ما ينمسك","#cfd6e0"],[10,"وحش الساحة","#ffc93c"],[20,"أسطورة","#8fe3ff"]];
  const WHY={same:"لعبت ضد نفس الخصم 3 مرات اليوم، فهذي ما انحسبت بالترتيب",differ:"جوالك وجوال خصمك ما اتفقوا على النتيجة، فما انحسبت بالترتيب",fast:"المباراة أقصر من اللازم، فما انحسبت بالترتيب",self:"ما تنحسب مباراة ضد نفسك"};

  /* ---------- الرسومات ---------- */
  const FL='<path d="M25 3c2 9 15 14 15 30a17 17 0 0 1-34 0c0-8 4-12 7-17 1 5 3 7 5 8 0-8 1-15 7-21z" fill="#ff7a1a" stroke="#1d1a16" stroke-width="4" stroke-linejoin="round"/><path d="M24 24c1 5 7 7 7 14a8 8 0 0 1-16 0c0-4 2-6 4-8 1 2 2 3 3 3 0-3 0-6 2-9z" fill="#ffd84d"/>';
  const flame='<svg viewBox="0 0 46 54" aria-hidden="true">'+FL+"</svg>";
  const badge=([n,,c])=>`<svg viewBox="0 0 100 112" aria-hidden="true"><path d="M26 66 14 106l19-7 11 11 6-28 6 28 11-11 19 7-12-40z" fill="#e2462f" stroke="#1d1a16" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="46" r="42" fill="${c}" stroke="#1d1a16" stroke-width="5"/><circle cx="50" cy="46" r="32" fill="#1d1a16" fill-opacity=".14"/><g transform="translate(30.5 8) scale(.85)">${FL}</g><text x="50" y="79" text-anchor="middle" font-family="Num,sans-serif" font-weight="800" font-size="31" fill="#fff" stroke="#1d1a16" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${n}</text></svg>`;

  /* ---------- البيانات ---------- */
  function result(j){R=j;if(j.me){A.me=j.me;setTimeout(A.load,1500)}cb()}
  // نتيجة المباراة: duel.js يحفظ رد السيرفر، ولو قال «انتظر» نسأله لين يحسبها
  function check(){
    const id=D.mid(),r=ls.get("du_lbr");clearTimeout(poll);if(!id||!r||r.id!==id)return;
    if(R&&R.id===id&&R.st!=="wait")return;
    if(r.j.st!=="wait")return result({...r.j,id});
    if(!R||R.id!==id){R={st:"wait",id};cb()}
    const t0=Date.now(),ask=async()=>{if(D.mid()!==id)return;
      try{const j=await A.post({k:"res",id,side:r.side,key:D.lbKey});if(j.st!=="wait"){ls.set("du_lbr",{...r,j});return result({...j,id})}}catch(e){}
      if(Date.now()-t0<90000)poll=setTimeout(ask,3000);else result({st:"late",id})};
    poll=setTimeout(ask,1500);
  }

  /* ---------- الشاشات ---------- */
  const crowd=()=>`${num(A.L.total)} ${A.L.total>10||A.L.total<3?"لاعب":"لاعبين"}`;
  // بطاقتي بين المنصة والصفوف: مركزي، ونقاطي، وستريكي، ومن اللي قدامي
  // طلع من المباراة قبل ما تنحسب (خصمه سكّر وما بلّغ، والسيرفر ينتظره 45 ثانية)
  const late=()=>{const r=ls.get("du_lbr");return r&&r.j.st==="wait"&&Date.now()-r.t<70000?`<p class="dots">نحسب مباراتك الأخيرة، وتطلع هنا خلال دقيقة</p>`:""};
  const mine=()=>{const m=A.me;if(!m)return`<div class="lb-in"><p>سجّل عشان يطلع اسمك هنا وينحسب ستريكك</p><button type="button" class="lb-cta" data-lb="sign">ادخل الترتيب</button></div>`;
    if(!m.u)return`<div class="lb-in"><p>باقي تختار اليوزر اللي يطلع في الترتيب</p><button type="button" class="lb-cta" data-lb="sign">اختر اليوزر</button></div>`;
    if(!m.rank)return`<div class="lb-in">${late()||`<p>${A.L.prev?"بدأ دوري جديد والكل من الصفر.":"أنت مسجّل."} اجمع أول نقطة وتدخل الترتيب.</p>`}</div>`;
    return`<div class="lb-me"><div><b class="num">${m.rank}</b>ترتيبك</div><div><b class="num">${m.p}</b>نقاطك</div><div><b class="num">${m.s}</b>ستريكك</div><p>${m.next?`باقي لك ${wins(m.next.wins)} وتعدّي ${nm(m.next.n)}`:"أنت الأول! حافظ على مركزك"}</p>${late()}</div>`};
  const opt=o=>({rank:A.me&&A.me.rank||0,me:A.me,...o});
  const home=()=>!on()?"":`<section class="pd lb-home" id="lbPod" aria-labelledby="lbT">${P.html(A.L.top,opt({n:5,head:`<div class="lb-h"><h2 id="lbT">أبطال 1v1</h2>${A.L.total?`<small>${crowd()}</small>`:""}</div>${P.league(A.L)}`}))}<div class="lb-ft">${A.me?"":`<button type="button" class="lb-cta" data-lb="sign">ادخل الترتيب</button>`}<button type="button" class="lb-all" data-lb="open">الترتيب كامل</button></div></section>`;
  const ach=()=>`<div class="card"><h2>إنجازات الستريك</h2><p class="mute" style="margin:2px 0 0">كم مباراة تفوزها ورا بعض</p><div class="bdgs">${ACH.map(a=>{const ok=A.me&&A.me.b>=a[0];return`<div class="bdg${ok?"":" off"}">${badge(a)}<small>${a[1]}<span class="mute" style="display:block">${ok?"أخذته":wins(a[0])}</span></small></div>`}).join("")}</div></div>`;
  const full=()=>P.html(A.L.top,opt({n:50,head:`<div class="lb-t"><h1 class="out g">الترتيب</h1>${A.L.total?`<p>${crowd()} يتنافسون</p>`:""}</div>${P.league(A.L)}`,mid:mine()}));
  // آخر دوري خلص: أول 3، ومركزي فيه
  const ART=["gold","silver","bronze"],art=new URL("duel-art/",document.currentScript.src).href;
  const prev=()=>{const p=A.L.prev,m=A.me&&A.me.lg;return!p?"":`<div class="card"><h2>أبطال الدوري اللي قبل</h2><ol class="lb-pv">${p.top.map((x,i)=>`<li><img src="${art}${ART[i]}.webp" width="480" height="480" alt="المركز ${i+1}"><strong dir="auto">${nm(x.n)}</strong><span>${num(x.p)} ${x.p>2&&x.p<11?"نقاط":"نقطة"}</span></li>`).join("")}</ol>${m?`<p class="lb-note">${m.r===1?"أنت بطل الدوري اللي قبل!":`مركزك كان ${num(m.r)}`}</p>`:""}</div>`};
  // نهايته بتوقيت السعودية. ناقص ثانية، لأنه ينتهي على 12 بالليل
  const when=()=>!A.L.lg?"":`<p>ينتهي هذا الدوري ${new Date(A.L.lg.end-1000).toLocaleDateString("ar-u-nu-latn-ca-gregory",{weekday:"long",day:"numeric",month:"long",timeZone:"Asia/Riyadh"})} الساعة ${num("11:59")} مساءً بتوقيت السعودية. بعدها يبدأ دوري جديد كل أسبوعين، وترجع النقاط صفر للكل. ستريكك وإنجازاتك تبقى معك.</p>`;
  const page=()=>!on()?"":`<section class="pd lb-full" id="lbPod">${full()}</section>${prev()}${ach()}
<div class="card"><h2>كيف يمشي الدوري؟</h2>${when()}<p>الفوز ${num(3)} نقاط، والتعادل نقطة، والخسارة تنقصك نقطة وترجّع ستريكك صفر. ونقاطك ما تنزل تحت الصفر.</p><p>تنحسب لك ${num(3)} مباريات باليوم ضد نفس الخصم، والباقي للتسلية.</p></div>
<button type="button" class="go" data-lb="back">العب 1v1</button>
${A.me?`<button type="button" class="link" data-lb="acc">حسابي</button>`:""}
<button type="button" class="lb-stick" id="lbSt" data-lb="mine" hidden></button>`;

  function resultHtml(){
    if(!on())return"";const id=D.mid(),r=R&&R.id===id?R:null;
    if(!tok())return`<div class="card"><h2 class="c">تبي اسمك في الترتيب؟</h2><p class="lb-note">سجّل، ومن المباراة الجاية ينحسب فوزك وستريكك.</p><div class="lb-g" id="lbG"></div></div>`;
    if(!r||r.st==="guest")return"";
    if(r.st==="wait")return`<div class="card lr"><p class="b dots" style="margin:4px 0">نحسب ترتيبك</p></div>`;
    if(r.st!=="ok")return`<div class="card lr"><p class="b" style="margin:4px 0">${r.st==="late"?"ما وصلتنا النتيجة للحين. بتلقاها في الترتيب بعد شوي":WHY[r.why]||"هذي المباراة ما انحسبت بالترتيب"}</p></div>`;
    if(!r.r1)return`<div class="card lr"><p class="b" style="margin:4px 0">${r.r0?`نقصت نقطة وصار عندك ${num(0)}، فطلعت من الترتيب. ترجع له مع أول نقطة`:"تدخل الترتيب مع أول نقطة"}. الفوز بـ${num(3)}، والتعادل بنقطة</p></div>`;
    const up=r.r0?r.r0-r.r1:0,a=r.ach.map(k=>ACH.find(x=>"s"+x[0]===k)).filter(Boolean).pop(),nx=r.me&&r.me.next;
    return`<div class="card lr"><div class="rw"><div><small>ترتيبك</small><b class="num big" id="lrN" data-v="${r.r0||r.r1}" data-t="${r.r1}">${r.r1}</b></div><div><span class="up ${!r.r0?"new":up>0?"":"same"}">${!r.r0?"دخلت الترتيب!":up>0?`طلعت ${places(up)}`:up<0?`نزلت ${places(-up)}`:"نفس مركزك"}</span><small style="margin-top:7px">${r.p<0?"نقصت نقطة":r.p?`${num("+"+r.p)} ${r.p===1?"نقطة":"نقاط"}`:"ما نقصت نقاطك"}</small></div></div>
${r.s>1?`<div class="st">${flame}<span>${wins(r.s)} ورا بعض</span></div>`:r.broke>1?`<div class="st out0"><span>انكسر ستريكك عند ${num(r.broke)}. ابدأ واحد جديد</span></div>`:""}
${a?`<div class="ac">${badge(a)}<div><strong>إنجاز جديد: ${a[1]}</strong><span>فزت ${num(a[0])} مرات ورا بعض</span></div></div>`:""}
${nx?`<p class="nx">باقي لك ${wins(nx.wins)} وتعدّي ${nm(nx.n)}</p>`:r.r1===1?`<p class="nx">أنت الأول! حافظ على مركزك</p>`:""}</div>`}

  /* المنصة: حركة الدخول مرة وحدة كل ما تنفتح الشاشة، وبعدها أي تحديث ينتقل بنعومة */
  let was="",io=null;
  function podium(v){const el=document.getElementById("lbPod");if(io){io.disconnect();io=null}
    if(!el){was="";return}if(was!==v){was=v;P.play(el)}
    const st=document.getElementById("lbSt"),m=document.getElementById("pdMe");if(!st||!m||!A.me)return;
    st.innerHTML=`<b class="num">${A.me.rank}</b><span>${nm(A.me.n)}</span>${P.fire(A.me.s)}<b class="num p">${A.me.p}</b>`;
    io=new IntersectionObserver(l=>{st.hidden=l[0].isIntersecting},{rootMargin:"0px 0px -70px"});io.observe(m)}
  // الشاشة نفسها مفتوحة: نحدّث المنصة بس. يرجّع false لو لازم رسم كامل
  function live(v){const el=document.getElementById("lbPod");if(v!=="board"||!el||!on()||was!==v)return false;
    if(el.matches(".pre,.in"))return true;
    P.flip(el,()=>{el.innerHTML=full()});podium(v);return true}
  setInterval(()=>{if(was==="board"&&!document.hidden)A.load()},20000);

  function after(v){
    podium(v);A.button(document.getElementById("lbG"));
    const c=document.querySelector(".lr"),e=document.getElementById("lrN");if(!c||!e||shownFor===R.id)return;shownFor=R.id;
    AR.rise([c],{y:40});AR.pop(AR.all(c,".up"),{delay:1});AR.pop(AR.all(c,".st svg"),{delay:.5});AR.pop(AR.all(c,".ac svg"),{delay:1.2,rotation:-40});
    if(AR.on&&e.dataset.v!==e.dataset.t){e.textContent=e.dataset.v;AR.count(e,+e.dataset.t,{d:1.1,delay:.3})}
    if(R.ach.length&&window.FX)setTimeout(()=>{FX.sound("win");FX.buzz([40,40,80]);FX.confetti()},1200)}

  // يرجّع اسم الشاشة لو الزر يغيّرها
  function click(b){
    const k=b.dataset.lb;
    if(k==="open"){A.load();return"board"}
    if(k==="back")return"home";
    if(k==="sign")A.ask(A.need()?"name":"rank");
    if(k==="acc")A.ask(A.need()?"name":"me");
    if(k==="mine"){const m=document.getElementById("pdMe");m&&m.scrollIntoView({block:"center",behavior:AR.on?"smooth":"auto"})}
  }
  window.Board={on,home,page,result:resultHtml,after,live,click,check,attach(f){cb=f;A.on(f);A.load();check()}};
})();
