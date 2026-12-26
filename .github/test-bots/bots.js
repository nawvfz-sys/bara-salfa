/* لاعبين وهميين لروابط التجربة بس (*.workers.dev).
   ما يناديه أي ملف في الموقع: worker.js حق رابط التجربة هو اللي يحقنه في الصفحات، فمستحيل يطلع في playestraha.com.

   كل وهمي = نسخة كاملة من صفحة اللعبة في iframe مخفي، بتخزين معزول، يدخل الغرفة بالكود مثل أي جوال ويضغط الأزرار لحاله.
   فاللعبة نفسها ما تدري إنه وهمي، وأي خلل يصير مع ناس حقيقيين يصير معه.

   الملف يشتغل في مكانين: صفحتك (زر 🤖 واللوحة)، وداخل كل iframe (اسمه __bot:رقم:اسم) وهنا «المخ» اللي يلعب.
   لعبة جديدة؟ غالبا تشتغل لحالها من القاعدة العامة آخر act()، ولو لها زر غريب زِد له سطر هناك. */
(function(){
"use strict";
if(/(^|\.)playestraha\.com$/.test(location.hostname))return;
const TAG="__bot:";
if(window.parent!==window&&String(window.name).startsWith(TAG))bot();
else if(window.parent===window)panel();

/* ================= الوهمي ================= */
function bot(){
  const [,id,name]=window.name.split(":"),P=window.parent,real=window.sessionStorage,KEY="bots_ls_"+id;
  window.__bot=id;
  // تخزين معزول، وينحفظ في تبويبك عشان يرجع نفس اللاعب بعد تحديث الصفحة
  let m={};try{m=JSON.parse(real.getItem(KEY))||{}}catch(e){}
  const save=()=>{try{real.setItem(KEY,JSON.stringify(m))}catch(e){}};
  const box=(o,sv)=>({getItem:k=>k in o?o[k]:null,setItem(k,v){o[k]=String(v);sv()},removeItem(k){delete o[k];sv()},clear(){for(const k in o)delete o[k];sv()},key:i=>Object.keys(o)[i]??null,get length(){return Object.keys(o).length}});
  const def=(o,k,v)=>{try{Object.defineProperty(o,k,{value:v,configurable:true,writable:true})}catch(e){}};
  def(window,"localStorage",box(m,save));def(window,"sessionStorage",box({},()=>{}));
  // ما ياخذ الكيبورد منك، ولا يحرك صفحتك، ولا يطلع صوت
  const no=()=>{};
  def(HTMLElement.prototype,"focus",no);def(HTMLElement.prototype,"select",no);def(Element.prototype,"scrollIntoView",no);
  def(navigator,"vibrate",()=>true);def(window,"confirm",()=>true);def(window,"alert",no);def(window,"prompt",()=>null);
  if(window.speechSynthesis)def(window.speechSynthesis,"speak",no);
  def(window,"AudioContext",undefined);def(window,"webkitAudioContext",undefined);def(HTMLMediaElement.prototype,"play",()=>Promise.resolve());
  // ولا إحصائيات ولا عدّاد «أونلاين» ولا بلاغات: الوهمي ما يكلم إلا رابط التجربة نفسه
  const ft=window.fetch.bind(window);def(window,"fetch",(u,o)=>new URL(u&&u.url||u,location.href).origin===location.origin?ft(u,o):Promise.reject(new TypeError("bot")));def(navigator,"sendBeacon",()=>true);
  const mm=window.matchMedia.bind(window);
  def(window,"matchMedia",q=>/reduced-motion/.test(q)?{matches:!/no-preference/.test(q),media:q,addEventListener:no,removeEventListener:no,addListener:no,removeListener:no}:mm(q));
  // السيرفرات العامة تكفيها أنت، والوهمي على سيرفر رابط التجربة بس
  const dead=()=>{const c={connected:false,on:()=>c,once:()=>c,subscribe:()=>c,publish:()=>c,end:()=>c};return c};
  const trap=(k,wrap)=>{let v;Object.defineProperty(window,k,{configurable:true,get:()=>v,set(x){v=x&&wrap(x)}})};
  trap("mqtt",x=>{const c=x.connect;return Object.create(x,{connect:{value:(u,o)=>/^wss:\/\/broker\./.test(u)?dead():c.call(x,u,o)}})});
  let R=null;trap("Room",x=>{const s=x.start;x.start=function(){return R=s.apply(this,arguments)};return x});

  const G=location.pathname.split("/").filter(Boolean)[0]||"";
  const ev=c=>{try{return window.__ev(c)}catch(e){return undefined}};           // متغيرات اللعبة نفسها (يحقنها worker.js)
  const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],luck=p=>Math.random()<p;
  const vis=e=>e.getClientRects().length>0&&!e.disabled;
  const all=s=>[...document.querySelectorAll(s)].filter(e=>vis(e)&&!e.closest(".ch-p,.ch-btn"));
  const one=s=>all(s)[0]||null;
  const W="قمر بحر قهوة سيارة كتاب شجرة باب مطر جبل نار ثلج ساعة مفتاح طيارة سمكة وردة خيمة تمر شاي كورة جوال مدرسة نجمة عسل".split(" ");
  const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
  const put=(i,v)=>{i.value=v;i.dispatchEvent(new Event("input",{bubbles:true}))};
  const go=f=>f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
  const send=(i,v)=>{put(i,String(v).slice(0,i.maxLength>0?i.maxLength:99));go(i.form)};
  const say=t=>{try{P.__bots.say(name,t)}catch(e){}};
  const claim=k=>{try{return P.__bots.claim(k,id)}catch(e){return true}};         // واحد بس من الوهميين يسويها
  const tidy=v=>{const p=Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.max(1,Math.abs(v))))-1));return Math.max(Math.abs(v)<10?Math.round(v*2)/2:Math.round(v/p)*p,1)};
  const around=(v,w)=>tidy(v*Math.exp((Math.random()+Math.random()-1)*w));
  const secret=()=>{try{return R.peek()||{}}catch(e){return{}}};

  let picks={},joined=false,goneN=0;
  // يرجع الحركة الجاية: k مفتاحها (ما تنعاد إلا لو ما وصلت)، d كم ثانية يفكر، f التنفيذ
  function act(){
    const s=R?R.st:ev("st"),c=s&&s.cur||{};
    const nm=one("#inName");
    if(nm&&nm.form)return{k:"join",d:[.2,.8],re:9,max:9,f(){const x=one("#inCode");if(x&&!x.value){const h=location.hash.replace(/\D/g,"");if(h)put(x,h)}send(nm,name)}};
    if(!s||typeof s!=="object")return null;
    const sig=[G,s.sid,s.gid,s.game,s.round,s.phase,s.key,s.night,s.vk,s.g,s.n,s.qi,s.turn,s.stage,s.cn,c.q,c.stage,(s.clues||[]).length].join("|"),K=(k,d,f,o)=>({k:sig+k,t:k,d,f,...o});
    const btn=(q,d,o)=>{const b=one(q);return b&&K(q,d,()=>b.isConnected&&b.click(),o)};
    const host=R?R.isHost:ev("isHost");

    /* ----- اللوبي: بس يختار فريقه لو ما له فريق ----- */
    if(s.phase==="lobby"){
      if(G==="talmiha"){const mt=ev("myTeam()");
        if(mt!==0&&mt!==1){const t=[0,1].map(i=>s.players.filter(x=>x.team===i).length),b=all("#app [data-team]");return b.length?K("team",[.5,2],()=>b[t[0]<=t[1]?0:b.length-1].click()):null}
        if(s.cap&&!s.players.some(x=>x.pid===s.cap[mt])&&claim(sig+"cap"+mt))return btn("[data-cap]",[5,8])}
      return null}
    if(["ended","wait","done","over"].includes(s.phase))return null;

    /* ----- الدخيل والمافيا وليلة الغدر ----- */
    const show=one("#tapShow");if(show&&!/مرة ثانية/.test(show.textContent))return K("show",[1,3],()=>show.click());
    let a=btn("#bReady",[1.5,5]);if(a)return a;
    if((G==="mafia"||G==="ghadr")&&(one("#bNight")||one("#bRev")||one("#app [data-sel]"))){
      const g={};all("#app [data-sel]").forEach(b=>(g[b.dataset.sel]=g[b.dataset.sel]||[]).push(b));
      for(const k in g){if(k==="mode"||g[k].some(b=>b.classList.contains("on")))continue;
        return K("sel"+k,[1.5,4],()=>{const l=g[k].filter(b=>b.isConnected),mate=l.filter(b=>b.querySelector("small")),opt=mate.length?mate:l.filter(b=>b.dataset.v!=="-"||luck(.5));(pick(opt.length?opt:l)||{click:no}).click()},{re:2,max:20})}
      a=btn("#bNight,#bRev",[1,3]);if(a)return a}
    const v=all("#app [data-vote]");
    if(v.length&&!v.some(b=>b.classList.contains("on"))&&!(s.votes||{})[(ev("me")||{}).pid])
      return K("vote",[2,7],()=>{const p=v.filter(b=>b.dataset.vote!=="-");pick(p.length&&luck(.92)?p:v).click()});
    a=all("#app [data-guess]");if(a.length)return K("guess",[3,7],()=>pick(a).click());

    /* ----- ألعاب بشاشاتها الخاصة ----- */
    const fA=one("#fAns #inAns");
    if(G==="saar"&&fA){if(/عدّل/.test(fA.form.textContent))return null;const p=((ev("QS")||[])[s.q]||[])[2]||50;return K("ans",[3,11],()=>send(fA,around(p,.9)))}
    if(G==="tabiqhum"&&fA){if(/عدّل/.test(fA.form.textContent))return null;return K("ans",[3,10],()=>send(fA,W[(hash(s.q)+rnd(3))%W.length]))}
    if(G==="top10"&&one("#gIn")&&ev("canGuess()")){const race=s.set.mode==="race",n=s.log.length;
      return{t:"guess",k:sig+(race?"g"+(picks[sig]||0):"g"+n),d:race?[5,14]:[3,7],f(){picks[sig]=(picks[sig]||0)+1;const left=[...Array(10).keys()].filter(i=>s.found[i]==null),i=pick(left);
        send(one("#gIn"),left.length&&luck(.6)?ev(`disp(${+s.li},${i})`)||pick(W):pick(W))}}}
    if(G==="qool"||G==="wala"){
      a=btn("#bGo2",[2,4]);if(a)return a;const ok=one('[data-a="ok"]');
      if(ok)return K("w"+(picks[sig]=picks[sig]||0),[4,9],()=>{picks[sig]++;const sk=one('[data-a="skip"]');(sk&&luck(.18)?sk:ok).click()});
      return null}
    if(G==="jaras"){
      if(one("#bBuzz"))return K("bz"+(c.lock||[]).length,[4,15],()=>one("#bBuzz").click());
      if(s.phase==="buzz"&&c.buzz&&c.buzz.p===(ev("me")||{}).pid&&!s.mm)return K("say",[1,2.5],()=>say(luck(.6)?(ev(`QB[${JSON.stringify(c.q)}].a`)||ev("(QB[st.list[st.qi]]||{}).a")||pick(W)):pick(W)),{max:1});
      if(fA)return K("ans",[2,5],()=>send(fA,pick(W)))}
    if(G==="sitmiya"){
      const mt=ev("myTeam()");
      if(s.phase==="board"&&mt===ev("turnTeam(st)")){const t=all("#app [data-pick]");return t.length&&claim(sig+"pk")?K("pk",[5,8],()=>pick(t).click()):null}
      if(s.phase==="play"&&!s.mm&&mt===ev("answering(st)")&&claim(sig+"say"))return K("say",[4,8],()=>say(luck(.6)?ev(`QB[${JSON.stringify(c.q)}].a`)||pick(W):pick(W)),{max:1});
      return null}
    if(G==="talmiha"){
      const f=one("#cIn");
      if(f){const n=one('[data-num="2"]')||one("[data-num]");if(n&&!all("[data-num]").some(b=>b.classList.contains("on")))return K("num",[2,4],()=>n.click());
        return K("clue",[3,7],()=>send(one("#cIn"),pick(W.filter(w=>!(s.words||[]).includes(w)))),{re:3,max:8})}
      if(ev("canGuess(st,me.pid)")){const opened=(s.clues[s.clues.length-1]||{hit:[]}).hit.length;if(!claim(sig+"g"))return null;
        if(opened>=2)return btn("#bPass",[2,4]);
        const w=all("#app [data-w]");if(ev("L.sel")==null)return w.length?K("w"+opened,[4,9],()=>pick(w).click(),{re:3,max:6}):null;
        const b=one("#bRev");return b&&K("rv"+opened,[1.5,3],()=>b.click())}
      return null}

    /* ----- ألعاب محرك الغرف (shared/room.js) ----- */
    if(R){
      const me=R.me.pid,i=one("#app form #inA, #app form #inC, #app form #inG");
      const x=secret();
      if(i&&i.form&&!all("#app form [data-c=del]").length){
        const t=()=>{
          if(G==="qaddir"){const k=s.qq&&s.qq.k;return k==="y"?Math.round(x.x+(Math.random()-.5)*60):luck(.15)?x.x:around(+x.x||20,.7)}
          if(G==="talmih")return luck(.7)?x.x[0]:pick(W);
          if(G==="kilma"&&s.phase==="guess")return luck(.65)?(ev("WORDS")||[])[x.w]||pick(W):pick(W);
          if(G==="darb")return luck(.65)?ev("qOf")&&ev("qOf")(c).a||pick(W):pick(W);
          return pick(W)+(luck(.4)?" "+pick(W):"")};
        const slow=G==="talmih"?[4,Math.max(8,(s.dur||30)*.7)]:G==="darb"?[2,5]:[3,10];
        return K("form",slow,()=>{const j=one("#app #inC2");if(j)put(j,pick(W));let val=t();if(G==="kilma"&&s.phase==="clue"||G==="kilma"&&j)val=pick(W);send(i,val)},{re:3,max:8})}
      if(G==="laffiq"&&s.phase==="vote"){const o=all('[data-c="vote"]');return o.length&&R.sent===undefined?K("v",[3,9],()=>{const r=o.find(b=>(x.map||[])[b.dataset.i]&&x.map[b.dataset.i].tr);(r&&luck(.45)?r:pick(o)).click()}):null}
      if(G==="daqqiq"){const g={};all('[data-c="s"]').forEach(b=>(g[b.dataset.i]=g[b.dataset.i]||[]).push(b));
        for(const k in g)if(!g[k].some(b=>b.classList.contains("on")))return K("s"+k,[1,4],()=>{const z=x.q&&x.q[k];(z&&luck(.6)&&g[k].find(b=>+b.dataset.j===z.a)||pick(g[k])).click()});
        return btn('[data-c="send"]',[1,2])}
      if(G==="sabbaq"){const o=all('[data-c="a"]');return o.length?K("a",[2,Math.max(5,(s.dur||20)*.6)],()=>(luck(.6)&&o.find(b=>+b.dataset.i===x.x)||pick(o)).click()):null}
      if(G==="bain"){
        const d=one("[data-dial]"),turn=to=>{const n=Math.round((+d.getAttribute("aria-valuenow")-to)/3);for(let j=0;j<Math.abs(n);j++)d.dispatchEvent(new KeyboardEvent("keydown",{key:n>0?"ArrowRight":"ArrowLeft",bubbles:true}))};
        const aim=()=>Math.max(3,Math.min(177,(x.x??90)+(Math.random()+Math.random()-1)*45));
        const p=one('[data-c="put"]');if(p)return K("put",[3,9],()=>{if(d)turn(aim());setTimeout(()=>{const b=one('[data-c="put"]');b&&b.click()},300)});
        const ok=one('[data-c="ok"]');if(ok){if(d&&!picks[sig]&&claim(sig+"mv"))return K("mv",[2,5],()=>{picks[sig]=1;turn(aim())});return K("ok"+s.pv+s.pos,[4,7],()=>ok.click())}
        a=all('[data-c="sd"]');return a.length?K("sd",[2,6],()=>pick(a).click()):null}
      if(G==="mazad"){
        a=all('[data-c="pal"]');if(a.length)return K("pal",[2,5],()=>pick(a).click());
        const b=one('[data-c="bid"]');if(b)return K("bid"+(s.bid?s.bid.n:0),[2,6],()=>{const q=one('[data-c="pass"]');(q&&luck(s.bid.n/10)?q:b).click()});
        a=one('[data-c="me"]');if(a)return claim(sig+"me")?K("me",[3,5],()=>a.click()):null;
        a=btn('[data-c="rdy"]',[2,4]);if(a)return a;
        a=one('[data-c="inc"]');if(a)return K("inc"+s.cnt,[1.5,6],()=>a.click());
        return null}
      if(G==="darb"){
        const g=all("#app g.can");if(g.length)return claim(sig+"pk")?K("pk",[4,8],()=>pick(g).dispatchEvent(new MouseEvent("click",{bubbles:true}))):null;
        return btn('[data-c="buzz"]',[4,14])}
      if(G==="wazzi3"){
        if(s.phase!=="play"||R.sent!==undefined)return null;
        a=btn('#app [data-c="ok"]',[1,3]);if(a)return a;
        // يحطها كلها على خيار، أو يقسمها على خيارين أو ثلاثة. ودايما يبقى خيار فاضي
        return one('#app [data-c="put"]')&&K("put",[3,12],()=>{const tap=q=>{const b=one('#app '+q);b&&b.click()},o=[0,1,2,3].filter(j=>j!==x.x).sort(()=>Math.random()-.5);
          const l=(luck(.7)?[x.x,...o]:o).slice(0,1+rnd(3)).sort(()=>Math.random()-.5);tap('[data-c="clr"]');
          l.forEach((j,n)=>{tap(`[data-c="st"][data-i="${n===l.length-1?3:1+rnd(2)}"]`);tap(`[data-c="put"][data-i="${j}"]`)})})}
      if(G==="koora"&&window.Koora){
        const Q=window.Koora,q=s.q,mo=((s.pl||[])[s.rd]||{}).m,t=(s.players.find(p=>p.pid===me)||{}).team,f=one("#kf #ki"),nm=k=>(Q.PL.find(p=>p.k===k)||{}).n;
        if(!q)return null;
        // معه إنسان في فريقه؟ يعطيه وقته قبل ما يلعب الدور عنه
        const hum=s.players.some(p=>p.team===t&&!/🤖/.test(p.name)),tn=(d,h)=>hum?h:d,n0=picks[sig]||0,type=(k,d,v,o)=>K(k+n0,d,()=>{picks[sig]=n0+1;send(f,v())},o);
        a=all('#app [data-c="o"]');if(a.length)return K("o",[2,(s.dur||12)*.7],()=>(luck(.6)&&a.find(b=>+b.dataset.i===q.x)||pick(a)).click());
        if(mo==="rank"){const b=btn('#app [data-c="rs"]',[1,2]);if(b)return b;const n=all('#app .rk [data-c="rk"].on').length,l=all('#app .rk [data-c="rk"]:not(.on)');
          return l.length?K("rk"+n,n?[.6,2]:[3,8],()=>(luck(.75)&&l.find(b=>+b.dataset.i===q.x[n])||pick(l)).click()):null}
        if(s.phase==="judge")return all('#app [data-c="jd"]').length&&claim(sig+"jd")?K("jd",tn([3,6],[10,14]),()=>one(`#app [data-c="jd"][data-v="${luck(.7)?1:0}"]`).click()):null;
        if(s.phase!=="play"||R.sent!==undefined)return null;
        if(mo==="xo"){if(t!==q.turn||!claim(sig+"xo"))return null;
          if(!f){a=all('#app [data-c="xc"]');return a.length?K("xc",tn([3,7],[14,18]),()=>pick(a).click()):null}
          const i=R.L.xc,c2=[q.r[i/3|0],q.c[i%3]],l=Q.PL.filter(p=>!q.u.includes(p.k)&&c2.every(z=>p.b.includes(z)||p.c===z));
          return type("xn",[2,5],()=>(luck(.8)&&l.length?pick(l):pick(Q.PL)).n)}
        if(mo==="bid"){if(t!==q.turn||!claim(sig+"bd"))return null;const L=Q.BD[q.i].a;
          if(q.st==="bid"){const u=all('#app [data-c="up"]'),z=one('#app [data-c="no"]');return u.length||z?K("bd",tn([2,6],[11,15]),()=>(z&&(!u.length||luck(q.cur/L.length*1.6))?z:pick(u.slice(0,3))).click()):null}
          const l=L.filter((_,i)=>!q.g.includes(i));return f&&l.length?type("nm",[1.5,luck(.2)?12:6],()=>pick(l)[0]):null}
        if(!f)return null;
        if(mo==="fee"){const v=+(typeof FEES==="string"?FEES.trim().split("\n")[q.i].split("|")[4]:50);return type("fee",[3,12],()=>around(v||5,.6))}
        if(mo==="lineup"){const F=Q.LU[q.i].r.flat(),l=q.h.filter(i=>!q.g[i]);return l.length?type("ln",[6,20],()=>luck(.6)?F[pick(l)][0]:pick(Q.PL).n):null}
        const who=mo==="zoom"?Q.PIC(q.i):mo==="career"?q.k:mo==="whoami"?Q.WH[q.i][0]:"";
        return who?type("who",[7,24],()=>luck(.65)?nm(who):pick(Q.PL).n):null}
      // القاعدة العامة: أي لعبة ثانية أو جديدة
      if(!host&&R.sent===undefined){const o=all("#app [data-c]").filter(b=>!/^(mv|shuf|edit|flip|right|cut|sk|give|dec|cat|del|add|nl|nr|pass)$/.test(b.dataset.c));
        if(o.length)return K("any"+(picks[sig]||0),[2,8],()=>{picks[sig]=(picks[sig]||0)+1;pick(o).click()});
        const f=one("#app form input");if(f)return K("anyf",[3,9],()=>{all("#app form input").forEach(j=>put(j,/numeric|decimal/.test(j.inputMode)?1+rnd(90):pick(W)));go(f.form)})}
    }
    // صار هو المضيف (سلّمته الغرفة): يمشّي اللعبة، بس ما يبدأ لعبة جديدة
    if(host){a=btn('#app [data-h="next"],#bNext,#bVote,#bNightGo,#bOver,#bScore,#bNobody,#bReveal',[4,7]);if(a)return a;
      const o=all("#bOk,#bNo");if(o.length)return K("jd",[3,5],()=>pick(o).click())}
    return null}

  const s0=()=>((R?R.st:ev("st"))||{}).phase||"دخول";
  // بعض الشاشات ما فيها زر «اطلع»، فنرسل نفس رسالته، ومن الجَمعة لو هو فيها
  let left=false;window.__leave=()=>{left=true;if(R)R.send({k:"leave"});else ev('send({k:"leave"})');if(P.__bots.party&&window.Party)Party.leave();def(WebSocket.prototype,"send",no)}; // وبعدها يسكت، وإلا يرجع يسلّم ويدخل من جديد
  let pend=null;const fired={};
  function step(){
    const B=P.__bots;if(!B||left)return;
    // دخل ثم رجع للرئيسية: المضيف طلّعه أو انتهت الغرفة
    if(one("#bCreate,[data-h=create],#bNew")&&!one("#inName")){if(joined&&!B.party&&++goneN>6)return B.gone(id)}else goneN=0;
    if(!one("#inName")&&(R?R.st:ev("st")))joined=true;
    if(B.paused||B.view===id){pend=null;return}
    const a=act(),now=Date.now();if(!a){pend=null;return}
    if(!pend||pend.k!==a.k)pend={k:a.k,at:now+(a.d[0]+Math.random()*(a.d[1]-a.d[0]))*1000*B.speed};
    if(now<pend.at)return;
    const n=fired[a.k]=(fired[a.k]||0)+1;pend.at=now+(a.re||6)*1000;
    if(n>(a.max||3))return;
    const t=(s0())+":"+(a.t||"").replace(/\d+$/,"");B.did[t]=(B.did[t]||0)+1;
    a.f()}
  addEventListener("DOMContentLoaded",()=>{
    const st=document.createElement("style");st.textContent="*,*::before,*::after{animation-duration:.01s!important;animation-delay:0s!important;transition:none!important}.ch-btn{display:none!important}";document.head.append(st);
    if(window.FX){FX.sound=no;FX.buzz=no;FX.track=no}
    setInterval(()=>{try{step()}catch(e){console.warn("bot",name,e)}},300)});
}

