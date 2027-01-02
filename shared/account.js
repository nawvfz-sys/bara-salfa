/* حساب اللاعب (Google). اختياري: ترتيب 1v1، وحفظ الأسئلة اللي مرت عليه (shared/seen.js). السيرفر board/worker.js.
   الصفحة الرئيسية و1v1. لو السيرفر مقفل أو ما رد، Acct.cid يبقى فاضي وما يطلع أي زر تسجيل.
     Acct.load()       يجيب الترتيب وحسابي، ويرجّع الترتيب {cid,top,total} أو null
     Acct.ask(kind)    نافذة: "play" ضيف أو تسجيل قبل 1v1 | "rank" دخول الترتيب | "save" حفظ الأسئلة | "name" يختار اليوزر | "me" حسابي. ترجع "in" أو "guest" أو ""
     Acct.need()       مسجّل وما اختار اليوزر | Acct.user() اليوزر الثابت، أو فاضي
     Acct.button(el)   زر Google داخل el، أو تنبيه لو المتصفح داخل تطبيق
     Acct.on(fn)       ينادى لما يتغيّر الحساب */
(function(){
  const get=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del=k=>{try{localStorage.removeItem(k)}catch(e){}};
  const URL_=window.BOARD_URL||(location.hostname==="playestraha.com"&&!navigator.webdriver?"https://rooms.playestraha.com/board":"");
  const HERE=document.currentScript.src,ROOT=new URL("../",HERE).href;
  const UA=navigator.userAgent,IOS=/iPhone|iPad/.test(UA);
  // متصفح داخل تطبيق (إكس، انستقرام، تيك توك...): Google يرفض التسجيل منه
  const INAPP=/FBAN|FBAV|Instagram|Twitter|musical_ly|BytedanceWebview|TikTok|Snapchat|Line\/|; wv\)/i.test(UA)||IOS&&/AppleWebKit/.test(UA)&&!/Safari\//.test(UA);
  const fns=[],A=window.Acct={URL:URL_,L:null,me:null,INAPP,tok:()=>get("du_tok"),get cid(){return A.L&&A.L.cid||""},on(f){fns.push(f)},need:()=>!!A.me&&!A.me.u,user:()=>!A.tok()?"":A.me?A.me.u?A.me.n:"":get("du_u")||"",load,ask,button,out,post};
  const tell=x=>fns.forEach(f=>{try{f(x)}catch(e){}});
  const nameOf=()=>{const i=document.getElementById("inName");let n=i&&i.value.trim();if(!n)for(const k of["du","pr","jr","b6","t10","bs"]){const o=get(k+"_me");if(o&&o.name){n=o.name;break}}n=String(n||"").slice(0,18);return window.Match&&Match.bad(n,"name")?"":n};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
  // اليوزر ينحفظ في الجهاز عشان يطلع على طول قبل ما يرد السيرفر
  const mine=m=>{A.me=m;m&&m.u?set("du_u",m.n):del("du_u")};
  async function post(o){const r=await fetch(URL_,{method:"POST",body:JSON.stringify(o)});if(r.status===429||r.status>=500)throw new Error("board "+r.status);return r.json()}
  async function load(){if(!URL_)return null;
    try{const t=A.tok(),[l,m]=await Promise.all([fetch(URL_).then(r=>r.ok?r.json():null),t?post({k:"me",token:t}):null]);
      if(l){if(l.lg)l.endAt=Date.now()+l.lg.left;A.L=l}if(t&&m&&"me"in m&&A.tok()===t){mine(m.me);if(!m.me)del("du_tok")}tell()}catch(e){}
    return A.L}

  /* ---------- زر Google ---------- */
  let ready=null,box=null,busy=false,err="";
  const gsi=()=>ready=ready||new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client?hl=ar";s.async=true;
    s.onload=()=>{google.accounts.id.initialize({client_id:A.cid,callback:login,ux_mode:"popup"});ok()};s.onerror=()=>{ready=null;no()};document.head.append(s)});
  function button(el){if(!el)return;box=el;
    if(INAPP){el.innerHTML=`<p>عشان تسجّل، افتح الصفحة في ${IOS?"Safari":"Chrome"}. ‏Google ما يسمح بالتسجيل من داخل التطبيقات.</p><button type="button" class="ac-copy">انسخ رابط الصفحة</button>`;
      el.querySelector("button").onclick=e=>{const b=e.currentTarget,u=location.origin+location.pathname,no=()=>{b.textContent=u;b.dir="ltr"};navigator.clipboard?navigator.clipboard.writeText(u).then(()=>{b.textContent="انتسخ الرابط ✓"},no):no()};return}
    if(busy){el.innerHTML='<p role="status">نسجّل دخولك…</p>';return}
    el.innerHTML=`<div class="ac-g"></div>${err?`<p class="ac-e" role="alert">${err}</p>`:""}`;const g=el.firstChild;
    gsi().then(()=>{if(g.isConnected)google.accounts.id.renderButton(g,{type:"standard",theme:"outline",size:"large",shape:"pill",text:"signin_with",locale:"ar",width:Math.min(320,el.clientWidth||280)})},()=>{if(g.isConnected)el.innerHTML='<p class="ac-e" role="alert">زر Google ما تحمّل. حدّث الصفحة</p>'})}
  async function login(r){busy=true;err="";button(box);
    try{const j=await post({k:"login",cred:r.credential});
      if(j.token){set("du_tok",j.token);mine(j.me);if(window.FX){FX.sound("good");FX.track("سجّل دخول بـ Google")}sync()}else err="ما قدرنا نسجّلك. جرّب مرة ثانية"}
    catch(e){err="ما قدرنا نسجّلك. تأكد من النت وجرّب مرة ثانية"}
    busy=false;if(A.need())dlg&&dlg.open?show("name"):ask("name");else if(A.me)close("in");else button(box);tell("in");load()}
  // حفظ الأسئلة: يشتغل من fx.js في كل صفحة للمسجّل، وهنا أول ما يسجّل
  function sync(){if(window.FX&&FX.seen)FX.seen()}
  async function out(kill){const t=A.tok();if(window.Seen&&!kill)await Seen.sync().catch(()=>{});
    await post({k:kill?"delete":"logout",token:t});del("du_tok");del("sy");mine(null);tell("out");load()}

  /* ---------- النافذة ---------- */
  let dlg=null,end=null;
  const glove=k=>`<img src="${new URL("duel-art/"+k+".webp",HERE).href}" width="480" height="480" alt="">`;
  const top3=`<div class="ac-h"><div class="ac-a">${glove("silver")}${glove("gold")}${glove("bronze")}</div></div>`,prv=`<p class="ac-s">ما نحفظ إيميلك ولا صورتك. <a href="${ROOT}privacy/">سياسة الخصوصية</a></p>`;
  const KIND={
    rank:()=>`${top3}<div class="ac-b"><h2 id="acT" tabindex="-1" autofocus>ادخل الترتيب</h2><p>نحسب نقاطك وستريكك من مباراتك الجاية، ويطلع اسمك بين أبطال 1v1.</p><div data-g></div><button type="button" class="ac-x" data-r="">مو الحين</button>${prv}</div>`,
    play:()=>`${top3}<div class="ac-b"><h2 id="acT" tabindex="-1" autofocus>كيف تبي تلعب؟</h2>
<div class="ac-o"><strong>ادخل الترتيب</strong><p>نحسب نقاطك وستريكك، ويطلع اسمك بين أبطال 1v1.</p><div data-g></div></div>
<button type="button" class="ac-x" data-r="guest">العب ضيف</button><p class="ac-s">الضيف يلعب عادي، بس مبارياته ما تنحسب في الترتيب.</p></div>`,
    save:()=>`<div class="ac-b"><h2 id="acT" tabindex="-1" autofocus>خلّ أسئلتك ما تتكرر</h2><p>سجّل، ونحفظ الأسئلة اللي مرت عليك في حسابك. تلقاها محفوظة لو غيّرت جوالك أو مسحت بيانات المتصفح.</p><p>وبنفس الحساب تدخل ترتيب 1v1.</p><div data-g></div><button type="button" class="ac-x" data-r="">مو الحين</button>${prv}</div>`,
    name:()=>`<form class="ac-b ac-f"><h2 id="acT">اختر اليوزر</h2><p>هذا اسمك في 1v1 وفي الترتيب. تختاره مرة وحدة وما يتغيّر بعدها.</p>
<input id="acU" maxlength="18" autocomplete="off" autofocus aria-label="اليوزر" aria-describedby="acE" placeholder="اكتب أي يوزر تبيه" value="${esc(A.me&&A.me.n!=="لاعب"?A.me.n:nameOf())}"><p class="ac-e" id="acE" role="alert"></p>
<button class="ac-x ac-go">ثبّت اليوزر</button><button type="button" class="ac-l" data-r="">مو الحين</button><button type="button" class="ac-l" data-r="out">سجّل خروج</button></form>`,
    me:()=>{const m=A.me;return`<div class="ac-b"><h2 id="acT" tabindex="-1" autofocus>${esc(m.n)}</h2><p class="ac-k">✓ الأسئلة اللي تمر عليك محفوظة في حسابك</p>${m.rank?`<div class="ac-n"><div><b>${m.rank}</b>ترتيبك</div><div><b>${m.p}</b>نقاطك</div><div><b>${m.s}</b>ستريكك</div></div>`:`<p>اجمع أول نقطة في 1v1 وتدخل الترتيب.</p>`}<a class="ac-x" href="${ROOT}1v1/#board">شوف الترتيب</a><button type="button" class="ac-l" data-r="out">سجّل خروج</button><button type="button" class="ac-l" data-r="del">احذف حسابي وكل بياناته</button></div>`}};
  function close(v){if(dlg&&dlg.open){const f=end;end=null;dlg.close();f&&f(v)}}
  const BAD={taken:"هذا اليوزر مأخوذ. جرّب غيره",bad:"هذا اليوزر ما ينفع. اكتب فيه حروف أو أرقام"};
  async function pick(f){const i=f.querySelector("input"),b=f.querySelector(".ac-go"),n=i.value.trim(),say=t=>{f.querySelector(".ac-e").textContent=t;b.disabled=false;i.focus()};
    if(b.disabled)return;if(!n)return say("اكتب اليوزر أول");if(window.Match&&Match.bad(n,"name"))return say("اختر يوزر ثاني، هذا ما ينفع");
    b.disabled=true;let j;try{j=await post({k:"name",token:A.tok(),name:n})}catch(e){return say("ما ضبطت. تأكد من النت وجرّب مرة ثانية")}
    if(!j.me)return say(BAD[j.err]||"ما ضبطت. حدّث الصفحة وجرّب مرة ثانية");
    mine(j.me);if(window.FX)FX.sound("good");close("in");tell("in");load()}
  function show(kind){dlg.innerHTML=KIND[kind]();dlg.dataset.k=kind;button(dlg.querySelector("[data-g]"));const i=dlg.querySelector("input");if(dlg.open&&i)i.focus()}
  function ask(kind){
    if(!dlg){dlg=document.createElement("dialog");dlg.className="acd";dlg.setAttribute("aria-labelledby","acT");document.body.append(dlg);
      dlg.addEventListener("close",()=>{const f=end;end=null;f&&f("")});
      dlg.addEventListener("submit",e=>{e.preventDefault();pick(e.target)});
      dlg.addEventListener("click",async e=>{if(e.target===dlg)return close("");const b=e.target.closest("[data-r]");if(!b)return;const r=b.dataset.r;
        if(r==="del"&&!b.dataset.sure){b.dataset.sure=1;b.classList.add("sure");b.textContent="متأكد؟ تروح نقاطك وأسئلتك وما ترجع";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.classList.remove("sure");b.textContent="احذف حسابي وكل بياناته"}},4000);return}
        if(r==="out"||r==="del"){b.disabled=true;try{await out(r==="del");close(r)}catch(x){b.disabled=false;b.textContent="ما ضبطت، جرّب مرة ثانية"}return}
        close(r)})}
    if(dlg.open)close("");err="";show(kind);dlg.showModal();
    return new Promise(f=>{end=f})}
})();
