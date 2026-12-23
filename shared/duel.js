/* تحدي 1v1: اثنين، best of 3: أول واحد يفوز بلعبتين ياخذ التحدي.
   صفحة التحدي (1v1/) فيها البحث والاختيار والتصويت والنتيجة، وصفحات الألعاب تستخدم هالملف بس لما يفتحها التحدي
   (?duel=<كود التحدي>). بدون هالرابط ما يغيّر شي في اللعبة.
   ينضاف بعد shared/match.js.

   الرسائل (duel/v1/<كود>/...):
     state (محفوظة، من القائد) {sid,seq,code,host,phase,players,pick,game,gcode,log,pts,v,again,left,ms,k,why,draw}
       phase: wait ينتظر خصم | pick واحد يختار: القائد أول لعبة وخصمه الثانية | go عد قبل اللعبة | game يلعبون | vote اللعبة الثالثة، يتفقون أو قرعة | final النتيجة
     act   (من الخصم) hello | leave | pick | vote (اقتراح) | lock (تأكيد نهائي) | again | claim (القائد انقطع والخصم أخذ الفوز)
     hb    نبضة كل 4 ثواني من الاثنين، عشان نعرف لو أحد انقطع
     full  الغرفة اكتملت
     chat  الشات
   pts = عدد الألعاب اللي فاز فيها كل واحد. اللعبة اللي تنتهي بتعادل ما تنحسب لأحد ويلعبون غيرها،
   وبعد 5 ألعاب نوقف حتى لو محد وصل لفوزين: الأكثر فوز ياخذها، ولو تساووا تعادل */