/* ================= اللوحة في صفحتك ================= */
function panel(){
  const NAMES="سعد فهد نورة ماجد ريم خالد سارة تركي ليث هند بندر لمى راكان جود فيصل دانة مشعل شهد زياد".split(" "),MAXB=NAMES.length;
  const ss={get(k,d){try{return JSON.parse(sessionStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  const seg=location.pathname.split("/").filter(Boolean)[0]||"",Q=new URLSearchParams(location.search);
  const party=seg==="party"||!!Q.get("party");
  // كود الغرفة اللي أنت فيها الحين
  function room(){
    if(Q.get("party"))return"p"+Q.get("party");
    const app=document.getElementById("app")||document.body,c=app.querySelector(".code"),t=c&&c.textContent.trim();
    let m=/^\d{5}$/.test(t||"")?t:(app.innerText.match(/غرفة\s+(\d{5})(?!\d)/)||[])[1];
    if(!m||app.querySelector("#inName,#bCreate,[data-h=create]"))return null;
    return(party?"p":seg+"/")+m}
  let D=ss.get("bots",null)||{room:null,list:[],paused:false,fast:false},open=false,html="",lost=0;
  const save=()=>ss.set("bots",D),frames={},claims={};
  const B=window.__bots={party,get paused(){return D.paused},get speed(){return D.fast?.25:1},view:null,did:{}, // did: كم مرة سووا كل حركة، للاختبار
    claim(k,id){const c=claims[k];if(!c||!D.list.some(b=>b.id===c)){claims[k]=id;return true}return c===id},
    gone(id){drop(id)},
    say(n,t){const e=document.createElement("div");e.className="bt-say";e.textContent=`🤖 ${n}: «${t}»`;host.querySelector(".bt-says").append(e);setTimeout(()=>e.remove(),9000)}};
  let host=null;
  const css=`#bots{direction:rtl;font-family:Tajawal,system-ui,sans-serif}#bots *{box-sizing:border-box}
#bots button{font:800 16px Tajawal,system-ui,sans-serif;min-height:44px;margin:0;padding:6px 12px;border:0;border-radius:12px;background:#e9ebf2;color:#15171f;box-shadow:none;width:auto;cursor:pointer;transform:none;text-shadow:none}
#bots .bt-tab{position:fixed;right:0;top:38%;z-index:9800;border-radius:14px 0 0 14px;background:#15171f;color:#fff;border:2px solid #7cf0c0;border-right:0;padding:4px 8px;font-size:20px;line-height:1.1;display:grid;place-items:center}
#bots .bt-tab b{font-size:14px;color:#7cf0c0}
#bots .bt-ov{position:fixed;inset:0;z-index:9810;background:rgba(5,6,12,.6)}
#bots .bt-sh{position:fixed;left:0;right:0;bottom:0;z-index:9811;max-width:520px;margin:0 auto;max-height:80vh;overflow:auto;background:#fff;color:#15171f;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom))}
#bots h3{margin:0;font:900 22px Tajawal,system-ui,sans-serif;color:#15171f}#bots p{margin:4px 0 12px;font-size:15px;line-height:1.5;color:#555b6e}
#bots .bt-r{display:flex;gap:8px;margin:10px 0;align-items:center}#bots .bt-r>button{flex:1}#bots .bt-top{display:flex;justify-content:space-between;align-items:center}
#bots .bt-add button{background:#0f8f63;color:#fff;font-size:18px;min-height:52px}#bots button:disabled{opacity:.4}
#bots ul{list-style:none;margin:12px 0 0;padding:0}#bots li{display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid #e3e5ee}#bots li b{flex:1;font-size:17px}#bots .on{background:#15171f;color:#fff}
#bots .bt-says{position:fixed;top:calc(10px + env(safe-area-inset-top));left:12px;right:12px;z-index:9805;display:grid;gap:6px;justify-items:center;pointer-events:none}
#bots .bt-say{background:#15171f;color:#fff;border:2px solid #7cf0c0;border-radius:14px;padding:8px 14px;font-weight:800;font-size:17px;max-width:100%}
#bots iframe{position:fixed;top:0;left:0;width:390px;height:780px;border:0;opacity:0;pointer-events:none;z-index:-1;transform:translateX(-200vw)}
#bots iframe.bt-see{opacity:1;pointer-events:auto;z-index:9820;transform:none;inset:52px 0 0;width:100%;height:calc(100% - 52px);background:#111}
#bots .bt-bar{position:fixed;inset:0 0 auto;height:52px;z-index:9821;background:#15171f;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 12px;gap:10px;font-weight:800;font-size:16px}`;
  function src(){return Q.get("party")?location.pathname+location.search:location.pathname+location.search+"#"+D.room.replace(/^.*?(\d+)$/,"$1")}
  function spawn(b){if(frames[b.id])return;const f=document.createElement("iframe");f.name=TAG+b.id+":"+b.name+" 🤖";f.tabIndex=-1;f.setAttribute("aria-hidden","true");f.src=src();frames[b.id]=f;host.append(f)}
  function drop(id){const f=frames[id];if(f){f.remove();delete frames[id]}try{sessionStorage.removeItem("bots_ls_"+id)}catch(e){}D.list=D.list.filter(b=>b.id!==id);if(B.view===id)see(null);save();draw()}
  // يطلع من الغرفة بنفسه قبل ما نشيله، عشان ما يبقى اسمه «غير متصل»
  function out(id){let w=0;try{frames[id].contentWindow.__leave();w=900}catch(e){}
    D.list=D.list.filter(b=>b.id!==id);save();draw();setTimeout(()=>drop(id),w)}
  function add(n){const r=room();if(!r)return;if(D.room!==r){D.list.slice().forEach(b=>drop(b.id));D.room=r}
    for(let i=0;i<n&&D.list.length<MAXB;i++){const used=D.list.map(b=>b.name),b={id:Math.random().toString(36).slice(2,9),name:NAMES.find(x=>!used.includes(x))};D.list.push(b);setTimeout(()=>D.list.includes(b)&&spawn(b),i*350)}
    save();draw()}
  function see(id){if(B.view&&frames[B.view])frames[B.view].classList.remove("bt-see");B.view=id;if(id&&frames[id]){frames[id].classList.add("bt-see");open=false}draw()}
  function draw(){
    if(!host)return;const r=room(),n=D.list.length,v=B.view&&D.list.find(b=>b.id===B.view);
    const h=v?`<div class="bt-bar"><span>شاشة ${v.name} 🤖، العب عنه لو تبي</span><button data-b="back">رجوع</button></div>`:
      `<button class="bt-tab" data-b="open" aria-label="لاعبين وهميين">🤖${n?`<b>${n}</b>`:""}</button>`+(!open?"":`<div class="bt-ov" data-b="close"></div><div class="bt-sh" role="dialog" aria-label="لاعبين وهميين"><div class="bt-top"><h3>لاعبين وهميين 🤖</h3><button data-b="close">إغلاق</button></div>
${r?`<p>يدخلون غرفتك ويلعبون لحالهم. هذا في رابط التجربة بس.</p><div class="bt-r bt-add">${[1,3,5].map(k=>`<button data-b="add" data-n="${k}" ${n>=MAXB?"disabled":""}>+${k}</button>`).join("")}</div>`:`<p>سوّ غرفة أول، وبعدها أضفهم من هنا.</p>`}
${n?`<div class="bt-r"><button data-b="fast" class="${D.fast?"on":""}" aria-pressed="${D.fast}">⚡ سريعين</button><button data-b="pause" class="${D.paused?"on":""}" aria-pressed="${D.paused}">${D.paused?"▶ شغّلهم":"⏸ وقّفهم"}</button><button data-b="clear">طلّعهم كلهم</button></div>
<ul>${D.list.map(b=>`<li><b>${b.name}</b><button data-b="see" data-id="${b.id}">شف شاشته</button><button data-b="rm" data-id="${b.id}" aria-label="طلّع ${b.name}">✕</button></li>`).join("")}</ul>`:""}</div>`);
    if(h!==html){html=h;host.querySelector(".bt-ui").innerHTML=h}}
  function click(e){const b=e.target.closest("[data-b]");if(!b)return;const d=b.dataset;e.stopPropagation();
    if(d.b==="open")open=true;if(d.b==="close")open=false;if(d.b==="add")return add(+d.n);if(d.b==="see")return see(d.id);if(d.b==="back")return see(null);if(d.b==="rm")return out(d.id);
    if(d.b==="clear")return D.list.slice().forEach(x=>out(x.id));
    if(d.b==="fast")D.fast=!D.fast;if(d.b==="pause")D.paused=!D.paused;save();draw()}
  addEventListener("DOMContentLoaded",()=>{
    if(!window.mqtt||seg==="tv")return;
    const c=document.createElement("style");c.textContent=css;document.head.append(c);
    host=document.createElement("div");host.id="bots";host.innerHTML='<div class="bt-says" role="status"></div><div class="bt-ui"></div>';document.body.append(host);host.addEventListener("click",click);
    setInterval(()=>{const r=room();
      if(D.list.length){
        if(r===D.room){lost=0;D.list.forEach((b,i)=>{if(!frames[b.id]&&!b.t){b.t=1;setTimeout(()=>{delete b.t;D.list.includes(b)&&spawn(b)},i*250)}})}
        else if(++lost>(Object.keys(frames).length?8:40)){D.list.slice().forEach(b=>drop(b.id));lost=0}}
      draw()},500);
    draw()});
}
})();
