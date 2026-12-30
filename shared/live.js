/* مين انقطع عنه النت: كل جوال يرسل نبضة خفيفة كل 18 ثانية، والمضيف يعرف مين اختفى ويحط أسماءهم في H.off،
   فيطلع للكل شريط «📵 غير متصل: فهد». واللي يسكّر الصفحة ينعرف خلال ثواني.
   Live.attach({pub, me, isHost, H, st, commit, active, fix})
     pub(obj)   ينشر النبضة بموضوع lv بالغرفة
     me()       رقمي (pid)
     isHost()   هل أنا المضيف
     H()        حالة المضيف، وst() آخر حالة وصلت
     commit()   ينشر حالة المضيف
     active()   true لما يكون داخل غرفة كود مع الأصحاب (اللعب العشوائي له نظامه: القائد يتبدل والساكت ينطلع)
     fix()      (اختياري، للمضيف) أزرار تحل المشكلة: [{t:نص الزر, f:دالة}]
   Live.recv(sub,m)  نناديها أول onMsg
   نقل الغرفة (غرف الأصحاب): لو المضيف طلع أو اختفى، ينتقل دوره لغيره وتكمل اللعبة من نفس النقطة. hand:{…}
     net()      متصل؟        pub(sub,m,retain)  نشر عام بالغرفة
     take(keep,secret)       أصير المضيف من آخر حالة وصلتني. secret هو اللي رجعته secret() عند المضيف القديم
     redo()                  (اختياري) بعد take: أعيد إرسال حركتي اللي أرسلتها والمضيف القديم غايب، لأنها ما وصلت لأحد
     fresh()                 (اختياري) أنشر الأشياء الخاصة لكل لاعب من جديد، لأن المضيف القديم رجع ونشر نسخته القديمة فوقها
     rank(s,p)               (اختياري، بره hand) مين أولى يصير المضيف: الأصغر أول
     demote()                فيه مضيف جديد، أصير لاعب عادي
     leave()                 أطلع من الغرفة بدون ما أقفلها       remove(pid)  أشيل لاعب من H
     والطرد: زر «🚪 طرد» يطلع للمضيف فوق الشاشة في كل مراحل اللعب. يشيل اللاعب بـ hand.remove، أو kick(pid) لألعاب room.js
     secret()                (اختياري) أشياء عند المضيف بس. تنرسل بموضوع hs مشفرة تشفير خفيف عشان ما تضيع لو اختفى */
