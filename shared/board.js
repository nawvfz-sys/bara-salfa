/* ليدر بورد 1v1: التسجيل بحساب Google، الترتيب، والستريك والإنجازات. ينضاف بعد shared/duel.js و shared/arena.js، والسيرفر board/worker.js.
   اللعب ما يحتاج تسجيل. لو السيرفر مقفل أو ما رد، ما يطلع شي من هالملف والصفحة تشتغل عادي.
     Board.home()    بطاقة أول 5 للصفحة الرئيسية
     Board.page()    الترتيب كامل
     Board.result()  بعد المباراة: كم مركز طلعت، الستريك، والإنجاز
     Board.after(force)  بعد كل رسم للصفحة: يركّب زر Google ويحرّك النتيجة */
(function(){
  const D=window.Duel,AR=window.Arena;if(!D||!AR)return;
  const URL_=D.BOARD,ls=D.ls,esc=D.esc;
  let L=null,me=null,cb=()=>{},gsi=0,busy=false,err="",R=null,shownFor="",poll=0;
  const on=()=>!!(L&&L.cid),tok=()=>ls.get("du_tok"),num=AR.num;
  const nm=n=>Match.bad(n,"name")?"لاعب":esc(n);
  const post=async o=>{const r=await fetch(URL_,{method:"POST",body:JSON.stringify(o)});if(r.status===429||r.status>=500)throw new Error("board "+r.status);return r.json()};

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
  const streak=n=>n>1?`<span class="fl" role="img" aria-label="${n} فوز ورا بعض">${flame}${num(n)}</span>`:"";

  /* ---------- البيانات ---------- */
  async function load(){if(!URL_)return;
    try{const t=tok(),[l,m]=await Promise.all([fetch(URL_).then(r=>r.ok?r.json():null),t?post({k:"me",token:t}):null]);
      if(l)L=l;if(t&&m&&"me"in m){me=m.me;if(!me)ls.del("du_tok")}cb()}catch(e){}}
  function result(j){R=j;if(j.me){me=j.me;setTimeout(load,1500)}cb()}
  // نتيجة المباراة: duel.js يحفظ رد السيرفر، ولو قال «انتظر» نسأله لين يحسبها
  function check(){
    const id=D.mid(),r=ls.get("du_lbr");clearTimeout(poll);if(!id||!r||r.id!==id)return;
    if(R&&R.id===id&&R.st!=="wait")return;
    if(r.j.st!=="wait")return result({...r.j,id});
    if(!R||R.id!==id){R={st:"wait",id};cb()}
    const t0=Date.now(),ask=async()=>{if(D.mid()!==id)return;
      try{const j=await post({k:"res",id,side:r.side,key:D.lbKey});if(j.st!=="wait"){ls.set("du_lbr",{...r,j});return result({...j,id})}}catch(e){}
      if(Date.now()-t0<90000)poll=setTimeout(ask,3000);else result({st:"late",id})};
    poll=setTimeout(ask,1500);
  }

  /* ---------- التسجيل ---------- */
  // متصفح داخل تطبيق (إكس، انستقرام، تيك توك...): Google يرفض التسجيل منه
  const UA=navigator.userAgent,INAPP=/FBAN|FBAV|Instagram|Twitter|musical_ly|BytedanceWebview|TikTok|Snapchat|Line\/|; wv\)/i.test(UA)||/iPhone|iPad/.test(UA)&&/AppleWebKit/.test(UA)&&!/Safari\//.test(UA);
  const signHtml=()=>me?"":INAPP?`<p class="lb-note">عشان تسجّل، افتح الصفحة في ${/iPhone|iPad/.test(UA)?"Safari":"Chrome"}. ‏Google ما يسمح بالتسجيل من داخل التطبيقات.</p><button type="button" class="wide" data-lb="copy">انسخ رابط الصفحة</button>`
    :`<div class="lb-g" id="lbG">${busy?'<p class="mute b dots" style="margin:8px 0">نسجّل دخولك</p>':""}</div>${err?`<p class="err c" role="alert">${esc(err)}</p>`:""}`;
  async function login(r){busy=true;err="";cb();
    try{const i=document.getElementById("inName"),n=(i&&i.value.trim()||D.me.name||"").slice(0,18),j=await post({k:"login",cred:r.credential,name:Match.bad(n,"name")?"":n});
      if(j.token){ls.set("du_tok",j.token);me=j.me;window.FX&&FX.sound("good");FX.track("تحدي 1v1 · سجّل في الترتيب")}else err="ما قدرنا نسجّلك. جرّب مرة ثانية"}
    catch(e){err="ما قدرنا نسجّلك. تأكد من النت وجرّب مرة ثانية"}
    busy=false;cb(true);load()}
  function gButton(){
    const e=document.getElementById("lbG");if(!e||busy||e.dataset.on)return;
    const g=window.google&&google.accounts&&google.accounts.id;
    if(!g){if(!gsi){gsi=1;const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client?hl=ar";s.async=true;s.onload=()=>gButton();s.onerror=()=>{gsi=0;err="زر Google ما تحمّل. حدّث الصفحة";cb()};document.head.append(s)}return}
    if(gsi<2){gsi=2;g.initialize({client_id:L.cid,callback:login,ux_mode:"popup"})}
    e.dataset.on=1;g.renderButton(e,{type:"standard",theme:"outline",size:"large",shape:"pill",text:"signin_with",locale:"ar",width:Math.min(320,e.clientWidth||280)});
  }

  /* ---------- الشاشات ---------- */
  const row=(x,i,mine)=>`<li${mine?' class="me"':""}><span class="rk num${i<4?" m"+i:""}">${i}</span><span class="nm">${nm(x.n)}${mine?" (أنت)":""}</span>${streak(x.s)}<b class="num pt" title="نقطة">${x.p}</b></li>`;
  function list(n){
    const l=L.top.slice(0,n),r=me&&me.rank;
    if(!l.length)return`<p class="lb-note">الترتيب فاضي للحين. أول واحد يسجّل ويلعب ياخذ المركز الأول.</p>`;
    return`<ol class="lb">${l.map((x,i)=>row(x,i+1,r===i+1)).join("")}${r>l.length?`<li class="gap" aria-hidden="true">•••</li>${row(me,r,true)}`:""}</ol>`}
  const pitch=`<p class="lb-note">سجّل عشان يطلع اسمك في الترتيب وينحسب ستريكك. اللعب نفسه ما يحتاج تسجيل.</p>`;
  const home=()=>!on()?"":`<div class="card"><div class="lb-h"><h2>الترتيب</h2>${L.total?`<small>${cnt(L.total,"لاعب واحد","لاعبين","لاعبين","لاعب")}</small>`:""}</div>${list(5)}
${me?me.rank?"":`<p class="lb-note">أنت مسجّل. العب مباراة وتدخل الترتيب.</p>`:pitch+signHtml()}<button type="button" class="wide" data-lb="open">الترتيب كامل والإنجازات</button></div>`;
  const ach=()=>`<div class="card"><h2>إنجازات الستريك</h2><p class="mute" style="margin:2px 0 0">كم مباراة تفوزها ورا بعض</p><div class="bdgs">${ACH.map(a=>{const ok=me&&me.b>=a[0];return`<div class="bdg${ok?"":" off"}">${badge(a)}<small>${a[1]}<span class="mute" style="display:block">${ok?"أخذته":a[0]+" فوز"}</span></small></div>`}).join("")}</div></div>`;
  const page=()=>!on()?"":`${AR.stage(`<div class="mid" style="justify-content:center"><h1 class="out g" style="font-size:clamp(52px,16vw,74px)">الترتيب</h1></div>`,"150px")}
${me?`<div class="card"><div class="lb-me"><div>${num(me.rank||"-")}<small>ترتيبك</small></div><div>${num(me.p)}<small>نقاطك</small></div><div>${num(me.s)}<small>ستريكك</small></div></div>${me.next?`<p class="lb-note">باقي لك ${wins(me.next.wins)} وتعدّي ${nm(me.next.n)}</p>`:me.rank===1?`<p class="lb-note">أنت الأول. حافظ على مركزك!</p>`:`<p class="lb-note">العب مباراة وتدخل الترتيب.</p>`}</div>`:`<div class="card">${pitch}${signHtml()}</div>`}
<div class="card"><h2>أفضل ${num(50)}</h2>${list(50)}</div>${ach()}
<div class="card"><h2>كيف تنحسب؟</h2><p>الفوز ${num(3)} نقاط، والتعادل نقطة، والخسارة ما تنقصك شي. بس الخسارة ترجّع ستريكك صفر.</p><p>تنحسب لك ${num(3)} مباريات باليوم ضد نفس الخصم، والباقي للتسلية.</p></div>
<button type="button" class="go" data-lb="back">ارجع للغرف</button>
${me?`<button type="button" class="link" data-lb="out">سجّل خروج</button><button type="button" class="link" data-lb="del">احذف حسابي ونقاطي</button>`:""}`;

  function resultHtml(){
    if(!on())return"";const id=D.mid(),r=R&&R.id===id?R:null;
    if(!tok())return`<div class="card"><h2 class="c">تبي اسمك في الترتيب؟</h2><p class="lb-note">سجّل، ومن المباراة الجاية ينحسب فوزك وستريكك.</p>${signHtml()}</div>`;
    if(!r||r.st==="guest")return"";
    if(r.st==="wait")return`<div class="card lr"><p class="b dots" style="margin:4px 0">نحسب ترتيبك</p></div>`;
    if(r.st!=="ok")return`<div class="card lr"><p class="b" style="margin:4px 0">${r.st==="late"?"ما وصلتنا النتيجة للحين. بتلقاها في الترتيب بعد شوي":WHY[r.why]||"هذي المباراة ما انحسبت بالترتيب"}</p></div>`;
    const up=r.r0?r.r0-r.r1:0,a=r.ach.map(k=>ACH.find(x=>"s"+x[0]===k)).filter(Boolean).pop(),nx=r.me&&r.me.next;
    return`<div class="card lr"><div class="rw"><div><small>ترتيبك</small><b class="num big" id="lrN" data-v="${r.r0||r.r1}" data-t="${r.r1}">${r.r1}</b></div><div><span class="up ${!r.r0?"new":up>0?"":"same"}">${!r.r0?"دخلت الترتيب!":up>0?`طلعت ${places(up)}`:up<0?`نزلت ${places(-up)}`:"نفس مركزك"}</span><small style="margin-top:7px">${r.p?`${num("+"+r.p)} ${r.p===1?"نقطة":"نقاط"}`:"ما نقصت نقاطك"}</small></div></div>
${r.s>1?`<div class="st">${flame}<span>${num(r.s)} فوز ورا بعض</span></div>`:r.broke>1?`<div class="st out0">انكسر ستريكك عند ${num(r.broke)}. ابدأ واحد جديد</div>`:""}
${a?`<div class="ac">${badge(a)}<div><strong>إنجاز جديد: ${a[1]}</strong><span>فزت ${num(a[0])} مرات ورا بعض</span></div></div>`:""}
${nx?`<p class="nx">باقي لك ${wins(nx.wins)} وتعدّي ${nm(nx.n)}</p>`:r.r1===1?`<p class="nx">أنت الأول! حافظ على مركزك</p>`:""}</div>`}

  function after(){
    gButton();
    const c=document.querySelector(".lr"),e=document.getElementById("lrN");if(!c||!e||shownFor===R.id)return;shownFor=R.id;
    AR.rise([c],{y:40});AR.pop(AR.all(c,".up"),{delay:1});AR.pop(AR.all(c,".st svg"),{delay:.5});AR.pop(AR.all(c,".ac svg"),{delay:1.2,rotation:-40});
    if(AR.on&&e.dataset.v!==e.dataset.t){e.textContent=e.dataset.v;AR.count(e,+e.dataset.t,{d:1.1,delay:.3})}
    if(R.ach.length&&window.FX)setTimeout(()=>{FX.sound("win");FX.buzz([40,40,80]);FX.confetti()},1200)}

  // يرجّع اسم الشاشة لو الزر يغيّرها
  function click(b){
    const k=b.dataset.lb;
    if(k==="open"){load();return"board"}
    if(k==="back")return"home";
    if(k==="copy"){const u=location.origin+location.pathname;const ok=()=>{b.textContent="انتسخ الرابط ✓"},no=()=>{b.textContent=u;b.dir="ltr"};navigator.clipboard?navigator.clipboard.writeText(u).then(ok,no):no();return}
    if(k==="del"&&!b.dataset.sure){b.dataset.sure=1;b.classList.add("sure");b.textContent="متأكد؟ تروح نقاطك وإنجازاتك وما ترجع";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.classList.remove("sure");b.textContent="احذف حسابي ونقاطي"}},4000);return}
    if(k==="out"||k==="del"){b.disabled=true;post({k:k==="out"?"logout":"delete",token:tok()}).then(()=>{ls.del("du_tok");me=null;load();cb(true)},()=>{b.disabled=false;b.textContent="ما ضبطت، جرّب مرة ثانية"})}
  }
  window.Board={on,home,page,result:resultHtml,after,click,check,load,attach(f){cb=f;load();check()}};
})();
