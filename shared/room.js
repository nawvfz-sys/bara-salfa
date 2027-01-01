/* محرك غرف مشترك للألعاب الجديدة: الشبكة، المضيف، اللوبي، الأسماء، المؤقت، الرجوع بعد التحديث، ونقل الغرفة لو طلع المضيف.
   اللعبة نفسها تعطيه قوانينها وشاشاتها بس:

   Room.start({
     id:"laffiq"        مجلد اللعبة، key:"lf" بداية مفاتيح الجهاز، name, tag وصف سطر، logo (svg)، rules (html)
     min, max           أقل وأكثر عدد لاعبين
     init(H)            الإعدادات والقيم الأولى
     begin(H,R)         بداية لعبة جديدة
     sub(H,p,v,R)       يفحص اللي أرسله لاعب في المرحلة الحالية. يرجع القيمة اللي تنحفظ، أو undefined لو مرفوضة
     close(H,R)         كلهم أرسلوا أو خلص الوقت: احسب وانتقل
     act(H,a,R)         أي حركة ثانية. true لو تغيّر شي
     left(H,p,R)        (اختياري) لاعب طلع
     join(H,p,R)        (اختياري) لاعب دخل
     enough(H), redo(H,R)  مع R.few(): هل العدد يكفي نكمل، وإعادة السؤال الحالي من أوله. alt {t,ok(H),go(H,R)} (اختياري) طريقة ثانية يكملون فيها
     every(H,R)         (اختياري) كل ربع ثانية عند المضيف. true لو تغيّر شي
     settings(st,R)     أزرار الإعدادات: <button data-cfg="k" data-v="v">
     cfg(H,k,v,R)       (اختياري) بعد تغيير إعداد
     took(H,R)          (اختياري) هالجوال صار المضيف
     view(st,R)         الشاشة لكل مرحلة غير اللوبي
     hero(R)            (اختياري) بداية الصفحة الرئيسية بدل logo والاسم
     top(t)             (اختياري) عنوان شاشتي «سوّ غرفة» و«ادخل»، grid(st,R) قائمة اللاعبين، waiting(st,R) بطاقة انتظار المضيف
     morph:1            (اختياري) تحديث الشاشة بدون رسمها من جديد. العنصر اللي عليه data-live ما ينلمس داخله
     tv(st,R)           (اختياري) وش ينعرض على شاشة العرض لكل مرحلة، شوف shared/tv.js. بس الأشياء اللي يجوز الكل يشوفها، ولا شي من R.S
     click(d,b,R)       ضغطة على زر داخل اللعبة. submit(form,R) إرسال نموذج
   })

   المرحلة السرية: R.open(phase, وقت, لاعبين) تفتح مرحلة كل واحد يرسل فيها شي بالسر بـ R.submit(value).
   الأجوبة في R.S.a عند المضيف، وتنرسل للباقين مشفّرة تشفير خفيف (H.sx) عشان لو طلع المضيف اللي بعده يكمل من نفس النقطة.
   المضيف هو المرجع: كل حركة توصله، يحسبها، وينشر الحالة كاملة. */
(function(){
"use strict";
const Q=new URLSearchParams(location.search);
const BROKERS=Q.get("broker")?[Q.get("broker")]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const $=id=>document.getElementById(id);
const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/(\d)٫(?=\d)/g,"$1.").replace(/(\d)٬(?=\d)/g,"$1,").replace(/٪/g,"%");
const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uid=()=>Array.from({length:10},()=>"abcdefghijkmnpqrstuvwxyz23456789"[rnd(32)]).join("");
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
// توحيد الكتابة: الهمزات والتاء المربوطة و«ال» والحروف المكررة ما تفرق
const words=t=>String(t||"").toLowerCase().replace(/ء/g,"").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
  .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\p{L}\p{N}\s]/gu," ").split(/\s+/).filter(Boolean);
const norm=t=>words(t).map(w=>w.length>3&&w.startsWith("ال")?w.slice(2):w).join("").replace(/(.)\1+/g,"$1");
const lev=(a,b)=>{const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
// نفس الجواب حتى مع غلطة إملائية بسيطة. الأرقام لازم تتطابق
const near=(a,b)=>{const x=norm(a),y=norm(b);if(!x||!y)return x===y&&String(a).trim()===String(b).trim();if(x===y)return true;if(/\d/.test(x+y)||Math.min(x.length,y.length)<4)return false;return lev(x,y)<=(Math.min(x.length,y.length)>=8?2:1)};
// نفس الكلمة بين كلمتين كتبهم لاعبين: أشد، لأن «كتاب» و«كباب» أو «نهار» و«بهار» كلمتين مو غلطة. القصيرة نسامح فيها بس بالحروف اللي تتلخبط (ض ظ، ذ ز، ث س)
const mix=t=>t.replace(/ظ/g,"ض").replace(/ذ/g,"ز").replace(/ث/g,"س");
const same=(a,b)=>{if(!near(a,b))return false;const x=mix(norm(a)),y=mix(norm(b));return x===y||x[0]===y[0]&&Math.min(x.length,y.length)>=6};
const seal=(o,k)=>{const b=new TextEncoder().encode(JSON.stringify(o));let s="";b.forEach((c,i)=>s+=String.fromCharCode(c^k.charCodeAt(i%k.length)));return btoa(s)};
const unseal=(t,k)=>{try{const s=atob(t),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i)^k.charCodeAt(i%k.length);return JSON.parse(new TextDecoder().decode(b))}catch(e){return null}};
// كم ننتظر المضيف قبل ما ينتقل دوره. باللوبي أطول لأنه غالباً راح يرسل الرابط
const T=Object.assign({beat:8000,game:60000,lobby:75000,bye:12000,step:6000},window.ROOM_T||{});

