/* شات الغرفة: «الكل» لكل اللي بالغرفة، و«فريقي» لفريقك بس (لو اللعبة فيها فرق).
   الرسائل تمشي على نفس اتصال اللعبة بموضوع <ns>/<code>/chat، وكل جوال يعرضها.
   Chat.attach({pub, me, team, nameOf, active})
     pub(obj)     ينشر الرسالة بموضوع chat بالغرفة
     me()         {pid,name}
     team()       رقم فريقي أو null لو ما فيه فرق
     nameOf(pid)  اسم اللاعب من حالة الغرفة (عشان محد ينتحل اسم غيره)
     active()     true لما يكون داخل غرفة أونلاين
   Chat.recv(msg) نناديها لما توصل رسالة chat
   Chat.reset()   لما يطلع من الغرفة */
(function(){
  const MAX=120,KEEP=80;
  let O=null,msgs=[],seen=new Set(),open=false,tab="all",unread={all:0,team:0},mute=new Set(),lastSend=0,room="",draft="";
  // كل رقم يطلع في الشاشة بالإنجليزي، حتى لو السؤال أو اسم اللاعب مكتوب بأرقام عربية
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/(\d)٫(?=\d)/g,"$1.").replace(/(\d)٬(?=\d)/g,"$1,").replace(/٪/g,"%");
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const clean=s=>window.Match?Match.clean(s):s;
  const rid=()=>Math.random().toString(36).slice(2,12);
  const css=`.ch-btn[hidden],.ch-p[hidden]{display:none!important}
.ch-btn{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9000;width:56px;height:56px;border-radius:50%;background:#17120e;color:#ffc21a;box-shadow:none;padding:0;display:grid;place-items:center}
.ch-btn svg{width:28px;height:28px}
.ch-btn i{position:absolute;top:-7px;right:-7px;min-width:24px;height:24px;border-radius:14px;background:var(--red);color:#fff;font:800 14px/24px var(--disp);font-style:normal;padding:0 6px;box-sizing:border-box}
.ch-p{--ink:var(--cink);--mute:var(--cmute);position:fixed;left:0;right:0;bottom:0;z-index:9001;max-width:560px;margin:0 auto;height:min(62vh,520px);display:flex;flex-direction:column;background:var(--card);color:var(--ink);border-radius:34px 34px 0 0;box-shadow:0 0 0 100vmax rgb(6 20 25/.45);padding-bottom:env(safe-area-inset-bottom);animation:fxUp .28s var(--ease)}
.ch-h{display:flex;gap:6px;align-items:center;padding:12px 12px 6px}
.ch-h button{min-height:44px;padding:6px 16px;background:var(--soft);box-shadow:none}
.ch-h button.on{background:var(--acc);color:var(--onacc)}.ch-h .ch-x{margin-inline-start:auto;background:none;font-size:22px;padding:4px 12px}
.ch-h b{font-size:13px;background:var(--red);color:#fff;border-radius:10px;padding:1px 6px;margin-inline-start:6px}
.ch-l{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:4px 16px;font-size:18px;line-height:1.45}
.ch-l p{margin:8px 0;word-wrap:break-word}.ch-l .ch-n{font-weight:800;cursor:pointer}.ch-l .ch-me{opacity:.75}.ch-l .ch-t{font-size:14px;background:var(--soft);margin-inline-start:6px;border-radius:9px;padding:1px 6px}
.ch-e{color:var(--mute);text-align:center;margin-top:24px}
.ch-f{display:flex;gap:8px;padding:10px 12px 12px}
.ch-f input{flex:1;min-width:0;margin:0}
.ch-f button{background:var(--acc);color:var(--onacc);box-shadow:none}`;
  let btn,panel;
  function ui(){
    if(btn)return;const st=document.createElement("style");st.textContent=css;document.head.append(st);
    btn=document.createElement("button");btn.className="ch-btn";btn.type="button";btn.setAttribute("aria-label","الشات");btn.addEventListener("click",()=>{open=true;draw(true)});
    panel=document.createElement("div");panel.className="ch-p";panel.hidden=true;
    panel.addEventListener("click",e=>{const b=e.target.closest("[data-ch]");if(!b)return;const a=b.dataset.ch;
      if(a==="x"){open=false;draw()}else if(a==="all"||a==="team"){tab=a;draw(true)}
      else if(a==="mute"){const p=b.dataset.p;if(mute.has(p))mute.delete(p);else mute.add(p);draw()}});
    panel.addEventListener("submit",e=>{e.preventDefault();sendNow()});
    panel.addEventListener("input",e=>{if(e.target.id==="chIn")draft=e.target.value});
    document.body.append(btn,panel);
  }
  const myTeam=()=>{try{const t=O.team();return t==null||t<0?null:t}catch(e){return null}};
  const nm=m=>{let n="";try{n=O.nameOf(m.pid)}catch(e){}return clean(String(n||m.n||"لاعب").slice(0,18))};
  function visible(m){if(mute.has(m.pid))return false;if(m.s==="team")return myTeam()!=null&&m.tm===myTeam();return true}
  function draw(focus){
    if(!O)return;ui();let act=false;try{act=!!O.active()}catch(e){}
    if(!act){btn.hidden=true;panel.hidden=true;return}
    if(tab==="team"&&myTeam()==null)tab="all";
    const n=unread.all+(myTeam()!=null?unread.team:0);
    btn.hidden=open;btn.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h16a1.500 1.500 0 0 1 1.500 1.500v10A1.500 1.500 0 0 1 20 17h-8l-5 4.500V17H4a1.500 1.500 0 0 1-1.500-1.500v-10A1.500 1.500 0 0 1 4 4z"/></svg>${n?`<i>${n>9?"9+":n}</i>`:""}`;
    panel.hidden=!open;if(!open)return;
    unread[tab]=0;const me=O.me(),list=msgs.filter(m=>visible(m)&&(tab==="team"?m.s==="team":m.s!=="team"));
    const hasTeam=myTeam()!=null;
    panel.innerHTML=`<div class="ch-h"><button data-ch="all" class="${tab==="all"?"on":""}">الكل${unread.all?`<b>${unread.all}</b>`:""}</button>${hasTeam?`<button data-ch="team" class="${tab==="team"?"on":""}">فريقي${unread.team?`<b>${unread.team}</b>`:""}</button>`:""}<button class="ch-x" data-ch="x" aria-label="سكّر">✕</button></div>
<div class="ch-l">${list.length?list.map(m=>`<p class="${m.pid===me.pid?"ch-me":""}"><span class="ch-n" ${m.pid!==me.pid?`data-ch="mute" data-p="${esc(m.pid)}" title="اضغط تكتمه"`:""}>${esc(nm(m))}:</span> ${esc(m.t)}</p>`).join(""):`<p class="ch-e">${tab==="team"?"هنا تتكلم مع فريقك بس، الفريق الثاني ما يشوف.":"اكتب للكل. احترم الباقين، ولا تكتب معلومات عنك."}<br>تبي تكتم أحد؟ اضغط على اسمه.</p>`}
${mute.size?`<p class="ch-e" style="margin-top:6px">كتمت ${mute.size}. ${[...mute].map(p=>`<span class="ch-n" data-ch="mute" data-p="${esc(p)}">↩ ${esc(nm({pid:p}))}</span>`).join(" ")}</p>`:""}</div>
<form class="ch-f"><input id="chIn" maxlength="${MAX}" autocomplete="off" enterkeyhint="send" placeholder="${tab==="team"?"رسالة لفريقك":"رسالة للكل"}" value="${esc(draft)}"><button type="submit">أرسل</button></form>`;
    const l=panel.querySelector(".ch-l");l.scrollTop=l.scrollHeight;
    if(focus){const i=panel.querySelector("#chIn");i&&i.focus()}
  }
  function sendNow(){
    const inp=panel.querySelector("#chIn");const t=(inp?inp.value:"").trim().slice(0,MAX);if(!t)return;
    const now=Date.now();if(now-lastSend<1200)return;lastSend=now;
    const me=O.me(),s=tab==="team"&&myTeam()!=null?"team":"all";
    const m={id:rid(),pid:me.pid,n:me.name,t:clean(t),s,tm:s==="team"?myTeam():null};
    draft="";add(m,true);try{O.pub(m)}catch(e){}draw(true);
  }
  function add(m,mine){
    if(!m||typeof m.id!=="string"||seen.has(m.id)||typeof m.t!=="string"||typeof m.pid!=="string")return false;
    seen.add(m.id);m={id:m.id,pid:m.pid,n:String(m.n||"").slice(0,18),t:clean(m.t.slice(0,MAX)),s:m.s==="team"?"team":"all",tm:m.s==="team"?+m.tm:null};
    msgs.push(m);if(msgs.length>KEEP)msgs=msgs.slice(-KEEP);
    if(!mine&&visible(m)&&!(open&&tab===(m.s==="team"?"team":"all"))){unread[m.s==="team"?"team":"all"]++;window.FX&&FX.sound&&FX.sound("tick")}
    return true;
  }
  function recv(m){if(!O)return;if(add(m,false)){
    // لو كان يكتب، نرجع المؤشر للخانة بعد الرسم عشان ما يضيع اللي يكتبه
    draw(open&&document.activeElement&&document.activeElement.id==="chIn")}}
  function reset(){msgs=[];seen=new Set();unread={all:0,team:0};open=false;draft="";draw()}
  function attach(o){O=o;ui();draw();setInterval(()=>{let r="";try{r=O.room?O.room():""}catch(e){}if(r!==room){room=r;msgs=[];seen=new Set();unread={all:0,team:0};open=false}
    const act=(()=>{try{return!!O.active()}catch(e){return false}})();if(btn.hidden===(act&&!open)||panel.hidden===(act&&open))draw()},700)}
  window.Chat={attach,recv,reset};
})();
