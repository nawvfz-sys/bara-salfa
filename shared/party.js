/* الجَمعة: كود واحد للسهرة كلها.
   المضيف يسوي جَمعة، والشلة يدخلون بكودها مرة وحدة. المضيف يختار لعبة، والكل ينتقل لها مع بعض
   بدون كود جديد، ولما يضغط «رجوع للجَمعة» يرجع الكل لصفحة الجَمعة ويختار اللعبة اللي بعدها.

   ينضاف بعد rooms/client.js. صفحة الجَمعة (party/) تستخدمه كامل، وصفحات الألعاب تستخدمه بس لما يكون
   فيها ?party=<كود الجَمعة>&pg=<كود غرفة اللعبة>. في هالحالة اللعبة تسأل Party.game("bs") وقت البداية:
     null  ما فيه جَمعة، اللعبة تشتغل عادي
     {host,code,name}  المضيف يسوي غرفة بهالكود، والباقي يدخلونها بنفس الاسم

   الرسائل (party/v1/<كود>/...):
     state (محفوظة، من المضيف) {sid,seq,code,host,hostName,phase:"lobby"|"game",game,gcode,gen,players:[{pid,name}],played:[]}
     act   (من اللاعبين)       {k:"hello",pid,name,j} | {k:"leave",pid}
     state.ko=[pid]  اللي طلّعهم المضيف: ما يرجعون لحالهم، بس لو كتبوا الكود من جديد (j)

   النتيجة التراكمية (اختيارية): المضيف يقسم الشلة فريقين ويثبتهم، وبعدها الفرق ما تتغير.
     state.league={on,locked,tn:[اسم,اسم],teams:{pid:0|1},p:{pid:نقاط},t:[نقاط,نقاط],names:{pid:اسم},log:[],counted:[]}
   كل لعبة تعطي نقاط حسب الترتيب، عشان لعبة نقاطها بالمية ما تغطي على لعبة نقاطها ثلاث:
     المافيا وليلة الغدر ما تنعرض وقت النتيجة التراكمية: الفوز فيها لجهة كاملة بأدوار سرية، مو نقاط لكل لاعب
     الألعاب الفردية: الأول +5، الثاني +3، الثالث +2، وكل من سجّل شي +1 (المتعادلين ياخذون نفس النقاط)
     ألعاب الفرق: الفريق الفايز +3 والتعادل +1 للكل، وأحسن لاعب بالفريق (لو اللعبة تحسب للأفراد) +1 للوحة الأفراد */
