/* مين انقطع عنه النت: كل جوال يرسل نبضة خفيفة كل ٣٠ ثانية، والمضيف يعرف مين اختفى ويحط أسماءهم في H.off،
   فيطلع للكل شريط «📵 غير متصل: فهد». واللي يسكّر الصفحة ينعرف خلال ثواني.
   Live.attach({pub, me, isHost, H, st, commit, active, fix})
     pub(obj)   ينشر النبضة بموضوع lv بالغرفة
     me()       رقمي (pid)
     isHost()   هل أنا المضيف
     H()        حالة المضيف، وst() آخر حالة وصلت
     commit()   ينشر حالة المضيف
     active()   true لما يكون داخل غرفة كود مع الأصحاب (اللعب العشوائي له نظامه: القائد يتبدل والساكت ينطلع)
     fix()      (اختياري، للمضيف) أزرار تحل المشكلة: [{t:نص الزر, f:دالة}]
   Live.recv(sub,m)  نناديها أول onMsg */
(function(){
  const BEAT=window.LIVE_BEAT||30000,GONE=BEAT*2.5,CLOSED=6000;
  let O=null,last=0,hostSeen=0,room="",el=null,html="",beats={},gone={},off=!navigator.onLine,fixes=[];
  const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const act=()=>{try{return!!O&&!!O.active()}catch(e){return false}};
  function beat(x){last=Date.now();try{O.pub(x?{p:O.me(),x:1}:{p:O.me()})}catch(e){}}
  function recv(sub,m){
    if(!O||!m)return;
    if(sub==="act"&&typeof m.pid==="string"&&beats[m.pid]){beats[m.pid]=Date.now();if(m.k!=="leave")delete gone[m.pid];return}
    if(sub!=="lv"||typeof m.p!=="string")return;
    const s=O.st();if(s&&m.p===s.host&&!O.isHost()){hostSeen=m.x?Date.now()-GONE+CLOSED:Date.now();draw();return}
    if(!O.isHost())return;
    if(m.x)gone[m.p]=Date.now();else{beats[m.p]=Date.now();delete gone[m.p]}
    tick();
  }
  function tick(){
    if(!act()){if(el&&!el.hidden){el.hidden=true;html=""}room="";return}
    const s=O.st(),now=Date.now(),r=s.code+"|"+O.isHost();
    if(r!==room){room=r;beats={};gone={};hostSeen=0;last=0}
    if(now-last>=BEAT)beat();
    const H=O.isHost()&&O.H();
    if(H&&!off){
      // ما نحكم إلا على اللي وصلت منه نبضة قبل، عشان اللي بدون جوال ما ينحسبون منقطعين
      const was=H.off||[],list=H.players.map(x=>x.pid).filter(p=>p!==H.host&&(gone[p]?now-gone[p]>CLOSED:beats[p]?now-beats[p]>GONE:was.includes(p)));
      if(list.join()!==was.join()){H.off=list;O.commit()}
    }
    draw();
  }
  function draw(){
    if(!act()){if(el)el.hidden=true;return}
    const s=O.st(),me=O.me();let t="";fixes=[];
    if(off)t="📵 انقطع النت عندك، ننتظره يرجع";
    else if(!O.isHost()&&hostSeen&&Date.now()-hostSeen>GONE)t="📵 المضيف غير متصل، ننتظره يرجع";
    else{
      const n=(s.off||[]).filter(p=>p!==me).map(p=>(s.players.find(x=>x.pid===p)||{}).name).filter(Boolean);
      if(n.length)t="📵 غير متصل: "+esc(n.join("، "));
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
  addEventListener("online",()=>{off=false;const n=Date.now();for(const p in beats)beats[p]=n;if(hostSeen)hostSeen=n;if(act())beat();draw()});
  // قفل الجوال ما ينحسب خروج، بس تسكير الصفحة ينحسب
  addEventListener("pagehide",()=>{if(act())beat(true)});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&act()){const n=Date.now();for(const p in beats)beats[p]=n;if(hostSeen)hostSeen=n;setTimeout(()=>act()&&beat(),1500)}});
  window.Live={attach(o){O=o;setInterval(tick,1000)},recv};
})();
