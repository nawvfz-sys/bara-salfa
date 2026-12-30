/* توزيع الغرف على أكثر من سيرفر.
   مكتبة mqtt.min.js ينزّلها هذا الملف بنفسه (تحت). الألعاب تكتب في BROKERS الرابط "route:hosted"، وهذا الملف يختار
   لكل غرفة سيرفر واحد من HOSTED حسب كود الغرفة. كل اللي بنفس الكود يروحون لنفس السيرفر،
   والسيرفرات العامة المجانية (emqx وhivemq) تبقى شغالة جنبه كاحتياط مثل قبل.
   Cloudflare ياخذ كل الغرف، والباقين احتياط (overflow) بس لو وقف أو وصل حد الصرف.
   ليش مو المجانية أول: ضغط يوم ونص تعدّى حصة Supabase الشهرية 3 مرات، ووصل Ably 80% من حد الساعة.
   وCloudflare بعد إصلاح السبات (#37) يكلف شبه ولا شي على نفس الضغط: الرسايل الطالعة مجانية.
   لو السيرفر المختار ما اشتغل ٢٥ ثانية ننتقل للي بعده، والسيرفر اللي فشل نتخطاه نص ساعة.
   ولو رد علينا بالرفض (كلمة سر غلط، حساب موقوف) ننتقل على طول بدون انتظار.

   أنواع السيرفرات:
     cf        سيرفر الغرف حقنا في Cloudflare (window.ROOMS_URL)
     mqtt      أي سيرفر MQTT فيه اسم مستخدم وكلمة سر (مثل EMQX Serverless)
     ably      Ably (مفتاح Publish + Subscribe). حسابنا يحسب عدد الأجهزة بالشهر (MAU)، فلازم
               مكتبة @ably/pubsub-device ورقم ثابت لكل جهاز (clientId)
     supabase  Supabase Realtime (رابط المشروع + المفتاح العام)
   off = موقّف: ما ياخذ غرف. لا تحذف سطره، لأن الجوالات تحفظ السيرفرات برقم ترتيبها.
         Ably موقّف لأن حسابه مقيّد لين 1 يناير 2027، وSupabase لأنه يوقف مشروعنا بعد 26 ديسمبر 2026.
   لو نت الجوال نفسه انقطع أو الجوال كان مقفل ما ننتقل: العلة مو من السيرفر.
   واللي انتقل لاحتياطي يجرب السيرفر الأساسي كل دقيقتين ويرجع له أول ما يشتغل.
   w = الوزن: كم نصيبه من الغرف مقارنة بالباقين.
   للتجربة: ?via=2 يجبر الغرفة تروح للسيرفر رقم ٢ في القائمة (من صفر). */