(function(){
  // رابط التجربة له غرف لحاله، عشان ما يلقى لاعبين من الموقع الأساسي بنسخة ثانية
  const NS=/\.workers\.dev$/.test(location.hostname)?"duel/test/":"duel/v1/",NEED=2,MAX=5;
  const T_PICK=20000,T_GO1=8000,T_GO=5000,T_PICK2=30000,T_VOTE=45000,T_DRAW=8500,T_WARN=15000,T_GONE=50000,T_RES=9000;
  // الألعاب اللي تضبط لشخصين، وإعداداتها أقصر من اللعب العشوائي عشان 3 ألعاب ما تطول
  const GAMES=[
    {id:"sitmiya",i:"❓",n:"سؤال وجواب",d:"12 سؤال بالدور",k:"b6",c:"#6cc9f2",t:"#0d2433",team:1,set:H=>Object.assign(H.set,{cats:2})},
    {id:"jaras",i:"🔔",n:"الجرس",d:"10 أسئلة، الأسرع يجاوب",k:"jr",c:"#4b7bff",t:"#fff",team:1,set:H=>Object.assign(H.set,{q:10})},
    {id:"top10",i:"🔟",n:"توب 10",d:"3 قوائم، خمّن أكثر",k:"t10",c:"#24c2a8",t:"#14201e",set:H=>Object.assign(H.set,{rounds:3})},
    {id:"saar",i:"🏷️",n:"خمّن السعر",d:"6 منتجات، الأقرب يكسب",k:"pr",c:"#0f4d38",t:"#fff",set:H=>Object.assign(H,{total:6})},
  ];
  // مين يختار: أول لعبة القائد، والثانية خصمه
  const picker=s=>{const o=s.players.find(x=>x.pid!==s.host);return s.log.length&&o?o.pid:s.host};
  const over=(pts,n)=>Object.values(pts).some(v=>v>=NEED)||n>=MAX;
  const byId=id=>GAMES.find(g=>g.id===id);
  const Q=new URLSearchParams(location.search);
  const seg=location.pathname.replace(/\/index\.html$/,"/").split("/").filter(Boolean).pop()||"";
  const HUB=!!window.DUEL_HUB;
  const box=s=>({get(k){try{return JSON.parse(s.getItem(k)||"null")}catch(e){return null}},set(k,v){try{s.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{s.removeItem(k)}catch(e){}}});
  const ls=box(localStorage),ss=box(sessionStorage);
  // هالصفحة لعبة فتحها التحدي؟ نتذكرها بالتبويب عشان تحديث الصفحة ما يطلّعه من التحدي
  let ctx=ss.get("du_ctx");
  if(!HUB){
    const last=ls.get("du_last");
    if(!ctx||ctx.g!==seg||!last||last.code!==ctx.dc||Date.now()-ctx.t>36e5||(Q.get("duel")||ctx.dc)!==ctx.dc)return;
  }
  const BROKERS=Q.get("broker")||ctx&&!HUB&&ctx.b?[Q.get("broker")||ctx.b]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
  const rnd=n=>Math.floor(Math.random()*n);
  const uid=()=>Array.from({length:10},()=>"abcdefghijkmnpqrstuvwxyz23456789"[rnd(32)]).join("");
  const code5=()=>String(10000+rnd(90000));
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const me=ls.get("du_me")||{pid:uid(),name:""};
  if(!me.name)for(const k of["pr","jr","b6","t10","bs"]){const o=ls.get(k+"_me");if(o&&o.name){me.name=o.name;break}}
  ls.set("du_me",me);

  let code=null,isHost=false,H=null,st=null,rv=0,clients=[],cb={},leaving=false,oppAt=Date.now(),dead=false,joinT=0,folT=0,lastTick=Date.now(),lastBeat=0,echoAt=0;
  const call=(k,...a)=>{try{cb[k]&&cb[k](...a)}catch(e){console.error(e)}};
  const opp=()=>st&&(st.players.find(x=>x.pid!==me.pid)||null);
  const inIt=()=>!!st&&st.players.some(x=>x.pid===me.pid);
  const live=()=>!!st&&["pick","go","game","vote"].includes(st.phase)&&!!opp();

  /* ---------- الإحصائيات ----------
     «بحث عن لاعبين» و«لقى خصم بعد البحث» لكل لاعب، والفرق بينهم = اللي دوّر وما لقى أحد.
     «غرفة لعبة» = الغرف اللي فتحها التحدي، عشان نطرحها من غرف الأصحاب.
     «لقى خصم» و«بدأت أول لعبة» و«كمّلوا التحدي» و«انتهى بانسحاب» مرة وحدة لكل تحدي (انسحاب أو انقطاع بعد ما بدأت أول لعبة) */
  const stat=e=>{try{window.FX&&FX.track&&FX.track("تحدي 1v1 · "+e)}catch(x){}};
  const begun=s=>!!s&&(s.phase==="game"||live0(s)&&s.log.length>0);
  function statFound(){if(!HUB||!opp()||!inIt())return;
    try{if(sessionStorage.getItem("mm_searching")!==seg)return;sessionStorage.removeItem("mm_searching")}catch(x){return}
    stat("لقى خصم بعد البحث")}

  /* ---------- العدّاد الدقيق (سيرفرنا، reports/worker.js) ----------
     كل بحث له رقم، وكل تحدي له رقم (sid-mn) يعرفه الجوالين. الاثنين يبلّغون، والسيرفر يحسب كل رقم مرة وحدة.
     البلاغ ينحفظ بالجوال وينعاد لين يستلمه السيرفر، فقطع النت أو تحديث الصفحة ما يضيّعه ولا يكرره.
     search بدأ يدوّر | found لقى خصم | pair تقابلوا | start بدأت أول لعبة | done كمّلوا | quit انسحاب أو انقطاع بعد البداية
     متصفحات التجربة (webdriver) ما تنعد، ولو قابلت لاعب حقيقي تعلّم التحدي test عشان ما ينحسب */
  const LIVE=location.hostname==="playestraha.com",BOT=!!navigator.webdriver;
  let qBusy=false;
  function cnt(id,e,x){
    if(!LIVE||!id||BOT&&e!=="test")return;
    const k=id+"|"+e,sent=ls.get("du_sent")||[];if(sent.includes(k))return;
    ls.set("du_sent",[...sent,k].slice(-100));
    ls.set("du_q",[...(ls.get("du_q")||[]),Object.assign({id,e,s:isHost?"h":"g",t:Date.now()},x)].slice(-80));flushQ();
  }
  async function flushQ(){
    if(qBusy||!LIVE)return;const q=(ls.get("du_q")||[]).slice(0,20);if(!q.length)return;qBusy=true;let ok=false;
    try{const now=Date.now(),r=await fetch("https://rooms.playestraha.com/report",{method:"POST",keepalive:true,body:JSON.stringify({k:"duel",u:me.pid,v:q.map(x=>Object.assign({},x,{t:undefined,ago:Math.max(0,now-x.t)}))})});
      ok=r.status!==429&&r.status<500;
      if(ok){const d=new Set(q.map(x=>x.id+x.e));ls.set("du_q",(ls.get("du_q")||[]).filter(x=>!d.has(x.id+x.e)))}
    }catch(x){}
    qBusy=false;if(ok)flushQ();
  }
  setInterval(flushQ,8000);flushQ();
  // بحث جديد له رقم جديد. المحاولة التلقائية (الغرفة طلعت مليانة) تكمّل نفس البحث
  function search(again){let s=ls.get("du_srch");if(!again||!s){s={id:uid()};ls.set("du_srch",s)}cnt(s.id,"search")}
  function count(){
    const s=st;if(!s||!s.mn||!inIt()||!opp())return;const id=s.sid+"-"+s.mn;
    if(BOT)return cnt(id,"test");
    cnt(id,"pair");
    const q=ls.get("du_srch");if(q){cnt(q.id,"found",{m:id});ls.del("du_srch")}
    if(s.on)cnt(id,"start",{g:s.log.length?s.log[0].g:s.game});
    if(s.phase==="final"&&!s.left)cnt(id,"done",{n:s.log.length});
    if(s.phase==="final"&&s.left&&s.on)cnt(id,"quit",{n:s.log.length});
  }

  /* ---------- الشبكة ---------- */
  const netUp=()=>clients.some(c=>c.connected);
  function connect(){
    disconnect();
    for(const url of BROKERS){
      let c;try{c=mqtt.connect(url,{clientId:"du_"+uid(),clean:true,reconnectPeriod:2500,connectTimeout:8000,keepalive:30})}catch(e){continue}
      const base=NS+code+"/";
      c.on("connect",()=>{c.subscribe(base+"+",{qos:1});setTimeout(()=>{if(!clients.includes(c))return;if(isHost&&H)pubState();else hello()},150)});
      c.on("message",(t,p)=>{if(!clients.includes(c))return;let m;try{m=JSON.parse(p.toString()||"null")}catch(e){return}onMsg(t.slice(base.length),m)});
      c.on("error",()=>{});clients.push(c);
    }
  }
  function disconnect(){const cs=clients;clients=[];cs.forEach(c=>{try{c.end(true)}catch(e){}})}
  function pub(sub,o,retain){const p=o==null?"":JSON.stringify(o);clients.forEach(c=>{if(c.connected)c.publish(NS+code+"/"+sub,p,{qos:1,retain:!!retain})})}
  function send(a){a.pid=me.pid;if(isHost)hostAct(a);else pub("act",a)}
  function hello(){if(code&&!isHost&&!dead)send({k:"hello",name:me.name})}

  function onMsg(sub,m){
    if(sub==="hb"){if(m&&m.p===me.pid)echoAt=Date.now();if(m&&opp()&&m.p===opp().pid){oppAt=Date.now();if(isHost&&H&&H.phase==="final")pubState()}return}
    if(sub==="chat")return m&&window.Chat&&HUB&&Chat.recv(m);
    if(sub==="full")return!isHost&&m&&m.p===me.pid&&!inIt()?call("full"):undefined;
    if(sub==="act"){if(isHost&&m&&typeof m.pid==="string")hostAct(m);return}
    if(sub!=="state"||isHost)return;
    if(!m){if(live())return hostGone();return}
    if(typeof m.seq!=="number"||!Array.isArray(m.players))return;
    if(dead){if(live0(m))send({k:"claim"});return}
    const seen=ls.get("du_seen");
    if(st&&st.sid===m.sid&&m.seq<=st.seq)return;
    // كل سيرفر يحفظ آخر حالة وصلته، فنرمي القديمة حتى بعد تحميل صفحة جديدة
    if(!st&&seen&&seen.sid===m.sid&&m.seq<seen.seq)return;
    st=m;rv=performance.now();oppAt=Date.now();ls.set("du_seen",{sid:m.sid,seq:m.seq});
    if(inIt()){clearTimeout(joinT);ls.set("du_last",{code,host:false,t:Date.now()})}
    else hello();
    statFound();count();keepEnd();call("change");
    clearTimeout(folT);folT=setTimeout(follow,500);
  }
  // القائد طلع وغرفته تنمسح بعده، فنحفظ النهاية عشان تطلع للي بقى لما يرجع لصفحة التحدي
  function keepEnd(){if(st.phase==="final"&&st.left)ls.set("du_end",st)}
  const live0=s=>["pick","go","game","vote"].includes(s.phase);

  /* ---------- القائد ---------- */
  function pubState(){H.ms=H.endAt?Math.max(0,H.endAt-Date.now()):0;pub("state",H,true)}
  function commit(){H.seq++;st=H;count();rv=performance.now();pubState();ls.set("du_host",H);ls.set("du_last",{code,host:true,t:Date.now()});call("change");if(!HUB)follow()}
  function phase(p,ms){H.phase=p;H.endAt=ms?Date.now()+ms:0}
  function hostAct(a){
    if(!H)return;const p=a.pid,mine=H.players.some(x=>x.pid===p),other=H.players.find(x=>x.pid!==H.host);
    if(mine&&p!==me.pid)oppAt=Date.now();
    if(a.k==="hello"){
      if(mine)return pubState();
      if(H.players.length>1||H.phase!=="wait")return pub("full",{p});
      const n=window.uniqName(H.players,p,Match.clean(String(a.name||"").trim().slice(0,18),"name")||"لاعب");
      H.players.push({pid:p,name:n});H.mn=(H.mn||0)+1;H.on=0;oppAt=Date.now();
      if(H.pick)choose(H.pick,"pick",H.host);else phase("pick",T_PICK);
      stat("لقى خصم");commit();statFound();return call("found");
    }
    if(!mine)return;
    if(a.k==="leave"&&p!==H.host)return drop(p);
    if(a.k==="claim"&&live0(H)){H.left=H.host;phase("final");return commit()}
    if(a.k==="pick"&&H.phase==="pick"&&p===picker(H)&&byId(a.g)){choose(a.g,"pick",p);return commit()}
    // اللعبة الثالثة: الاقتراح يشوفه الخصم ويتغير، والتأكيد ما يتغير بعده
    if((a.k==="vote"||a.k==="lock")&&H.phase==="vote"&&byId(a.g)&&!H.k[p]){
      if(a.k==="vote"&&H.v[p]===a.g)return;
      H.v[p]=a.g;if(a.k==="lock")H.k[p]=1;
      if(!settle(false))commit();return}
    if(a.k==="again"&&H.phase==="final"&&!H.left&&other){H.again[p]=1;
      if(H.players.every(x=>H.again[x.pid]))reset();return commit()}
  }
  function reset(){H.mn=(H.mn||0)+1;H.on=0;Object.assign(H,{pick:null,game:null,gcode:null,log:[],pts:{},v:{},k:{},why:null,draw:null,again:{},left:null});phase("pick",T_PICK)}
  // الخصم طلع أو انقطع: قبل أول لعبة ندوّر غيره، وبعدها الفوز للي بقى
  function drop(p){
    if(H.phase==="final"){if(!H.left){H.off=1;commit()}return}
    if(!H.log.length&&(H.phase==="pick"||H.phase==="go")){H.players=H.players.filter(x=>x.pid!==p);H.pick=H.game||null;H.game=H.gcode=null;phase("wait");commit();return call("lost")}
    if(begun(H))stat("انتهى بانسحاب");
    H.left=p;phase("final");commit();
  }
  // why: pick اختيار لاعب (by) | agree اتفقوا | draw قرعة بين الاقتراحين | one واحد بس اقترح | auto خلص الوقت ومحد اختار
  function choose(g,why,by,draw){H.game=g;H.gcode=code5();H.v={};H.k={};H.why={w:why,by:by||null};H.draw=draw||null;phase("go",draw?T_DRAW:H.log.length?T_GO:T_GO1)}
  // نحسم اللعبة الثالثة: لما يأكدون الاثنين، أو يخلص الوقت واللي ما أكّد ناخذ اقتراحه
  function settle(due){
    const [a,b]=H.players.map(x=>x.pid),x=H.v[a],y=H.v[b];
    if(!due&&!(H.k[a]&&H.k[b]))return false;
    if(x&&y)x===y?choose(x,"agree"):choose(rnd(2)?x:y,"draw",null,[x,y]);
    else if(x||y)choose(x||y,"one",x?a:b);
    else choose(fresh(),"auto");
    commit();return true;
  }
  const fresh=()=>{const l=GAMES.filter(g=>!H.log.some(x=>x.g===g.id));return(l.length?l:GAMES)[rnd((l.length?l:GAMES).length)].id};
  // نتيجة اللعبة اللي خلصت، نقراها من نفس الجوال
  function takeResult(){
    const r=ls.get("du_res");if(!H||H.phase!=="game"||!r||r.gc!==H.gcode)return;
    const a=H.host,b=H.players.find(x=>x.pid!==a).pid,p={[a]:r.a>r.b?1:0,[b]:r.b>r.a?1:0};
    H.log.push({g:H.game,s:{[a]:r.a,[b]:r.b},p});for(const k in p)H.pts[k]=(H.pts[k]||0)+p[k];
    H.v={};H.k={};H.again={};
    if(over(H.pts,H.log.length)){phase("final");stat("كمّلوا التحدي")}else if(H.log.length<2)phase("pick",T_PICK2);else phase("vote",T_VOTE);
    commit();
  }
  function hostTick(){
    const now=Date.now(),due=H.endAt&&now>=H.endAt;
    if(H.phase==="game")return HUB&&takeResult();
    if(!HUB)return;
    if(H.phase==="pick"&&due){choose(fresh(),"auto");return commit()}
    if(H.phase==="go"&&due){if(!H.log.length)stat("بدأت أول لعبة");H.on=1;phase("game");commit();return setTimeout(follow,500)}
    if(H.phase==="vote"&&due)settle(true);
  }

  /* ---------- مين انقطع ---------- */
  function hostGone(){if(begun(st))stat("انتهى بانسحاب");dead=true;st=Object.assign({},st,{phase:"final",left:st.host});count();send({k:"claim"});keepEnd();call("change");follow()}
  // النت عندي أنا مقطوع؟ الاتصال الميت يبان «متصل» لين دقيقة، فنتأكد بنبضتنا: السيرفر يرجّعها لنا، ولو وقفت فالقطع من عندنا.
  // بعد دقيقتين ما نعتمد عليها، لأن الاتصال الميت ينكشف قبلها
  const cut=now=>navigator.onLine===false||!netUp()||!!echoAt&&now-echoAt>10000&&now-echoAt<120000;
  setInterval(()=>{
    const now=Date.now();
    // الجوال كان مقفول أو النت عندي أنا مقطوع: ما نحسبها على الخصم
    if(now-lastTick>4000)echoAt=0;
    if(now-lastTick>4000||cut(now)){if(!cutAt)cutAt=now;oppAt=now}else cutAt=0;lastTick=now;
    if(!code||leaving)return;
    if(st&&opp()&&now-lastBeat>4000&&!dead){lastBeat=now;pub("hb",{p:me.pid})}
    if(live()&&now-oppAt>T_GONE){if(isHost)drop(opp().pid);else hostGone();return}
    if(isHost&&H)hostTick();
    warn();
  },500);
  setInterval(()=>{if(code&&!isHost&&netUp()&&!inIt())hello()},3000);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){oppAt=lastTick=Date.now();lastBeat=0;if(code&&!isHost)hello()}});
  addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
  let wEl=null,cutAt=0;
  function warn(){
    const ms=Date.now()-oppAt,off=cutAt&&Date.now()-cutAt>5000,on=live()&&(off||ms>T_WARN);
    if(!on){if(wEl)wEl.hidden=true;return}
    if(!wEl){wEl=document.createElement("div");wEl.setAttribute("role","status");wEl.className="du-warn";document.body.append(wEl)}
    wEl.hidden=false;wEl.textContent=off?"📵 نتك مقطوع، نحاول نرجعك. لو طوّلت تخسر التحدي":`📵 ${EN(opp().name)} انقطع. لو ما رجع خلال ${Math.max(0,Math.ceil((T_GONE-ms)/1000))} ثانية تفوز بالتحدي`;
  }

  /* ---------- التنقل ---------- */
  const keep=q=>{const b=Q.get("broker")||ctx&&ctx.b;if(b)q.set("broker",b);return q};
  function nav(u){if(leaving)return;leaving=true;setTimeout(()=>location.replace(u),isHost?350:0)}
  function dropGame(g){const x=byId(g);if(x){ls.del(x.k+"_last");ls.del(x.k+"_host")}}
  function toHub(){if(!HUB&&ctx)dropGame(ctx.g);const q=keep(new URLSearchParams()).toString();nav("../1v1/"+(q?"?"+q:""))}
  function follow(){
    if(!st||leaving||!inIt())return;
    if(HUB){if(st.phase==="game"&&!finished(st.gcode))openGame();return}
    // في صفحة اللعبة: لو التحدي انتهى أو مشى للعبة ثانية نرجع
    if(st.gcode!==ctx.gc||st.phase==="final"&&st.left)toHub();
  }
  const finished=gc=>{const r=ls.get("du_res");return!!r&&r.gc===gc||(ls.get("du_done")||[]).includes(gc)};
  function openGame(){
    const g=byId(st.game);if(!g)return;const c=ss.get("du_ctx"),q=keep(new URLSearchParams());
    q.set("duel",code);
    const lh=ls.get(g.k+"_host"),ll=ls.get(g.k+"_last"),back=c&&c.gc===st.gcode&&ll&&ll.code===st.gcode&&(!isHost||lh&&lh.code===st.gcode);
    // لو كان داخل اللعبة وطلع منها بالغلط نرجعه لنفس الغرفة، وغيرها نفتح غرفة جديدة
    if(!back){GAMES.forEach(x=>dropGame(x.id));if(isHost)stat("غرفة لعبة");q.set("mmgo",st.gcode);q.set("nm",me.name);if(isHost)q.set("mmh","1")}
    ss.set("du_ctx",{dc:code,gc:st.gcode,g:g.id,n:st.log.length+1,t:Date.now(),b:Q.get("broker")||""});
    nav("../"+g.id+"/?"+q);
  }
  function forget(){ls.del("du_last");ls.del("du_host");ls.del("du_end");ss.del("du_ctx");GAMES.forEach(x=>{const l=ls.get(x.k+"_last");if(ctx&&l&&l.code===ctx.gc)dropGame(x.id)})}
  function leave(then){
    // نقول له بالبداية إن الانسحاب انحسب خسارة
    if(live()&&begun(st))ss.set("du_quit",opp().name);
    if(isHost&&H){if(opp()&&live()){if(begun(H))stat("انتهى بانسحاب");H.left=me.pid;phase("final");commit()}else if(opp()&&!H.left&&!H.off){H.off=1;H.offBy=me.pid;commit()}
      const C=clients,t=NS+code+"/state";setTimeout(()=>C.forEach(c=>{try{c.connected&&c.publish(t,"",{qos:1,retain:true})}catch(e){}}),700)}
    else if(st&&!dead){send({k:"leave"});if(live()&&st.on)cnt(st.sid+"-"+st.mn,"quit",{n:st.log.length})}
    ls.del("du_srch");
    forget();window.Match&&HUB&&Match.unadvertise();
    const cs=clients;clients=[];setTimeout(()=>cs.forEach(c=>{try{c.end(true)}catch(e){}}),1200);
    code=null;isHost=false;H=null;st=null;dead=false;clearTimeout(joinT);
    if(then)setTimeout(then,1000);else call("change");
  }

  const D=window.Duel={GAMES,NEED,MAX,me,byId,esc,NS,BROKERS,
    get state(){return st},get isHost(){return isHost},get code(){return code},opp,inIt,picker,
    on(o){Object.assign(cb,o)},search,send,pub,leave,openGame,finished,
    left:()=>st&&(isHost?H.endAt?Math.max(0,H.endAt-Date.now()):0:Math.max(0,(st.ms||0)-(performance.now()-rv))),
    setName(n){me.name=n;ls.set("du_me",me)},
    host(c){code=c||code5();isHost=true;dead=false;
      H={sid:uid(),seq:0,code,host:me.pid,phase:"wait",players:[{pid:me.pid,name:me.name}],pick:null,game:null,gcode:null,log:[],pts:{},v:{},k:{},why:null,draw:null,again:{},left:null,endAt:0,ms:0,t:Date.now()};
      ls.del("du_end");connect();commit()},
    join(c){code=c;isHost=false;H=null;st=null;dead=false;ls.del("du_end");connect();clearTimeout(joinT);joinT=setTimeout(()=>{if(!inIt()){D.drop();call("full")}},9000);call("change")},
    // نسكر الغرفة بدون ما نعلم أحد (دمج أو غرفة مليانة)
    drop(){if(isHost&&H)pub("state",null,true);clearTimeout(joinT);disconnect();forget();code=null;isHost=false;H=null;st=null},
    pick(g){if(!byId(g)||!st)return;if(st.phase==="pick")return send({k:"pick",g});if(!isHost||!H)return;if(H.phase==="wait"){H.pick=H.pick===g?null:g;commit()}},
    resume(){const l=ls.get("du_last");if(!l||Date.now()-l.t>36e5)return false;
      if(l.host){const h=ls.get("du_host");if(!h||h.code!==l.code)return false;h.k=h.k||{};H=st=h;code=h.code;isHost=true;connect();rv=performance.now();setTimeout(follow,800);return true}
      code=l.code;const e=ls.get("du_end");if(e&&e.code===code){st=e;dead=true;rv=performance.now();connect();return true}
      connect();clearTimeout(joinT);joinT=setTimeout(()=>{if(!st){D.drop();call("change")}},12000);return true},
    seen(gc){const d=ls.get("du_done")||[];if(!d.includes(gc)){d.push(gc);ls.set("du_done",d.slice(-20))}},
  };

  if(HUB)return;

  /* ================= داخل صفحة اللعبة ================= */
  const M=window.Match,G=byId(seg);let shown=false,sure=0;
  const css=document.createElement("style");
  css.textContent=`.du-bar{position:relative;z-index:8;max-width:560px;margin:0 auto;padding:max(8px,env(safe-area-inset-top)) 16px 0;display:flex;align-items:center;justify-content:space-between;gap:8px;font:800 14.5px Tajawal,system-ui,sans-serif}
.du-bar span{display:inline-flex;align-items:center;gap:8px;min-width:0;background:#1d1a16;color:#fff;border:2px solid #ffc93c;border-radius:999px;padding:4px 14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.du-bar b{color:#ffc93c}.du-bar button{flex:none;font:800 14.5px Tajawal,sans-serif;min-height:40px;width:auto;margin:0;padding:4px 14px;border-radius:999px;border:2px solid #ffc93c;background:#1d1a16;color:#fff;box-shadow:none;cursor:pointer}
/* كود غرفة اللعبة ما يفيد هنا، التحدي لاثنين بس */.top .tag:first-child{display:none}
.du-bar button.sure{background:#e2462f;border-color:#fff}
.du-warn{position:fixed;top:max(8px,env(safe-area-inset-top));left:12px;right:12px;max-width:520px;margin:0 auto;z-index:9500;background:#2a1206;color:#ffe3c2;border:2px solid #ff9f43;border-radius:16px;padding:8px 14px;font:800 15px/1.5 Tajawal,sans-serif;text-align:center}.du-warn[hidden]{display:none}
.du-load{text-align:center;margin:30vh 16px 0;font:800 20px Tajawal,sans-serif}.du-load[hidden]{display:none}`;
  document.head.append(css);
  const bar=document.createElement("div");bar.className="du-bar";
  bar.innerHTML=`<span>⚔️ لعبة ${ctx.n}<b dir="rtl"></b></span><button type="button">انسحب</button>`;
  document.body.prepend(bar);
  // قبل ما يدخل الغرفة ما نطلّع صفحة اللعبة الرئيسية وشرحها (مكتوب للفرق وغرف الأصحاب)
  const app=document.getElementById("app"),load=document.createElement("p");
  load.className="du-load";load.textContent="ندخلكم اللعبة…";app.before(load);
  const cover=()=>{const home=!!app.querySelector("#bCreate,#fJoin,.hero");app.style.display=home?"none":"";load.hidden=!home};
  new MutationObserver(cover).observe(app,{childList:true});cover();
  const pts=()=>{const o=opp();bar.querySelector("b").textContent=st&&o&&st.log.length?`أنت ${st.pts[me.pid]||0} · ${EN(o.name)} ${st.pts[o.pid]||0}`:"أول من يفوز بلعبتين"};
  function quit(b){
    if(shown)return toHub();
    if(!sure){const t=b.textContent;sure=1;b.classList.add("sure");b.textContent="متأكد؟ تخسر التحدي";setTimeout(()=>{sure=0;if(b.isConnected){b.classList.remove("sure");b.textContent=t}},4000);return}
    const u="../1v1/"+(ctx.b?"?broker="+encodeURIComponent(ctx.b):"");leaving=true;b.disabled=true;leave(()=>location.replace(u));
  }
  // زر «اطلع من الغرفة» حق اللعبة يصير انسحاب من التحدي
  document.addEventListener("click",e=>{const b=e.target.closest(".du-bar button,#bLeave,[data-du]");if(!b)return;e.preventDefault();e.stopPropagation();
    if(b.dataset.du)return toHub();quit(b)},true);
  D.on({change(){pts()}});

  // المضيف: لاعبين بس، وإعدادات التحدي
  D.setup=H=>{H.mm.max=2;H.mm.duel=1;G.set(H)};
  M.advertise=()=>{};M.advertising=()=>true;M.find=()=>toHub();
  M.lobbyTick=o=>{if(o.ids.length>=2)o.start()};
  M.lobbyHtml=()=>`<div class="card" style="text-align:center"><h2>⚔️ ${G.i} ${G.n}</h2><p class="mute dots">نجهّز اللعبة وننتظر خصمك يدخل</p></div>`;
  M.nextOpen=H=>{H.nv={v:{},dl:0,go:null};H.nextAt=0};
  M.nextAct=(H,a)=>a.k==="nv"?"ok":null;
  M.nextTick=()=>{};
  // خلصت اللعبة: كل جوال يحفظ النتيجة ويرجع لصفحة التحدي
  M.nextHtml=o=>{
    const s=o.s,x=s.players.find(p=>p.pid!==s.host),val=p=>!p?0:+(s.scores||{})[G.team?p.team:p.pid]||0;
    const a=val(s.players.find(p=>p.pid===s.host)),b=val(x);
    if(!shown){shown=true;D.end=Date.now()+T_RES;ls.set("du_res",{gc:ctx.gc,g:G.id,a,b});D.seen(ctx.gc);setTimeout(toHub,T_RES);bar.querySelector("button").hidden=true}
    const mine=o.isHost?a:b,his=o.isHost?b:a,w=mine===his?0:mine>his?1:-1,on=opp()?opp().name:"خصمك",P=st&&st.pts||{},A=(P[me.pid]||0)+(w>0),B=(P[opp()?opp().pid:""]||0)+(w<0),end=over({A,B},ctx.n);
    return`<div class="card pop" style="text-align:center"><h2>${w>0?"فزت بهاللعبة! 🎉":w<0?`فاز ${esc(on)} بهاللعبة`:"تعادلتوا 🤝"}</h2>
<p style="font-weight:800;font-size:20px;margin:4px 0">أنت <bdi dir="ltr">${mine}</bdi> · ${esc(on)} <bdi dir="ltr">${his}</bdi></p>
<p class="mute" style="margin:2px 0 8px">${w?`التحدي الحين: أنت <bdi dir="ltr">${A}</bdi> · ${esc(on)} <bdi dir="ltr">${B}</bdi>`:"ما تنحسب لأحد"} · نرجعكم للتحدي بعد ${M.cd(D.end-Date.now())} ثانية</p>
<button class="go" data-du="hub">${end?"النتيجة النهائية 🏆":"كمّل التحدي"}</button></div>`};

  D.resume();
})();
