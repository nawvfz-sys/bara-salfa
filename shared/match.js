/* البحث عن لاعبين عشوائيين + فلتر الكلمات.
   ينضاف بعد mqtt.min.js و rooms/client.js.

   Match.find({ns, game, brokers, name, min, max, onMatch(code, isHost, pids, name)})
     يفتح نافذة: الاسم ثم «ابحث». اللي يبحثون بنفس اللعبة يتجمعون بغرفة انتظار
     (ns+"mm")، وأقدم واحد فيهم يقرر: لما يكتمل max أو يمر وقت بعد ما يوصلون min
     يسوي كود غرفة ويرسله للمختارين. هو يصير المضيف، والباقين يدخلون بالكود.
   Match.clean(text)  يبدل الكلمات البذيئة بـ •••
   Match.bad(text)    true لو فيها كلمة بذيئة
   Match.cd(ms)       عداد تنازلي (ثواني) يتحدث لحاله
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

  let cur=null; // البحث الشغال
  function find(o){
    stop();
    if(!styled){const st=document.createElement("style");st.textContent=css;document.head.append(st);styled=true}
    const ov=document.createElement("div");ov.className="mm-ov";document.body.append(ov);
    const S={o,ov,clients:[],peers:{},pid:rid(),t0:0,done:false,seenM:new Set(),minAt:0,joinedAt:0,timers:[]};
    cur=S;
    const close=()=>{if(cur===S)stop()};
    ov.addEventListener("click",e=>{if(e.target===ov&&!S.t0)close()});
    function askName(err){
      ov.innerHTML=`<form class="mm-box"><h2>🎲 العب مع ناس</h2><p class="mm-mute">ندخلك غرفة مع لاعبين عشوائيين يبحثون الحين.</p>
<input id="mmName" maxlength="18" autocomplete="off" placeholder="اسمك باللعبة" value="${esc(o.name||"")}" required>
${err?`<p class="mm-err">${esc(err)}</p>`:""}<p class="mm-mute">لا تكتب اسمك الحقيقي أو أي معلومة عنك. احترم الباقين.</p>
<button class="mm-go" type="submit">ابحث عن لاعبين</button><button class="mm-x" type="button" data-mmx>إلغاء</button></form>`;
      const inp=ov.querySelector("#mmName");if(!o.name)setTimeout(()=>inp.focus(),50);
      ov.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const n=inp.value.trim().slice(0,18);if(!n)return;
        if(bad(n))return askName("اختار اسم ثاني، هذا الاسم ما ينفع");o.name=n;search()});
      ov.querySelector("[data-mmx]").addEventListener("click",close);
    }
    function draw(){
      if(S.done)return;const n=alive().length,need=o.min||2;
      ov.innerHTML=`<div class="mm-box"><div class="mm-spin"></div><h2>ندوّر على لاعبين…</h2>
<div class="mm-n">${AR(n)}</div><p>${n>=need?"اكتمل العدد، نجهز الغرفة…":`يبحثون الحين، نحتاج ${AR(need)} على الأقل`}</p>
<p class="mm-mute">${o.game?esc(o.game)+" · ":""}خلك بالصفحة، أول ما يكتمل العدد تدخل الغرفة لحالك.</p>
<button class="mm-x" type="button" data-mmx>إلغاء البحث</button></div>`;
      ov.querySelector("[data-mmx]").addEventListener("click",close);
    }
    const alive=()=>{const now=Date.now();return Object.values(S.peers).filter(p=>now-p.seen<7000).sort((a,b)=>a.t0-b.t0||(a.pid<b.pid?-1:1))};
    const pub=(sub,obj)=>{const p=JSON.stringify(obj);S.clients.forEach(c=>{if(c.connected)try{c.publish(o.ns+"mm/"+sub,p,{qos:0,retain:false})}catch(e){}})};
    function hb(){if(S.done)return;S.peers[S.pid]={pid:S.pid,n:o.name,t0:S.t0,seen:Date.now()};pub("p",{pid:S.pid,n:o.name,t0:S.t0})}
    function decide(){
      if(S.done)return;const list=alive(),need=o.min||2,max=o.max||8,now=Date.now();
      if(list.length>=need){if(!S.minAt)S.minAt=now}else S.minAt=0;
      draw();
      // المسؤول: أقدم واحد يبحث، وبعد ما يكون شاف الغرفة ٣ ثواني على الأقل
      if(!list.length||list[0].pid!==S.pid||now-S.joinedAt<3000)return;
      if(list.length>=max||(S.minAt&&now-S.minAt>=(o.wait||8000))){
        const pick=list.slice(0,max).map(p=>p.pid),code=String(10000+Math.floor(Math.random()*90000)),id=rid();
        const m={id,code,pids:pick,host:S.pid};S.seenM.add(id);
        pub("m",m);setTimeout(()=>pub("m",m),600);setTimeout(()=>pub("m",m),1400);
        matched(code,true,pick);
      }
    }
    function onMsg(t,p){
      let m;try{m=JSON.parse(p.toString())}catch(e){return}if(!m||typeof m!=="object")return;
      const sub=t.slice((o.ns+"mm/").length);
      if(sub==="p"&&typeof m.pid==="string"&&m.pid!==S.pid&&typeof m.t0==="number"){S.peers[m.pid]={pid:m.pid,n:String(m.n||"").slice(0,18),t0:m.t0,seen:Date.now()}}
      else if(sub==="x"&&typeof m.pid==="string")delete S.peers[m.pid];
      else if(sub==="m"&&m.id&&Array.isArray(m.pids)&&!S.seenM.has(m.id)){
        S.seenM.add(m.id);
        if(m.pids.includes(S.pid)&&/^\d{5}$/.test(m.code))return matched(m.code,false,m.pids);
        m.pids.forEach(x=>delete S.peers[x]);
      }
    }
    function search(){
      S.t0=Date.now();S.joinedAt=Date.now();draw();
      for(const url of o.brokers){
        let c;try{c=mqtt.connect(url,{clientId:"mm_"+rid(),clean:true,reconnectPeriod:2500,connectTimeout:8000,keepalive:30})}catch(e){continue}
        c.on("connect",()=>{c.subscribe(o.ns+"mm/+",{qos:0});setTimeout(hb,300)});
        c.on("message",onMsg);c.on("error",()=>{});
        S.clients.push(c);
      }
      S.timers.push(setInterval(hb,2000),setInterval(decide,1000));
      window.FX&&FX.track&&FX.track((o.game||"")+" · بحث عن لاعبين");
    }
    function matched(code,isHost,pids){
      if(S.done)return;S.done=true;
      ov.innerHTML=`<div class="mm-box"><h2>لقينا لاعبين! 🎉</h2><p>ندخلك الغرفة…</p></div>`;
      // نخلي الاتصال شوي عشان رسالة الغرفة توصل للكل، بعدين نسكر
      setTimeout(()=>ov.remove(),isHost?700:1200);setTimeout(()=>{if(cur===S)stop()},isHost?2000:1300);
      window.FX&&FX.sound&&FX.sound("good");
      setTimeout(()=>o.onMatch(code,isHost,pids,o.name),isHost?0:1200);
    }
    S.stop=()=>{S.timers.forEach(clearInterval);if(!S.done&&S.t0)pub("x",{pid:S.pid});const cs=S.clients;S.clients=[];setTimeout(()=>cs.forEach(c=>{try{c.end(true)}catch(e){}}),200);ov.remove()};
    if(o.auto&&o.name&&!bad(o.name))search();else askName();
  }
  function stop(){if(cur){const s=cur;cur=null;s.stop()}}
  window.Match={find,stop,clean,bad,cd};
})();