(function(){
  const SELF=(document.currentScript&&document.currentScript.src)||location.href;
  const HOSTED=[
    {type:"mqtt",overflow:true,url:"wss://f6f08efc.aka.eu-central-1.emqxsl.com:8084/mqtt",username:"games-public",password:"Wd75F7LNxvG7kzXEKiUx"},
    {type:"ably",off:true,overflow:true,key:"ocu4Aw._7V4hA:13kETh-40D9CnAWHRyB4qqeY4he__cHyfuYc7bYJbr8"},
    {type:"supabase",off:true,overflow:true,url:"https://cirieczntnmvjmordpju.supabase.co",key:"sb_publishable_wssKFXtLhxEzHE64b5vjpQ_gAHyLrPq"},
    {type:"cf",w:1},
  ];
  const SWITCH_MS=25000,HOME_MS=120000;

  /* ---------- مكتبة MQTT بعد أول شاشة ----------
     غرف Cloudflare ما تحتاجها، بس الاحتياطي والسيرفرات العامة. فتنزل بعد ما تفتح الصفحة (أو أول ما ينطلب اتصال)،
     ولين توصل نعطي اللعبة بديل يحفظ طلباتها ويسلّمها للمكتبة. ما نزلت؟ نعيد المحاولة والغرف تشتغل على Cloudflare.
     صفحة فيها المكتبة من أول (1v1، أو صفحة قديمة محفوظة)؟ نكمل عليها مثل قبل.
     ولو هذا الملف نفسه ما نزل، سطر document.write اللي بعده في كل صفحة ينزّل المكتبة، والغرف تمشي على السيرفرات العامة. */
  function lazy(){
    let on=false,n=0,got;const lib=new Promise(ok=>got=ok);
    const get=()=>{const s=document.createElement("script"),was=window.mqtt;s.src=new URL("../1v1/mqtt.min.js?v=eb38fa97",SELF).href;
      const fail=()=>{s.remove();setTimeout(get,Math.min(20000,2000*Math.pow(2,n++)))};
      // المكتبة تكتب نفسها فوق window.mqtt، فنرجّع نسختنا
      s.onload=()=>{const l=window.mqtt;window.mqtt=was;l&&l!==was?got(l):fail()};s.onerror=fail;document.head.append(s)};
    const need=()=>{if(!on){on=true;get()}};
    if(document.readyState==="complete")setTimeout(need,300);else addEventListener("load",()=>setTimeout(need,300));
    return{connect(url,opt){
      let r=null,end=false;const q=[],f=k=>(...a)=>{if(r)r[k](...a);else q.push([k,a]);return c};
      const c={get connected(){return!!(r&&r.connected)},on:f("on"),subscribe:f("subscribe"),publish:f("publish"),end(...a){end=true;if(r)r.end(...a);return c}};
      lib.then(l=>{if(end)return;r=l.connect(url,opt);q.forEach(([k,a])=>r[k](...a))}).catch(()=>{});
      need();return c}}}
  const M=window.mqtt||lazy(),orig=M.connect.bind(M);

  function match(filter,topic){const f=filter.split("/"),t=topic.split("/");
    for(let i=0;i<f.length;i++){if(f[i]==="#")return true;if(i>=t.length)return false;if(f[i]!=="+"&&f[i]!==t[i])return false}
    return f.length===t.length}
  function emitter(c){const ev={};c.on=(n,f)=>{(ev[n]=ev[n]||[]).push(f);return c};
    return (n,...a)=>(ev[n]||[]).forEach(f=>{try{f(...a)}catch(e){}})}
  // اسم الغرفة = أول ثلاث أجزاء من الموضوع، مثل top10sa/v1/12345
  const roomOf=t=>String(t).split("/").slice(0,3).join("/");
  function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  // السيرفرات اللي فشلت قريب (خلصت حصتها أو واقفة) نتخطاها نص ساعة عشان الغرف الجديدة ما تنتظر
  const BAD_KEY="net_bad",BAD_MS=30*60e3;
  const badList=()=>{try{const b=JSON.parse(localStorage.getItem(BAD_KEY)||"{}"),now=Date.now();for(const k in b)if(now-b[k]>BAD_MS)delete b[k];return b}catch(e){return{}}};
  const markBad=i=>{try{const b=badList();b[i]=Date.now();localStorage.setItem(BAD_KEY,JSON.stringify(b))}catch(e){}};
  const unBad=i=>{try{const b=badList();delete b[i];localStorage.setItem(BAD_KEY,JSON.stringify(b))}catch(e){}};
  // الأساسية أول، وبينها نوزع حسب كود الغرفة. الاحتياط (overflow) آخر شي
  function order(room){
    const via=new URLSearchParams(location.search).get("via");
    if(via!==null&&HOSTED[+via])return[+via];
    const bad=badList(),free=[],over=[];
    HOSTED.forEach((p,i)=>{if(!p.off)(p.overflow?over:free).push(i)});
    const tot=free.reduce((a,i)=>a+(HOSTED[i].w||1),0);let x=tot?hash(room)%tot:0,first=0;
    for(let k=0;k<free.length;k++){x-=HOSTED[free[k]].w||1;if(x<0){first=k;break}}
    const ring=free.slice(first).concat(free.slice(0,first));
    const all=ring.concat(over);
    return all.filter(i=>!bad[i]).concat(all.filter(i=>bad[i]));
  }

  /* ---------- Cloudflare: سيرفر الغرف حقنا ---------- */
  function CF(base,opt){
    const q=[];let ws=null,room=null,subs=[],closed=false,tmr=null,ping=null,fails=0,heard=0,dead=null,due=0,cut=0,took=0;
    // تأخير متزايد بين محاولات إعادة الاتصال: ٢٫٥ث ثم ٥ ثم ١٠… لين دقيقة، مع شوية عشوائية عشان ما يرجع الكل بنفس اللحظة
    const rp=opt.reconnectPeriod||2500,MAXD=60000;
    const delay=()=>{const d=Math.min(MAXD,rp*Math.pow(2,Math.min(fails,10)));return d/2+Math.random()*d/2};
    const c={connected:false};const emit=emitter(c);
    // اتصال ميت وشكله مفتوح (تبديل واي فاي، قفل الجوال): لو السيرفر ما رد على ping خلال ms نسكّره ونتصل من جديد، واللعبة ترسل الجواب اللي ما وصل
    function check(ms){const w=ws,t=Date.now();if(!w||w.readyState!==1||due&&due<=t+ms)return;w.send('{"t":"ping"}');
      const end=()=>{const now=Date.now();if(now>due+500){due=now+500;dead=setTimeout(end,500);return} // الجوال نفسه علّق: نعطي الرد فرصة يوصل
        due=0;if(w===ws&&heard<t&&w.drop){cut=now;w.drop()}};
      clearTimeout(dead);due=t+ms;dead=setTimeout(end,ms)}
    // نتأكد مع كل إرسال بدل ما ننتظر ping اللي كل 30 ثانية. نصبر ثانية ونص، وأكثر لو النت بطيء (ضعف وقت فتح الاتصال).
    // ومرة وحدة بالدقيقة بس، وبعدها 8 ثواني مثل أول، عشان النت الضعيف ما ينقطع كل شوي. FAST=0 يوقفها
    const FAST=1,wait=()=>FAST&&Date.now()-cut>60000?Math.min(8000,Math.max(1500,took*2)):8000;
    // رجع للصفحة أو رجع النت: نتأكد من الاتصال على طول، وما ننتظر دور المحاولة الجاية
    function back(){if(closed||!room||document.visibilityState==="hidden")return;
      if(c.connected)check(Math.min(4000,wait()));else if(tmr){clearTimeout(tmr);fails=0;open()}}
    document.addEventListener("visibilitychange",back);addEventListener("online",back);
    function open(){
      if(closed||!room)return;tmr=null;
      const w=ws=new WebSocket(base.replace(/\/$/,"")+"/room/"+encodeURIComponent(room));
      const t0=Date.now(),to=setTimeout(()=>{try{w.close()}catch(e){}},opt.connectTimeout||8000);
      ws.onopen=()=>{clearTimeout(to);fails=0;took=Date.now()-t0;c.connected=true;
        // ping كل ٣٠ ثانية يخلي الاتصال حي، والسيرفر يرد عليه بدون ما تصحى الغرفة
        clearInterval(ping);ping=setInterval(()=>check(8000),30000);emit("connect");while(q.length&&ws.readyState===1)ws.send(q.shift())};
      ws.onmessage=e=>{heard=Date.now();clearTimeout(dead);due=0;if(e.data==='{"t":"pong"}')return;let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.topic)emit("message",m.topic,{toString:()=>m.p})};
      const down=()=>{if(w!==ws)return;ws=null;clearTimeout(to);clearTimeout(dead);due=0;clearInterval(ping);const was=c.connected;if(!was)fails++;c.connected=false;if(was){emit("offline");emit("close")}else emit("close");if(!closed)tmr=setTimeout(open,was?rp:delay())};
      w.onclose=down;w.onerror=()=>{};
      w.drop=()=>{w.onclose=w.onmessage=null;try{w.close()}catch(e){}down();if(!closed){clearTimeout(tmr);open()}};
    }
    c.subscribe=(f)=>{const add=[].concat(f);subs=[...new Set([...subs,...add])];
      if(!room){room=add[0].replace(/\/[^/]*$/,"");open();return c}
      if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"sub",f:add}));return c};
    c.publish=(topic,p,o)=>{const s=JSON.stringify({t:"pub",topic,p:String(p),r:!!(o&&o.retain)});
      if(ws&&ws.readyState===1){ws.send(s);if(FAST)check(wait())}else{q.push(s);if(q.length>50)q.shift()}return c};
    c.end=()=>{closed=true;clearTimeout(tmr);clearTimeout(dead);clearInterval(ping);c.connected=false;document.removeEventListener("visibilitychange",back);removeEventListener("online",back);try{ws&&ws.close()}catch(e){}};
    c.kick=back;
    // الألعاب تشترك داخل حدث connect، فأول connect نطلقه قبل فتح الاتصال عشان نعرف الغرفة
    setTimeout(()=>emit("connect"),0);
    return c;
  }

  /* ---------- Ably وSupabase: قناة وحدة لكل غرفة ----------
     ما عندهم مواضيع MQTT ولا رسائل محفوظة، فنرسل كل رسائل الغرفة في قناة وحدة ونفلترها هنا.
     الرسائل المحفوظة (retain): كل جوال يتذكر آخر رسالة محفوظة نشرها هو، ولما يدخل أحد
     يطلب {k:"s"} والكل يعيد إرسال رسايله المحفوظة. */
  function Bus(makeT){
    let room=null,subs=[],t=null,closed=false;const mine={},me=Math.random().toString(36).slice(2);
    const c={connected:false};const emit=emitter(c);
    const h={
      refuse(e){if(!closed)emit("refused",e)},
      open(){if(closed)return;c.connected=true;emit("connect");t.send({k:"s",i:me})},
      close(){if(!c.connected)return;c.connected=false;emit("offline");emit("close")},
      msg(m){if(!m||typeof m!=="object")return;
        if(m.k==="s"){if(m.i===me)return;const ks=Object.keys(mine);if(ks.length)setTimeout(()=>{if(c.connected)ks.forEach(k=>{if(k in mine)t.send({k:"m",t:k,p:mine[k]})})},Math.random()*250);return}
        if(m.k==="m"&&typeof m.t==="string"&&subs.some(f=>match(f,m.t))){const p=String(m.p==null?"":m.p);emit("message",m.t,{toString:()=>p})}}
    };
    c.subscribe=(f)=>{const add=[].concat(f);subs=[...new Set([...subs,...add])];
      if(!room){room=roomOf(add[0]);t=makeT(room,h)}else if(c.connected)t.send({k:"s",i:me});return c};
    c.publish=(topic,p,o)=>{p=String(p);if(o&&o.retain){if(p==="")delete mine[topic];else mine[topic]=p}
      if(c.connected)t.send({k:"m",t:topic,p});return c};
    c.end=()=>{closed=true;c.connected=false;t&&t.close()};
    return c;
  }
  const chName=room=>"est_"+room.replace(/[^A-Za-z0-9_-]/g,"_");

  // Supabase Realtime (بروتوكول Phoenix مباشرة بدون مكتبة)
  function supaT(cfg,room,h){
    const topic="realtime:"+chName(room);let ws=null,hb=null,tmr=null,ref=1,closed=false,fails=0;
    const sendRaw=o=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))};
    function open(){
      if(closed)return;
      ws=new WebSocket(cfg.url.replace(/^http/,"ws").replace(/\/$/,"")+"/realtime/v1/websocket?apikey="+encodeURIComponent(cfg.key)+"&vsn=1.0.0");
      ws.onopen=()=>{const p={config:{broadcast:{self:true,ack:false},presence:{key:""},private:false}};
        if(/^eyJ/.test(cfg.key))p.access_token=cfg.key;
        sendRaw({topic,event:"phx_join",payload:p,ref:"1",join_ref:"1"});
        hb=setInterval(()=>sendRaw({topic:"phoenix",event:"heartbeat",payload:{},ref:String(++ref)}),25000)};
      ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
        if(m.topic!==topic)return;
        if(m.event==="phx_reply"&&m.ref==="1"){if(m.payload&&m.payload.status==="ok"){fails=0;h.open()}else{const p=m.payload||{},w=p.response||{};h.refuse({code:p.status,message:w.reason});try{ws.close()}catch(x){}}}
        else if(m.event==="broadcast"&&m.payload)h.msg(m.payload.payload);
        else if(m.event==="phx_error"||m.event==="phx_close")try{ws.close()}catch(x){}};
      ws.onclose=()=>{clearInterval(hb);h.close();fails++;if(!closed)tmr=setTimeout(open,Math.min(60000,2500*Math.pow(2,Math.min(fails,5)))*(0.5+Math.random()/2))};
      ws.onerror=()=>{};
    }
    open();
    return{send:o=>sendRaw({topic,event:"broadcast",payload:{type:"broadcast",event:"m",payload:o},ref:String(++ref),join_ref:"1"}),
      close(){closed=true;clearTimeout(tmr);clearInterval(hb);try{ws&&ws.close()}catch(e){}}};
  }

  // Ably (المكتبة تنحمّل بس لما تحتاجها غرفة)
  let ablyLoad=null;
  function loadAbly(){return ablyLoad=ablyLoad||new Promise((ok,no)=>{if(window.AblyPubSub)return ok();
    const s=document.createElement("script");s.src=new URL("../shared/ably-device.min.js?v=8cabf3ac",SELF).href;s.onload=ok;s.onerror=()=>{ablyLoad=null;no()};document.head.append(s)})}
  // رقم ثابت لكل جهاز: Ably يرفض الاتصال بدونه، ولو تغيّر كل مرة ينحسب الجهاز أكثر من مرة
  function deviceId(){const n=()=>"d"+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,8);
    try{let v=localStorage.getItem("net_dev");if(!v)localStorage.setItem("net_dev",v=n());return v}catch(e){return n()}}
  function ablyT(cfg,room,h){
    let rt=null,ch=null,closed=false;
    loadAbly().then(()=>{if(closed)return;
      rt=AblyPubSub.createClient({key:cfg.key,clientId:deviceId(),echoMessages:true,logLevel:0});
      ch=rt.channels.get(chName(room));
      ch.on("attached",()=>h.open());
      ch.on(s=>{if(s.current!=="attached"&&s.current!=="attaching")h.close()});
      // failed = رفض نهائي، والمكتبة ما تحاول بعده
      rt.connection.on(s=>{if(s.current!=="connected")h.close();if(s.current==="failed")h.refuse(s.reason)});
      ch.subscribe("m",msg=>h.msg(msg.data));
    }).catch(()=>{});
    // لو Ably رفض بسبب الحد (خلصت الرسائل أو كثرت) نعتبره واقف عشان الغرفة تنتقل
    const limited=e=>e&&(e.statusCode===429||(e.code>=42900&&e.code<43000)||e.code===40112||e.code===40170);
    return{send:o=>{if(ch)ch.publish("m",o).catch(e=>{if(limited(e)){try{rt.close()}catch(x){}h.close();h.refuse(e)}})},close(){closed=true;try{rt&&rt.close()}catch(e){}}};
  }

  function make(p,opt){
    if(p.type==="cf")return CF(window.ROOMS_URL,opt);
    if(p.type==="mqtt")return orig(p.url,Object.assign({},opt,{username:p.username,password:p.password}));
    if(p.type==="ably")return Bus((room,h)=>ablyT(p,room,h));
    if(p.type==="supabase")return Bus((room,h)=>supaT(p,room,h));
    throw new Error("unknown provider");
  }

  /* ---------- route:hosted ---------- */
  function Route(opt){
    let room=null,subs=[],real=null,idx=0,list=[],pos=0,lastUp=0,chk=null,closed=false,refusals=0,tick=0,netDown=false,asking=false,home=null,homeAt=0;
    const c={get connected(){return !!(real&&real.connected)}};const emit=emitter(c);
    function start(){wire(make(HOSTED[idx],opt));if(HOSTED[idx].type!=="mqtt")real.subscribe(subs,{qos:1})}
    function wire(r){
      real=r;lastUp=homeAt=Date.now();
      r.on("connect",()=>{if(r!==real||!r.connected)return;lastUp=Date.now();refusals=0;r.subscribe(subs,{qos:1});emit("connect")});
      r.on("message",(t,m)=>{if(r===real)emit("message",t,m)});
      r.on("offline",()=>{if(r===real){lastUp=Date.now();emit("offline")}});
      r.on("close",()=>{if(r===real)emit("close")});
      r.on("refused",e=>refused(r,e));
      // رقم في code = رد السيرفر نفسه على طلب الدخول بالرفض، مو مشكلة نت
      r.on("error",e=>{if(e&&typeof e.code==="number"&&e.code>0)refused(r,e)});
    }
    function next(){const old=real;real=null;try{old.end(true)}catch(e){}
      markBad(idx);pos=(pos+1)%list.length;idx=list[pos];start()}
    // رفض صريح: ننتقل على طول. لو كلهم رفضوا نرجع لانتظار check عشان ما ندور عليهم بدون توقف
    function refused(r,e){
      if(closed||r!==real)return;
      try{console.warn("room server refused:",HOSTED[idx].type,e&&(e.code||""),e&&e.message)}catch(x){}
      if(++refusals<list.length)next();
    }
    // نت الجوال شغال؟ نطلب ملف صغير من موقعنا نفسه
    function netOk(){
      if(navigator.onLine===false)return Promise.resolve(false);
      return Promise.race([fetch(SELF,{method:"HEAD",cache:"no-store"}).then(()=>true,()=>false),new Promise(ok=>setTimeout(()=>ok(false),6000))]);
    }
    // لو السيرفر ما اشتغل فترة، ننتقل للي بعده. بس لو النت مقطوع من الجوال نفسه ننتظر النت
    function check(){
      const now=Date.now(),slept=now-tick>20000;tick=now;
      if(closed||!real)return;
      if(real.connected){lastUp=now;netDown=false;goHome(now);return}
      if(slept)lastUp=now;
      // نستعجل المحاولات قبل ما ننتقل، لأنها تتباعد لين دقيقة
      if(now-lastUp>15000&&real.kick)real.kick();
      if(list.length<2||now-lastUp<=SWITCH_MS&&!netDown||asking)return;
      asking=true;const r=real;
      netOk().then(ok=>{asking=false;if(closed||r!==real||r.connected)return;
        if(!ok){netDown=true;lastUp=Date.now();return}
        if(netDown){netDown=false;lastUp=Date.now();if(r.kick)r.kick();return}
        next()});
    }
    // على سيرفر احتياطي: نجرب الأساسي جنبه، ولو اشتغل نرجع له ونسكّر الاحتياطي
    function goHome(now){
      if(home||!HOSTED[idx].overflow||now-homeAt<HOME_MS)return;
      const hi=list.findIndex(i=>!HOSTED[i].overflow);if(hi<0)return;
      homeAt=now;const h=home=make(HOSTED[list[hi]],opt);
      const drop=()=>{if(home!==h)return;home=null;clearTimeout(to);try{h.end(true)}catch(e){}};
      const to=setTimeout(drop,10000);
      h.on("refused",drop);h.on("error",drop);
      h.on("connect",()=>{if(home!==h||!h.connected)return;home=null;clearTimeout(to);if(closed){try{h.end(true)}catch(e){}return}
        const old=real;pos=hi;idx=list[hi];refusals=0;unBad(idx);wire(h);h.subscribe(subs,{qos:1});emit("connect");try{old.end(true)}catch(e){}});
      if(HOSTED[list[hi]].type!=="mqtt")h.subscribe(subs,{qos:1});
    }
    c.subscribe=(f)=>{const add=[].concat(f);subs=[...new Set([...subs,...add])];
      if(!room){room=roomOf(add[0]);list=order(room);pos=0;idx=list[0];tick=Date.now();start();chk=setInterval(check,5000)}
      else if(real&&real.connected)real.subscribe(add,{qos:1});
      return c};
    c.publish=(t,p,o)=>{if(real&&real.connected)real.publish(t,p,o);return c};
    c.end=()=>{closed=true;clearInterval(chk);if(home)try{home.end(true)}catch(e){}home=null;if(real)try{real.end(true)}catch(e){}};
    setTimeout(()=>emit("connect"),0);
    return c;
  }

  /* ---------- كل ضغطة توصل المضيف مرة وحدة ----------
     الضغطة (act) تروح على كل السيرفرات احتياط، فكانت توصل المضيف 3 مرات وينشر حالة الغرفة كاملة مع كل نسخة. الحين معها رقم (_)
     نفسه في كل السيرفرات: أول نسخة توصل من أي سيرفر تنحسب، والباقي ينترك. وضغطتين نفس الشي لهم رقمين، فينحسبون ثنتين.
     واللي ما نشر حالة الغرفة (مو مضيف) ما نحفظ عنده أرقام، عشان لو استلم الغرفة بين نسخة ونسخة ما تضيع الضغطة */
  const HOST=new Set(),GOT=new Set(),isAct=t=>/\/act$/.test(t);let tap=null;
  function stamp(c,t,p){if(!/[^{]}$/.test(p))return p;
    // نفس الرسالة لسيرفر ثاني في نفس اللحظة = نفس الضغطة
    if(!tap||tap.k!==t+p||tap.c.has(c)){const x=tap={k:t+p,c:new Set(),id:Math.random().toString(36).slice(2,10)};Promise.resolve().then(()=>{if(tap===x)tap=null})}
    tap.c.add(c);return p.slice(0,-1)+',"_":"'+tap.id+'"}'}
  function repeat(t,m){if(!isAct(t)||!HOST.has(roomOf(t)))return false;
    const id=/"_":"(\w+)"(?:,"_":"\w+")?}$/.exec(m.toString());if(!id)return false;if(GOT.has(id[1]))return true;
    GOT.add(id[1]);if(GOT.size>500)GOT.delete(GOT.values().next().value);return false}
  function once(c){const on=c.on,pub=c.publish;
    c.on=(n,f)=>{on.call(c,n,n==="message"?(t,m)=>{if(!repeat(t,m))f(t,m)}:f);return c};
    c.publish=(t,p,...a)=>{if(isAct(t))p=stamp(c,t,String(p));else if(p&&/\/state$/.test(t))HOST.add(roomOf(t));return pub.call(c,t,p,...a)};
    return c}

  // mqtt.connect في المكتبة ما ينكتب فوقه، فنحط نسخة منها فيها connect حقنا
  const W=Object.create(M);
  Object.defineProperty(W,"connect",{value:(url,opt)=>{opt=opt||{};const u=String(url),R=window.ROOMS_URL;
    if(u==="route:hosted")return once(Route(opt));
    if(R&&u.startsWith(R))return once(CF(u,opt));
    return once(orig(url,opt))}});
  window.mqtt=W;
  window.NetRoute={HOSTED,order,roomOf};
})();
