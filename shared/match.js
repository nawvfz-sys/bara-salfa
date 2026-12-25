/* اللعب مع ناس عشوائيين (لوبي) + فلتر الكلمات.
   ينضاف بعد mqtt.min.js و rooms/client.js.

   الفكرة: أول واحد يبحث يفتح لوبي ويصير قائده (المضيف)، ولوبيه يتعلن بقناة ns+"mm".
   اللي يبحث بعده يشوف اللوبيات المفتوحة ويدخل أكبرها، ولو ما فيه شي يفتح لوبي جديد.
   باللوبي كل واحد يختار «نبي ننتظر ناس» أو «أنا جاهز»، والقائد جاهز من البداية.
   اللعب يبدأ بعد ٣ ثواني لو الكل جاهز، أو بعد ٣٠ ثانية لو أكثر من النص جاهزين.

   Match.find({ns, game, brokers, name, auto, onJoin(code,name), onHost(code,name)})
     t={find,got,none,noneP} (اختياري) نصوص شاشة البحث، يستخدمها تحدي 1v1
   Match.advertise({ns, brokers, get()→{code,n,max,open,t}, onMerge(code)})  ← المضيف
   Match.lobbyAct(H, a)   بداية hostAct: يرجع "commit" أو "ok" أو null
   Match.lobbyTick({H, ids, commit, start, remove})   كل ثانية عند المضيف وهو باللوبي
   Match.lobbyHtml({s, me, isHost, nameOf, ms})        كرت اللوبي
   Match.clean(text,lvl) / Match.bad(text,lvl) / Match.cd(ms)
     lvl: فاضي = غرف الأصحاب (الفلتر الأساسي). "text" و"name" = اللعب العشوائي، أشد: يمسك السب الخفيف والأرقام والروابط والحسابات.
     clean(اسم,"name") يرجع فاضي لو الاسم ما ينفع
   Match.nextOpen(H) / nextAct(H,a) / nextTick({H,ids,cur,commit,again,go}) / nextHtml({s,me,isHost,nameOf,ms,cur,name}) / nextGo(g,code,name,host)
     تصويت «وش نلعب بعدها؟» لما تخلص اللعبة، والقروب كله ينتقل للعبة اللي فازت
*/
(function(){
  // ===== فلتر الكلمات =====
  const fold=s=>String(s||"").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")
    .replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ک/g,"ك").replace(/[گ]/g,"ك").replace(/ڤ/g,"ف")
    .replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/\$/g,"s").replace(/@/g,"a")
    .replace(/[^\p{L}\p{N}]/gu,"").replace(/(.)\1+/g,"$1");
  // جذور تنمسك لو جت داخل أي كلمة (طويلة وما تتشابه مع كلام عادي)
  const ROOTS=["كسمك","كسختك","كسامك","كسخت","زبري","زبك","طيزك","طيزي","منيوك","منيك","نيكني","انيكك","نيكك","نياك","متناك","شرموط","شرموطه","قحبه","قحاب","عاهره","عرص","معرص","خول","لوطي","ديوث","ابنالكلب","يلعنابوك","يلعنامك","يلعندينك","يالكلب","ياكلب","ياحمار","حقير","زاني","زانيه","سكس","بورن",
    "fuck","fuk","fck","shit","bitch","btch","cunt","dick","pussy","whore","slut","nigga","nigger","faggot","porn","sexy","asshole","bastard","motherf"];
  // كلمات تنمسك بس لو كانت الكلمة كلها (قصيرة، ممكن تجي داخل كلام عادي)
  const WORDS=["كس","زب","طيز","نيك","نيج","خرا","خره","تفو","قحب","ass","fu","wtf","stfu","kys"];
  // الجذور اللي تصير قصيرة بعد التوحيد (مثل «نيكك» ← «نيك») تنمسك بس ككلمة كاملة، عشان ما تمسك «نيكاراغوا»
  const RF=ROOTS.map(fold).filter(r=>r.length>=4),WF=new Set([...WORDS,...ROOTS].map(fold).filter(w=>w.length<4||WORDS.includes(w)));
  const badWord=w=>{const f=fold(w);if(!f)return false;if(WF.has(f))return true;
    // نجرب بدون "ال" و"يا" و"و" بالبداية
    for(const p of["ال","يا","وال","و"])if(f.startsWith(p)&&WF.has(f.slice(p.length)))return true;
    return RF.some(r=>f.includes(r))};
  function bad(s){s=String(s||"");if(s.split(/\s+/).some(badWord))return true;const all=fold(s);return RF.some(r=>all.includes(r))}
  function clean(s){s=String(s||"");if(!bad(s))return s;const out=s.split(/(\s+)/).map(w=>/\s/.test(w)||!badWord(w)?w:"•••").join("");return bad(out)?"•••":out}

  // ===== الفلتر الأشد: بس في اللعب مع ناس عشوائيين =====
  const INS=["غبي","غبيه","اغبياء","غبيين","سافل","سافله","نذل","نذله","خسيس","خسيسه","وسخ","وسخه","قذر","قذره","تافه","تافهه","متخلف","متخلفه","منحط","واطي","زق","زقه","كلزق","كلتبن","عبيط","بهيمه","بهايم","حيوانه","كسم","كسمها",
    "kalb","kalba","klb","7mar","7imar","hmar","himar","ghabi","ghbi","8abi","7ayawan","7aywan","hayawan","teez","tiz","6eez","kos","kuss","kosomk","kosomak","ksomk","kosomik","zebi","zbi","sharmoota","sharmota","sharmuta","sharmouta","4armoo6a","gahba","qahba","q7ba","ga7ba","9a7ba","manyak","manyook","mnyok","khawal","a7a","khara","idiot","stupid","moron","retard","dumbass"].map(fold);
  // أسماء حيوانات: عادية كجواب أو كلمة باللعب، وتنمنع كاسم لاعب أو لو انقالت لأحد («يا حمار»، «انت كلب»)
  const ANI=["كلب","كلبه","كلاب","حمار","حماره","حمير","حيوان","خنزير","خنزيره","خنازير","تيس","بقره","ثور","قرد","قرده","جحش","dog","donkey","pig","monkey"].map(fold);
  const CALL=new Set(["يا","انت","انتي","انته","انتا","انتو","انتم","انتوا","ولد","ابن","بنت","وجه","ya","enta","inta","ent","enti","you","u","ur"].map(fold));
  const INSF=new Set(INS),ANIF=new Set(ANI),MANY=[...INSF,...ANIF,...WF,...RF].filter(w=>w.length>=3&&/^[\u0621-\u064A]+$/.test(w));
  const strip=f=>{const o=[f];for(const p of["ال","يا","وال","و","يال"])if(f.startsWith(p)&&f.length-p.length>1)o.push(f.slice(p.length));return o};
  // «ق7بة» و«حم*ر»: رقم أو رمز مكان حرف عربي
  function masked(w){
    const x=String(w).replace(/[\u064B-\u065F\u0640]/g,"");if(!/[\u0621-\u064A].*[0-9*#@$_]|[0-9*#@$_].*[\u0621-\u064A]/.test(x)||(x.match(/[\u0621-\u064A]/g)||[]).length<2)return null;
    const parts=x.split(/[0-9*#@$_]+/).map(fold);const inner=parts.length>1&&parts[0]&&parts[parts.length-1];if(!inner)return null;
    const re=new RegExp("^(?:ال|يا|و)?"+parts.join("[\\u0621-\\u064A]?")+"$");return MANY.find(m=>re.test(m))||null}
  function hit(w,call,name){
    const v=strip(fold(w));if(!v[0])return false;
    if(/^[^\p{L}\p{N}]*5ara[^\p{L}\p{N}]*$/iu.test(w))return true; // قبل fold، لأنه يقلب 5 إلى s ويمسك اسم Sara
    if(v.some(f=>INSF.has(f)))return true;
    if(v.some(f=>ANIF.has(f))&&(name||call||/^يا/.test(v[0])))return true;
    const m=masked(w);return!!m}
  const LINK=/(?:https?:\/\/|www\.)\S+|[a-z0-9-]+\s?\.\s?(?:com|net|org|io|me|gg|sa|app|link|tv|ly|xyz|site|online|live)(?![a-z0-9])\S*/gi;
  const HANDLE=/@[\p{L}\p{N}_.]{3,}|(?:سنابي|سنابتي|انستقرامي|انستاي|حسابي|تليجرامي|تيليجرامي|سناب|انستا|انستقرام|snap|snapchat|insta|instagram|telegram|discord|ديسكورد|تيليجرام|تلجرام)\s*[:=]?\s*(?=[a-z0-9._-]*[0-9._-])[a-z0-9._-]{4,}|(?:سنابي|حسابي|انستقرامي|my snap|my insta)\s*[:=]?\s*[a-z][a-z0-9._-]{3,}/giu;
  const LAT=s=>s.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const PHONE=/\+?\d(?:[\s.\-_()،,]*\d){7,}/g;
  function hard(s,name){
    let t=LAT(String(s||"")).replace(LINK,"•••").replace(HANDLE,"•••").replace(PHONE,"•••");
    if(name&&t.replace(/\D/g,"").length>5)return"•••";
    // حروف متفرقة: «ك ل ب»
    t=t.replace(/(^|[^\p{L}\p{N}])([\p{L}\p{N}](?:[\s.\-_*،,]+[\p{L}\p{N}](?![\p{L}\p{N}])){2,})/gu,(m,b,w)=>{const j=w.replace(/[^\p{L}\p{N}]/gu,"");return badWord(j)||hit(j,true,true)?b+"•••":m});
    const a=t.split(/(\s+)/);let prev="";
    for(let i=0;i<a.length;i++){const w=a[i];if(!w||/^\s+$/.test(w))continue;const f=fold(w);
      if(hit(w,CALL.has(prev),name)||prev==="كل"&&(f==="تبن"||f==="زق")||prev==="اقتل"&&f==="نفسك")a[i]="•••";
      prev=f}
    return a.join("")}
  const isBad=(s,lvl)=>bad(s)||!!lvl&&hard(s,lvl==="name").includes("•••")&&!String(s).includes("•••");
  function filter(s,lvl){
    if(!lvl)return clean(s);
    if(lvl==="name")return isBad(s,"name")?"":String(s||"");
    const h=hard(clean(s));return h.includes("•••")?h:clean(s)}

  // ===== عداد تنازلي =====
  function cd(ms){return`<b data-mmend="${Date.now()+Math.max(0,ms)}">${Math.ceil(Math.max(0,ms)/1000)}</b>`}
  setInterval(()=>{document.querySelectorAll("[data-mmend]").forEach(el=>{const v=String(Math.max(0,Math.ceil((+el.dataset.mmend-Date.now())/1000)));if(el.textContent!==v)el.textContent=v})},250);

  // ===== الواجهة =====
  const css=`.mm-ov{position:fixed;inset:0;z-index:9999;background:rgba(5,0,20,.72);display:grid;place-items:center;padding:16px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.mm-box{width:100%;max-width:380px;background:var(--card,#fff);color:var(--ink,#111);border:1px solid var(--line,rgba(0,0,0,.15));border-radius:22px;padding:20px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.5)}
.mm-box h2{margin:0 0 6px;font-size:26px}.mm-box p{margin:6px 0}.mm-mute{opacity:.75;font-size:15px}
.mm-box input{width:100%;box-sizing:border-box;font:inherit;font-size:20px;padding:12px;border-radius:14px;border:2px solid var(--line,#ccc);background:rgba(255,255,255,.08);color:inherit;text-align:center;margin:8px 0}
.mm-box button{width:100%;font:inherit;font-weight:800;font-size:19px;padding:13px;border-radius:14px;border:0;margin-top:8px;cursor:pointer}
.mm-go{background:var(--acc,#e2462f);color:#fff}.mm-x{background:transparent!important;color:inherit!important;opacity:.8;text-decoration:underline;box-shadow:none!important;border:0!important;transform:none!important}
.mm-err{color:#ff6b6b;font-weight:700}.mm-n{font-size:44px;font-weight:900;line-height:1.1}
.mm-spin{width:46px;height:46px;margin:6px auto 10px;border-radius:50%;border:5px solid rgba(127,127,127,.3);border-top-color:var(--acc,#e2462f);animation:mmspin 1s linear infinite}
@keyframes mmspin{to{transform:rotate(360deg)}}`;
  let styled=false;
  // كل رقم يطلع في الشاشة بالإنجليزي، حتى لو السؤال أو اسم اللاعب مكتوب بأرقام عربية
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/(\d)٫(?=\d)/g,"$1.").replace(/(\d)٬(?=\d)/g,"$1,").replace(/٪/g,"%");
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const AR=n=>String(n);
  const rid=()=>Math.random().toString(36).slice(2,12);
  const ensureCss=()=>{if(!styled){const st=document.createElement("style");st.textContent=css;document.head.append(st);styled=true}};
  // البحث وإعلانات اللوبي تمشي على السيرفرات العامة المجانية بس (emqx وhivemq)، عشان ما تاكل
  // حصة السيرفرات اللي نوزع عليها الغرف ولا تدف الغرف لـ Cloudflare. الغرف نفسها تبقى على توزيعها.
  function conn(o,onMsg){
    const cs=[],pubOnly=o.brokers.filter(u=>u!=="route:hosted");
    for(const url of pubOnly.length?pubOnly:o.brokers){
      let c;try{c=mqtt.connect(url,{clientId:"mm_"+rid(),clean:true,reconnectPeriod:2500,connectTimeout:8000,keepalive:30})}catch(e){continue}
      c.on("connect",()=>{c.subscribe(o.ns+"mm/+",{qos:0})});
      c.on("message",(t,p)=>{let m;try{m=JSON.parse(p.toString())}catch(e){return}if(m&&typeof m==="object")onMsg(t.slice((o.ns+"mm/").length),m)});
      c.on("error",()=>{});cs.push(c);
    }
    // احتياط: لو ما اشتغل ولا سيرفر عام خلال ثانيتين ونص، نستخدم توزيع الغرف العادي
    if(pubOnly.length&&o.brokers.includes("route:hosted"))setTimeout(()=>{if(cs.some(c=>c.connected))return;
      try{const c=mqtt.connect("route:hosted",{clientId:"mm_"+rid(),clean:true,reconnectPeriod:2500,connectTimeout:8000,keepalive:30});
        c.on("connect",()=>{c.subscribe(o.ns+"mm/+",{qos:0})});c.on("message",(t,p)=>{let m;try{m=JSON.parse(p.toString())}catch(e){return}if(m&&typeof m==="object")onMsg(t.slice((o.ns+"mm/").length),m)});c.on("error",()=>{});cs.push(c)}catch(e){}},2500);
    return{up:()=>cs.some(c=>c.connected),pub:(sub,obj)=>{const p=JSON.stringify(obj);cs.forEach(c=>{if(c.connected)try{c.publish(o.ns+"mm/"+sub,p,{qos:0,retain:false})}catch(e){}})},
      end:()=>setTimeout(()=>cs.forEach(c=>{try{c.end(true)}catch(e){}}),300)};
  }
  const okAd=m=>/^\d{5}$/.test(m.code)&&typeof m.n==="number"&&typeof m.max==="number"&&typeof m.t==="number";

  // ===== إحصائيات الأونلاين (GoatCounter)، للتقرير اليومي =====
  // «بحث عن لاعبين» كل ما أحد يدوّر، و«أونلاين: لقى ناس» مرة لكل بحث أول ما يصير معه أحد باللوبي. الفرق بينهم = اللي ما لقوا.
  // «أونلاين: غرفة جديدة» و«أونلاين: بدأ اللعب» مرة لكل غرفة، و«أونلاين: اندمج» لو غرفة فاضية انضمت لثانية.
  const seg=location.pathname.replace(/\/index\.html$/,"/").split("/").filter(Boolean).pop()||"";
  const gname=()=>seg==="top10"?"توب ١٠":(NG.find(x=>x.id===seg)||{}).n||seg;
  const stat=(e,once)=>{try{window.FX&&FX.track&&FX.track(gname()+" · "+e,once)}catch(x){}};
  const SK="mm_searching";
  const searching=on=>{try{if(on)sessionStorage.setItem(SK,seg);else sessionStorage.removeItem(SK)}catch(x){}};
  function statFound(){try{if(sessionStorage.getItem(SK)!==seg)return}catch(x){return}searching(false);stat("أونلاين: لقى ناس")}

  // ===== البحث: ندور لوبي مفتوح، ولو ما فيه نفتح واحد =====
  let cur=null;
  function find(o){
    stop();ensureCss();
    const ov=document.createElement("div");ov.className="mm-ov";document.body.append(ov);
    const S={o,ov,ads:{},done:false,net:null,timers:[]};cur=S;
    const close=()=>{if(cur===S)stop()};
    ov.addEventListener("click",e=>{if(e.target===ov&&!S.net)close()});
    function askName(err){
      ov.innerHTML=`<form class="mm-box"><h2>🎲 العب مع ناس</h2><p class="mm-mute">ندخلك لوبي مع ناس يبحثون الحين، ولو ما فيه أحد تفتح لوبي وتصير قائده.</p>
<input id="mmName" maxlength="18" autocomplete="off" placeholder="اسمك باللعبة" value="${esc(o.name||"")}" required>
${err?`<p class="mm-err">${esc(err)}</p>`:""}<p class="mm-mute">لا تكتب اسمك الحقيقي أو أي معلومة عنك. احترم الباقين.</p>
<button class="mm-go" type="submit">ابحث عن لاعبين</button><button class="mm-x" type="button" data-mmx>إلغاء</button></form>`;
      const inp=ov.querySelector("#mmName");if(!o.name)setTimeout(()=>inp.focus(),50);
      ov.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const n=inp.value.trim().slice(0,18);if(!n)return;
        if(isBad(n,"name"))return askName("اختار اسم ثاني، هذا الاسم ما ينفع");o.name=n;search()});
      ov.querySelector("[data-mmx]").addEventListener("click",close);
    }
    function search(){
      ov.innerHTML=`<div class="mm-box"><div class="mm-spin"></div><h2>${o.t?o.t.find:"ندوّر على لوبي…"}</h2><p class="mm-mute">${o.game?esc(o.game)+" · ":""}ثواني بس</p><button class="mm-x" type="button" data-mmx>إلغاء</button></div>`;
      ov.querySelector("[data-mmx]").addEventListener("click",close);
      S.net=conn(o,(sub,m)=>{if(sub!=="o"||!okAd(m))return;if(m.open)S.ads[m.code]={...m,seen:Date.now()};else delete S.ads[m.code]});
      // نسأل «فيه لوبي؟» واللوبيات المفتوحة ترد على طول، فما نحتاج إعلانات كثيرة
      S.timers.push(setTimeout(()=>S.net.pub("q",{q:1}),700),setTimeout(()=>S.net.pub("q",{q:1}),1700),setTimeout(()=>S.net.pub("q",{q:1}),3300),setTimeout(()=>S.net.pub("q",{q:1}),4300),setTimeout(decide,5200));
      window.FX&&FX.track&&FX.track((o.game||"")+" · بحث عن لاعبين");searching(true);
    }
    function decide(){
      if(S.done)return;const now=Date.now();
      const list=Object.values(S.ads).filter(a=>now-a.seen<6000&&a.n<a.max).sort((a,b)=>b.n-a.n||a.t-b.t);
      S.done=true;const name=o.name;
      ov.innerHTML=`<div class="mm-box"><h2>${list.length?(o.t?o.t.got:"لقينا لوبي! 🎉"):(o.t?o.t.none:"فتحنا لك لوبي 🎉")}</h2><p>${list.length?"ندخلك…":(o.t?o.t.noneP:"أنت القائد. أول ما يدخل أحد تقدرون تسولفون وتبدون.")}</p></div>`;
      setTimeout(()=>{if(cur===S)stop()},900);
      window.FX&&FX.sound&&FX.sound("good");
      if(list.length)o.onJoin(list[0].code,name);
      else o.onHost(String(10000+Math.floor(Math.random()*90000)),name);
    }
    S.stop=()=>{S.timers.forEach(clearTimeout);S.net&&S.net.end();ov.remove()};
    if(o.auto&&o.name&&!isBad(o.name,"name"))search();else askName();
  }
  function stop(){if(cur){const s=cur;cur=null;s.stop()}}

  // ===== المضيف يعلن لوبيه =====
  // ولو هو لحاله وشاف لوبي ثاني مفتوح أقدم منه أو فيه ناس، يندمج فيه (عشان اثنين بحثوا بنفس اللحظة ما يتفرقون)
  let adv=null;
  function advertise(o){
    unadvertise();const A={o,merged:false,ads:{}};adv=A;
    try{const g=o.get();if(g)stat("أونلاين: غرفة جديدة",g.code)}catch(e){}
    A.net=conn(o,(sub,m)=>{if(sub==="q"){if(Date.now()-(A.lastQ||0)>800){A.lastQ=Date.now();tick()}return}
      if(sub!=="o"||!okAd(m)||A.merged)return;let me;try{me=o.get()}catch(e){return}if(!me||m.code===me.code)return;
      if(!m.open||m.n>=m.max||!me.open||me.n!==1)return;
      if(m.n>1||m.t<me.t){A.merged=true;try{A.net.pub("o",{...me,open:false})}catch(e){}unadvertise();stat("أونلاين: اندمج",me.code);o.onMerge(m.code)}});
    const tick=()=>{let me;try{me=o.get()}catch(e){return}if(!me)return;
      if(me.open||A.wasOpen)A.net.pub("o",{code:me.code,n:me.n,max:me.max,t:me.t,open:!!me.open&&me.n<me.max});A.wasOpen=me.open};
    // إعلان كل ١٠ ثواني بس (عشان الدمج ولو اللوبي تقفل)، والباقي رد على اللي يسأل
    A.timer=setInterval(tick,10000);setTimeout(tick,600);
    return A;
  }
  function unadvertise(){if(adv){clearInterval(adv.timer);adv.net.end();adv=null}}

  // ===== قائمة الغرف المفتوحة (1v1) =====
  // o: {ns,brokers,get(),ok(ad),onList(list)}. get() ترجع غرفتي {code,n,max,t,open,...} أو null.
  // الغرفة تعلن كل ٥ ثواني وترد على اللي يفتح القائمة، وتنشال لما تتقفل، أو لو سكت صاحبها ١٤ ثانية
  // قبل ما تنشال تقعد ثانية وفيها end: "ok" صاحبها لقى خصم، "gone" طلع. إعلان القفل فيه w (1 لقى، 0 طلع)
  const T_END=1000;
  function board(o){
    let ads={},lastQ=0,open=null,key="",lastEx=Date.now();const t0=Date.now(),told=new Set(),ended={};
    const list=()=>Object.values(ads).sort((a,b)=>a.t-b.t).slice(0,30);
    const emit=()=>{const l=list(),k=l.map(a=>a.code+a.g+a.nm+(a.end||"")).join("|");if(k!==key){key=k;o.onList(l)}};
    const finish=(c,end)=>{const a=ads[c];if(!a||a.end)return;a.end=end;setTimeout(()=>{if(ads[c]===a){delete ads[c];emit()}},T_END)};
    const net=conn(o,(sub,m)=>{
      if(sub==="q"){if(Date.now()-lastQ>800){lastQ=Date.now();tick()}return}
      if(sub!=="o"||!okAd(m))return;const me=o.get();if(me&&me.code===m.code)return;
      // الإعلان يوصل من سيرفرين، فالمتأخر منهم ما يرجّع غرفة توها تقفلت
      if(m.open&&m.n<m.max){if(Date.now()-(ended[m.code]||0)<3000)return;if(!ads[m.code]&&Object.keys(ads).length>=60)return;const a=o.ok(m);if(a)ads[m.code]={...a,code:m.code,t:m.t,seen:Date.now()}}
      else{ended[m.code]=Date.now();if(m.w===1||m.w===0)finish(m.code,m.w?"ok":"gone");else if(ads[m.code]&&!ads[m.code].end)delete ads[m.code]}
      emit()});
    const shut=()=>{if(open){const me=o.get();net.pub("o",{...open,open:false,w:me&&me.code===open.code&&!me.open?1:0});open=null}};
    const tick=()=>{const me=o.get();if(!me||!me.open||open&&open.code!==me.code)shut();
      if(me&&me.open){open=me;net.pub("o",me);if(!told.has(me.code)){told.add(me.code);stat("أونلاين: غرفة جديدة",me.code)}}};
    const ask=()=>net.pub("q",{q:1}),ts=[600,1700,3300].map(d=>setTimeout(()=>{ask();tick()},d));
    const iv=setInterval(tick,5000),ex=setInterval(()=>{const now=Date.now(),slept=now-lastEx>4000;lastEx=now;let quiet=false;
      for(const k in ads){const a=ads[k];if(a.end)continue;
        // جوالي أنا كان مقفول: نعطي الغرف 4 ثواني ترد قبل ما نقول إن صاحبها طلع
        if(slept)a.seen=Math.max(a.seen,now-10000);
        const age=now-a.seen;if(age>14000){if(net.up())finish(k,"gone");else delete ads[k]}
        else if(age>9000&&a.asked!==a.seen){a.asked=a.seen;quiet=true}}
      if(quiet)ask();emit()},1000);
    const vis=()=>{if(document.visibilityState==="visible"){ask();tick()}};
    document.addEventListener("visibilitychange",vis);addEventListener("pagehide",shut);
    return{list,tick,drop:c=>{delete ads[c];emit()},ready:()=>Date.now()-t0>4000,
      end(){shut();ts.forEach(clearTimeout);clearInterval(iv);clearInterval(ex);document.removeEventListener("visibilitychange",vis);removeEventListener("pagehide",shut);net.end()}};
  }

  // ===== اللوبي عند المضيف =====
  const SEEN={};
  function lobbyAct(H,a){
    if(!H||!H.mm||typeof a.pid!=="string")return null;SEEN[a.pid]=Date.now();
    if(a.k!=="rdy")return null;
    if(H.phase!=="lobby"||a.pid===H.host||!H.players.some(x=>x.pid===a.pid))return"ok";
    if(a.v!==0&&a.v!==1)return"ok";
    if(H.mm.rd[a.pid]===a.v)return"ok";H.mm.rd[a.pid]=a.v;return"commit";
  }
  function lobbyTick(o){
    const H=o.H,m=H.mm,now=Date.now();
    for(const p of o.ids){if(p===H.host||String(p).startsWith("l"))continue;if(!SEEN[p])SEEN[p]=now;if(now-SEEN[p]>15000){delete m.rd[p];o.remove(p);return o.commit()}}
    const ids=o.ids,n=ids.length,rd=ids.filter(p=>p===H.host||m.rd[p]===1).length;
    let want=0;if(n>=m.min){if(rd===n)want=3000;else if(rd*2>n)want=30000}
    if(!want){if(H.nextAt||m.w){H.nextAt=0;m.w=0;o.commit()}return}
    if(m.w!==want){m.w=want;H.nextAt=H.nextAt?Math.min(H.nextAt,now+want):now+want;return o.commit()}
    if(now>=H.nextAt){H.nextAt=0;m.w=0;stat("أونلاين: بدأ اللعب",H.code);o.start()}
  }
  function lobbyHtml(o){
    const s=o.s,m=s.mm,ids=s.players.map(x=>x.pid),n=ids.length,mine=m.rd[o.me];
    if(n>1&&ids.includes(o.me))statFound();
    const row=p=>{const r=p===s.host?1:m.rd[p];return`<li><span class="nm">${esc(o.nameOf(p))}${p===o.me?' <span class="you">أنت</span>':""}${p===s.host?' <span class="mute">(القائد)</span>':""}</span><span>${r===1?"✅ جاهز":r===0?"⏳ ينتظر ناس":"… ما اختار"}</span></li>`};
    const rd=ids.filter(p=>p===s.host||m.rd[p]===1).length;
    const status=n<m.min?`ننتظر ${m.min-n===1?"لاعب واحد":(m.min-n)+" لاعبين"} على الأقل عشان تبدون`:o.ms>0?`اللعب يبدأ بعد ${cd(o.ms)} ثانية`:`لما يجهز أكثر من نصكم يبدأ العد`;
    return`<div class="card" style="text-align:center"><h2>🎲 لوبي عشوائي · ${n} من ${m.max}</h2><p class="mute" style="margin:2px 0 8px">${status}</p>
${o.isHost?`<p class="mute" style="font-size:15px">أنت القائد وجاهز. اللي يدخلون يختارون: ينتظرون ناس أكثر، أو يبدون.</p>`:`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="wide" data-mmrdy="0" style="flex:1;${mine===0?"outline:3px solid currentColor":""}">${mine===0?"✓ ":""}⏳ نبي ننتظر ناس</button><button class="go" data-mmrdy="1" style="flex:1;${mine===1?"outline:3px solid #fff":""}">${mine===1?"✓ ":""}أنا جاهز، يلا نبدأ</button></div>`}
<ul class="list" style="text-align:start">${ids.map(row).join("")}</ul><p class="mute" style="font-size:14px;margin-bottom:0">${rd} من ${n} جاهزين · 💬 تقدرون تسولفون من زر الشات</p></div>`;
  }

  // ===== تصويت «وش نلعب بعدها؟» لما تخلص اللعبة =====
  // المضيف يفتح التصويت (nextOpen)، والكل يصوّت على لعبة أو يعيد نفسها، وصوت كل واحد يطلع للكل.
  // لو اتفقوا نمشي على طول. لو اختلفوا ياخذون ٢٠ ثانية يتفقون فيها (والشات شغّال)، وبعدها تفوز الأغلبية، والقائد يحسم التعادل.
  // H.nv={v:{pid:لعبة},dl:0|1,go:null|{g,code}}، ووقته بـ H.nextAt مثل باقي العدادات
  const NG=[{id:"top10",i:"🔟",n:"توب 10",min:2},{id:"bara",i:"🕵️",n:"الدخيل",min:3},{id:"jaras",i:"🔔",n:"الجرس",min:2},{id:"saar",i:"🏷️",n:"خمّن السعر",min:2},{id:"tabiqhum",i:"🤝",n:"طابق أو اختلف",min:3},{id:"talmiha",i:"💡",n:"كود نيمز",min:4},{id:"sitmiya",i:"❓",n:"سؤال وجواب",min:2},{id:"qool",i:"🤐",n:"قول بس لا تقول",min:4}];
  const NVOTE=30000,NAGREE=20000,NGO=2500;
  const ngame=g=>NG.find(x=>x.id===g);
  function nextOpen(H){H.nv={v:{},dl:0,go:null};H.nextAt=Date.now()+NVOTE}
  function nextAct(H,a){
    if(!a||a.k!=="nv")return null;if(!H.nv||H.nv.go||!ngame(a.g))return"ok";
    if(H.nv.v[a.pid]===a.g)return"ok";H.nv.v[a.pid]=a.g;SEEN[a.pid]=Date.now();return"commit";
  }
  // o={H, ids, cur:"top10"|"bara"|"jaras", commit, again(), go(g,code)}
  function nextTick(o){
    const H=o.H,nv=H.nv,now=Date.now(),ids=o.ids,n=ids.length;
    if(nv.go){if(now>=H.nextAt){H.nextAt=0;o.go(nv.go.g,nv.go.code)}return}
    const ok=g=>{const x=ngame(g);return!!x&&n>=x.min};
    const vs=ids.map(p=>nv.v[p]).filter(ok),all=vs.length>=n,same=vs.length>0&&vs.every(g=>g===vs[0]);
    const decide=g=>{
      if(!ok(g))g=o.cur;
      if(g===o.cur){H.nv=null;H.nextAt=0;return o.again()}
      nv.go={g,code:String(10000+Math.floor(Math.random()*90000))};H.nextAt=now+NGO;return o.commit();
    };
    if(all&&same)return decide(vs[0]);
    if(all&&!nv.dl){nv.dl=1;H.nextAt=Math.min(H.nextAt||Infinity,now+NAGREE);return o.commit()}
    if(now<H.nextAt)return;
    if(!nv.dl&&vs.length&&!same){nv.dl=1;H.nextAt=now+NAGREE;return o.commit()}
    if(same)return decide(vs[0]);
    // خلص الوقت: الأغلبية تفوز، ولو تعادلوا يحسمها صوت القائد، ولو ما صوّت نعيد نفس اللعبة
    const c={};vs.forEach(g=>c[g]=(c[g]||0)+1);const mx=Math.max(0,...Object.values(c)),tops=Object.keys(c).filter(g=>c[g]===mx);
    const lead=nv.v[H.host];
    decide(tops.length===1?tops[0]:tops.includes(lead)?lead:o.cur);
  }
  // رابط اللعبة الجاية. الكل يروح لنفس الكود، والقائد يفتح الغرفة فيه
  function nextUrl(g,code,name,host){
    const q=new URLSearchParams(location.search),b=q.get("broker");
    return`../${g}/?mmgo=${code}&nm=${encodeURIComponent(name||"")}${host?"&mmh=1":""}${b?"&broker="+encodeURIComponent(b):""}`;
  }
  let nvGone=0;
  function nextGo(g,code,name,host){if(nvGone)return;nvGone=1;window.Chat&&Chat.carry(g,code);location.href=nextUrl(g,code,name,host)}
  // o={s, me, isHost, nameOf, ms, cur, name}  (اللاعب يروح للعبة الجاية من هنا بعد ما يروح القائد)
  function nextHtml(o){
    const s=o.s,nv=s.nv,ids=s.players.map(x=>x.pid),n=ids.length,mine=nv.v[o.me];
    if(nv.go){
      if(!o.isHost&&!nvGone)setTimeout(()=>nextGo(nv.go.g,nv.go.code,o.name,false),o.ms+1500);
      const x=ngame(nv.go.g);return`<div class="card pop" style="text-align:center"><h2>${x.i} رايحين لـ${esc(x.n)}</h2><p class="mute dots">ننقلكم كلكم مع بعض</p></div>`;
    }
    const btn=x=>{const off=n<x.min,me=mine===x.id,cnt=ids.filter(p=>nv.v[p]===x.id).length;
      return`<button class="${me?"go":"wide"}" data-nv="${x.id}" ${off?"disabled":""} style="margin:4px 0">${x.id===o.cur?"🔁 نعيد "+esc(x.n):x.i+" "+esc(x.n)}${off?` <span style="font-size:14px">(تبي ${x.min} لاعبين)</span>`:cnt?` · ${cnt}`:""}</button>`};
    const opts=[ngame(o.cur),...NG.filter(x=>x.id!==o.cur)];
    const row=p=>{const v=ngame(nv.v[p]);return`<li><span class="nm">${esc(o.nameOf(p))}${p===o.me?' <span class="you">أنت</span>':""}${p===s.host?' <span class="mute">(القائد)</span>':""}</span><span>${v?(v.id===o.cur?"🔁 نعيدها":v.i+" "+esc(v.n)):"🤔 ما صوّت"}</span></li>`};
    const status=nv.dl?`اختلفتوا! عندكم ${cd(o.ms)} ثانية تتفقون، وبعدها تفوز الأغلبية، ولو تعادلتوا يحسمها القائد`:`صوّتوا، باقي ${cd(o.ms)} ثانية`;
    return`<div class="card pop" style="text-align:center"><h2>🗳️ وش نلعب الحين؟</h2><p class="mute" style="margin:2px 0 8px">${status}</p>
${opts.map(btn).join("")}
<ul class="list" style="text-align:start;margin-top:10px">${ids.map(row).join("")}</ul><p class="mute" style="font-size:14px;margin-bottom:0">💬 تناقشوا من زر الشات · لو اتفقتوا كلكم نمشي على طول</p></div>`;
  }

  window.Match={board,find,stop,advertise,unadvertise,advertising:()=>!!adv,lobbyAct,lobbyTick,lobbyHtml,clean:filter,bad:isBad,cd,nextOpen,nextAct,nextTick,nextHtml,nextGo};
})();