(function(){
  const BEAT=window.LIVE_BEAT||18000,GONE=BEAT*2.5,CLOSED=6000,HB=22000;
  // game: قفل الجوال نص دقيقة ما ينحسب خروج. mine: أنا المضيف بس صفحتي فتحت كلاعب، فأرجع أمسكها
  const T=Object.assign({beat:10000,game:60000,lobby:75000,bye:15000,step:6000,quiet:35000,mine:12000},window.HAND_T||{});
  let hs=null,hsN=-1,byeAt=0,lastT=Date.now(),handAt=0,rp,msg="",msgT=0;
  let O=null,last=0,hostSeen=0,room="",el=null,html="",knL=null,beats={},gone={},off=!navigator.onLine,fixes=[],hbOn=0;
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const act=()=>{try{return!!O&&!!O.active()}catch(e){return false}};
  let left=false; // سكّر الصفحة: نبضة «مخفية» بعدها ما تمسح خبر الخروج
  function beat(x){last=Date.now();if(x)left=true;else if(left)return;try{const m={p:O.me(),h:O.isHost()?1:0};if(x)m.x=1;else if(document.visibilityState==="hidden")m.hd=1;O.pub(m)}catch(e){}}
  /* حالة كل لاعب للشريط الجانبي (shared/side.js). كل جوال يحسبها لحاله من النبضات: x سكّر الصفحة، hd قفل جواله أو راح لتطبيق ثاني */
  let seen={};
  const fresh=()=>{const n=Date.now();for(const p in seen)seen[p].t=n};
  function status(p){const s=O.st(),v=seen[p]||{},d=v.t?Date.now()-v.t:0;
    if(p===O.me())return off||O.hand&&!O.hand.net()?"off":(s.aw||[]).includes(p)?"away":"on";
    if((s.aw||[]).includes(p))return"away";
    if(v.x||(s.off||[]).includes(p)&&!(v.t&&d<3000)||p===s.host&&!off&&d>GONE)return"off";
    return v.hd?"hid":!off&&d>BEAT*1.4?"weak":"on"}
  function people(){if(!act())return null;const s=O.st();return s.players.map(x=>({p:x.pid,n:x.name,me:x.pid===O.me(),host:x.pid===s.host,s:status(x.pid)}))}
  const seal=(o,k)=>{const b=new TextEncoder().encode(JSON.stringify(o));let s="";b.forEach((c,i)=>s+=String.fromCharCode(c^k.charCodeAt(i%k.length)));return btoa(s)};
  const unseal=(t,k)=>{try{const s=atob(t),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i)^k.charCodeAt(i%k.length);return JSON.parse(new TextDecoder().decode(b))}catch(e){return null}};
  const nameOf=(s,p)=>(s&&(s.names&&s.names[p]||(s.players.find(x=>x.pid===p)||{}).name))||"لاعب";
  const flash=t=>{msg=t;msgT=Date.now()+5000};
  function pubHs(){const H=O.H();if(!H||!O.hand.secret||hsN===H.seq)return;hsN=H.seq;O.hand.pub("hs",{sid:H.sid,n:H.seq,x:seal(O.hand.secret(),H.sid)},true)}
  // حالة وصلت: مضيف جديد مسك الغرفة، أو مضيف قديم رجع وينشر حالته القديمة
  function onState(m){
    const s=O.st();
    if(O.isHost()){const H=O.H();if(!H||m.sid!==H.sid||m.host===O.me())return;
      if(m.seq>H.seq||m.seq===H.seq&&m.host<O.me()){flash(`👑 ${esc(nameOf(m,m.host))} صار المضيف`);O.hand.demote();hostSeen=Date.now();byeAt=0}
      else{clearTimeout(rp);rp=setTimeout(()=>{if(!act()||!O.isHost())return;O.commit();O.hand.fresh&&O.hand.fresh()},400)}
      return}
    if(!s||m.sid!==s.sid||m.seq<=s.seq)return;hostSeen=Date.now();byeAt=0;
    if(m.host!==s.host&&m.host!==O.me())flash(`👑 ${esc(nameOf(m,m.host))} صار المضيف`);
  }
  function take(handed){if(!handed)grace=Date.now()+5000;const s=O.st(),old=s.host,sec=hs&&hs.sid===s.sid?unseal(hs.x,s.sid):null;hsN=-1;handAt=0;
    O.hand.take(true,sec);const H=O.H();if(!H)return;
    H.off=(H.off||[]).filter(p=>p!==O.me()&&p!==old);if(!handed&&old!==O.me())H.off.push(old);O.commit();O.hand.redo&&O.hand.redo();pubHs();beat();
    window.FX&&FX.track&&FX.track("انتقل المضيف")}
  // المضيف يسلّم الغرفة بنفسه. leave: ويطلع من الغرفة
  function give(p,leave){
    if(!O||!O.hand||!O.isHost()||!act()||!O.H().players.some(x=>x.pid===p))return false;
    if(leave)O.hand.remove(O.me());const H=O.H();H.host=p;H.hand=p;O.commit();hsN=-1;pubHs();
    const pt=window.Party&&Party.code&&Party.give&&Party.isHost;if(pt)Party.give(p,leave);
    if(leave)O.hand.leave();else{O.hand.demote();flash(`👑 سلّمت الغرفة لـ${esc(nameOf(H,p))}`);hostSeen=Date.now()}
    return true}
  function follow(now){
    const s=O.st(),me=O.me(),slept=now-lastT>6000;lastT=now;if(!s||s.phase==="ended")return;
    if(O.isHost()){pubHs();return}
    if(slept||off||!O.hand.net()){hostSeen=now;if(byeAt)byeAt=now;return}
    if(!s.players.some(x=>x.pid===me))return;
    if(s.host===me&&s.hand===me){handAt=handAt||now;if(!O.hand.secret||hs&&hs.sid===s.sid&&hs.n>=s.seq||now-handAt>3000)take(true);return}
    // فتحت الرابط من جديد فدخلت كلاعب، والغرفة تقول إني المضيف: ما فيه غيري يمسكها
    if(s.host===me){if(now-hostSeen>=T.mine)take(false);return}
    const pt=window.Party&&Party.code&&Party.state?Party.state.host:null,gone=byeAt?now-byeAt:now-hostSeen;
    const lim=limOf(s,pt);if(gone<lim)return;
    // داخل الجَمعة مضيف الجَمعة أولى، واللي مقطوع نته آخر واحد
    const c=heirs(s,pt);
    if(gone>=lim+c.indexOf(me)*T.step&&c.includes(me))take(false)}
  function recv(sub,m){
    if(!O||!m)return;
    {const p=sub==="hb"?m.h:sub==="lv"?m.p:sub==="act"?m.pid:null;if(window.Rooms&&p&&p!==O.me()&&!m.x&&!m.bye&&!m.mv&&m.k!=="leave")Rooms.heard()}
    if(sub==="state"){
      const o=act()&&O.st(),me=O.me();if(o&&o.sid===m.sid&&!O.isHost()&&o.players.some(x=>x.pid===me)&&!(m.players||[]).some(x=>x.pid===me)&&[...(m.ko||[]),...(m.out||[])].includes(me))kicked();
      // لاعب دخل بكود اللعبة وهي جزء من جَمعة: نوديه للجَمعة، عشان ما يبقى لحاله إذا رجعوا لها
      if(m.pc&&window.Party&&Party.pull&&Party.pull(m.pc)){const p=O.me();if(Party.me.pid!==p)for(const t of[0,300,570])setTimeout(()=>{try{O.pub({p,h:0,mv:1})}catch(e){}},t);return} // بيرجع برقمه في الجَمعة، فنشيل الرقم القديم
      const k=m.kn&&m.kn.id||"";if(knL!==null&&k&&k!==knL&&!O.isHost()&&m.kn.p!==O.me()){flash(`🚪 المضيف طلّع ${esc(m.kn.n)}`);msgT+=3000;setTimeout(draw,50)}knL=k}
    if(sub==="hs"){if(m.sid&&(!hs||hs.sid!==m.sid||m.n>=hs.n))hs=m;return}
    if(sub==="state"&&O.hand){if(act())onState(m);return}
    // ألعاب room.js لها نبض مضيف خاص (hb): منه نعرف بسرعة إن جواله مقفول أو رجع
    if(sub==="hb"&&!O.hand&&!O.isHost()){const s=O.st();if(s&&m.h===s.host&&m.sid===s.sid){hbOn=1;hostSeen=Date.now()-(m.bye?HB-CLOSED:0);draw()}return}
    if(sub==="lv"&&m.hd&&seen[m.p]&&seen[m.p].x&&Date.now()-seen[m.p].t<3000)return; // وصلت متأخرة بعد خبر الخروج
    {const p=sub==="lv"&&!m.mv?m.p:sub==="act"&&m.k!=="leave"?m.pid:null;if(typeof p==="string")seen[p]={t:Date.now(),x:sub==="lv"&&m.x?1:0,hd:m.hd?1:0}}
    if(sub==="act"&&typeof m.pid==="string"&&beats[m.pid]){beats[m.pid]=Date.now();if(m.k!=="leave")delete gone[m.pid];return}
    if(sub!=="lv"||typeof m.p!=="string")return;
    const s=O.st();if(s&&m.p===s.host&&!O.isHost()){if(O.hand){if(m.h===0){if(!m.x)byeAt=0}else if(m.x)byeAt=Date.now();else{hostSeen=Date.now();byeAt=0}}else hostSeen=m.x?Date.now()-GONE+CLOSED:Date.now();draw();return}
    if(!O.isHost())return;
    if(m.mv){if(O.H().players.some(x=>x.pid===m.p)){(O.hand?O.hand.remove:O.kick)(m.p);O.commit()}return}
    if(m.aw!==undefined)return setAway(m.p,m.aw);
    if(m.x)gone[m.p]=Date.now();else{beats[m.p]=Date.now();delete gone[m.p]}
    tick();
  }
  function tick(){
    {const s=O.st();if(window.Rooms&&s&&s.code&&s.phase!=="ended")Rooms.touch(s.code)}
    if(!act()){if(el&&!el.hidden){el.hidden=true;html=""}room="";awBox();return}
    const s=O.st(),now=Date.now(),r=s.code+"|"+O.isHost();
    if(r!==room){if(room.split("|")[0]!==s.code)seen={};room=r;beats={};gone={};hostSeen=O.hand?now:0;hbOn=0;byeAt=0;last=0}
    if(now-last>=(O.hand&&O.isHost()?T.beat:BEAT))beat();
    if(O.hand)follow(now);if(!act())return;syncParty();awTick(now);
    const H=O.isHost()&&O.H();
    if(H&&!off){
      // ما نحكم إلا على اللي وصلت منه نبضة قبل، عشان اللي بدون جوال ما ينحسبون منقطعين
      const was=H.off||[],list=H.players.map(x=>x.pid).filter(p=>(H.aw||[]).includes(p)||p!==H.host&&(gone[p]?now-gone[p]>CLOSED:beats[p]?now-beats[p]>GONE:was.includes(p)));
      if(list.join()!==was.join()){H.off=list;O.commit()}
    }
    draw();
  }
  // «سعد يصير المضيف بعد 20 ثانية»، عشان ما يطالعون عداد واقف
  const soon=(w,h)=>{const s=O.st();if(!h||!s)return`📵 ${w}، ننتظره يرجع`;const n=Math.ceil(h.ms/1000),who=h.p===O.me()?"تصير أنت":`${esc(nameOf(s,h.p))} يصير`;
    return n>0?`📵 ${w}. لو ما رجع ${who} المضيف بعد ${n} ثانية`:`📵 ${w}. الحين ${who} المضيف`};
  function limOf(s,pt){return byeAt&&pt&&pt!==s.host?4000:(byeAt?T.bye:s.phase==="lobby"?T.lobby:T.game)+(pt?T.step+6000:0)}
  const heirs=(s,pt)=>s.players.map(x=>x.pid).filter(p=>p!==s.host).sort((a,b)=>(b===pt)-(a===pt)||(s.off||[]).includes(a)-(s.off||[]).includes(b)||(O.rank?O.rank(s,a)-O.rank(s,b):0));
  function heir(){const s=O.st();if(!s)return null;const pt=window.Party&&Party.code&&Party.state?Party.state.host:null,c=heirs(s,pt);return c.length?{p:c[0],ms:limOf(s,pt)-(Date.now()-(byeAt||hostSeen))}:null}
  function draw(){
    if(!act()){if(el)el.hidden=true;return}
    const s=O.st(),me=O.me();let t="";fixes=[];
    if(off)t="📵 انقطع النت عندك، ننتظره يرجع";
    else if(msgT>Date.now())t=msg;
    else if(O.hand&&!O.isHost()&&(byeAt&&Date.now()-byeAt>CLOSED||hostSeen&&Date.now()-hostSeen>T.quiet))t=soon(byeAt?"المضيف طلع":"جوال المضيف مقفول أو نته مقطوع",heir());
    else if(!O.hand&&!O.isHost()&&hostSeen&&Date.now()-hostSeen>(hbOn?HB:GONE))t=soon("جوال المضيف مقفول أو نته مقطوع",O.heir&&O.heir());
    else{
      const nm=l=>esc(l.filter(p=>p!==me).map(p=>(s.players.find(x=>x.pid===p)||{}).name).filter(Boolean).join("، ")),aw=s.aw||[],a=nm(aw),n=nm((s.off||[]).filter(p=>!aw.includes(p)));
      t=[n&&"📵 غير متصل: "+n,a&&"☕ راجعين لكم: "+a].filter(Boolean).join(" · ");
      if(O.isHost()&&O.fix)try{fixes=O.fix()||[]}catch(e){}
    }
    const h=t?`<span>${t}</span>${fixes.map((f,i)=>`<button type="button" data-lv="${i}">${esc(f.t)}</button>`).join("")}`:"";
    if(!el){if(!h)return;
      const c=document.createElement("style");c.textContent=`.lv{position:sticky;top:6px;z-index:8;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 10px;width:fit-content;max-width:min(528px,calc(100% - 32px));box-sizing:border-box;margin:6px auto 0;padding:5px 14px;border-radius:16px;background:#2a1206;color:#ffe3c2;border:2px solid #ff9f43;font:700 14.5px/1.5 Tajawal,system-ui,sans-serif;text-align:center}
.lv[hidden]{display:none}.lv button{font:800 14px Tajawal,sans-serif;min-height:36px;padding:4px 12px;margin:0;border:0;border-radius:999px;background:#ff9f43;color:#2a1206;box-shadow:none;cursor:pointer;width:auto}`;document.head.append(c);
      el=document.createElement("div");el.className="lv";el.setAttribute("role","status");
      el.addEventListener("click",e=>{const b=e.target.closest("[data-lv]"),f=b&&fixes[+b.dataset.lv];if(f){f.f();draw()}});
      const a=document.getElementById("app");a.parentNode.insertBefore(el,a)}
    if(h!==html){html=h;el.innerHTML=h}el.hidden=!h;
  }
  addEventListener("offline",()=>{off=true;draw()});
  addEventListener("online",()=>{off=false;const n=Date.now();for(const p in beats)beats[p]=n;fresh();if(hostSeen)hostSeen=n;if(act())beat();draw()});
  addEventListener("pageshow",()=>{if(left){left=false;if(act())beat()}});
  // قفل الجوال ما ينحسب خروج، بس تسكير الصفحة ينحسب
  addEventListener("pagehide",()=>{if(act()){if(O.hand&&O.isHost())pubHs();beat(true)}});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){if(act())beat();return}if(act()){const n=Date.now();for(const p in beats)beats[p]=n;fresh();if(hostSeen)hostSeen=n;setTimeout(()=>act()&&beat(),1500)}});
  /* زر «سلّم الغرفة لغيرك» عند المضيف، ينضاف لحاله فوق زر إنهاء الغرفة */
  function outBtn(){
    const e=document.getElementById("bEnd")||document.getElementById("bStop"),a=document.getElementById("app");if(!O||!O.hand||!O.isHost()||!act()||document.querySelector("[data-lv-out]"))return;
    const H=O.H();if(!H||H.players.length<2)return;
    const b=document.createElement("button");b.type="button";b.className=e?e.className:"wide link";if(e)b.style.cssText=e.style.cssText;b.dataset.lvOut="1";b.textContent="👑 سلّم الغرفة لغيرك";e?e.parentNode.insertBefore(b,e):(a.querySelector("main")||a).append(b)}
  /* «متأكد؟ اضغط مرة ثانية» على زر الإنهاء أو الخروج يبقى 5 ثواني، حتى لو انرسمت الشاشة من جديد بين الضغطتين
     (لاعب دخل أو جاوب). قبل كان التأكيد يضيع، فيضغط المضيف وما يصير شي */
  let arm=null;
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#bEnd,#bLeave,#bFinish");if(!b)return;
    arm=b.isConnected&&b.dataset.sure?{id:b.id,w:b.textContent,t:Date.now()+5000}:null});
  function keepArm(){if(!arm)return;if(Date.now()>arm.t){arm=null;return}
    const b=document.getElementById(arm.id);if(b&&!b.dataset.sure){b.dataset.sure=1;b.textContent=arm.w}}
  let dlg=null;
  function ask(){
    if(dlg||!O||!O.isHost())return;const H=O.H(),me=O.me(),ps=H.players.filter(x=>x.pid!==me&&!(H.off||[]).includes(x.pid));let pick=null;
    dlg=document.createElement("div");dlg.setAttribute("role","dialog");dlg.setAttribute("aria-modal","true");dlg.setAttribute("aria-label","سلّم الغرفة لغيرك");
    dlg.style.cssText="position:fixed;inset:0;z-index:9995;background:rgba(10,6,20,.78);display:grid;place-items:center;padding:16px;overflow:auto;direction:rtl;font-family:Tajawal,system-ui,sans-serif";
    const b="display:block;width:100%;min-height:50px;margin:10px 0 0;padding:8px 14px;border-radius:14px;font:800 18px Tajawal,sans-serif;cursor:pointer;box-shadow:none;";
    const paint=()=>{dlg.innerHTML=`<div style="width:100%;max-width:380px;box-sizing:border-box;background:#fff;color:#1d1a16;border-radius:22px;padding:20px;text-align:center">${!ps.length?`<b style="font-size:21px">ما فيه أحد متصل تسلّمه الغرفة</b>`:pick?`<b style="font-size:22px;line-height:1.4">${esc(pick.name)} بيصير المضيف</b><button type="button" data-a="stay" style="${b}border:0;background:#1d1a16;color:#fff">سلّمه وأكمّل ألعب</button><button type="button" data-a="out" style="${b}border:2px solid #1d1a16;background:#fff;color:#1d1a16">سلّمه وأطلع</button>`
      :`<b style="font-size:22px">مين يصير المضيف بدالك؟</b>${ps.map((x,i)=>`<button type="button" data-a="p" data-i="${i}" style="${b}border:2px solid #1d1a16;background:#fff;color:#1d1a16">👑 ${esc(x.name)}</button>`).join("")}`}<button type="button" data-a="x" style="${b}border:0;background:transparent;color:#5a5348;text-decoration:underline">رجوع</button></div>`;const f=dlg.querySelector("button");f&&f.focus()};
    dlg.addEventListener("click",e=>{const x=e.target.closest("[data-a]"),a=x&&x.dataset.a;if(!a&&e.target!==dlg)return;
      if(a==="p"){pick=ps[+x.dataset.i];return paint()}
      const p=pick;dlg.remove();dlg=null;if((a==="stay"||a==="out")&&p)give(p.pid,a==="out")});
    document.body.append(dlg);paint()}
  document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-lv-out]"))ask()});
  /* زر «🚪 طرد» عند المضيف: في كل مراحل اللعب، مو بس غرفة الانتظار (هناك الزر جنب كل اسم).
     اللي داخل الجَمعة ينشال منها بعد، وهذا يصير لحاله في Party.fix لما يشوف اسمه في قائمة المطرودين */
  const KB='<button type="button" class="x" data-lv-kick="1" aria-label="اطرد لاعب من الغرفة">🚪 طرد</button>';
  const canKick=()=>{if(!O||!(O.hand||O.kick)||!O.isHost()||!act())return false;const H=O.H();return!!H&&H.phase!=="lobby"&&H.phase!=="ended"&&H.players.length>1};
  function kickBtn(){
    const a=document.getElementById("app"),w=a.querySelector("[data-lv-away]"),top=a.querySelector(".top");if(!canAway())w&&w.remove();else if(!w&&top)top.insertAdjacentHTML("beforeend",AB);
    const b=a.querySelector("[data-lv-kick]");if(!canKick()){b&&b.remove();return}
    if(b)return;const t=a.querySelector(".top");if(t)t.insertAdjacentHTML("beforeend",KB)}
  function kick(p){
    const H=O&&O.isHost()&&O.H();if(!H||p===O.me()||!H.players.some(x=>x.pid===p))return false;
    const n=nameOf(H,p);(O.hand?O.hand.remove:O.kick)(p);
    const k=Array.isArray(H.out)?"out":"ko";H[k]=[...(H[k]||[]).filter(x=>x!==p),p].slice(-20); // سؤال وجواب يسمّيها out
    H.kn={id:Math.random().toString(36).slice(2,8),p,n};
    H.off=(H.off||[]).filter(x=>x!==p);delete beats[p];delete gone[p];flash(`🚪 طردت ${esc(n)}`);O.commit();return true}
  // المطرود يشوف السبب لين يقفله بنفسه: لو كان نته مقطوع، الرسالة القصيرة تروح قبل ما يطالع جواله
  function kicked(){if(window.Party&&Party.code||document.querySelector("[data-lv-ko]"))return;const d=document.createElement("div");d.dataset.lvKo="1";d.setAttribute("role","alertdialog");d.setAttribute("aria-label","المضيف طلّعك من الغرفة");
    d.style.cssText="position:fixed;inset:0;z-index:9996;background:rgba(10,6,20,.78);display:grid;place-items:center;padding:16px;direction:rtl;font-family:Tajawal,system-ui,sans-serif";
    d.innerHTML='<div style="width:100%;max-width:380px;box-sizing:border-box;background:#fff;color:#1d1a16;border-radius:22px;padding:22px;text-align:center"><b style="font-size:24px">🚪 المضيف طلّعك من الغرفة</b><p style="margin:8px 0 0;font-size:18px;line-height:1.6">تبي ترجع؟ اكتب كود الغرفة من جديد.</p><button type="button" style="display:block;width:100%;min-height:52px;margin:14px 0 0;border:0;border-radius:14px;background:#1d1a16;color:#fff;font:800 19px Tajawal,sans-serif;box-shadow:none;cursor:pointer">فهمت</button></div>';
    d.querySelector("button").onclick=()=>d.remove();document.body.append(d);d.querySelector("button").focus({preventScroll:true})}
  function askKick(){
    if(dlg||!canKick())return;let sure=null,sureT=0,key="";
    const d=dlg=document.createElement("div"),from=document.activeElement;d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","اطرد لاعب");
    d.style.cssText="position:fixed;inset:0;z-index:9995;background:rgba(10,6,20,.78);display:grid;place-items:center;padding:16px;overflow:auto;direction:rtl;font-family:Tajawal,system-ui,sans-serif";
    const b="min-height:46px;margin:0;padding:6px 16px;border-radius:14px;font:800 17px Tajawal,sans-serif;cursor:pointer;box-shadow:none;";
    const shut=()=>{clearInterval(iv);d.remove();if(dlg===d)dlg=null;if(from&&from.isConnected)from.focus({preventScroll:true})};
    const paint=()=>{
      if(!canKick())return shut();if(sure&&Date.now()>sureT)sure=null;
      const H=O.H(),ps=H.players.filter(x=>x.pid!==O.me()),k=JSON.stringify([ps.map(x=>[x.pid,x.name]),H.off||[],sure]);if(k===key)return;key=k;
      d.innerHTML=`<div style="width:100%;max-width:380px;box-sizing:border-box;background:#fff;color:#1d1a16;border-radius:22px;padding:20px"><b style="display:block;font-size:22px;text-align:center">${window.Party&&Party.code?"مين تطرد؟":"مين تطرد من الغرفة؟"}</b><p style="margin:4px 0 6px;text-align:center;font-size:16px;color:#5a5348">${window.Party&&Party.code?"يطلع من اللعبة ومن الجَمعة كلها. ":""}يقدر يرجع لو كتب الكود من جديد</p>${ps.map(x=>`<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #e8e0d2"><span style="flex:1;min-width:0;font-weight:800;font-size:18px;overflow-wrap:anywhere">${esc(x.name)}${(H.off||[]).includes(x.pid)?'<small style="display:block;font-size:14px;font-weight:700;color:#8a4b00">📵 غير متصل</small>':""}</span><button type="button" data-p="${esc(x.pid)}" aria-label="اطرد ${esc(x.name)}" style="${b}flex:none;border:2px solid #b3261e;${sure===x.pid?"background:#b3261e;color:#fff":"background:#fff;color:#b3261e"}">${sure===x.pid?"متأكد؟":"اطرده"}</button></div>`).join("")}<button type="button" data-x="1" style="${b}display:block;width:100%;margin-top:12px;border:0;background:transparent;color:#5a5348;text-decoration:underline">رجوع</button></div>`;
      const f=sure&&[...d.querySelectorAll("[data-p]")].find(x=>x.dataset.p===sure)||!d.contains(document.activeElement)&&d.querySelector("[data-x]");f&&f.focus({preventScroll:true})};
    const iv=setInterval(paint,500);
    d.addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
    d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-x]"))return shut();
      const x=e.target.closest("[data-p]"),p=x&&x.dataset.p;if(!p)return;
      if(sure!==p||Date.now()>sureT){sure=p;sureT=Date.now()+5000;return paint()}
      shut();kick(p);draw()});
    document.body.append(d);paint()}
  document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-lv-kick]"))askKick()});
  /* زر «☕ راجع لكم» عند كل لاعب: يصلي أو يرد على مكالمة، واللعبة تتخطاه كأنه غير متصل، ويرجع بنفس نقاطه.
     أسماؤهم في H.aw، وهم في H.off بعد، فكل لعبة تتخطاهم مثل ما تتخطى اللي نته مقطوع. away(p) (اختياري) في attach: دوره الحين، مشّوه */
  const AB='<button type="button" class="x" data-lv-away="1">☕ راجع لكم</button>';
  let want=null,wantT=0,box=null,boxK="";
  const awKey=()=>"lv_aw_"+(window.Party&&Party.code||(O.st()||{}).code),keepAw=v=>{try{v===undefined||(v?sessionStorage.setItem(awKey(),"1"):sessionStorage.removeItem(awKey()));return sessionStorage.getItem(awKey())}catch(e){return null}};
  const inRoom=s=>!!s&&s.players.some(x=>x.pid===O.me()),isAw=(s,p)=>(s.aw||[]).includes(p);
  const canAway=()=>{if(!O||!(O.hand||O.kick)||!act())return false;const s=O.st();return inRoom(s)&&!["lobby","ended","done"].includes(s.phase)&&s.players.length>1};
  function setAway(p,on){const H=O.H();if(!H||!H.players.some(x=>x.pid===p)||isAw(H,p)===!!on)return;
    H.aw=(H.aw||[]).filter(x=>x!==p&&H.players.some(y=>y.pid===x));H.off=(H.off||[]).filter(x=>x!==p);if(on){H.aw.push(p);H.off.push(p)}beats[p]=Date.now();delete gone[p];
    if(on&&O.away)O.away(p);O.commit()}
  function goAway(on){want=on?1:0;wantT=0;keepAw(on);
    // المضيف: جواله هو اللي يمشّي اللعبة، فيسلّمها لواحد متصل قبل يروح
    if(on&&O.isHost()){const H=O.H(),x=H.players.find(y=>y.pid!==O.me()&&!(H.off||[]).includes(y.pid));if(x)(O.give||give)(x.pid,false)}
    awTick(Date.now())}
  function awTick(now){const s=O.st();if(!inRoom(s))return awBox();
    if(want===null&&!isAw(s,O.me())&&canAway()&&keepAw())want=1; // انتقلوا للعبة ثانية وهو لسا طالع
    if(want!==null){if(isAw(s,O.me())===!!want)want=null;else if(now-wantT>2500){wantT=now;if(O.isHost()){setAway(O.me(),want);want=null}else try{O.pub({p:O.me(),h:0,aw:want})}catch(e){}}}
    awBox()}
  function awBox(ask){const s=act()&&O.st(),out=inRoom(s)&&s.phase!=="ended"&&(want===1||want===null&&isAw(s,O.me())),k=out?"out":ask?"ask":box&&boxK==="ask"&&canAway()?"ask":"";
    if(k===boxK)return;boxK=k;if(box){box.remove();box=null}if(!k)return;
    const b="display:block;width:100%;min-height:52px;margin:12px 0 0;padding:8px 14px;border-radius:14px;font:800 19px Tajawal,sans-serif;cursor:pointer;box-shadow:none;";
    box=document.createElement("div");box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","راجع لكم");
    box.style.cssText="position:fixed;inset:0;z-index:9994;background:rgba(10,6,20,.86);display:grid;place-items:center;padding:16px;direction:rtl;font-family:Tajawal,system-ui,sans-serif";
    box.innerHTML=`<div style="width:100%;max-width:380px;box-sizing:border-box;background:#fff;color:#1d1a16;border-radius:22px;padding:22px;text-align:center"><b style="font-size:24px">${out?"☕ خذ راحتك":"☕ بتطلع شوي؟"}</b><p style="margin:8px 0 0;font-size:18px;line-height:1.6">${out?"قلنا لهم إنك راجع. اللعبة تتخطاك، ونقاطك محفوظة لين ترجع.":"بنقول لهم «راجع لكم»، واللعبة تتخطاك لين ترجع، ونقاطك ما تروح."}${!out&&O.isHost()?" وواحد ثاني يصير المضيف.":""}</p><button type="button" data-aw="${out?0:1}" style="${b}border:0;background:#1d1a16;color:#fff">${out?"رجعت 👋":"إيه، راجع لكم"}</button>${out?"":`<button type="button" data-aw="x" style="${b}border:2px solid #1d1a16;background:#fff;color:#1d1a16">لا، بكمّل ألعب</button>`}</div>`;
    box.addEventListener("click",e=>{const x=e.target.closest("[data-aw]"),v=x&&x.dataset.aw;if(!v&&(boxK==="out"||e.target!==box))return;if(v==="0"||v==="1")return goAway(v==="1");boxK="";box.remove();box=null});
    document.body.append(box);box.querySelector("button").focus({preventScroll:true})}
  document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-lv-away]")&&canAway())awBox(true)});
  // المضيف طرد أحد من صفحة الجَمعة واللعبة شغالة: لما يرجع للعبة نشيله منها بعد. مرة وحدة عند فتح الصفحة
  let synced=0;
  function syncParty(){const P=window.Party,s=P&&P.code&&P.isHost&&P.state;if(synced||!s||!O.isHost()||!(O.hand||O.kick)||!O.H())return;synced=1;
    const ko=s.ko||[];O.H().players.map(x=>x.pid).filter(p=>ko.includes(p)&&!s.players.some(x=>x.pid===p)).forEach(kick)}
  /* late(): تنادى كل مرة في مؤقت المضيف. true أول 5 ثواني بعد ما يفتح جواله أو يمسك الغرفة،
     عشان الأجوبة اللي انرسلت وهو غايب توصل قبل ما ينقفل السؤال */
  let loopT=Date.now(),grace=0,cap=0,gapMs=0,held=0,heldGap=0,noNet=0;
  function late(){const n=Date.now(),d=n-loopT;loopT=n;
    // صفحة مخفية يبطّئها المتصفح، فما ينحسب لها كل مرة. أما اللي فتح جواله فله مهلة حتى لو قفله مرتين ورا بعض
    const vis=document.visibilityState==="visible",give=g=>{grace=n+5000;cap=n+15000;gapMs=g;held=0};
    if(d>4000){if(n>grace+60000||vis&&n>grace+5000)give(d);else if(!vis&&!held){held=n+1500;heldGap=d}} // فتح الجوال ولسا ما وصلنا إنها ظاهرة: ننتظر لحظة
    else if(vis&&held){if(n<held)give(heldGap);held=0}
    // نته لسا ما رجع: ننتظره يتصل، ثم 5 ثواني توصل فيها الأجوبة
    if(n<cap&&O&&O.hand&&!O.hand.net())grace=Math.max(grace,Math.min(cap,n+5000));
    // انقطع نته والصفحة مفتوحة: ما ينقفل السؤال لين يرجع، دقيقة ونص بالكثير
    if(O&&O.hand&&act()&&O.isHost()&&(off||!O.hand.net())){noNet=noNet||n;if(n-noNet<90000)grace=Math.max(grace,n+5000)}else noNet=0;
    return n<grace||n<held}
  // كم غاب المضيف وجواله مقفول؟ يرجع الرقم مرة وحدة، عشان اللعبة ترجّع الوقت اللي ضاع
  function gap(){const g=gapMs;gapMs=0;return g}
  window.Live={late,gap,people,
    room:()=>act()?{isHost:O.isHost(),H:O.isHost()?O.H():null,commit:()=>O.commit()}:null, // غرفة أصحاب شغالة، وإلا null
    mark:(s,p)=>(s.aw||[]).includes(p)?"☕ ":(s.off||[]).includes(p)?"📵 ":"", // جنب اسم اللي ما ننتظره
    away:(H,p)=>(H.aw||[]).includes(p), // قال «راجع لكم»، فما ننتظره
    // للي ينتظرون في غرفة الانتظار: «ناقصكم 2»
    need:(n,min)=>n>=min?"":`ناقصكم ${min-n===1?"لاعب واحد":min-n===2?"لاعبين":min-n+" لاعبين"}`,attach(o){O=o;setInterval(tick,1000);window.Rooms&&Rooms.watch(()=>act()?[O.st().code,window.Party&&Party.code]:null,()=>!off&&(!O.hand||O.hand.net()));const p=document.getElementById("app");p&&new MutationObserver(keepArm).observe(p,{childList:true,subtree:true});if(o.hand){const a=document.getElementById("app");a&&new MutationObserver(outBtn).observe(a,{childList:true,subtree:true});outBtn();a&&new MutationObserver(kickBtn).observe(a,{childList:true,subtree:true});kickBtn()}},recv,give,kick,kickHtml:KB,awayHtml:AB,
    // آخر نبضة وصلت من هاللاعب قديمة؟ يعني نته مقطوع حتى لو ما أكدنا بعد
    quiet:p=>!!beats[p]&&Date.now()-beats[p]>BEAT*1.4};
})();