(function(){
  const NS=/\.workers\.dev$/.test(location.hostname)?"party/v9/":"party/v1/"; // رابط التجربة له غرفه
  const Q=new URLSearchParams(location.search);
  const BROKERS=Q.get("pbroker")?Q.get("pbroker").split(","):Q.get("broker")?[Q.get("broker")]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
  const GAMES=[
    {id:"bara",i:"🕵️",n:"الدخيل",d:"الكل يعرف السالفة إلا واحد",min:3,k:"bs",c:"#ffc93c",t:"#1d1a16"},
    {id:"top10",i:"🔟",n:"توب 10",d:"خمّنوا القائمة",min:2,k:"t10",c:"#24c2a8",t:"#14201e"},
    {id:"mafia",nopts:1,i:"🎩",n:"المافيا",d:"مين القاتل؟",min:4,k:"mf",c:"#1d1724",t:"#f6efe4"},
    {id:"qool",i:"🤐",n:"قول بس لا تقول",d:"وصّف بدون الكلمات الممنوعة",min:4,k:"qb",c:"#7b5cff",t:"#fff"},
    {id:"wala",i:"🎭",n:"مثّلها",d:"مثّل وفريقك يخمّن",min:4,k:"wk",c:"#ff8a3d",t:"#2a1608"},
    {id:"jaras",i:"🔔",n:"الجرس",d:"أسرع واحد يضرب الجرس",min:2,k:"jr",c:"#4b7bff",t:"#fff"},
    {id:"tabiqhum",i:"🤝",n:"طابق أو اختلف",d:"جاوب مثلهم",min:3,k:"mw",c:"#5fd068",t:"#10231a"},
    {id:"ghadr",nopts:1,i:"🌙",n:"ليلة الغدر",d:"اكشفوا الخونة",min:5,k:"lg",c:"#7a1f3d",t:"#fff3e6"},
    {id:"sitmiya",i:"❓",n:"سؤال وجواب",d:"لوحة أسئلة بالدور",min:4,k:"b6",c:"#6cc9f2",t:"#0d2433"},
    {id:"talmiha",i:"💡",n:"كود نيمز",d:"لمّح لفريقك بكلمة",min:4,k:"sh",c:"#f2c14e",t:"#2a1d05"},
    {id:"saar",i:"🏷️",n:"خمّن السعر",d:"الأقرب للسعر يكسب",min:2,k:"pr",c:"#0f4d38",t:"#fff"},
    {id:"laffiq",i:"🤥",n:"لفّقها",d:"لفّق جواب واخدعهم",min:3,k:"lf",c:"#d6225f",t:"#fff"},
    {id:"sabbaq",i:"⚡",n:"أسرع إجابة",d:"الأسرع ياخذ أكثر",min:2,k:"sq",c:"#a3e635",t:"#1a2407"},
    {id:"kilma",i:"📝",n:"كلمة وحدة",d:"لمّح بكلمة محد كتبها",min:3,k:"kw",c:"#f4a261",t:"#2b1a06"},
    {id:"mazad",i:"🔨",n:"مزاد الكلمات",d:"زاود عن خويك",min:2,k:"mz",c:"#173a8a",t:"#fff"},
    {id:"talmih",i:"🔦",n:"التلميحات",d:"اعرفه من أول تلميح",min:2,k:"tl",c:"#2f8fe2",t:"#071a2c"},
    {id:"jawib",i:"🔮",n:"جاوب عنه",d:"تعرف خويك زين؟",min:3,k:"jw",c:"#e0348b",t:"#fff"},
    {id:"qaddir",i:"📏",n:"قدّرها",d:"الأقرب ياخذ أكثر",min:2,k:"qd",c:"#f7b04a",t:"#2b1503"},
    {id:"daqqiq",i:"🔎",n:"دقّق",d:"احفظ الصورة وجاوب",min:2,k:"dq",c:"#5b2fb8",t:"#fff"},
    {id:"bain",i:"🧭",n:"بين بين",d:"لمّح لهم وين الهدف",min:3,k:"bn",c:"#9a1f8f",t:"#fff"},
    {id:"ardi",i:"🚩",n:"خذ أرضه",d:"اعرف الصور وخذ أرض جارك",min:2,k:"ar",c:"#0e7c86",t:"#fff"},
    {id:"kaddab",i:"☕",n:"كذّاب المجلس",d:"اكذب ولا تنكشف",min:2,k:"kd",c:"#9c3d12",t:"#fff"},
    {id:"ihsibha",i:"⏱️",n:"احسبها",d:"وقّف العداد عند الوقت المطلوب",min:2,k:"ih",c:"#c5261c",t:"#fff"},
    {id:"wazzi3",i:"💸",n:"وزّع فلوسك",d:"الغلط يطيّر فلوسك",min:2,k:"wz",c:"#0a7d50",t:"#fff"},
    {id:"darb",i:"🐝",n:"خلية الحروف",d:"وصّلوا دربكم حرف حرف",min:2,k:"db",c:"#4338ca",t:"#fff"},
    {id:"feud",i:"💬",n:"فاميلي فيود",d:"دوروا أشهر الأجوبة واسرقوها",min:2,k:"ln",c:"#0b7285",t:"#fff"},
    {id:"koora",i:"⚽",n:"طور الكورة",d:"3 ألعاب كورة من 12",min:2,k:"kr",c:"#157a35",t:"#fff"},
  ];
  const byId=id=>GAMES.find(g=>g.id===id);
  const TEAM_GAMES=["qool","wala","talmiha","jaras","sitmiya","darb","mazad","koora","feud"];
  // ألعاب فيها الطورين: كل واحد لحاله أو فريقين (shared/rounds.js)
  const BOTH=["bain","sabbaq","kilma","jawib","qaddir","talmih","daqqiq","saar"],setOf=(id,G)=>id==="saar"?G:G.set,vsNow=(id,G)=>BOTH.includes(id)&&!!setOf(id,G)&&setOf(id,G).mode==="teams"; // خمّن السعر إعداداتها في الحالة نفسها
  const SOLO_PTS=[5,3,2];

  /* نتيجة اللعبة من حالة مضيفها: {kind:"solo",s:{pid:نقاط}} أو {kind:"team",t:[أ,ب],star:{pid:نقاط}} */
  function resultOf(id,G){
    if(!G||!G.players)return null;
    const obj=o=>{const r={};for(const k in o||{})if(typeof o[k]==="number")r[k]=o[k];return r};
    if(id==="mazad"||id==="koora"||id==="feud"||vsNow(id,G))return{kind:"team",t:[+(G.ts||[])[0]||0,+(G.ts||[])[1]||0],star:obj(id==="saar"?G.scores:G.ps)};
    if(BOTH.includes(id))return{kind:"solo",s:obj(G.scores)};
    switch(id){
      case"bara":case"tabiqhum":case"laffiq":case"wazzi3":case"kaddab":case"ardi":case"ihsibha":return{kind:"solo",s:obj(G.scores)};
            case"qool":case"wala":return{kind:"team",t:[+(G.scores||[])[0]||0,+(G.scores||[])[1]||0]};
      case"talmiha":return{kind:"team",t:[+(G.wins||[])[0]||0,+(G.wins||[])[1]||0]};
      case"sitmiya":return{kind:"team",t:[+(G.scores||{})[0]||0,+(G.scores||{})[1]||0]};
      case"jaras":return{kind:"team",t:[+(G.scores||{})[0]||0,+(G.scores||{})[1]||0],star:obj(G.ps)};
      case"darb":return{kind:"team",t:[+(G.wins||[])[0]||0,+(G.wins||[])[1]||0],star:obj(G.ps)};
      case"top10":return G.set&&G.set.teams?{kind:"team",t:[+(G.scores||{}).t0||0,+(G.scores||{}).t1||0],star:obj(G.ps)}:{kind:"solo",s:obj(G.scores)};
    }
    return null;
  }
  // نحوّل النتيجة لنقاط الجَمعة. يرجع null لو ما أحد سجّل شي
  // half = اللعبة ما خلصت: نص النقاط. التعادل ونقطة أحسن لاعب ما تنحسب
  function awardsOf(r,half){
    if(!r)return null;
    if(half){const a=awardsOf(r);if(!a)return null;if(r.kind!=="solo")return a.t[0]===a.t[1]?null:{p:{},t:a.t.map(v=>v?1:0)};for(const k in a.p){a.p[k]=Math.floor(a.p[k]/2);if(!a.p[k])delete a.p[k]}return a}
    if(r.kind==="solo"){
      const rows=Object.entries(r.s).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);if(!rows.length)return null;
      const p={};let rank=0;rows.forEach(([pid,v],i)=>{if(i&&v<rows[i-1][1])rank=i;p[pid]=rank<3?SOLO_PTS[rank]:1});
      return{p,t:[0,0]};
    }
    const [a,b]=r.t;if(!a&&!b)return null;
    const t=a===b?[1,1]:a>b?[3,0]:[0,3],p={};
    const st=Object.entries(r.star||{}).filter(([,v])=>v>0).sort((x,y)=>y[1]-x[1]);
    if(st.length&&!(st[1]&&st[1][1]===st[0][1]))p[st[0][0]]=1;
    return{p,t};
  }
  // هل اللعبة وصلت لنهايتها؟ لو رجعوا للجَمعة قبلها نسأل المضيف يحسبها أو لا
  function finOf(id,G){
    const ph=G.phase;
    switch(id){
      case"bara":return ph==="lobby"||ph==="reveal";
      case"saar":return ph==="lobby"||ph==="done"&&G.round>=G.total; // المضيف يقدر ينهيها قبل آخر سؤال
      case"tabiqhum":case"laffiq":case"bain":case"wazzi3":case"kaddab":case"ardi":case"ihsibha":case"darb":case"mazad":case"koora":case"feud":case"sabbaq":case"kilma":case"jawib":case"qaddir":case"talmih":case"daqqiq":return ph==="lobby"||ph==="done";
      case"talmiha":return ph!=="play";
      case"jaras":case"sitmiya":return ph==="lobby"||ph==="over";
      case"top10":{const n=G.set&&G.set.rounds;return ph==="lobby"||ph==="done"&&(!n||G.round>=n)}
      case"qool":case"wala":{const s=G.scores||[0,0],t=G.set&&G.set.target;return ph!=="play"&&!(G.turn%2)&&(!t||Math.max(s[0],s[1])>=t&&s[0]!==s[1])}
    }
    return true;
  }
  const rnd=n=>{const c=window.crypto;if(!c||!c.getRandomValues)return Math.floor(Math.random()*n);const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do c.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
  const uid=()=>Array.from({length:10},()=>"abcdefghijkmnpqrstuvwxyz23456789"[rnd(32)]).join("");
  const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
  const code5=()=>String(10000+rnd(90000));

  // هوية اللاعب في الجَمعة. الاسم ناخذه من أي لعبة لعبها قبل لو ما كتبه هنا
  const me=ls.get("pt_me",null)||{pid:uid(),name:""};
  if(!me.name)for(const g of GAMES){const o=ls.get(g.k+"_me",null);if(o&&o.name){me.name=o.name;break}}
  ls.set("pt_me",me);

  // وين احنا؟ "lobby" لصفحة الجَمعة، أو اسم مجلد اللعبة
  const seg=location.pathname.replace(/\/index\.html$/,"/").split("/").filter(Boolean);
  const PAGE=window.PARTY_LOBBY?"lobby":(seg[seg.length-1]||"");
  const base=window.PARTY_LOBBY?"../":"../";
  const curG=Q.get("pg")||"";
  let gamePrefix=null;

  let code=null,isHost=false,H=null,st=null,clients=[],subs=[],leaving=false,back=false;
  const emit=()=>subs.forEach(f=>{try{f(st)}catch(e){}});

  /* ---------- نقل الجَمعة: لو طلع المضيف أو اختفى، غيره يمسكها ----------
     المضيف ينبض كل ١٠ ثواني (hb)، ولو اختفى ياخذها أول واحد بالقائمة. وgive يسلّمها بنفسه */
  const HT=Object.assign({beat:10000,gone:60000,bye:20000,step:5000},window.PARTY_T||{});
  let hbAt=0,byeAt=0,lastT=Date.now(),rp,out=false,hereAt=0;
  function take(){
    H=JSON.parse(JSON.stringify(st));H.host=me.pid;H.hostName=me.name;H.hand="";H.seq+=1000;isHost=true;hbAt=Date.now();byeAt=0;
    // اللاعبين يسبقون المضيف لصفحة اللعبة: لو راح قبل يفتح غرفتها ما فيه لعبة، ونرجع كلنا للجَمعة
    if(H.phase==="starting")H.phase=H.gcode&&PAGE===H.game&&window.Live&&Live.people()?"game":"lobby";
    commit();if(PAGE!=="lobby"){if(H.phase==="lobby")nav(lobbyURL());else bar()}window.FX&&FX.track&&FX.track("الجَمعة · انتقل المضيف")}
  function demote(){isHost=false;H=null;st=null;ls.del("pt_host");ls.del("pt_seen");ls.set("pt_last",{code,host:false,t:Date.now()});hbAt=Date.now();byeAt=0;if(PAGE!=="lobby")bar()}
  function give(pid,leave){
    const x=isHost&&H&&H.players.find(p=>p.pid===pid);if(!x||pid===me.pid)return false;
    if(leave)H.players=H.players.filter(p=>p.pid!==me.pid);H.host=pid;H.hostName=x.name;H.hand=pid;commit();
    isHost=false;st=JSON.parse(JSON.stringify(H));H=null;ls.del("pt_host");hbAt=Date.now();byeAt=0;
    if(leave){ls.del("pt_last");leaving=out=true;const u=base+"party/";setTimeout(()=>{disconnect();location.replace(u)},900)}
    else{ls.set("pt_last",{code,host:false,t:Date.now()});if(PAGE!=="lobby")bar();emit()}
    return true}
  const heir=()=>{const p=H&&H.players.find(x=>x.pid!==me.pid);return p?p.pid:null};
  setInterval(()=>{
    const now=Date.now(),slept=now-lastT>6000;lastT=now;if(!code||leaving)return;
    window.Rooms&&Rooms.touch(code);
    // كل جوال يقول إنه هنا، عشان ما تنقفل الجَمعة وفيها ناس ساكتين (Rooms.watch)
    if(!isHost&&st&&now-hereAt>=20000){hereAt=now;pub("act",{k:"here",pid:me.pid})}
    if(isHost){if(H&&now-hbAt>=HT.beat){hbAt=now;pub("hb",{h:me.pid})}return}
    if(!st||st.phase==="ended"||!st.players.some(p=>p.pid===me.pid))return;
    if(slept||!hbAt||!netUp()){hbAt=now;if(byeAt)byeAt=now;return}
    if(st.host===me.pid&&st.hand===me.pid)return take();
    const gone=byeAt?now-byeAt:now-hbAt,lim=byeAt?HT.bye:HT.gone;if(gone<lim)return;
    const i=st.players.map(p=>p.pid).filter(p=>p!==st.host).indexOf(me.pid);if(i>=0&&gone>=lim+i*HT.step)take();
  },1000);
  // في صفحة اللعبة shared/live.js هو اللي يقفل
  if(PAGE==="lobby"&&window.Rooms)Rooms.watch(()=>code&&!leaving&&st&&st.phase!=="ended"?[code]:null,()=>netUp());
  addEventListener("pagehide",()=>{if(isHost&&H)pub("hb",{h:me.pid,bye:1})});

  /* ---------- الشبكة ---------- */
  function connect(){
    disconnect();
    for(const url of BROKERS){
      let c;try{c=mqtt.connect(url,{clientId:"pt_"+uid(),clean:true,reconnectPeriod:2500,connectTimeout:8000,keepalive:30})}catch(e){continue}
      c.on("connect",()=>{c.subscribe(NS+code+"/+",{qos:1});onNet()});
      c.on("message",(t,p)=>{let m;try{m=JSON.parse(p.toString()||"null")}catch(e){return}onMsg(t.slice((NS+code+"/").length),m)});
      c.on("error",()=>{});
      clients.push(c);
    }
  }
  function disconnect(){clients.forEach(c=>{try{c.end(true)}catch(e){}});clients=[]}
  function pub(sub,obj,retain){const p=obj==null?"":JSON.stringify(obj);clients.forEach(c=>{if(c.connected)c.publish(NS+code+"/"+sub,p,{qos:1,retain:!!retain})})}
  const netUp=()=>clients.some(c=>c.connected);
  let onT,folT;
  function onNet(){clearTimeout(onT);onT=setTimeout(()=>{if(isHost&&H)pub("state",H,true);else hello()},150)}
  function hello(){if(code&&!isHost&&!leaving)pub("act",{k:"hello",pid:me.pid,name:me.name,j:back?1:0})}
  // لو ما لقينا اسمنا بالقائمة نسلم مرة ثانية
  setInterval(()=>{if(code&&!isHost&&netUp()&&(!st||!st.players.some(p=>p.pid===me.pid)))hello()},4000);

  function onMsg(sub,m){
    if(out||leaving&&!isHost)return; // لاعب ينتقل: الصفحة الجاية تقرا الحالة بنفسها
    {const p=m&&(sub==="hb"?m.h:sub==="act"?m.pid:null);if(window.Rooms&&p&&p!==me.pid&&!m.bye&&m.k!=="leave")Rooms.heard()}
    if(sub==="hb"){if(m&&st&&!isHost&&m.h===st.host){if(m.bye)byeAt=Date.now();else{hbAt=Date.now();byeAt=0}}return}
    if(sub==="state"){
      if(isHost){
        // مضيف قديم رجع، أو مضيف جديد مسكها وأنا غايب
        if(!m||!H||m.sid!==H.sid)return;if(m.host===me.pid){if(goNow&&m.seq===H.seq)goNow();return}
        if(m.seq>H.seq||m.seq===H.seq&&m.host<me.pid)demote();else{clearTimeout(rp);rp=setTimeout(()=>isHost&&H&&commit(),400);return}}
      if(!m){if(st){st=Object.assign({},st,{phase:"ended"});emit();follow(st)}return}
      if(!m||typeof m.seq!=="number")return;
      // كل سيرفر يحفظ آخر حالة وصلته، فممكن يجينا من سيرفر حالة قديمة. نتذكر أعلى رقم شفناه (حتى بعد تحميل صفحة جديدة) ونرمي الأقدم
      const sn=ls.get("pt_seen",null);
      if(st&&m.sid===st.sid&&m.seq<=st.seq)return;
      if(!st&&sn&&sn.code===code&&sn.sid===m.sid&&m.seq<sn.seq)return;
      const next=!!st&&m.sid===st.sid&&m.seq===st.seq+1;
      // أول حالة في صفحة جديدة وهي «starting»: المضيف ينتقل الحين، ووداعه راح علينا وإحنا ننتقل معه. نحسبه قالها عشان ما نطوّل لو ما رجع
      if(next||!st||m.host!==st.host){hbAt=Date.now();byeAt=!st&&m.phase==="starting"?hbAt:0}
      const inn=(m.players||[]).some(x=>x.pid===me.pid);if(inn)back=false;
      // المضيف طلّعني: أطلع من الجَمعة واللعبة سوا. صفحة الجَمعة تعرض الكلام بنفسها
      if(!inn&&!back&&(m.ko||[]).includes(me.pid)){
        ls.del("pt_last");ls.del("pt_gen");clearTimeout(folT);st=m;
        if(PAGE==="lobby")return emit();
        try{sessionStorage.setItem("pt_out","1")}catch(e){}
        const q=keep(new URLSearchParams()).toString();return nav(base+"party/"+(q?"?"+q:""))}
      st=m;ls.set("pt_seen",{code,sid:m.sid,seq:m.seq,name:((m.players||[]).find(x=>x.pid===me.pid)||{}).name});ls.set("pt_last",{code,host:false,t:Date.now()});emit();
      // ننتظر شوي قبل ننتقل، عشان لو فيه حالة أحدث جاية من سيرفر ثاني ناخذها هي.
      // أما اللي رقمها بعد حالتنا على طول فوصلتنا وإحنا متصلين، وما ننتظر
      clearTimeout(folT);folT=setTimeout(()=>follow(st,next),next?0:600);
    }else if(sub==="act"&&isHost&&m&&typeof m.pid==="string")hostAct(m);
  }

  /* ---------- المضيف ---------- */
  const DEF=["الأحمر","الأزرق"];
  function teamTn(t){if(!code||PAGE==="lobby")return"";const c=st?null:ls.get("pt_tn",null),L=st?st.league:c&&c.code===code?c:null;
    if(!L||!L.locked||!L.tn)return"";const n=String(L.tn[t]||"").replace(/[<>&"'`]/g,"").replace(/^\s*فريق\s+/,"").trim();return n===DEF[t]?"":n}
  // أول رسمة في صفحة اللعبة تجي قبل حالة الجَمعة، فنحفظ الأسماء
  subs.push(s=>{const L=s&&s.league;if(L&&L.locked)ls.set("pt_tn",{code,locked:1,tn:L.tn})});
  function commit(){H.seq++;st=H;pub("state",H,true);ls.set("pt_host",H);ls.set("pt_last",{code,host:true,t:Date.now()});emit()}
  function hostAct(a){
    if(!H)return;const p=a.pid;
    if(a.k==="hello"){
      if((H.ko||[]).includes(p)){if(!a.j)return;H.ko=H.ko.filter(x=>x!==p)}
      const name=(window.uniqName||((a,b,n)=>n))(H.players,p,String(a.name||"").trim().slice(0,18)||"لاعب");
      const ex=H.players.find(x=>x.pid===p);
      if(ex){if(ex.name===name)return pub("state",H,true);ex.name=name}
      else{if(H.players.length>=30)return;H.players.push({pid:p,name})}
      balance();return commit()}
    if(a.k==="leave"){const n=H.players.length;H.players=H.players.filter(x=>x.pid!==p||p===H.host);if(H.players.length!==n)commit()}
  }

  function expel(pid){H.players=H.players.filter(x=>x.pid!==pid);H.ko=[...(H.ko||[]).filter(x=>x!==pid),pid].slice(-30);commit()}
  // المضيف طرد أحد من داخل اللعبة: يطلع من الجَمعة بعد. نحفظ اللي شفناهم، عشان اللي رجع بالكود ما ينطرد مرة ثانية
  function koSync(G){const k=Array.isArray(G.ko)?G.ko:Array.isArray(G.out)?G.out:[],w=ls.get("pt_ko",null),was=w&&w.g===curG?w.k:[];
    if(k.join()===was.join())return;ls.set("pt_ko",{g:curG,k});
    k.forEach(p=>{if(!was.includes(p)&&p!==H.host&&H.players.some(x=>x.pid===p))expel(p)})}

  // اللي ما له فريق ينحط في الفريق الأصغر
  function balance(){const L=H&&H.league;if(!L||!L.on)return;const c=[0,0];
    H.players.forEach(x=>{const t=L.teams[x.pid];if(t===0||t===1)c[t]++});
    H.players.forEach(x=>{if(!(L.teams[x.pid]===0||L.teams[x.pid]===1)){const t=c[0]<=c[1]?0:1;L.teams[x.pid]=t;c[t]++}});
    H.players.forEach(x=>L.names[x.pid]=x.name)}
  // نضيف نتيجة آخر لعبة للوحة (مرة وحدة لكل غرفة)
  const pending=()=>{const L=H&&H.league;if(!L||!L.on||!L.locked)return null;const res=ls.get("pt_res",null);
    return res&&res.gcode===H.gcode&&!L.counted.includes(res.gcode)?res:null};
  function applyPending(skip){
    const L=H&&H.league,res=pending();if(!res)return;
    L.counted=[...L.counted,res.gcode].slice(-50);const a=skip?null:awardsOf(res.r,res.fin===false);if(!a)return;
    for(const k in a.p)L.p[k]=(L.p[k]||0)+a.p[k];L.t=[L.t[0]+a.t[0],L.t[1]+a.t[1]];
    L.log=[...L.log,{g:res.game,p:a.p,t:a.t,...(res.fin===false?{h:1}:{})}].slice(-30);
  }

  // اللعبة ما خلصت وفيها نقاط: نسأل المضيف قبل ما تنحسب بالنتيجة التراكمية
  const undecided=()=>{const r=pending();return r&&r.fin===false&&awardsOf(r.r,true)?r:null};
  let askEl=null;
  function settle(then){
    const r=undecided();if(!r){applyPending();return then()}
    if(askEl)return;
    const o=askEl=document.createElement("div");o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
    o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(5,0,20,.78);display:grid;place-items:center;padding:16px;font-family:Tajawal,system-ui,sans-serif";
    const b="display:block;width:100%;min-height:50px;margin:10px 0 0;padding:10px 14px;border-radius:14px;font:800 18px Tajawal,sans-serif;cursor:pointer;box-shadow:none;";
    o.innerHTML=`<div style="width:100%;max-width:380px;box-sizing:border-box;background:#1d0f3f;color:#f7f2ff;border:2px solid #ff4fa3;border-radius:22px;padding:20px;text-align:center">
<b style="font-size:23px;line-height:1.35;display:block">«${byId(r.game).n}» ما خلصت، نحسب نقاطها؟</b><p style="margin:6px 0 4px;font-size:16px;opacity:.85">${r.r.kind==="solo"?"بتنحسب بنص النقاط: الأول ياخذ +2 بدل +5":"بتنحسب بنص النقاط: الفريق الفايز ياخذ +1 بدل +3"}</p>
<button type="button" data-a="yes" style="${b}border:0;background:#ff4fa3;color:#2a0015">احسبها بنص النقاط</button><button type="button" data-a="no" style="${b}border:2px solid rgba(255,255,255,.45);background:transparent;color:#fff">لا تحسبها</button><button type="button" data-a="back" style="${b}border:0;background:transparent;color:#ffd1e8;text-decoration:underline">كمّل اللعب</button></div>`;
    o.addEventListener("click",e=>{const x=e.target.closest("[data-a]");if(!x)return;const a=x.dataset.a;o.remove();askEl=null;
      if(a==="back"){if(PAGE==="lobby")Party.backToGame();return}
      applyPending(a==="no");then()});
    document.body.append(o);o.querySelector("button").focus();
  }

  /* ---------- التنقل ---------- */
  // روابط التجربة (?broker و?pbroker) تنتقل مع اللاعب بين الصفحات
  const keep=q=>{["broker","pbroker"].forEach(k=>{if(Q.get(k))q.set(k,Q.get(k))});return q};
  const lobbyURL=()=>{const q=keep(new URLSearchParams()).toString();return base+"party/"+(q?"?"+q:"")+"#"+code};
  function gameURL(s){const q=keep(new URLSearchParams());q.set("party",s.code);q.set("pg",s.gcode);return base+s.game+"/?"+q}
  function cleanupGame(){if(gamePrefix){ls.del(gamePrefix+"_last");ls.del(gamePrefix+"_host")}}
  // المضيف ينتقل أول ما ترجع له حالته من السيرفر (يعني وصلت)، وبالكثير بعد 400
  let goNow=null;
  function nav(u){if(leaving)return;leaving=true;cleanupGame();const t=setTimeout(goNow=()=>{clearTimeout(t);goNow=null;location.replace(u)},isHost?400:0)}
  // آخر لعبة دخلها هالجوال (أو اختار يطلع منها). ما نسحبه تلقائياً إلا للعبة أجدد منها
  const seenGen=()=>{const v=ls.get("pt_gen",null);return v&&v.code===code?v.gen:-1};
  const setGen=g=>ls.set("pt_gen",{code,gen:g});
  /* now: الحالة وصلت الحين وإحنا متصلين. وقتها ما ننتظر غرفة المضيف تجهز: نفتح صفحة اللعبة وهو يفتحها، ونستناه فيها.
     ولو ألغى نرجع للجَمعة. واللي يلقاها «starting» أول ما يدخل ينتظر في الجَمعة، يمكن المضيف مو موجود */
  function follow(s,now){
    if(!s||leaving)return;
    if((s.phase==="game"||s.phase==="starting"&&now)&&byId(s.game)){
      if(PAGE===s.game&&curG===s.gcode){setGen(s.gen);return}
      // في صفحة الجَمعة: لو هو طالع من هاللعبة بنفسه نخليه، ونعرض له زر يرجع لها
      if(PAGE==="lobby"&&s.gen<=seenGen())return;
      setGen(s.gen);nav(gameURL(s))}
    else if(s.phase==="starting"){if(PAGE!=="lobby"&&!(PAGE===s.game&&curG===s.gcode))nav(lobbyURL())}
    else if(s.phase==="lobby"||s.phase==="final"){if(PAGE!=="lobby")nav(lobbyURL())}
    else if(s.phase==="ended"){if(PAGE!=="lobby"){ls.del("pt_last");nav(base+"party/")}}
  }

  /* المضيف: اللعبة تنفتح عند الباقين بس لما تكون غرفته جاهزة ومتصلة، عشان ما يوصلون قبله ويطلع لهم «ما لقينا الغرفة» */
  let gameUp=0;
  function ready(gc){
    const t0=Date.now();
    const iv=setInterval(()=>{
      if(!H||H.gcode!==gc||leaving){clearInterval(iv);return}
      if(H.phase==="game"){clearInterval(iv);return}
      const waited=Date.now()-t0;
      if(netUp()&&(gameUp&&Date.now()-gameUp>1200||waited>8000)){H.phase="game";commit();clearInterval(iv)}
    },400);
  }

  /* الجوال قفل أو طلعوا من المتصفح ورجعوا: نتأكد إن الاتصال شغال، ولو الصفحة رجعت من الكاش نحدثها */
  addEventListener("pageshow",e=>{if(e.persisted&&code)location.reload()});
  document.addEventListener("visibilitychange",()=>{
    if(document.visibilityState!=="visible"||!code||leaving)return;
    if(!netUp())connect();else onNet();
    if(st&&!isHost)follow(st);
  });

  /* ---------- الواجهة العامة ---------- */
  const Party=window.Party={
    GAMES,me,
    get code(){return code},get isHost(){return isHost},get state(){return st},get online(){return netUp()},
    on(f){subs.push(f);return Party},commit(){if(isHost&&H)commit()},
    setName(n){me.name=String(n||"").trim().slice(0,18);ls.set("pt_me",me);if(isHost&&H){const x=H.players.find(p=>p.pid===me.pid);if(x){x.name=me.name;H.hostName=me.name;commit()}}else hello()},
    create(){
      code=code5();isHost=true;st=null;
      H={sid:uid(),seq:0,code,host:me.pid,hostName:me.name,phase:"lobby",game:null,gcode:null,gen:0,players:[{pid:me.pid,name:me.name}],played:[]};
      connect();commit();window.FX&&FX.track&&FX.track("الجَمعة · جَمعة جديدة");
    },
    // again: كتب الكود بنفسه، فيرجع حتى لو المضيف طلّعه قبل
    join(c,again){code=String(c);back=!!again||(ls.get("pt_last",null)||{}).code!==code;isHost=false;st=null;H=null;connect();hello();window.FX&&FX.track&&FX.track("الجَمعة · لاعب دخل",c)},
    // يرجع للجَمعة المحفوظة (بعد تحديث الصفحة أو الرجوع من لعبة). true لو رجع
    resume(c){
      const last=ls.get("pt_last",null),hs=ls.get("pt_host",null);
      if(last&&last.host&&hs&&hs.host===me.pid&&(!c||hs.code===c)){H=hs;code=H.code;isHost=true;st=H;connect();emit();return true}
      if(c||last&&!last.host){Party.join(c||last.code);return true}
      return false;
    },
    pick(id){if(!isHost||!H||!byId(id))return;const L=H.league;if(L&&L.on&&(!L.locked||byId(id).nopts))return;settle(()=>{H.phase="starting";H.game=id;H.gcode=code5();H.gen++;H.played=[...(H.played||[]),id].slice(-30);commit();
      window.FX&&FX.track&&FX.track("الجَمعة · "+byId(id).n);nav(gameURL(H))})},
    toLobby(){if(!isHost||!H)return;settle(()=>{H.phase="lobby";H.game=null;H.gcode=null;commit();if(PAGE!=="lobby")nav(lobbyURL())})},
    // للمضيف وهو في صفحة الجَمعة واللعبة شغالة
    backToGame(){if(isHost&&H&&H.gcode&&byId(H.game))nav(gameURL(H))},
    // للاعب: يطلع لصفحة الجَمعة بنفسه، وما نرجعه للعبة إلا لو بدأت وحدة جديدة
    selfLobby(){if(st)setGen(st.gen);nav(lobbyURL())},
    joinGame(){if(st&&(st.phase==="game")&&byId(st.game)){setGen(st.gen);nav(gameURL(st))}},
    // يسلّم الجَمعة لغيره. leave: ويطلع. بدون اسم تروح لأول واحد
    give(pid,leave){return give(pid||heir(),leave)},
    kick(pid){if(!isHost||!H||pid===H.host)return;expel(pid)},
    get kicked(){return!!st&&!isHost&&!back&&(st.ko||[]).includes(me.pid)&&!st.players.some(x=>x.pid===me.pid)},
    leave(){if(isHost&&H){pub("state",null,true);ls.del("pt_host")}else pub("act",{k:"leave",pid:me.pid});
      ls.del("pt_last");setTimeout(disconnect,500);code=null;isHost=false;H=null;st=null;emit()},
    /* ---------- النتيجة التراكمية ---------- */
    leagueOn(on){if(!isHost||!H)return;const L=H.league;if(L&&L.locked)return;
      if(!on){H.league=null;return commit()}
      H.league={on:1,locked:0,tn:["الأحمر","الأزرق"],teams:{},p:{},t:[0,0],names:{},log:[],counted:[]};balance();commit()},
    setTeam(pid,t){const L=H&&H.league;if(!isHost||!L||!(t===0||t===1))return;L.teams[pid]=t;commit()},
    shuffleTeams(){const L=H&&H.league;if(!isHost||!L||L.locked)return;L.teams={};const ps=H.players.map(x=>x.pid);
      for(let i=ps.length-1;i>0;i--){const j=rnd(i+1);[ps[i],ps[j]]=[ps[j],ps[i]]}ps.forEach((p,i)=>L.teams[p]=i%2);commit()},
    teamName(t,n){const L=H&&H.league;if(!isHost||!L||L.locked)return;n=String(n||"").trim().slice(0,14);if(!n)return;L.tn[t]=n;commit()},
    lockTeams(){const L=H&&H.league;if(!isHost||!L||L.locked)return;balance();const c=[0,0];H.players.forEach(x=>c[L.teams[x.pid]]++);
      if(!c[0]||!c[1])return"لازم يكون في كل فريق لاعب واحد على الأقل";L.locked=1;commit();window.FX&&FX.track&&FX.track("الجَمعة · ثبتوا الفرق");return""},
    final(on){if(!isHost||!H||!H.league)return;settle(()=>{H.phase=on?"final":"lobby";H.game=null;H.gcode=null;commit()})},
    /* أسماء الفرق داخل اللعبة. تنادى مرة عند تعريف الفرق: Party.names(TEAMS) لـ[{n:…}] أو Party.names(TN) لـ["…"].
       لو الشلة سمّت فرقها في الجَمعة يطلع اسمها، وغيرها يبقى اسم اللعبة. الأسماء تنكتب في HTML فنشيل رموزه */
    names(a){[0,1].forEach(t=>{const o=typeof a[t]==="string",d=o?a[t]:a[t].n;
      Object.defineProperty(o?a:a[t],o?t:"n",{configurable:true,enumerable:true,get:()=>teamTn(t)||d})});return a},
    teamOf(pid){const L=st&&st.league;return L&&L.on?L.teams[pid]:undefined},
    // تستدعيها اللعبة في كل commit عند المضيف: تثبت الفرق وتحفظ آخر نتيجة
    fix(G,id){
      try{
        if(!isHost||!H||!G||PAGE!==id||H.gcode!==curG)return;gameUp=Date.now();G.pc=code;koSync(G);const L=H.league;if(!L||!L.on||!L.locked)return;
        // الفرق مثبتة: اللعبة اللي فيها الطورين تبدأ على «فريقين»، والمضيف يقدر يغيّرها
        if(BOTH.includes(id)&&setOf(id,G)&&!G.vsDef){G.vsDef=1;const c=[0,0];H.players.forEach(x=>c[L.teams[x.pid]]++);
          if(Math.min(...c)>=(id==="jawib"||id==="kilma"||id==="bain"?2:1))setOf(id,G).mode="teams"}
        const teamGame=TEAM_GAMES.includes(id)||vsNow(id,G)||id==="top10"&&G.set&&G.set.teams;
        if(teamGame&&G.players){
          if(G.set&&G.set.teams>2)G.set.teams=2;
          G.players.forEach(x=>{if(x.team===-1&&(id==="top10"||id==="jaras"||id==="sitmiya"))return;const t=L.teams[x.pid];if(t===0||t===1)x.team=t});
          if(id==="talmiha"&&G.cap)G.cap=G.cap.map((c,t)=>{const x=G.players.find(y=>y.pid===c);return x&&x.team===t?c:null});
        }
        ls.set("pt_res",{gcode:H.gcode,game:id,r:resultOf(id,G),fin:finOf(id,G)});
      }catch(e){}
    },
    // واحد دخل اللعبة بكودها أو رابطها، وهي داخل جَمعة: يدخل الجَمعة وترجعه لنفس اللعبة
    pull(pc){pc=String(pc||"").replace(/\D/g,"");if(pc.length!==5||PAGE==="lobby"||code||leaving||/^\d{5}$/.test(Q.get("party")||""))return false;
      if(!me.name)for(const g of GAMES){const o=ls.get(g.k+"_me",null);if(o&&o.name&&g.id===PAGE)me.name=o.name}
      {const g=byId(PAGE),o=g&&ls.get(g.k+"_me",null);if(o&&o.name)me.name=o.name;if(g){ls.del(g.k+"_last")}}ls.set("pt_me",me);ls.del("pt_gen");
      leaving=true;const q=keep(new URLSearchParams()).toString();setTimeout(()=>location.replace(base+"party/"+(q?"?"+q:"")+"#"+pc),600);return true},
    // تستدعيها اللعبة وقت البداية
    // rules: دالة ترجع شرح اللعبة (html). اللي ما له معنى داخل الجَمعة (سوّ غرفة، ادخل بالكود) عليه data-room ونخفيه
    game(prefix,rules){
      const pc=(Q.get("party")||"").replace(/\D/g,""),gc=(Q.get("pg")||"").replace(/\D/g,"");
      if(pc.length!==5||gc.length!==5)return null;
      gamePrefix=prefix||null;
      Party.resume(pc);
      howTo=rules||null;
      bar();oneCode(gc);if(howTo)watchLobby();
      // المضيف فتح صفحة لعبة قديمة: نوديه للي الجَمعة عليها الحين
      if(isHost&&H){
        if(H.gcode===gc&&(H.phase==="starting"||H.phase==="game"))ready(gc);else follow(H);
      }
      // الاسم من قائمة الجَمعة، عشان اللي صار «ريم 2» يبقى «ريم 2» في كل لعبة
      const sn=ls.get("pt_seen",null),mine=((H||st||{}).players||[]).find(x=>x.pid===me.pid)||(sn&&sn.code===pc?sn:null);
      return{host:isHost&&H&&H.gcode===gc,code:gc,name:mine&&mine.name||me.name||"لاعب",pid:me.pid};
    },
  };

  /* ---------- شرح اللعبة ----------
     اللي يجي من الجَمعة يدخل غرفة اللعبة على طول وما يمر على رئيسيتها اللي فيها الشرح.
     فيطلع له أول ما يدخل الغرفة، مرة وحدة لكل لعبة في السهرة، ويبقى زر «📖 الشرح» في الشريط طول اللعب */
  let howTo=null,howEl=null,howAuto=false;
  function closeHow(){if(howEl){howEl.remove();howEl=null}}
  function openHow(auto){
    if(howEl||!howTo)return;howAuto=!!auto;
    const o=howEl=document.createElement("div"),from=document.activeElement;
    o.className="pt-how";o.tabIndex=-1;o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","طريقة اللعب");
    o.innerHTML=`<div class="card"><h2>${byId(PAGE).i} طريقة اللعب</h2><div class="pt-howb" tabindex="0">${howTo()}</div><button type="button" class="go">فهمت، يلا</button></div>`;
    const shut=()=>{closeHow();if(from&&from.isConnected)from.focus({preventScroll:true})};
    o.addEventListener("click",e=>{if(e.target===o||e.target.closest(".go"))shut()});
    o.addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
    document.body.append(o);o.focus({preventScroll:true});
  }
  // كل لعبة تنادي FX.change لما تتغير شاشتها، ومنها نعرف إننا في غرفة الانتظار أو اللعبة بدأت
  function watchLobby(){
    const F=window.FX;if(!F||!F.change)return;const old=F.change;
    F.change=(view,s,prev,host)=>{old(view,s,prev,host);
      if(view!=="room"||!s)return;
      if(s.phase!=="lobby"){if(howAuto)closeHow();return}
      const v=ls.get("pt_how",null),seen=v&&v.code===code?v.g:[];if(seen.includes(PAGE))return;
      ls.set("pt_how",{code,g:[...seen,PAGE]});openHow(true)};
  }

  /* كود واحد طول السهرة: وين ما طلع كود غرفة اللعبة أو رابطها داخل الجَمعة نعرض كود الجَمعة بداله */
  function oneCode(gc){
    const app=document.getElementById("app"),url=()=>new URL(base+"party/#"+code,location.href).href;if(!app)return;
    const fix=()=>{
      app.querySelectorAll(".top .tag").forEach(e=>{if(e.textContent.trim()==="غرفة "+gc)e.textContent="الجَمعة "+code});
      app.querySelectorAll(".code").forEach(e=>{if(e.textContent.trim()===gc){e.textContent=code;const p=e.previousElementSibling;if(p&&p.textContent.trim()==="كود الغرفة")p.textContent="كود الجَمعة"}});
      app.querySelectorAll(".roomlink").forEach(e=>{if(e.textContent.includes("#"+gc))e.textContent=url()})};
    new MutationObserver(fix).observe(app,{childList:true,subtree:true,characterData:true});fix();
    addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#bShare,#bSend");if(!b||!app.contains(b))return;e.stopPropagation();e.preventDefault();
      const t="تعال العب معنا، كود الجَمعة "+code+"\n"+url();if(b.id==="bSend")return void navigator.share({text:t}).catch(()=>{});
      const say=()=>{const w=b.textContent;b.textContent="تم نسخ الرابط ✓";setTimeout(()=>{if(b.isConnected)b.textContent=w},2000)};navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(t).then(say,()=>{}):0},true)}

  /* ---------- «وش تلعبون بعدها؟» ----------
     لما تخلص اللعبة يطلع للمضيف 3 ألعاب تحت زر الإعادة. ضغطة وحدة وينتقل الكل لها بدون كود جديد.
     داخل الجَمعة: Party.pick. وفي غرفة عادية: نسوي جَمعة من الغرفة نفسها ونحط كودها في H.pc، والجوالات تلحقه لحالها (Party.pull).
     لعبة جديدة؟ حطها أول NEW. وHOT مرتبة من الأكثر لعب. ما يطلع مع العشوائيين ولا في الجوال الواحد (Live.room يرجع null) */
  const NEW=["ihsibha","feud","ardi"],HOT=["bain","top10","wazzi3","koora","kaddab","saar","sabbaq","talmih","bara","daqqiq","jawib","laffiq","jaras","tabiqhum","wala","qool","darb","mazad","sitmiya","talmiha","qaddir","mafia","kilma","ghadr"];
  const ART={own:["ardi","bain","daqqiq","feud","ihsibha","jawib","kaddab","kilma","koora","mazad","qaddir","sabbaq","talmih","wazzi3"]},artOf=id=>ART.own.includes(id)?`${base}${id}/art/card-s.webp`:`${base}shared/card-art/${id}-s.webp`;
  const isOver=(id,G)=>!["lobby","ended","wait"].includes(G.phase)&&(["mafia","ghadr"].includes(id)?G.phase==="over":finOf(id,G));
  let nxKey="",nxIds=[],moving=false;
  function nextIds(G){
    const k=G.sid+"|"+(G.gid||"")+"|"+(G.round||0)+"|"+(G.turn||0);if(k===nxKey)return nxIds;nxKey=k;
    const now=Date.now(),seen=ls.get("nx_seen",{});for(const i in seen)if(now-seen[i]>12*36e5)delete seen[i];
    if(H)for(const i of H.played||[])seen[i]=seen[i]||now-1;seen[PAGE]=now;ls.set("nx_seen",seen);
    const L=H&&H.league,n=G.players.length,ok=i=>{const g=byId(i);return g&&i!==PAGE&&g.min<=n&&!(L&&L.on&&g.nopts)};
    const fresh=a=>a.filter(i=>ok(i)&&!seen[i]),hot=fresh(HOT),out=fresh(NEW).slice(0,1);
    // من أكثر 6 ألعاب ما لعبوها، عشان ما تطلع نفس الاقتراحات كل مرة
    while(out.length<3&&hot.length)out.push(hot.splice(rnd(Math.min(6,hot.length)),1)[0]);
    // لعبوا كل شي: نرجع لأقدم لعبة لعبوها
    for(const i of [...NEW,...HOT].filter(i=>ok(i)&&!out.includes(i)).sort((a,b)=>(seen[a]||0)-(seen[b]||0)))if(out.length<3)out.push(i);
    window.FX&&FX.track&&FX.track("وش بعدها · انعرضت",k);
    return nxIds=out}
  function moveAll(id){
    const R=window.Live&&Live.room&&Live.room();if(moving||leaving||!R||!R.isHost||id&&!byId(id))return;
    window.FX&&FX.track&&FX.track("وش بعدها · "+(id?byId(id).n:"كل الألعاب"));
    if(code){id?Party.pick(id):Party.toLobby();nextCard();return} // لو سأله عن نقاط لعبة ما خلصت يبقى الزر شغال
    moving=true;const g=byId(PAGE),o=ls.get(g.k+"_me",null);if(o&&o.name)me.name=o.name;ls.set("pt_me",me);ls.del("pt_gen");
    Party.create();H.played=[PAGE];commit();R.H.pc=code;R.commit();nextCard();
    // نعطي خبر النقل وقت يوصل للكل قبل ما يطلع المضيف. واللي جواله مقفول يلقاه محفوظ في الغرفة
    gamePrefix=g.k;addEventListener("pagehide",cleanupGame);setTimeout(()=>id?Party.pick(id):nav(lobbyURL()),700)}
  function nextCard(){
    const app=document.getElementById("app"),R=window.Live&&Live.room&&Live.room();if(!app)return;
    const old=app.querySelector(".pt-next"),at=R&&R.isHost&&R.H&&byId(PAGE)&&isOver(PAGE,R.H)&&[...app.querySelectorAll("#bAgain,#bStart,#bNext,#bNew,[data-h=again]")].find(b=>!b.closest("details,.pt-next"));
    if(!at){old&&old.remove();return}
    const busy=moving||leaving;if(old&&old.dataset.b===String(+busy))return;old&&old.remove();
    if(!document.getElementById("ptNextCss")){const c=document.createElement("style");c.id="ptNextCss";
      c.textContent=`.pt-next{margin:20px 0 6px;padding:14px 12px 12px;border:3px solid #f7efe2;border-radius:24px;background:#1b0e3f;color:#fff;text-align:center;box-shadow:0 6px 0 #f7efe2}
.pt-next h2{margin:0;font:400 27px/1.25 Lalezar,Tajawal,sans-serif;color:#ffd23f}.pt-next>p{margin:0 0 12px;font:700 16px/1.4 Tajawal,sans-serif;color:#e6dcff}
.pt-next .ng{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.pt-next button{margin:0;cursor:pointer;color:#fff;font-family:Lalezar,Tajawal,sans-serif;font-weight:400}
.pt-next .ng button{position:relative;display:flex;flex-direction:column;width:100%;min-height:0;padding:0 0 7px;border:3px solid #f7efe2;border-radius:18px;background:#38206f;box-shadow:0 4px 0 #f7efe2;transition:transform .1s,box-shadow .1s}
.pt-next .ng button:active{transform:translateY(3px);box-shadow:0 1px 0 #f7efe2}
.pt-next button:disabled{opacity:.6;cursor:default}.pt-next button:focus-visible{outline:4px solid #38e1ff;outline-offset:2px}
.pt-next img{display:block;width:100%;height:auto;aspect-ratio:1.15;object-fit:cover;border-radius:15px 15px 0 0}
.pt-next .ng b{flex:1;display:grid;place-items:center;padding:5px 3px 0;font-size:clamp(16px,4.7vw,21px);line-height:1.15;font-weight:400}
.pt-next .nw{position:absolute;top:-10px;left:50%;translate:-50% 0;rotate:-3deg;padding:2px 9px 0;border:2px solid #1d1a16;border-radius:99px;background:#e2462f;font-size:14px;line-height:1.35;white-space:nowrap}
.pt-next .al{width:100%;min-height:48px;margin-top:14px;padding:6px 14px;border:2px solid rgba(255,255,255,.5);border-radius:14px;background:transparent;box-shadow:none;font-size:20px}`;document.head.append(c)}
    const d=document.createElement("section");d.className="pt-next";d.dataset.b=+busy;d.setAttribute("aria-label","وش تلعبون بعدها؟");const off=busy?" disabled":"";
    d.innerHTML=`<h2>${busy?"ننقلكم الحين…":"وش تلعبون بعدها؟"}</h2><p>الكل ينتقل معك، بدون كود جديد</p><div class="ng">${nextIds(R.H).map(i=>`<button type="button" data-nx="${i}"${off}><img src="${artOf(i)}" width="1200" height="800" alt="">${NEW.includes(i)?'<span class="nw">جديدة</span>':""}<b>${byId(i).n}</b></button>`).join("")}</div><button type="button" class="al" data-nx=""${off}>كل الألعاب</button>`;
    // بعد زر الإعادة وأي زر ملاصق له
    let e=at;while(e.nextElementSibling&&e.nextElementSibling.matches("button.wide:not(.link),p.mute"))e=e.nextElementSibling;e.after(d)}
  if(PAGE!=="lobby"&&byId(PAGE)){
    document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-nx]");if(b&&!b.disabled)moveAll(b.dataset.nx)});
    const go=()=>{const a=document.getElementById("app");if(a){new MutationObserver(nextCard).observe(a,{childList:true});nextCard()}};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}

  /* ---------- شريط الجَمعة فوق صفحة اللعبة ---------- */
  function bar(){
    const css=document.createElement("style");
    css.textContent=`.pt-bar{position:relative;z-index:8;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;max-width:560px;margin:0 auto;padding:max(8px,env(safe-area-inset-top)) 16px 0;font:700 14px Tajawal,system-ui,sans-serif}
.pt-bar .pt-tag{flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;color:#f7f2ff;background:linear-gradient(180deg,#2b1860,#170b35);border:1.5px solid rgba(255,79,163,.55);border-radius:999px;padding:3px 12px 3px 10px;box-shadow:0 4px 14px rgba(10,0,30,.35)}
.pt-bar .pt-tag b{font-family:Lalezar,Tajawal,sans-serif;font-weight:400;font-size:18px;letter-spacing:.08em;direction:ltr;color:#ffb3d9}
.pt-bar button{font:800 14.5px Tajawal,sans-serif;min-height:38px;padding:4px 14px;border:0;border-radius:999px;background:linear-gradient(180deg,#ff8cc6,#ff4fa3 45%,#e0206f);color:#fff;box-shadow:0 3px 0 #7a0f3d,0 6px 14px rgba(255,79,163,.3);cursor:pointer}
.pt-bar button.sure{background:linear-gradient(180deg,#ffe07a,#ffcf4a 45%,#f59e0b);color:#3a2000;box-shadow:0 3px 0 #8a5200}
.pt-bar .pt-solo{background:linear-gradient(180deg,#2b1860,#170b35);border:1.5px solid rgba(255,255,255,.25);box-shadow:0 3px 0 #0c051e}
.pt-bar .pt-team{white-space:nowrap;display:inline-flex;align-items:center;gap:6px;color:#fff;border-radius:999px;padding:2px 12px;font-size:13.5px}
.pt-bar .pt-howbtn{background:linear-gradient(180deg,#2b1860,#170b35);border:1.5px solid rgba(255,255,255,.25);box-shadow:0 3px 0 #0c051e}
.pt-how{position:fixed;inset:0;z-index:9994;display:grid;place-items:center;padding:14px;background:rgba(5,0,20,.8);outline:none}
.pt-how .card{width:100%;max-width:480px;max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);margin:0;box-sizing:border-box;display:flex;flex-direction:column;text-align:start}
.pt-how .card>h2{flex:none;margin:0 0 6px}
.pt-howb{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-inline-end:4px}
.pt-howb li{margin-bottom:6px}
.pt-how .go{flex:none;width:100%;margin:12px 0 4px}
.pt-how [data-room]{display:none}
/* اللاعب وصل قبل المضيف: كلمة انتظار بدل نموذج «ادخل الغرفة». أول ما توصل الغرفة ينشال النموذج ومعه هالكلمة */
#app:has(#bGo:disabled)>*{display:none}
#app:has(#bGo:disabled)::before{content:"المضيف يفتح الغرفة، وبتدخلون تلقائياً";text-wrap:balance;display:block;margin:16px 0;padding:24px 16px;border-radius:22px;background:#1d0f3f;color:#f7f2ff;border:2px solid rgba(255,79,163,.55);text-align:center;font:800 18px/1.6 Tajawal,system-ui,sans-serif}`;
    document.head.append(css);
    document.querySelectorAll(".pt-bar").forEach(x=>x.remove()); // المضيف تغيّر: نرسم الشريط من جديد
    const d=document.createElement("div");d.className="pt-bar";
    const tag=`<span class="pt-tag">🎉 الجَمعة <b>${code}</b></span>`;
    d.innerHTML=isHost?`${tag}<button type="button">↩ رجّع الكل للجَمعة</button>`:`${tag}<button type="button" class="pt-solo">↩ الجَمعة</button>`;
    document.body.prepend(d);
    if(howTo){const q=document.createElement("button");q.type="button";q.className="pt-howbtn";q.textContent="📖 الشرح";q.addEventListener("click",()=>openHow());d.append(q)}
    // لو الفرق مثبتة من الجَمعة: نخفي أزرار تغيير الفريق ونوضح لكل واحد فريقه
    const lk=document.createElement("style");document.head.append(lk);
    const tm=document.createElement("span");tm.className="pt-team";d.firstChild.after(tm);
    const upd=s=>{const L=s&&s.league,on=!!(L&&L.on&&L.locked);
      lk.textContent=on?`[data-team],#bShuf{display:none!important}.card:has([data-team]):not(:has(li)){display:none!important}`:"";
      const t=on?L.teams[me.pid]:undefined;tm.textContent=t===0||t===1?"فريقك: "+L.tn[t]:"";tm.style.cssText=t===0||t===1?"background:"+["#e2462f","#2f6fe2"][t]+";box-shadow:0 3px 0 "+["#8f1d16","#163b8c"][t]:"display:none"};
    upd(st);subs.push(upd);
    let b=d.querySelector("button");let sure=0,t;
    if(b&&!isHost){const sb=b;sb.addEventListener("click",()=>{sb.disabled=true;Party.selfLobby()});b=null}
    if(b)b.addEventListener("click",()=>{
      if(undecided()){clearTimeout(t);sure=0;b.classList.remove("sure");b.textContent="↩ رجّع الكل للجَمعة";return Party.toLobby()}
      if(!sure){sure=1;b.classList.add("sure");b.textContent="اضغط مرة ثانية للتأكيد";clearTimeout(t);t=setTimeout(()=>{sure=0;b.classList.remove("sure");b.textContent="↩ رجّع الكل للجَمعة"},4000);return}
      b.disabled=true;b.textContent="يرجعكم…";Party.toLobby()});
  }
})();
