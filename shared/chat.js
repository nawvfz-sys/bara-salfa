/* شات الغرفة: «الكل» لكل اللي بالغرفة، و«فريقي» لفريقك بس (لو اللعبة فيها فرق).
   الرسائل تمشي على نفس اتصال اللعبة بموضوع <ns>/<code>/chat، وكل جوال يعرضها.
   Chat.attach({pub, me, team, nameOf, active})
     pub(obj)     ينشر الرسالة بموضوع chat بالغرفة
     me()         {pid,name}
     team()       رقم فريقي أو null لو ما فيه فرق
     nameOf(pid)  اسم اللاعب من حالة الغرفة (عشان محد ينتحل اسم غيره)
     active()     true لما يكون داخل غرفة أونلاين
     people()     أرقام اللاعبين في اللعب العشوائي، وnull مع الأصحاب. لو فيه: الفلتر أشد، ويطلع بلاغ على اللاعب
     g            اسم مجلد اللعبة (للبلاغ)
     canAll()     (اختياري) false لو «الكل» مقفول الحين، مثل الليل بالمافيا: يبقى «فريقي» بس
     noSend()     (اختياري) نص لو ممنوع أكتب الحين، مثل قائد كود نيمز وقت اللوحة: يقرأ الشات ويطلع له النص مكان خانة الكتابة
   Chat.recv(msg) نناديها لما توصل رسالة chat
   Chat.carry(g,code) الغرفة كلها بتنتقل للعبة ثانية (تصويت اللعب العشوائي): الشات يكمّل معهم هناك
   Chat.reset()   يمسح الشات

   كل لعبة صفحة لحالها، فالشات ينحفظ في sessionStorage ويرجع بعد الانتقال أو التحديث طول ما هي نفس السوالف:
   نفس التحدي ونفس الخصم (1v1)، أو نفس الجَمعة، أو نفس الغرفة. غيرها يبدأ شات جديد. */