function start(G){
  const K=k=>G.key+"_"+k,NS=G.id+(/\.workers\.dev$/.test(location.hostname)?"/v9/":"/v1/"),app=$("app"),MIN=G.min||2,MAX=G.max||20;
  const me=ls.get(K("me"),null)||{pid:uid(),name:""};ls.set(K("me"),me);
  let view="home",code=null,isHost=false,H=null,st=null,clients=[],lastKey="",hold=0,resumed=false;
  let grace=0,gcap=0,woke=0,gkey="",noNet=0,loopT=Date.now(); // مهلة قصيرة بعد ما يفتح جوال المضيف أو ينتقل دوره: الأجوبة اللي انرسلت وهو غايب توصل قبل ما نقفل السؤال
  const L={err:"",sent:{},off:0,joinT:null,back:0,note:null,hb:0,bye:0,drafts:{}};
  const track=e=>window.FX&&FX.track&&FX.track(G.name+" · "+e,e==="غرفة جديدة"?undefined:(code||""));

  const R={keep:a=>keep(a),me,L,EN,esc,rnd,shuffle,uid,ls,norm,words,same,$,S:{a:{}},
    get st(){return st},get H(){return H},get isHost(){return isHost},get code(){return code},
    toast,commit,render,send,nameOf,
    plus:n=>`<bdi class="plus" dir="ltr">${n<0?"":"+"}${n}</bdi>`,
    // السر الحالي (مثلا الكلمة عند اللي يلمّحون). الشاشة هي اللي تقرر مين يشوفه
    peek(){return isHost?R.S:st&&unseal(st.sx||"",st.sid)||{a:{}}},
    // المرحلة السرية
    open(phase,dur,who){H.pn=(H.pn||0)+1;H.phase=phase;H.key=H.gid+"."+H.pn;H.inr=who||H.players.map(x=>x.pid);H.done={};R.S.a={};H.dur=dur||0;H.end=dur?Date.now()+dur*1000:0;H.nextAt=0},
    show(phase){H.phase=phase;H.key="";H.end=0;H.dur=0;H.done={}},
    submit(v){if(st.end&&R.left()<=0)return toast("خلص الوقت ⏰");L.sent[st.key]=v;ls.set(K("sent"),{k:st.sid+st.key,v});send({k:"sub",key:st.key,v});window.FX&&FX.sound("good");render()},
    unsubmit(){delete L.sent[st.key];ls.del(K("sent"));render()},
    get sent(){return st&&st.key?L.sent[st.key]:undefined},
    get inRound(){return !!st&&(st.inr||[]).includes(me.pid)},
    get isPlayer(){return !!st&&st.players.some(x=>x.pid===me.pid)},
    left(){if(!st||!st.end)return -1;return Math.max(0,st.end-(Date.now()+(isHost?0:L.off)))},
    add(pts){H.delta=pts;for(const p in pts)H.scores[p]=(H.scores[p]||0)+pts[p]},
    // ينتقي شي ما مر على أحد في الغرفة (shared/saw.js)، ولو خلصوا: الأقل شوفة والأقدم
    pick(name,all){const q=R.best(name,all);R.mark(name,q);return q},
    // للي يجهّز أسئلة قبل وقتها: best يختار بدون تسجيل، وmark يسجّل السؤال أول ما يطلع لهم
    best(name,all){const on=(H&&H.seen&&H.seen[name])||[],pool=all.filter(i=>!on.includes(i));return SAW.sort(name,pool.length?pool:all)[0]},
    mark(name,q){const on=(H&&H.seen&&H.seen[name])||[];
      if(H&&SAW.old(name,q))toast(Saw.OLD);ls.set(K("u_"+name),Saw.add(ls.get(K("u_"+name),[]),q));if(H){H.seen=H.seen||{};H.seen[name]=[...on,q].slice(-200)}},
    timer(){if(!st.end)return"";const ms=R.left();return`<div class="top"><span class="mute">الوقت</span><span class="tmrt" data-tm>${Math.ceil(ms/1000)}</span></div><div class="tmr"><i data-tb style="transform:translateX(${Math.max(0,100-ms/(st.dur*10))}%)"></i></div>`},
    // مين أرسل ومين باقي
    prog(){return`<div class="prog">${st.inr.map(p=>`<span class="${st.done[p]?"ok":""}">${st.done[p]?"✓ ":window.Live?Live.mark(st,p):""}${esc(nameOf(p))}</span>`).join("")}</div>`},
    scores(title){const s=st,ids=[...new Set([...s.players.map(x=>x.pid),...Object.keys(s.scores||{})])].filter(p=>p!==s.pr||s.scores&&s.scores[p]),rows=ids.map(p=>[p,(s.scores||{})[p]||0]).sort((a,b)=>b[1]-a[1]);
      return`<div class="card"><h2>${title||"الترتيب"}</h2><ul class="list">${rows.map(([p,v])=>`<li><span class="av">${rows.findIndex(r=>r[1]===v)+1}</span><span class="nm">${esc(nameOf(p))}${p===me.pid?'<span class="you">أنت</span>':""}</span>${s.phase!=="done"&&s.delta&&s.delta[p]?R.plus(s.delta[p]):""}<span class="pts">${v}</span></li>`).join("")}</ul></div>`},
    winners(){const s=st,rows=Object.entries(s.scores||{}).filter(([p])=>nameOf(p)).sort((a,b)=>b[1]-a[1]),top=rows.length?rows[0][1]:0;return{top,w:top>0?rows.filter(r=>r[1]===top).map(r=>nameOf(r[0])):[]}},
    winCard(){const{top,w}=R.winners(),s=st,j=w.length>1?w.slice(0,-1).map(esc).join("، ")+" و"+esc(w[w.length-1]):esc(w[0]||"");
      if(window.Look)return Look.win(w.length?{t:w.length>1?"تعادل!":"فاز "+j,s:w.length>1?j:"",pod:Object.entries(s.scores).filter(([p])=>nameOf(p)).map(([p,v])=>({n:nameOf(p),v}))}:{t:"محد جاب نقاط",art:G.id});
      return w.length?`<div class="card winner pop"><p style="margin:0">${w.length>1?"تعادل! الفايزين":"الفايز"}</p><div class="big">${j}</div><p style="margin:6px 0 0">${top} نقطة 🏆</p></div>`:`<div class="card winner pop"><div class="big">محد جاب نقاط 🤷</div></div>`},
    // أعلى رقم في إحصائية {لاعب: رقم} وكل اللي متعادلين عليه: {v الرقم, n أساميهم, l أرقامهم}. min أقل رقم يستاهل الجائزة
    tops(o,min){const e=Object.entries(o||{}).filter(([p,v])=>v>0&&v>=(min||0)&&((st||H).names||{})[p]),v=Math.max(...e.map(x=>x[1])),l=e.filter(x=>x[1]===v).map(x=>x[0]);return l.length?{v,l,n:R.names(l)}:null},
    names:l=>{const n=l.map(nameOf);return n.length>1?n.slice(0,-1).join("، ")+" و"+n[n.length-1]:n[0]||""},
    awards(a){a=a.filter(Boolean);return a.length?`<div class="aw">${a.map(x=>`<div class="pop"><span>${x.i}</span><small>${x.t}</small><b>${esc(x.n)}</b>${x.d?`<small>${esc(x.d)}</small>`:""}</div>`).join("")}</div>`:""},
    again(){return isHost?`<button class="go" data-h="again">لعبة جديدة بنفس اللعيبة</button>`:`<p class="mute dots mid">ننتظر ${esc(nameOf(st.host))} يبدأ لعبة جديدة</p>`},
    next(label,wait){return isHost?`<button class="go" data-h="next">${label}</button>`:`<p class="mute dots mid">ننتظر ${esc(nameOf(st.host))} ${wait||"يكمّل"}</p>`},
    // أزرار المضيف وقت الجواب: غرف الأصحاب بس
    hostTools(o){return isHost?`${o&&o.force?`<button class="wide" data-h="force">${o.force}</button>`:""}<button class="wide" data-h="swap">🔄 ${o&&o.swap||"غيّر السؤال لأنه مكرر"}</button>`:""},
    // ما بقى لاعبين كفاية: اللعبة توقف وتنتظر. أول ما يرجع أو يدخل أحد تكمل بنفس النقاط، والمضيف يقدر ينهيها
    few(){if(H.phase==="wait")return;H.wp=H.phase;R.show("wait");R.note(`${H.wo?"انقطع":"طلع"} ${H.wn||"لاعب"}، وقفنا اللعبة لين يرجع`)},
    // في مهلة رجوع المضيف؟ للألعاب اللي تقفل وقتها بنفسها (every)
    late:()=>Date.now()<grace,
    note(t){H.note={id:uid(),t};L.note=H.note.id;toast(t)},
    seg(k,opts){return`<div class="seg">${opts.map(([v,t])=>`<button data-cfg="${k}" data-v="${v}" class="${String(st.set[k])===String(v)?"on":""}" aria-pressed="${String(st.set[k])===String(v)}">${t}</button>`).join("")}</div>`},
  };

  // ليش ما نقدر نبدأ؟ نفس الكلام عند المضيف وعند اللي ينتظرون
  const whyNot=s=>{const n=s.players.length;return n<MIN?G.few&&G.few(s)||`ناقصكم ${MIN-n===1?"لاعب واحد":MIN-n===2?"لاعبين":MIN-n+" لاعبين"}`:G.block&&G.block(s,R)||""};
  R.waitT=()=>whyNot(st)||`<span class="dots">ننتظر ${esc(nameOf(st.host))} يبدأ</span>`;

  /* ---------- الشبكة ---------- */
  const netUp=()=>clients.some(c=>c.connected);
  function connect(){disconnect();
    for(const url of BROKERS){let c;try{c=mqtt.connect(url,{clientId:G.key+"_"+uid(),clean:true,reconnectPeriod:2500,connectTimeout:8000,keepalive:30})}catch(e){continue}
      c.on("connect",()=>{c.subscribe(NS+code+"/+",{qos:1});onNet(true)});
      c.on("message",(t,p)=>{let m;try{m=JSON.parse(p.toString()||"null")}catch(e){return}onMsg(t.slice((NS+code+"/").length),m)});
      c.on("close",()=>onNet());c.on("offline",()=>onNet());c.on("error",()=>{});clients.push(c)}}
  function disconnect(){clients.forEach(c=>{try{c.end(true)}catch(e){}});clients=[]}
  function pub(sub,o,retain){const p=o==null?"":JSON.stringify(o);clients.forEach(c=>{if(c.connected)c.publish(NS+code+"/"+sub,p,{qos:1,retain:!!retain})})}
  const pubState=()=>{if(!H||hold>Date.now())return;H.now=Date.now();pub("state",H,true)};
  let netT,pubT;
  function onNet(fresh){clearTimeout(netT);const up=netUp();
    if(up&&fresh){if(isHost&&H){
      // رجعنا بعد غياب: نسمع قبل ما ننشر، يمكن فيه مضيف جديد
      hold=Date.now()+(resumed?1500:0);clearTimeout(pubT);pubT=setTimeout(()=>{resumed=false;hold=0;if(isHost)pubState()},resumed?1550:60)}else hello()}
    netT=setTimeout(()=>{const el=document.querySelector(".net"),bad=view==="room"&&!(st&&st.phase==="ended")&&!netUp();if(bad&&!el){const d=document.createElement("div");d.className="net";d.textContent="يعيد الاتصال…";document.body.append(d)}if(!bad&&el)el.remove()},up?0:2000)}
  // حركة لازم توصل (جرس، جواب): تنعاد لين تتغير المرحلة، لأن المضيف ممكن جواله مقفول. اللعبة لازم تتجاهل المكرر
  let kept=null;const stage=()=>[st.sid,st.phase,st.key,st.round,st.n].join();
  function keep(a){send(a);kept=isHost?null:{a,t:Date.now(),n:1,k:stage()}}
  setInterval(()=>{if(!kept)return;if(!st||isHost||view!=="room"||kept.k!==stage()||kept.n>40){kept=null;return}
    if(Date.now()-kept.t>2500){kept.t=Date.now();if(kept.n++===1)toast("📵 ننتظر جوال المضيف");pub("act",kept.a)}},500);
  function send(a){a.pid=me.pid;if(isHost)hostAct(a);else pub("act",a)}
  function hello(){if(view!=="home")send({k:"hello",name:me.name,j:L.back?1:0})}

  function onMsg(sub,m){
    window.Live&&Live.recv(sub,m);if(sub==="lv")return;
    if(sub==="state"){
      if(isHost){if(!m||!H||m.sid!==H.sid||m.host===me.pid)return;
        if(m.seq>H.seq||m.seq===H.seq&&m.host<me.pid)demote();else{clearTimeout(pubT);pubT=setTimeout(pubState,300);return}}
      if(!m){if(st&&st.phase!=="ended"){st={...st,phase:"ended"};render()}return}
      if(st&&m.sid===st.sid){
        if(m.seq<st.seq)return;
        if(m.host===st.host)L.hb=Date.now();
        // نفس الحالة بوقت أحدث (بعد تحديث الصفحة تجينا أول نسخة محفوظة وقتها قديم)
        if(m.seq===st.seq){if(m.now)L.off=Math.max(L.off,m.now-Date.now());return resync(true)}
      }
      if(!st||m.host!==st.host){L.hb=Date.now();L.bye=0}
      if(m.now)L.off=m.now-Date.now();
      if(m.note&&m.note.id!==L.note){if(st)toast(m.note.t);L.note=m.note.id}
      sawIt(st&&st.sid===m.sid&&st.seen,m.seen);
      st=m;clearTimeout(L.joinT);const inn=m.players.some(x=>x.pid===me.pid);
      if((m.ko||[]).includes(me.pid)&&!inn){
        if(view==="join"&&(ls.get(K("last"),null)||{}).code!==code)L.back=1;
        if(!L.back){ls.del(K("last"));disconnect();st=null;go("home");return toast("المضيف طلّعك من الغرفة")}
      }else if(inn)L.back=0;
      if(view==="join"){view="room";ls.set(K("last"),{code,host:false,t:Date.now()})}
      // المضيف سلّمني الغرفة
      if(m.hand===me.pid&&m.host===me.pid&&inn)return adopt(true);
      unsent();resync(true);render();
    }else if(sub==="act"){if(isHost&&m&&typeof m.pid==="string")SAW.got(m)||hostAct(m)}
    else if(sub==="chat"){if(m&&window.Chat)Chat.recv(m)}
    else if(sub==="hb"&&m&&st&&!isHost&&m.sid===st.sid&&m.h===st.host){if(m.bye)L.bye=Date.now();else{L.hb=Date.now();L.bye=0}}
  }
  // بعد تحديث الصفحة: جوابي اللي أرسلته يرجع يبان عندي، ولو ما وصل ينرسل من جديد
  function unsent(){if(!st||!st.key||L.sent[st.key]!==undefined)return;const z=ls.get(K("sent"),null);if(z&&z.k===st.sid+st.key)L.sent[st.key]=z.v}
  let lastRe=0;
  function resync(quick){
    if(!st||isHost||view!=="room"||st.phase==="ended"||quick&&Date.now()-lastRe<1500)return;let did=0;
    if(!st.players.some(x=>x.pid===me.pid)){hello();did=1}
    else if(st.key&&L.sent[st.key]!==undefined&&!st.done[me.pid]&&st.inr.includes(me.pid)){send({k:"sub",key:st.key,v:L.sent[st.key]});did=1}
    if(did)lastRe=Date.now()}
  setInterval(()=>resync(),4000);

  /* ---------- المضيف ---------- */
  function newHost(name,c){code=c||String(10000+rnd(90000));isHost=true;R.S={a:{}};L.sent={};track("غرفة جديدة");
    H={sid:uid(),gid:uid(),seq:0,code,host:me.pid,phase:"lobby",key:"",round:0,set:{},players:[{pid:me.pid,name}],names:{[me.pid]:name},inr:[],done:{},scores:{},delta:{},ko:[],end:0,dur:0,played:0};
    G.init(H,R)}
  function commit(){if(!H)return;if(H.phase==="done")track("خلصت");window.Party&&Party.fix(H,G.id);H.seq++;H.now=Date.now();H.sx=seal(R.S,H.sid);st=H;pubState();window.TV&&TV.push();ls.set(K("host"),H);ls.set(K("last"),{code,host:true,t:Date.now()});render()}
  const SAW=Saw({key:G.key,me:me.pid,st:()=>st,host:()=>isHost,up:()=>netUp(),send:a=>send(a),lists:()=>{const r={},p=K("u_");for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(p))r[k.slice(p.length)]=ls.get(k,[])}return r}});
  // اللاعب كمان يتذكر اللي مر عليه في غرف غيره. وأول ما يدخل ياخذ آخر سؤال بس، لأن اللي قبله ما شافه
  function sawIt(was,now){for(const n in now||{}){const l=now[n];if(!Array.isArray(l))continue;const add=was?l.filter(x=>!(was[n]||[]).includes(x)):l.slice(-1);if(add.length)ls.set(K("u_"+n),add.reduce(Saw.add,ls.get(K("u_"+n),[])))}}
  function hostAct(a){if(!H)return;const p=a.pid;
    if(a.k==="hello"){
      if(H.ko.includes(p)){if(!a.j)return;H.ko=H.ko.filter(x=>x!==p)}
      const name=(window.uniqName||((a,b,n)=>n))(H.players,p,String(a.name||"").trim().slice(0,18)||"لاعب"),ex=H.players.find(x=>x.pid===p);
      if(ex){if(ex.name===name)return pubState();ex.name=name}
      else{if(H.players.length>=MAX)return;H.players.push({pid:p,name});G.join&&G.join(H,p,R)}
      H.names[p]=name;if(H.phase==="wait"&&(!G.enough||G.enough(on(H))))resume();return commit()}
    if(a.k==="leave"){if(p===H.host||!H.players.some(x=>x.pid===p))return;removeP(p);return commit()}
    if(a.k==="sub"){
      if(!H.key||a.key!==H.key||!H.inr.includes(p))return;
      const v=G.sub(H,p,a.v,R);if(v===undefined)return;
      if(H.done[p]&&JSON.stringify(R.S.a[p])===JSON.stringify(v))return pubState();
      R.S.a[p]=v;H.done[p]=1;if(allIn())G.close(H,R);return commit()}
    if(G.act&&H.players.some(x=>x.pid===p)&&G.act(H,a,R))commit()}
  // ما ننتظر اللي انقطع أو طلع
  function allIn(){const n=H.inr.filter(p=>!(H.off||[]).includes(p)||H.done[p]);return H.inr.length?n.length>0&&n.every(p=>H.done[p]):true}
  function removeP(p){H.players=H.players.filter(x=>x.pid!==p);H.inr=(H.inr||[]).filter(x=>x!==p);delete H.done[p];delete R.S.a[p];H.wn=H.names[p];H.wo=0;if(H.phase!=="wait")G.left&&G.left(H,p,R)}
  // نكمل بعد الانتظار: لو كانت النتيجة طالعة نرجع لها، وغيرها نعيد السؤال من أوله
  function resume(){const w=H.wp;H.wp="";if(w==="reveal"||w==="tie")R.show(w);else G.redo(H,R,w);R.note("كملنا اللعبة 👏")}
  // نفس الغرفة بالمتصلين بس
  const on=s=>({...s,players:s.players.filter(x=>!(s.off||[]).includes(x.pid))});
  const wait=()=>{grace=Date.now()+5000;gcap=grace+10000;gkey=H.key;H.slack=H.key};
  function begin(){track("بدأ اللعب");H.few=0;H.gid=uid();H.pn=0;H.round=0;H.scores={};H.delta={};H.stat={};H.played++;G.begin(H,R);commit()}
  setInterval(()=>{const now=Date.now(),slept=now-loopT>3000;loopT=now;
    if(slept&&isHost&&H&&(H.key||H.end)&&(gkey!==H.key||now>grace+(document.visibilityState==="visible"?5000:60000)))wait();
    else if(slept&&!woke){grace=Math.max(grace,now+1000);woke=now} // لسا ما وصلنا إن الصفحة ظاهرة: ننتظر لحظة
    else if(woke&&document.visibilityState==="visible"){if(now-woke<1500&&isHost&&H&&(H.key||H.end))wait();woke=0}
    // نت المضيف مقطوع وصفحته مفتوحة: ما نقفل السؤال لين يرجع وتوصل الأجوبة، وإلا يطلع «محد جاوب»
    if(isHost&&H&&(H.key||H.end)&&view==="room"&&(!netUp()||!navigator.onLine)){noNet=noNet||now;if(now-noNet<90000){grace=Math.max(grace,now+5000);gkey=H.key;H.slack=H.key}}else noNet=0;
    if(now<gcap&&!netUp())grace=Math.max(grace,Math.min(gcap,now+5000)); // نته لسا ما رجع: ننتظره يتصل ثم توصل الأجوبة
    if(isHost&&H&&view==="room"&&H.phase!=="ended"&&!hold){
      // المقطوع مثل اللي طلع: لو المتصلين ما يكفون نوقف، وأول ما يرجع نكمل لحالنا
      if(H.phase==="wait"){if(!G.enough||G.enough(on(H))){resume();commit()}}
      else if(G.enough&&(H.off||[]).length&&!["lobby","done"].includes(H.phase)&&now>=grace&&!G.enough(on(H))){H.wn=H.off.map(nameOf).join(" و");H.wo=H.off.every(p=>(H.aw||[]).includes(p))?2:1;R.few();commit()}
      else if(H.key&&(H.end&&now>=H.end+250&&(gkey!==H.key||now>=grace)||allIn())){G.close(H,R);commit()}
      else if(G.every&&G.every(H,R))commit()}
    tick()},250);
  function tick(){const el=app.querySelector("[data-tm]");if(!el)return;const ms=R.left();if(ms<0)return;
    const s=String(Math.ceil(ms/1000));if(el.textContent!==s){el.textContent=s;if(+s<=5&&+s>0&&R.inRound&&R.sent===undefined)window.FX&&FX.sound("tap")}
    const b=app.querySelector("[data-tb]");if(b)b.style.transform=`translateX(${Math.max(0,100-ms/(st.dur*10))}%)`;
    // كتب وما أرسل: نرسله عنه قبل يخلص الوقت بلحظة
    if(ms<900&&ms>0&&L.auto!==st.end){L.auto=st.end;const f=app.querySelector("form[data-auto]"),i=f&&f.querySelector("input");if(i&&i.value.trim())f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}))}}

  /* ---------- نقل الغرفة ---------- */
  setInterval(()=>{if(isHost&&H&&view==="room"&&H.phase!=="ended"&&!hold)pub("hb",{sid:H.sid,h:me.pid})},T.beat);
  addEventListener("pagehide",()=>{if(isHost&&H&&view==="room"&&H.phase!=="ended")pub("hb",{sid:H.sid,h:me.pid,bye:1})});
  let lastTick=Date.now();
  setInterval(()=>{const now=Date.now(),slept=now-lastTick>6000;lastTick=now;
    // الجوال كان مقفل: المضيف يسمع قبل ينشر، واللاعب يعطي المضيف مهلة من جديد
    if(slept){if(isHost&&H){hold=now+2000;setTimeout(()=>{if(hold){hold=0;if(isHost)pubState()}},2050)}else L.hb=now;return}
    if(isHost||!st||view!=="room"||st.phase==="ended")return;if(!L.hb||!netUp()){L.hb=now;if(L.bye)L.bye=now;return}
    const gone=L.bye?now-L.bye:now-L.hb,pt=window.Party&&Party.code&&Party.state?Party.state.host:null, // داخل الجَمعة: مضيف الجَمعة أولى
      lim=L.bye?pt===me.pid?4000:T.bye:st.phase==="lobby"?T.lobby:T.game;if(gone<lim)return;
    const c=st.players.map(x=>x.pid).filter(p=>p!==st.host||p===me.pid).sort((a,b)=>(b===pt)-(a===pt)||((st.off||[]).includes(a))-((st.off||[]).includes(b)));
    const i=c.indexOf(me.pid);if(i<0||gone<lim+i*T.step)return;adopt(false)},1000);
  function adopt(handed){const old=st.host,o=L.off;H=JSON.parse(JSON.stringify(st));isHost=true;code=H.code;H.host=me.pid;H.hand="";H.seq+=1000;
    R.S=unseal(H.sx||"",H.sid)||{a:{}};R.S.a=R.S.a||{};if(H.end)H.end-=o;if(H.nextAt)H.nextAt-=o;L.off=0;L.hb=Date.now();L.bye=0;hold=0;if((H.key||H.end)&&!handed)wait();H.off=(H.off||[]).filter(p=>p!==me.pid&&p!==old);if(!handed&&old!==me.pid)H.off.push(old); // يبقى بمكانه لين يرجع، وما ننتظره
    H.note={id:uid(),t:`👑 ${nameOf(me.pid)} صار المضيف`};L.note=H.note.id;G.took&&G.took(H,R);toast("👑 الحين أنت المضيف، كمّلوا من نفس النقطة");window.FX&&FX.sound("good");track("انتقل المضيف");commit();
    // جوابي اللي أرسلته والمضيف القديم غايب ما وصل لأحد
    if(H.key&&L.sent[H.key]!==undefined&&!H.done[me.pid])send({k:"sub",key:H.key,v:L.sent[H.key]})}
  function demote(){isHost=false;H=null;st=null;R.S={a:{}};hold=0;ls.del(K("host"));ls.set(K("last"),{code,host:false,t:Date.now()});L.hb=Date.now();toast("فيه مضيف جديد مسك الغرفة وأنت غايب")}
  // يسلّم الغرفة للاعب محدد. leave: ويطلع هو
  function handTo(p,leave){if(!isHost||!H||!H.players.some(x=>x.pid===p))return false;
    if(leave)removeP(me.pid);H.host=p;H.hand=p;H.note={id:uid(),t:`👑 ${nameOf(p)} صار المضيف`};L.note=H.note.id;
    H.seq++;H.now=Date.now();H.sx=seal(R.S,H.sid);pub("state",H,true);st=JSON.parse(JSON.stringify(H));isHost=false;H=null;L.off=0;L.hb=Date.now();L.bye=0;ls.del(K("host"));
    if(!leave){ls.set(K("last"),{code,host:false,t:Date.now()});toast(`سلّمت الغرفة لـ${nameOf(p)}`);render()}return true}
  const heir=()=>{const o=H.players.map(x=>x.pid).filter(p=>p!==me.pid);return o.find(p=>!(H.off||[]).includes(p))||null};

  /* ---------- الواجهة ---------- */
  let toastT;
  function toast(t){let el=document.querySelector(".toast");if(!el){el=document.createElement("div");el.className="toast";el.setAttribute("role","status");document.body.append(el)}el.textContent=EN(t);clearTimeout(toastT);toastT=setTimeout(()=>el.remove(),3200)}
  function nameOf(p){const s=st||H;return s&&((s.names||{})[p]||(s.players.find(x=>x.pid===p)||{}).name)||"لاعب"}
  const header=()=>`<div class="top"><span class="tag">غرفة ${esc(st.code)}</span>${G.head&&st.phase!=="lobby"?`<span class="tag">${G.head(st,R)}</span>`:""}${isHost&&window.Live&&!["lobby","ended"].includes(st.phase)&&st.players.length>1?Live.kickHtml:""}${window.Live&&!["lobby","ended","done"].includes(st.phase)&&st.players.length>1&&R.isPlayer?Live.awayHtml:""}</div>`;
  const foot=()=>isHost?`${window.TV&&st.phase!=="lobby"?TV.card():""}<div class="mid"><button class="link" data-h="out">اطلع وسلّم الغرفة لغيرك</button> · <button class="link" data-h="end">إنهاء الغرفة</button></div>`:`<div class="mid"><button class="link" data-h="leave">اطلع من الغرفة</button></div>`;
  function players(){const s=st;if(G.grid)return G.grid(s,R);return`<div class="card"><h2>اللعيبة (${s.players.length})</h2><ul class="list">${s.players.map((x,i)=>`<li><span class="av">${x.pid===s.host?"👑":i+1}</span><span class="nm">${esc(x.name)}${x.pid===me.pid?'<span class="you">أنت</span>':""}</span>${isHost&&x.pid!==me.pid?`<button class="x" data-give="${esc(x.pid)}" aria-label="سلّم الغرفة لـ${esc(x.name)}">👑 سلّمه</button><button class="x" data-kick="${esc(x.pid)}" aria-label="طلّع ${esc(x.name)}">طلّع</button>`:""}</li>`).join("")}</ul></div>`}
  // فريق نقص والثاني فيه زيادة: المضيف ينقل واحد من نفس شاشة التوقف وتكمل اللعبة
  function balance(s){
    if(!G.enough||!s.set||s.set.mode==="solo")return"";const on1=s.players.filter(x=>!(s.off||[]).includes(x.pid)&&x.pid!==s.pr),c=[0,1].map(t=>on1.filter(x=>x.team===t));
    const b=c[0].length>c[1].length?0:1;if(c[b].length-c[1-b].length<2)return"";
    return`<div class="card"><h2>انقلوا واحد وكمّلوا</h2><p class="mute">اختر مين ينتقل للفريق الناقص</p><div class="chips">${c[b].map(x=>`<button data-h="mvt" data-p="${esc(x.pid)}" data-t="${1-b}">${esc(x.name)} ⇄</button>`).join("")}</div></div>`}
  const WO=s=>s.wo===2?"طلع شوي وراجع":s.wo?"انقطع":"طلع";
  const canResume=()=>{const l=ls.get(K("last"),null),h=ls.get(K("host"),null);return l&&(l.host?h&&h.phase!=="ended":true)?l:null};
  const V={
    home(){const l=canResume();return`${G.hero?G.hero(R):window.Look?Look.hero(G.name,{lead:G.tag}):`<div class="hero pop">${G.logo}<h1>${G.name}</h1><p class="mute">${G.tag}</p></div>`}
<button class="go" data-h="create">سوّ غرفة، أنا المضيف</button><button class="wide" data-h="join">ادخل غرفة بالكود</button>
${l?`<button class="wide link" data-h="resume">ارجع لغرفة ${esc(l.code)}</button>`:""}<div class="card"><h2>طريقة اللعب</h2>${G.rules}</div>`},
    create(){return`<div class="top"><button class="link" data-h="home">رجوع</button></div>${G.top?G.top("سوّ غرفة"):`<h2>سوّ غرفة</h2>`}<form data-f="create"><label for="inName">اسمك</label><input id="inName" maxlength="18" autocomplete="off" value="${esc(me.name)}" placeholder="مثلا نواف" required><button class="go" type="submit">سوّ الغرفة</button></form>`},
    join(){return`<div class="top"><button class="link" data-h="home">رجوع</button></div>${G.top?G.top("ادخل الغرفة"):`<h2>ادخل الغرفة</h2>`}<form data-f="join"><label for="inCode">كود الغرفة</label><input id="inCode" class="codein" inputmode="numeric" maxlength="5" autocomplete="off" value="${esc(code||"")}" placeholder="12345" required><label for="inName">اسمك</label><input id="inName" maxlength="18" autocomplete="off" value="${esc(me.name)}" placeholder="اسمك" required>${L.err?`<p class="err">${esc(L.err)}</p>`:""}<button class="go" type="submit" id="bGo">ادخل</button></form>`},
    room(){const s=st;
      if(!s)return`<div class="card wait"><p class="mute dots">ندخل الغرفة ${esc(code)}</p></div><div class="mid"><button class="link" data-h="home">رجوع</button></div>`;
      if(s.phase==="ended")return`<div class="card wait">${window.Look?Look.say():""}<div class="big" style="font-size:36px">انتهت الغرفة</div><p class="mute">شكرا على اللعب</p></div>${Object.keys(s.scores||{}).length?R.scores():""}<button class="go" data-h="home">الرئيسية</button>`;
      if(!isHost&&!R.isPlayer)return`${header()}<div class="card wait"><p class="mute dots">${s.players.length>=MAX?"الغرفة مليانة":"ندخلك الغرفة"}</p></div>${foot()}`;
      if(s.phase==="wait"){const alt=isHost&&G.alt&&G.alt.ok(on(s));return`${header()}<div class="card wait"><div class="big" style="font-size:34px">وقفنا اللعبة ⏸️</div><p>${WO(s)} ${esc(s.wn||"لاعب")}، وعددكم ما يكفي${s.set&&s.set.mode&&s.set.mode!=="teams"?"":" أو فيه فريق فاضي"}. أول ما يرجع أو يدخل غيره تكملون بنفس النقاط.</p><p class="mute" style="margin:0">كود الغرفة</p><div class="code">${esc(s.code)}</div></div>${isHost?balance(s):""}${alt?`<button class="go" data-h="alt">${G.alt.t}</button>`:""}${isHost?`<button class="wide" data-h="stop">خلاص، شوفوا النتيجة</button>`:`<p class="mute dots mid">ننتظر</p>`}${foot()}`}
      if(s.phase!=="lobby")return header()+(s.phase==="done"&&s.few?`<div class="card mid"><b>وقفت اللعبة لأن ما بقى لاعبين كفاية 🚪</b></div>`:"")+G.view(s,R)+foot();
      const link=location.origin+location.pathname+"#"+s.code,why=whyNot(s);
      return`${header()}${isHost?`<div class="card mid"><p class="mute" style="margin:0">كود الغرفة</p><div class="code">${esc(s.code)}</div><p class="mute">خلهم يفتحون الموقع ويكتبون الكود، أو أرسل لهم الرابط</p><div class="roomlink" dir="ltr">${esc(link)}</div><div class="sharerow"><button id="bShare" data-h="copy">📋 انسخ الرابط</button>${navigator.share&&matchMedia("(pointer:coarse)").matches?`<button id="bSend" data-h="share">أرسل</button>`:""}</div></div>
<div class="card"><h2>الإعدادات</h2>${G.settings(s,R)}</div>`
      :G.waiting?G.waiting(s,R):`<div class="card wait">${window.Look?Look.say():""}<div class="big" style="font-size:34px">داخل الغرفة</div><p class="mute">${R.waitT()}</p></div>`}${G.lobby?G.lobby(s,R):""}${window.TV?TV.card():""}${players()}${isHost?`${why?`<p class="err mid">${why}</p>`:""}<button class="go" data-h="start" ${why?"disabled":""}>ابدأ اللعب</button>`:""}${foot()}`}
  };
  // نفس الشاشة وتغيّر فيها شي بسيط: نعدّل اللي تغيّر بس، عشان الحركة والأزرار ما تنرسم من جديد (G.morph)
  function morph(a,b){
    const x=[...a.childNodes],y=[...b.childNodes];
    y.forEach((n,i)=>{const o=x[i];if(!o)return a.append(n);
      if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName||(o.id||"")!==(n.id||""))return o.replaceWith(n);
      if(n.nodeType!==1){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return}
      for(const t of [...o.attributes])if(!n.hasAttribute(t.name)&&t.name!=="open")o.removeAttribute(t.name);
      for(const t of n.attributes)if(o.getAttribute(t.name)!==t.value)o.setAttribute(t.name,t.value);
      if(!o.hasAttribute("data-live"))morph(o,n)});
    x.slice(y.length).forEach(n=>n.remove())}
  function render(){
    // نحافظ على اللي ينكتب لو وصلت حالة جديدة وانت تكتب
    app.querySelectorAll("[data-keep]").forEach(i=>{L.drafts[i.dataset.keep]=i.value});
    const a=document.activeElement,k0=a&&app.contains(a)&&a.id?{id:a.id,keep:a.dataset.keep,s:a.selectionStart,e:a.selectionEnd,v:a.value}:null,y=scrollY;
    const k=view+"|"+(st?st.phase+(st.key||"")+st.round:"");if(G.morph&&k===lastKey){const t=document.createElement("div");t.innerHTML=V[view]();morph(app,t)}else app.innerHTML=V[view]();
    app.querySelectorAll("[data-keep]").forEach(i=>{const v=L.drafts[i.dataset.keep];if(v!=null)i.value=v});
    if(L.arm){const el=[...app.querySelectorAll("button")].find(b=>[b.dataset.h||"",b.dataset.give||"",b.dataset.kick||""].join("|")===L.arm.k);if(el&&Date.now()<L.arm.t)el.textContent=L.arm.w}
    if(k0){const el=$(k0.id);if(el&&el.dataset.keep===k0.keep){if(!k0.keep&&el.value!==k0.v&&k===lastKey)el.value=k0.v;el.focus({preventScroll:true});try{el.setSelectionRange(k0.s,k0.e)}catch(e){}}}
    if(k!==lastKey){window.FX&&FX.change(view,st,lastKey,isHost);lastKey=k;scrollTo(0,0)}else scrollTo(0,y);
    G.after&&view==="room"&&st&&G.after(st,R)}
  function go(v){view=v;L.err="";render();if(v==="join"||v==="create")setTimeout(()=>{const el=v==="join"&&!code?$("inCode"):$("inName");el&&!el.value&&el.focus()},50)}
  let wl=null;async function wake(){try{wl=await navigator.wakeLock?.request("screen")}catch(e){}}
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&view==="room"){wake();if(!isHost&&netUp())hello()}});

  function enterHost(){view="room";connect();commit();wake()}
  function resumeHost(h){H=h;code=H.code;isHost=true;R.S=unseal(H.sx||"",H.sid)||{a:{}};R.S.a=R.S.a||{};resumed=true;hold=Date.now()+9000;view="room";st=H;if(H.key)wait();unsent();connect();render();wake();
    // لو ما فيه نت أبد، ما نوقف اللعبة عند المضيف
    setTimeout(()=>{if(hold&&resumed){hold=0;resumed=false}},9000)}
  function enterPlayer(c,soft){track("لاعب دخل غرفة");code=c;isHost=false;H=null;st=null;view="join";L.err="";L.sent={};connect();render();
    const b=$("bGo");if(b){b.disabled=true;b.textContent="ندوّر على الغرفة…";window.FX&&FX.look&&FX.look(b,netUp,()=>{clearTimeout(L.joinT);disconnect()})}clearTimeout(L.joinT);
    if(!soft)L.joinT=setTimeout(()=>{if(!st){disconnect();ls.del(K("last"));L.err="ما لقينا الغرفة. تأكد من الكود.";render()}},9000);wake()}

  app.addEventListener("submit",e=>{e.preventDefault();const f=e.target,k=f.dataset.f;
    if(k==="create"||k==="join"){const n=$("inName").value.trim().slice(0,18);let c;
      if(k==="join"){c=EN($("inCode").value).replace(/\D/g,"");if(c.length!==5){L.err="الكود 5 أرقام";return render()}}
      if(!n)return;me.name=n;ls.set(K("me"),me);if(k==="create"){newHost(n);enterHost()}else enterPlayer(c);return}
    if(st&&G.submit){G.submit(f,R);const a=document.activeElement;if(a&&a.blur&&!f.isConnected)a.blur()}});
  app.addEventListener("click",e=>{const b=e.target.closest("button,[data-c]");if(!b||b.disabled)return;const d=b.dataset,h=d.h;
    // التأكيد يبقى 5 ثواني حتى لو الشاشة انرسمت من جديد بين الضغطتين
    const sure=t=>{const k=[h||"",d.give||"",d.kick||""].join("|"),n=Date.now();if(L.arm&&L.arm.k===k&&n<L.arm.t){L.arm=null;return true}L.arm={k,t:n+5000,w:t||"متأكد؟ اضغط مرة ثانية"};b.textContent=L.arm.w;setTimeout(()=>{if(L.arm&&Date.now()>=L.arm.t){L.arm=null;render()}},5050);return false};
    if(h==="home"){disconnect();clearTimeout(L.joinT);st=null;H=null;isHost=false;code=null;return go("home")}
    if(h==="create")return go("create");
    if(h==="join"){code=null;return go("join")}
    if(h==="resume"){const l=canResume();if(!l)return;if(l.host)return resumeHost(ls.get(K("host")));if(!me.name){code=l.code;return go("join")}return enterPlayer(l.code)}
    if(h==="copy"||h==="share"){const link=location.origin+location.pathname+"#"+st.code,t=`تعال العب ${G.name}، كود الغرفة ${st.code}\n${link}`;if(h==="share")return navigator.share({text:t}).catch(()=>{});
      const done=()=>{toast("تم نسخ الرابط ✓");window.FX&&FX.sound("good")},old=()=>{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();ok?done():toast("انسخ الرابط من فوق")};
      return navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(t).then(done,old):old()}
    if(h==="leave"){if(st&&st.phase!=="lobby"&&!sure())return;send({k:"leave"});ls.del(K("last"));setTimeout(disconnect,500);st=null;code=null;return go("home")}
    if(!st)return;
    if(isHost&&H){
      if(h==="out"){if(!sure())return;const p=heir();
        if(!p){pub("state",null,true)}else handTo(p,true);
        ls.del(K("host"));ls.del(K("last"));setTimeout(disconnect,900);H=null;isHost=false;st=null;code=null;view="home";return go("home")}
      if(h==="end"){if(!sure())return;H.phase="ended";commit();return void setTimeout(()=>{pub("state",null,true);ls.del(K("host"));ls.del(K("last"));disconnect()},800)}
      if(d.give){if(!sure("متأكد؟"))return;return handTo(d.give)}
      if(d.kick){if(!sure("متأكد؟"))return;removeP(d.kick);H.ko=[...H.ko.filter(x=>x!==d.kick),d.kick].slice(-20);return commit()}
      if(d.cfg){const v=d.v===""||isNaN(+d.v)?d.v:+d.v;if(H.set[d.cfg]===v&&!G.multi)return;if(!G.cfg||G.cfg(H,d.cfg,v,R)!==true)H.set[d.cfg]=v;return commit()}
      if(h==="start"){if(H.players.length<MIN||G.block&&G.block(H,R))return;return begin()}
      if(h==="again"){R.show("lobby");H.round=0;return commit()}
      if(h==="force"){if(H.key){if(G.sureForce&&G.sureForce(H)&&!sure())return;G.close(H,R);return commit()}return}
      if(h==="swap"){if(G.swap(H,R)!==false)commit();return}
      if(h==="mvt"&&H.phase==="wait"){const x=H.players.find(y=>y.pid===d.p);if(!x)return;x.team=+d.t;window.Party&&Party.isHost&&Party.teamOf(x.pid)!==undefined&&Party.setTeam(x.pid,x.team);return commit()}
      if(h==="stop"&&H.phase==="wait"){R.show("done");H.few=1;return commit()}
      if(h==="alt"&&H.phase==="wait"&&G.alt&&G.alt.ok(on(H))){const w=H.wp;H.wp="";G.alt.go(H,R);if(w==="reveal"||w==="tie"){H.phase=w;G.next(H,R)}else G.redo(H,R);return commit()}
      if(h==="next"){if(H.phase==="wait")return;G.next(H,R);return commit()}
    }
    G.click&&G.click(d,b,R)});

  /* ---------- البداية ---------- */
  if(typeof mqtt==="undefined"){app.innerHTML=`<div class="card"><p class="err">ما قدرنا نحمّل اللعبة. حدّث الصفحة.</p></div>`;return}
  // بعد ما يخلص سكربت اللعبة كله: المضيف اللي يحدّث الصفحة يرجع لنص اللعبة على طول، والشاشة تحتاج أشياء معرّفة تحت Room.start
  queueMicrotask(()=>{
  const PT=window.Party?Party.game(G.key,()=>G.rules):null,h=location.hash.replace(/\D/g,"");
  const last=ls.get(K("last"),null),hs=ls.get(K("host"),null),fresh=last&&Date.now()-(last.t||0)<12*3600e3;
  if(PT){me.pid=PT.pid;me.name=PT.name;ls.set(K("me"),me);
    if(PT.host){if(hs&&hs.code===PT.code&&hs.phase!=="ended")resumeHost(hs);else{newHost(PT.name,PT.code);enterHost()}}else enterPlayer(PT.code,true)}
  else if(h.length===5){history.replaceState(null,"",location.pathname+location.search);
    if(fresh&&last.host&&hs&&hs.code===h&&hs.phase!=="ended")resumeHost(hs);else{code=h;if(me.name)enterPlayer(h);else go("join")}}
  else if(fresh&&last.host&&hs&&hs.phase!=="ended")resumeHost(hs);
  else if(fresh&&!last.host&&me.name)enterPlayer(last.code);
  else render();
  });
  const active=()=>view==="room"&&!!st&&st.phase!=="ended";
  window.Chat&&Chat.attach({pub:m=>pub("chat",m),me:()=>({pid:me.pid,name:me.name}),team:()=>null,nameOf:p=>st&&st.names&&st.names[p],active,room:()=>view==="room"?code||"":"",g:G.id,people:()=>null,noSend:()=>G.mute&&st?G.mute(st,R):""});
  // شاشة العرض: اللوبي والانتظار والفوز جاهزة هنا، والباقي من G.tv
  function tvView(s){const ids=s.players.map(x=>x.pid),g=G.tv&&s.phase!=="wait"&&G.tv(s,R)||{};
    if(s.phase==="wait")return{k:"wait",join:1,tag:"وقفنا اللعبة ⏸",sub:`${WO(s)} ${s.wn||"لاعب"}، وعددكم ما يكفي. أول ما يرجع أو يدخل أحد تكملون بنفس النقاط`,ppl:TV.ppl(s,ids)};
    if(s.phase==="lobby")return Object.assign({k:"lobby",join:1,sub:s.players.length<MIN?"":"ننتظر المضيف يبدأ اللعب",ppl:TV.ppl(s,ids)},g);
    return Object.assign({k:s.phase+(s.key||"")+(s.round||"")},s.phase==="done"?TV.win(s,s.scores):{},g)}
  window.TV&&TV.attach({g:G.id,H:()=>H,st:()=>st,isHost:()=>isHost,commit,active:()=>view==="room"&&!!H&&H.phase!=="ended",view:tvView});
  window.Live&&Live.attach({pub:m=>pub("lv",m),me:()=>me.pid,isHost:()=>isHost,H:()=>H,st:()=>st,commit:()=>commit(),active,kick:removeP,give:handTo,away:p=>{if(!["lobby","done","wait","ended"].includes(H.phase)&&G.away)G.away(H,p,R)},heir(){ // مين بيمسك الغرفة وبعد كم
    if(isHost||!st||!L.hb&&!L.bye)return null;const pt=window.Party&&Party.code&&Party.state?Party.state.host:null,c=st.players.map(x=>x.pid).filter(p=>p!==st.host).sort((a,b)=>(b===pt)-(a===pt)||((st.off||[]).includes(a))-((st.off||[]).includes(b)));
    return c.length?{p:c[0],ms:(L.bye?T.bye:st.phase==="lobby"?T.lobby:T.game)-(Date.now()-(L.bye||L.hb))}:null}});
  return R;
}
window.Room={start,norm,same,near,words,shuffle,rnd};
})();
