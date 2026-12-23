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
   Chat.reset()   لما يطلع من الغرفة */
(function(){
  const MAX=120,KEEP=80;
  let lastCa="",O=null,msgs=[],seen=new Set(),open=false,tab="all",unread={all:0,team:0},mute=new Set(),lastSend=0,room="",draft="",pane=null,note="";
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
.ch-p{position:fixed;left:0;right:0;bottom:0;z-index:9001;max-width:560px;margin:0 auto;height:min(62vh,520px);display:flex;flex-direction:column;background:var(--card,#fff);color:var(--ink,#111);border:1px solid var(--line,rgba(0,0,0,.15));border-radius:20px 20px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.5);padding-bottom:env(safe-area-inset-bottom)}
.ch-h{display:flex;gap:6px;align-items:center;padding:10px 10px 6px}
.ch-h button{font:inherit;font-weight:800;font-size:16px;border:0;border-radius:12px;padding:8px 14px;cursor:pointer;background:rgba(127,127,127,.18);color:inherit;box-shadow:none;margin:0;width:auto}
.ch-h button.on{background:var(--acc,#e2462f);color:#fff}.ch-h .ch-x{margin-inline-start:auto;background:transparent;font-size:22px;padding:4px 10px}
.ch-h b{font-size:11px;background:#fff;color:#c00;border-radius:8px;padding:0 5px;margin-inline-start:4px}
.ch-l{flex:1;overflow-y:auto;padding:4px 12px;font-size:16px;line-height:1.45}
.ch-l p{margin:6px 0;word-wrap:break-word}.ch-l .ch-n{font-weight:800;cursor:pointer}.ch-l .ch-me{opacity:.75}.ch-l .ch-t{font-size:12px;opacity:.6;margin-inline-start:6px;border:1px solid currentColor;border-radius:6px;padding:0 4px}
.ch-e{opacity:.6;text-align:center;font-size:14px;margin-top:20px}
.ch-o{display:flex;align-items:center;gap:8px;margin:8px 0;padding:6px 10px;border-radius:12px;background:rgba(127,127,127,.14)}.ch-o b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ch-l button{font:inherit;font-weight:800;font-size:15px;border:0;border-radius:12px;padding:8px 12px;min-height:42px;cursor:pointer;background:rgba(127,127,127,.22);color:inherit;box-shadow:none;margin:0;width:auto}.ch-l .ch-w{display:block;width:100%;margin:8px 0;font-size:17px;min-height:48px;text-align:start}
.ch-f{display:flex;gap:8px;padding:8px 10px 10px;border-top:1px solid var(--line,rgba(0,0,0,.12))}
.ch-no{margin:0;justify-content:center;text-align:center;font-weight:800;font-size:15px;line-height:1.5}
.ch-f input{flex:1;min-width:0;font:inherit;font-size:17px;padding:10px 12px;border-radius:12px;border:2px solid var(--line,#ccc);background:rgba(255,255,255,.08);color:inherit;margin:0}
.ch-f button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:0 16px;background:var(--acc,#e2462f);color:#fff;cursor:pointer;margin:0;width:auto;box-shadow:none}`;
  let btn,panel;
  function ui(){
    if(btn)return;const st=document.createElement("style");st.textContent=css;document.head.append(st);
    btn=document.createElement("button");btn.className="ch-btn";btn.type="button";btn.setAttribute("aria-label","الشات");btn.addEventListener("click",()=>{open=true;draw(true)});
    panel=document.createElement("div");panel.className="ch-p";panel.hidden=true;
    panel.addEventListener("click",e=>{const b=e.target.closest("[data-ch]");if(!b)return;const a=b.dataset.ch;
      note="";
      if(a==="x"){open=false;pane=null;draw()}else if(a==="all"||a==="team"){tab=a;pane=null;draw(true)}
      else if(a==="ppl"){pane=pane?null:{k:"ppl"};draw()}
      else if(a==="who"){pane={k:"who",p:b.dataset.p};draw()}
      else if(a==="rep"){pane={k:"rep",p:b.dataset.p};draw()}
      else if(a==="why"){report(b.dataset.p,b.dataset.w)}
      else if(a==="mute"){const p=b.dataset.p;if(mute.has(p))mute.delete(p);else mute.add(p);draw()}});
    panel.addEventListener("submit",e=>{e.preventDefault();sendNow()});
    panel.addEventListener("input",e=>{if(e.target.id==="chIn")draft=e.target.value});
    document.body.append(btn,panel);
  }
  const noSend=()=>{try{return O.noSend&&O.noSend()||""}catch(e){return""}};
  const myTeam=()=>{try{const t=O.team();return t==null||t<0?null:t}catch(e){return null}};
  const nm=m=>{let n="";try{n=O.nameOf(m.pid)}catch(e){}return clean(String(n||m.n||"لاعب").slice(0,18),"name")||"لاعب"};
  function visible(m){if(mute.has(m.pid))return false;if(m.s==="team")return myTeam()!=null&&m.tm===myTeam();return true}
  // بلاغ على لاعب عشوائي: ينكتم عندي على طول، ويوصل البلاغ مع آخر رسايله
  function report(p,w){
    const m=msgs.filter(x=>x.pid===p).slice(-8).map(x=>x.raw);let n="";try{n=O.nameOf(p)}catch(e){}
    mute.add(p);pane=null;note="كتمناه عندك، ونرسل البلاغ…";draw();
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
    if(!act){btn.hidden=true;panel.hidden=true;return}
    const canAll=(()=>{try{return!O.canAll||!!O.canAll()}catch(e){return true}})();
    if(!canAll&&myTeam()==null){btn.hidden=true;panel.hidden=true;return}
    if(!canAll)tab="team";
    if(tab==="team"&&myTeam()==null)tab="all";
    const n=unread.all+(myTeam()!=null?unread.team:0);
    btn.hidden=open;btn.innerHTML=`💬${n?`<i>${n>9?"9+":n}</i>`:""}`;
    panel.hidden=!open;if(!open)return;
    unread[tab]=0;const me=O.me(),list=msgs.filter(m=>visible(m)&&(tab==="team"?m.s==="team":m.s!=="team"));
    const hasTeam=myTeam()!=null,ps=people();if(!ps)pane=null;
    panel.innerHTML=`<div class="ch-h">${canAll?`<button data-ch="all" class="${tab==="all"?"on":""}">الكل${unread.all?`<b>${unread.all}</b>`:""}</button>`:""}${hasTeam?`<button data-ch="team" class="${tab==="team"?"on":""}">فريقي${unread.team?`<b>${unread.team}</b>`:""}</button>`:""}${ps?`<button data-ch="ppl" class="${pane?"on":""}">👥 اللاعبين</button>`:""}<button class="ch-x" data-ch="x" aria-label="سكّر">✕</button></div>
<div class="ch-l">${note?`<p class="ch-e" role="status" style="opacity:1;font-weight:800">${note}</p>`:""}${pane?paneHtml(ps):(list.length?list.map(m=>`<p class="${m.pid===me.pid?"ch-me":""}"><span class="ch-n" ${m.pid!==me.pid?`data-ch="${ps?"who":"mute"}" data-p="${esc(m.pid)}" title="${ps?"اكتمه أو بلّغ عنه":"اضغط تكتمه"}"`:""}>${esc(nm(m))}:</span> ${esc(m.t)}</p>`).join(""):`<p class="ch-e">${tab==="team"?"هنا تتكلم مع فريقك بس، الفريق الثاني ما يشوف.":noSend()?"هنا تقرأ كلام الكل.":"اكتب للكل. احترم الباقين، ولا تكتب معلومات عنك."}<br>${ps?"ضايقك أحد؟ اضغط على اسمه تكتمه أو تبلّغ عنه.":"تبي تكتم أحد؟ اضغط على اسمه."}</p>`)+(mute.size?`<p class="ch-e" style="margin-top:6px">كتمت ${mute.size}. ${[...mute].map(p=>`<span class="ch-n" data-ch="mute" data-p="${esc(p)}">↩ ${esc(nm({pid:p}))}</span>`).join(" ")}</p>`:"")}</div>
${noSend()?`<p class="ch-f ch-no">${esc(noSend())}</p>`:`<form class="ch-f"><input id="chIn" maxlength="${MAX}" autocomplete="off" enterkeyhint="send" placeholder="${tab==="team"?"رسالة لفريقك":"رسالة للكل"}" value="${esc(draft)}"><button type="submit">أرسل</button></form>`}`;
    const l=panel.querySelector(".ch-l");l.scrollTop=l.scrollHeight;
    if(focus){const i=panel.querySelector("#chIn");i&&i.focus()}
  }
  function sendNow(){
    if(noSend())return draw();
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
    msgs.push(m);if(msgs.length>KEEP)msgs=msgs.slice(-KEEP);
    if(!mine&&visible(m)&&!(open&&tab===(m.s==="team"?"team":"all"))){unread[m.s==="team"?"team":"all"]++;window.FX&&FX.sound&&FX.sound("tick")}
    return true;
  }
  function recv(m){if(!O)return;if(add(m,false)){
    // لو كان يكتب، نرجع المؤشر للخانة بعد الرسم عشان ما يضيع اللي يكتبه
    draw(open&&document.activeElement&&document.activeElement.id==="chIn")}}
  function reset(){msgs=[];seen=new Set();unread={all:0,team:0};open=false;draft="";draw()}
  function attach(o){O=o;ui();draw();setInterval(()=>{let r="";try{r=O.room?O.room():""}catch(e){}if(r!==room){room=r;msgs=[];seen=new Set();unread={all:0,team:0};open=false;pane=null;note=""}
    const act=(()=>{try{return!!O.active()}catch(e){return false}})();const ca=(()=>{try{return!O.canAll||!!O.canAll()}catch(e){return true}})()+"|"+myTeam()+"|"+noSend();if(ca!==lastCa){lastCa=ca;return draw()}
    if(btn.hidden===(act&&!open)||panel.hidden===(act&&open))draw()},700)}
  window.Chat={attach,recv,reset};
})();