(function(){
  const MAX=120,KEEP=80;
  let lastCa="",O=null,msgs=[],seen=new Set(),open=false,tab="all",unread={all:0,team:0},mute=new Set(),lastSend=0,room="",draft="",pane=null,note="";
  // conv = السوالف الحالية، next = الغرفة اللي بننتقل لها، old = ناس من اللعبة اللي قبل وأرقامهم تغيّرت (اسم ← الرقم القديم)
  const LOG="ch_log",AGE=3*36e5;let conv="",next="",old=new Map(),popT=0,lastDing=0;
  const REPORT=new URLSearchParams(location.search).get("report")||"https://rooms.playestraha.com/report";
  const WHY=[["talk","🤬 كلام سيء"],["name","🏷️ اسم سيء"],["spam","📢 إزعاج"],["info","🔗 يطلب أو ينشر معلومات خاصة"]];
  const people=()=>{try{return O.people&&O.people()||null}catch(e){return null}};
  // كل رقم يطلع في الشاشة بالإنجليزي، حتى لو السؤال أو اسم اللاعب مكتوب بأرقام عربية
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/(\d)٫(?=\d)/g,"$1.").replace(/(\d)٬(?=\d)/g,"$1,").replace(/٪/g,"%");
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const clean=(s,k)=>window.Match?Match.clean(s,people()?k||"text":""):s;
  const rid=()=>Math.random().toString(36).slice(2,12);
  const css=`.ch-btn[hidden],.ch-p[hidden]{display:none!important}body:has(.dock) .ch-btn{bottom:calc(92px + env(safe-area-inset-bottom))}
.ch-btn{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9000;width:58px;height:58px;border-radius:50%;border:0;font-size:27px;background:var(--acc,#e2462f);color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.4);cursor:pointer;padding:0}
.ch-btn i{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;border-radius:11px;background:#fff;color:#c00;font:800 13px/22px system-ui;font-style:normal;padding:0 5px;box-sizing:border-box}
.ch-btn.new{animation:chnew .5s ease-out 2}@keyframes chnew{40%{transform:scale(1.18) rotate(-8deg)}70%{transform:scale(.96) rotate(5deg)}}
.ch-pop{position:fixed;z-index:9000;max-width:min(280px,calc(100vw - 28px));box-sizing:border-box;pointer-events:none;background:#fff;color:#1d1a16;border:2px solid var(--acc,#e2462f);border-radius:16px 16px 16px 4px;padding:7px 12px;font-weight:700;font-size:15px;line-height:1.4;box-shadow:0 8px 24px rgba(0,0,0,.4);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;animation:chpop .25s ease-out}.ch-pop[hidden]{display:none}.ch-pop b{font-weight:800}
@keyframes chpop{from{opacity:0;transform:translateY(10px)}}@media(prefers-reduced-motion:reduce){.ch-btn.new,.ch-pop{animation:none}}
.ch-p{position:fixed;left:0;right:0;bottom:0;z-index:9001;max-width:560px;margin:0 auto;height:min(86vh,900px);height:min(86dvh,900px);display:flex;flex-direction:column;background:var(--card,#fff);color:var(--ink,#111);border:1px solid var(--line,rgba(0,0,0,.15));border-radius:20px 20px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.5);padding-bottom:env(safe-area-inset-bottom)}
.ch-p.in{animation:chin .2s ease-out}@keyframes chin{from{opacity:.4;transform:translateY(60px)}}.ch-p.mv{transition:transform .2s ease-out}.ch-p.kb{padding-bottom:0}@media(prefers-reduced-motion:reduce){.ch-p.in{animation:none}.ch-p.mv{transition:none}}
.ch-bot{position:fixed;bottom:0;left:0;width:0;height:0;visibility:hidden}
.ch-h{position:relative;flex:none;display:flex;gap:6px;align-items:center;padding:16px 8px 6px 10px;touch-action:none;-webkit-user-select:none;user-select:none}.ch-h::before{content:"";position:absolute;top:6px;left:50%;width:44px;height:5px;margin-left:-22px;border-radius:3px;background:currentColor;opacity:.35}.ch-tabs{flex:1;min-width:0;display:flex;gap:6px}
.ch-h button{font:inherit;font-weight:800;font-size:16px;border:0;border-radius:12px;padding:8px 14px;cursor:pointer;background:rgba(127,127,127,.18);color:inherit;box-shadow:none;margin:0;width:auto}
.ch-h button.on{background:var(--acc,#e2462f);color:#fff}.ch-h .ch-x{position:relative;flex:none;width:56px;height:50px;min-height:0;padding:0;border-radius:16px;background:rgba(127,127,127,.28);font-size:26px;line-height:1;touch-action:none}.ch-x::after{content:"";position:absolute;inset:-14px -8px -6px -10px}
.ch-h b{font-size:11px;background:#fff;color:#c00;border-radius:8px;padding:0 5px;margin-inline-start:4px}
.ch-l{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 14px;font-size:19px;line-height:1.5}
.ch-l p{margin:9px 0;word-wrap:break-word}.ch-l .ch-n{font-weight:800;cursor:pointer}.ch-l .ch-me{opacity:.75}.ch-l .ch-t{font-size:12px;opacity:.6;margin-inline-start:6px;border:1px solid currentColor;border-radius:6px;padding:0 4px}
.ch-e{opacity:.7;text-align:center;font-size:16px;margin-top:20px}
.ch-o{display:flex;align-items:center;gap:8px;margin:8px 0;padding:6px 10px;border-radius:12px;background:rgba(127,127,127,.14)}.ch-o b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ch-l button{font:inherit;font-weight:800;font-size:15px;border:0;border-radius:12px;padding:8px 12px;min-height:42px;cursor:pointer;background:rgba(127,127,127,.22);color:inherit;box-shadow:none;margin:0;width:auto}.ch-l .ch-w{display:block;width:100%;margin:8px 0;font-size:17px;min-height:48px;text-align:start}
.ch-f{display:flex;gap:8px;padding:8px 10px 10px;border-top:1px solid var(--line,rgba(0,0,0,.12))}
.ch-no{margin:0;justify-content:center;text-align:center;font-weight:800;font-size:15px;line-height:1.5}
.ch-f input{flex:1;min-width:0;font:inherit;font-size:18px;padding:12px;border-radius:12px;border:2px solid var(--line,#ccc);background:rgba(255,255,255,.08);color:inherit;margin:0}
.ch-f button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:0 16px;background:var(--acc,#e2462f);color:#fff;cursor:pointer;margin:0;width:auto;box-shadow:none}`;
  let btn,panel,pop,probe,tabsEl,listEl,botEl,shutT=0;
  function ui(){
    if(btn)return;const st=document.createElement("style");st.textContent=css;document.head.append(st);
    btn=document.createElement("button");btn.className="ch-btn";btn.type="button";btn.setAttribute("aria-label","الشات");btn.addEventListener("click",()=>{open=true;clearTimeout(shutT);shutT=0;panel.style.transform="";panel.classList.remove("mv");panel.classList.add("in");draw(true);fit()});
    btn.addEventListener("animationend",()=>btn.classList.remove("new"));
    pop=document.createElement("div");pop.className="ch-pop";pop.hidden=true;pop.setAttribute("role","status");
    panel=document.createElement("div");panel.className="ch-p";panel.hidden=true;
    // الرأس والإكس ثابتين وما ينرسمون من جديد، عشان ضغطة الإكس ما تضيع لو وصلت رسالة بنفس اللحظة
    panel.innerHTML=`<div class="ch-h"><div class="ch-tabs"></div><button type="button" class="ch-x" data-ch="x" aria-label="سكّر الشات">✕</button></div><div class="ch-l"></div><div class="ch-b"></div>`;
    [tabsEl,listEl,botEl]=[".ch-tabs",".ch-l",".ch-b"].map(q=>panel.querySelector(q));
    probe=document.createElement("div");probe.className="ch-bot";
    panel.addEventListener("animationend",()=>panel.classList.remove("in"));
    swipe();if(window.visualViewport){visualViewport.addEventListener("resize",fit);visualViewport.addEventListener("scroll",fit)}
    panel.addEventListener("click",e=>{const b=e.target.closest("[data-ch]");if(!b)return;const a=b.dataset.ch;
      note="";
      if(a==="x")shut();else if(a==="all"||a==="team"){tab=a;pane=null;draw(true)}
      else if(a==="ppl"){pane=pane?null:{k:"ppl"};draw()}
      else if(a==="who"){pane={k:"who",p:b.dataset.p};draw()}
      else if(a==="rep"){pane={k:"rep",p:b.dataset.p};draw()}
      else if(a==="why"){report(b.dataset.p,b.dataset.w)}
      else if(a==="mute"){const p=b.dataset.p;if(mute.has(p))mute.delete(p);else mute.add(p);save();draw()}});
    panel.addEventListener("submit",e=>{e.preventDefault();sendNow()});
    panel.addEventListener("input",e=>{if(e.target.id==="chIn"){draft=e.target.value;save()}});
    document.body.append(btn,pop,panel,probe);
  }
  // تسكير بحركة لتحت. اللوحة تبقى تستقبل اللمس لين تختفي، عشان الضغطة الثانية ما تجي على زر باللعبة
  function shut(){
    if(!open)return;open=false;pane=null;note="";const a=document.activeElement;if(a&&panel.contains(a))a.blur();
    panel.classList.remove("in");panel.classList.add("mv");void panel.offsetHeight;panel.style.transform="translateY(105%)";
    clearTimeout(shutT);shutT=setTimeout(()=>{shutT=0;draw()},220);draw();
  }
  // السحب لتحت من الرأس، أو من الرسايل لو هي بأولها. الإكس يشتغل أول ما يرفع أصبعه
  function swipe(){
    let g=null;
    panel.addEventListener("touchstart",e=>{
      if(e.touches.length>1||!open){g=null;return}const t=e.touches[0],h=!!e.target.closest(".ch-h");
      g=h||e.target.closest(".ch-l")?{x:t.clientX,y:t.clientY,q:[],h,cx:!!e.target.closest(".ch-x"),on:false,d:0}:null},{passive:true});
    panel.addEventListener("touchmove",e=>{
      if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
      if(!g.on){
        if(!g.h){if(listEl.scrollHeight<=listEl.clientHeight+1)e.cancelable&&e.preventDefault();
          else if(listEl.scrollTop>0||dy<=0){if(Math.abs(dy)>8)g=null;return}}
        if(Math.abs(dx)>10&&Math.abs(dx)>dy){if(!g.cx)g=null;return}
        if(dy>0&&e.cancelable)e.preventDefault();
        if(dy<9)return;g.on=true;g.y+=8;panel.classList.remove("in","mv")}
      if(e.cancelable)e.preventDefault();g.d=Math.max(0,t.clientY-g.y);g.q.push([Date.now(),g.d]);if(g.q.length>5)g.q.shift();panel.style.transform=`translateY(${g.d}px)`},{passive:false});
    panel.addEventListener("touchend",e=>{
      const k=g;g=null;if(!k)return;
      if(k.on){if(e.cancelable)e.preventDefault();const[t0,d0]=k.q[0];if(k.d>70||k.d>20&&(k.d-d0)/Math.max(1,Date.now()-t0)>.3)return shut();back()}
      else if(k.cx){const t=e.changedTouches[0];if(Math.hypot(t.clientX-k.x,t.clientY-k.y)<40){if(e.cancelable)e.preventDefault();shut()}}},{passive:false});
    panel.addEventListener("touchcancel",()=>{if(g&&g.on)back();g=null});
    const back=()=>{panel.classList.add("mv");panel.style.transform=""};
  }
  // الكيبورد بالآيفون يغطي أسفل الصفحة ويدف رأس الشات برا الشاشة، فنخلي اللوحة كلها فوق الكيبورد
  function fit(){
    const v=window.visualViewport;if(!v||!open)return;
    const gap=v.scale>1.05?0:probe.getBoundingClientRect().bottom-v.offsetTop-v.height,kb=gap>60,low=listEl.scrollHeight-listEl.scrollTop-listEl.clientHeight<60;
    panel.classList.toggle("kb",kb);panel.style.bottom=kb?gap+"px":"";panel.style.maxHeight=kb?v.height-8+"px":"";
    if(low)listEl.scrollTop=listEl.scrollHeight;
  }
  const put=(el,h)=>{if(el._h===h)return false;el._h=h;el.innerHTML=h;return true};
  const noSend=()=>{try{return O.noSend&&O.noSend()||""}catch(e){return""}};
  const myTeam=()=>{try{const t=O.team();return t==null||t<0?null:t}catch(e){return null}};
  const nm=m=>{let n="";try{n=O.nameOf(m.pid)}catch(e){}return clean(String(n||m.n||"لاعب").slice(0,18),"name")||"لاعب"};
  function visible(m){if(mute.has(m.pid))return false;if(m.s==="team")return myTeam()!=null&&m.tm===myTeam();return true}
  // بلاغ على لاعب عشوائي: ينكتم عندي على طول، ويوصل البلاغ مع آخر رسايله
  function report(p,w){
    // رسايل اللعبة اللي قبل مربوطة بالاسم بس، فما نرسلها دليل على أحد
    const m=msgs.filter(x=>x.pid===p&&!x.c).slice(-8).map(x=>x.raw);let n="";try{n=O.nameOf(p)}catch(e){}
    mute.add(p);save();pane=null;note="كتمناه عندك، ونرسل البلاغ…";draw();
    fetch(REPORT,{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify({k:"player",g:O.g||"",u:O.me().pid,t:p,n:String(n||""),w,m,r:room}),keepalive:true})
      .then(r=>{note=r.ok?"✓ وصلنا بلاغك وكتمناه عندك. شكراً لك":"كتمناه عندك، بس البلاغ ما وصل. جرّب مرة ثانية"},()=>{note="كتمناه عندك، بس البلاغ ما وصل. جرّب مرة ثانية"}).then(()=>draw());
  }
  function paneHtml(ps){
    const row=p=>`<div class="ch-o"><b>${esc(nm({pid:p}))}</b><button data-ch="mute" data-p="${esc(p)}">${mute.has(p)?"🔊 فك الكتم":"🔇 اكتم"}</button><button data-ch="rep" data-p="${esc(p)}">🚩 بلّغ</button></div>`;
    if(pane.k==="rep")return`<p class="ch-e" style="opacity:1">وش المشكلة مع <b>${esc(nm({pid:pane.p}))}</b>؟</p>${WHY.map(([w,t])=>`<button class="ch-w" data-ch="why" data-w="${w}" data-p="${esc(pane.p)}">${t}</button>`).join("")}<button class="ch-w" data-ch="ppl" style="background:transparent;text-align:center">رجوع</button>`;
    if(pane.k==="who")return row(pane.p);
    const o=ps.filter(p=>p!==O.me().pid);return o.length?o.map(row).join(""):`<p class="ch-e">ما فيه لاعبين غيرك الحين</p>`;
  }
  function draw(focus){
    if(!O)return;ui();let act=false;try{act=!!O.active()}catch(e){}
    if(!act||open)hidePop();
    if(!act){btn.hidden=true;panel.hidden=true;return}
    const canAll=(()=>{try{return!O.canAll||!!O.canAll()}catch(e){return true}})();
    if(!canAll&&myTeam()==null){hidePop();btn.hidden=true;panel.hidden=true;return}
    if(!canAll)tab="team";
    if(tab==="team"&&myTeam()==null)tab="all";
    const n=unread.all+(myTeam()!=null?unread.team:0);
    btn.setAttribute("aria-label",n?`الشات، رسايل جديدة: ${n}`:"الشات");
    btn.hidden=open;btn.innerHTML=`💬${n?`<i>${n>9?"9+":n}</i>`:""}`;
    panel.hidden=!open&&!shutT;if(!open)return;
    if(old.size)(people()||[]).forEach(link);
    if(unread[tab]){unread[tab]=0;save()}
    const me=O.me(),list=msgs.filter(m=>visible(m)&&(tab==="team"?m.s==="team":m.s!=="team"));
    const hasTeam=myTeam()!=null,ps=people();if(!ps)pane=null;
    put(tabsEl,`${canAll?`<button data-ch="all" class="${tab==="all"?"on":""}">الكل${unread.all?`<b>${unread.all}</b>`:""}</button>`:""}${hasTeam?`<button data-ch="team" class="${tab==="team"?"on":""}">فريقي${unread.team?`<b>${unread.team}</b>`:""}</button>`:""}${ps?`<button data-ch="ppl" class="${pane?"on":""}">👥 اللاعبين</button>`:""}`);
    const low=listEl.scrollHeight-listEl.scrollTop-listEl.clientHeight<60;
    const fresh=put(listEl,`${note?`<p class="ch-e" role="status" style="opacity:1;font-weight:800">${note}</p>`:""}${pane?paneHtml(ps):(list.length?list.map(m=>`<p class="${m.pid===me.pid?"ch-me":""}"><span class="ch-n" ${m.pid!==me.pid?`data-ch="${ps?"who":"mute"}" data-p="${esc(m.pid)}" title="${ps?"اكتمه أو بلّغ عنه":"اضغط تكتمه"}"`:""}>${esc(nm(m))}:</span> ${esc(m.t)}</p>`).join(""):`<p class="ch-e">${tab==="team"?"هنا تتكلم مع فريقك بس، الفريق الثاني ما يشوف.":noSend()?"هنا تقرأ كلام الكل.":"اكتب للكل. احترم الباقين، ولا تكتب معلومات عنك."}<br>${ps?"ضايقك أحد؟ اضغط على اسمه تكتمه أو تبلّغ عنه.":"تبي تكتم أحد؟ اضغط على اسمه."}</p>`)+(mute.size?`<p class="ch-e" style="margin-top:6px">كتمت ${mute.size}. ${[...mute].map(p=>`<span class="ch-n" data-ch="mute" data-p="${esc(p)}">↩ ${esc(nm({pid:p}))}</span>`).join(" ")}</p>`:"")}`);
    // خانة الكتابة ما تنرسم من جديد مع كل رسالة، عشان الكيبورد ما يرمش
    put(botEl,`${noSend()?`<p class="ch-f ch-no">${esc(noSend())}</p>`:`<form class="ch-f"><input id="chIn" maxlength="${MAX}" autocomplete="off" enterkeyhint="send" placeholder="${tab==="team"?"رسالة لفريقك":"رسالة للكل"}"><button type="submit">أرسل</button></form>`}`);
    const inp=panel.querySelector("#chIn");if(inp&&inp.value!==draft)inp.value=draft;
    if(focus||fresh&&low)listEl.scrollTop=listEl.scrollHeight;
    if(focus){const i=panel.querySelector("#chIn");i&&i.focus()}
  }
  function sendNow(){
    sync();if(noSend())return draw();
    const inp=panel.querySelector("#chIn");const t=(inp?inp.value:"").trim().slice(0,MAX);if(!t)return;
    const now=Date.now();if(now-lastSend<1200)return;lastSend=now;
    const me=O.me(),s=tab==="team"&&myTeam()!=null?"team":"all";
    if(s==="all"&&O.canAll){try{if(!O.canAll())return}catch(e){}}
    const m={id:rid(),pid:me.pid,n:me.name,t:clean(t),s,tm:s==="team"?myTeam():null};if(people()&&m.t!==t)m.o=t; // الأصل يوصل بس عشان البلاغ، وما ينعرض
    draft="";add(m,true);try{O.pub(m)}catch(e){}draw(true);
  }
  function add(m,mine){
    if(!m||typeof m.id!=="string"||seen.has(m.id)||typeof m.t!=="string"||typeof m.pid!=="string")return false;
    seen.add(m.id);m={id:m.id,pid:m.pid,n:String(m.n||"").slice(0,18),t:clean(m.t.slice(0,MAX)),s:m.s==="team"?"team":"all",tm:m.s==="team"?+m.tm:null,raw:String(typeof m.o==="string"?m.o:m.t).slice(0,MAX)};
    if(!mine)link(m.pid);
    m.n=nm(m);msgs.push(m);if(msgs.length>KEEP)msgs=msgs.slice(-KEEP);
    if(!mine&&visible(m)&&!(open&&tab===(m.s==="team"?"team":"all"))){unread[m.s==="team"?"team":"all"]++;m.hi=1}
    save();return true;
  }
  // رسالة جديدة والشات مقفول: صوت واهتزاز، وفقاعة فوق الزر فيها الرسالة. ما تنضغط عشان ما تخرب على زر تحتها
  function alertNew(m){
    if(open||btn.hidden||getComputedStyle(btn).display==="none")return;
    const now=Date.now();if(now-lastDing>1500){lastDing=now;if(window.FX){FX.sound&&FX.sound("msg");FX.buzz&&FX.buzz(30)}}
    btn.classList.remove("new");void btn.offsetWidth;btn.classList.add("new");
    const r=btn.getBoundingClientRect();pop.style.left=r.left+"px";pop.style.bottom=innerHeight-r.top+8+"px";
    pop.innerHTML=`<b>${esc(nm(m))}:</b> ${esc(m.t)}`;pop.hidden=false;clearTimeout(popT);popT=setTimeout(hidePop,4500);
  }
  function hidePop(){clearTimeout(popT);if(pop)pop.hidden=true}
  function recv(m){if(!O)return;sync();if(add(m,false)){
    // لو كان يكتب، نرجع المؤشر للخانة بعد الرسم عشان ما يضيع اللي يكتبه
    draw(open&&document.activeElement&&document.activeElement.id==="chIn");
    const x=msgs[msgs.length-1];if(x.hi){delete x.hi;alertNew(x)}}}

  /* ---------- حفظ الشات بين الصفحات ---------- */
  const roomNow=()=>{try{return O.room?O.room()||"":""}catch(e){return""}};
  function convNow(){
    const D=window.Duel,P=window.Party;
    if(D){const s=D.state;return s&&D.inIt()&&D.opp()?"d:"+s.sid+":"+s.players.map(x=>x.pid).sort().join():""}
    const r=roomNow();return!r?"":P&&P.code?"p:"+P.code:"r:"+(O.g||"")+":"+r;
  }
  function save(){
    if(!conv)return;const names={};mute.forEach(p=>{let n="";try{n=O.nameOf(p)}catch(e){}names[p]=n||(msgs.find(m=>m.pid===p)||{}).n||""});
    try{sessionStorage.setItem(LOG,JSON.stringify({id:conv,next,room,at:Date.now(),me:O.me().pid,msgs,mute:names,old:[...old],unread,draft}))}catch(e){}
  }
  function load(k){try{const s=JSON.parse(sessionStorage.getItem(LOG)||"null");return s&&Date.now()-s.at<AGE&&(s.id===k||s.next===k)?s:null}catch(e){return null}}
  function clear(){msgs=[];seen=new Set();unread={all:0,team:0};old=new Map();next="";draft="";open=false;pane=null;note="";hidePop()}
  // ترجع true لو تغيّرت السوالف
  function sync(){
    const k=convNow(),r=roomNow();if(k===conv){if(k&&r&&r!==room){const had=!!room;room=r;if(had)dropTeam();save()}return false}
    const early=conv?[]:msgs,un=unread;clear();conv=k;room=r;if(!k)return true;
    const s=load(k);
    if(s){
      msgs=s.msgs;unread=s.unread;draft=s.draft||"";old=new Map(s.old);Object.keys(s.mute).forEach(p=>mute.add(p));
      const me=O.me().pid;msgs.forEach(m=>{if(m.pid===s.me)m.pid=me});
      if(s.next===k&&s.id!==k)renumber(s,me);
      if(s.room!==r)dropTeam();
      msgs.forEach(m=>seen.add(m.id));
    }
    // رسايل وصلت قبل ما نعرف وين احنا
    if(early.length){early.forEach(m=>{if(!seen.has(m.id)){seen.add(m.id);msgs.push(m)}});unread.all+=un.all;unread.team+=un.team}
    save();return true;
  }
  // كلام الفريق ما ينتقل، لأن الفرق تتغير من لعبة للعبة
  function dropTeam(){msgs=msgs.filter(m=>m.s!=="team");unread.team=0}
  // في اللعب العشوائي رقم اللاعب يتغير مع كل لعبة، فنعرف اللي كانوا معنا باسمهم. الأسماء المتشابهة («ريم» و«ريم 2») نتركها، لأنها ممكن تتبدل
  function renumber(s,me){
    old=new Map();msgs.forEach(m=>{if(m.pid!==me)old.set(m.n,m.pid)});for(const p in s.mute)if(s.mute[p])old.set(s.mute[p],p);
    const all=[...old.keys()],like=n=>n.replace(/ \d+$/,"");
    all.forEach(n=>{if(n==="لاعب"||all.some(x=>x!==n&&like(x)===like(n))||like(n)!==n)old.delete(n)});
  }
  function link(p){
    if(!old.size||p===O.me().pid)return;let n="";try{n=O.nameOf(p)}catch(e){}n=n&&nm({pid:p});const o=old.get(n);if(!o)return;
    old.delete(n);msgs.forEach(m=>{if(m.pid===o){m.pid=p;m.c=1}});if(mute.delete(o))mute.add(p);save();
  }
  function carry(g,code){if(!O)return;sync();if(conv){next="r:"+g+":"+code;save()}}

  function reset(){clear();save();draw()}
  function attach(o){O=o;ui();sync();draw();setInterval(()=>{if(sync())return draw();
    const act=(()=>{try{return!!O.active()}catch(e){return false}})();const ca=(()=>{try{return!O.canAll||!!O.canAll()}catch(e){return true}})()+"|"+myTeam()+"|"+noSend();if(ca!==lastCa){const was=lastCa.split("|")[2];lastCa=ca;if(open&&!was&&noSend())shut();return draw()} // الشات انقفل: ننزله عشان ما يغطي اللعبة
    if(btn.hidden===(act&&!open)||panel.hidden===(act&&open))draw()},700)}
  window.Chat={attach,recv,reset,carry};
})();
