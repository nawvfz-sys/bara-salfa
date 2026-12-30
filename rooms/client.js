/* توزيع الغرف على أكثر من سيرفر.
   ينضاف بعد mqtt.min.js. الألعاب تكتب في BROKERS الرابط "route:hosted"، وهذا الملف يختار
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
  if(!window.mqtt)return;
  const HOSTED=[
    {type:"mqtt",overflow:true,url:"wss://f6f08efc.aka.eu-central-1.emqxsl.com:8084/mqtt",username:"games-public",password:"Wd75F7LNxvG7kzXEKiUx"},
    {type:"ably",off:true,overflow:true,key:"ocu4Aw._7V4hA:13kETh-40D9CnAWHRyB4qqeY4he__cHyfuYc7bYJbr8"},
    {type:"supabase",off:true,overflow:true,url:"https://cirieczntnmvjmordpju.supabase.co",key:"sb_publishable_wssKFXtLhxEzHE64b5vjpQ_gAHyLrPq"},
    {type:"cf",w:1},
  ];
  const SWITCH_MS=25000,HOME_MS=120000;
  const M=window.mqtt,orig=M.connect.bind(M);
  const SELF=(document.currentScript&&document.currentScript.src)||location.href;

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

  /* ---------- Cloudflare: سيرفر الغرف حقنا ----------
     الاتصال ممكن يموت وشكله مفتوح (تبديل واي فاي، قفل الجوال). كل رسالة نرسلها ترجع لنا من السيرفر، فلو سكت بعدها
     نفتح اتصال ثاني جنب الأول، واللي يرد أول هو اللي يبقى: النت البطيء ما ينقطع، والميت يتبدل خلال ثانية أو ثنتين.
     والضغطات (act وchat) اللي ما رجعت لنا نعيدها على الاتصال الجديد لو عمرها أقل من 10 ثواني. وكل act معه رقم (_) عشان المضيف
     ما يحسبه مرتين. الرسايل المحفوظة (retain) ما نعيدها أبد، لأن القديمة تمسح الجديدة، والألعاب تنشر حالتها لحالها مع كل connect */
  function CF(base,opt){
    let ws=null,spare=null,room=null,subs=[],closed=false,tmr=null,late=0,fails=0,heard=0,quiet=0,said=0,up=0,rtt=200,pingAt=0,calm=1,raced=0,sent=[];const got=new Set(),mine={};
    // تأخير متزايد بين محاولات إعادة الاتصال: 2.5ث ثم 5 ثم 10… لين دقيقة، مع شوية عشوائية عشان ما يرجع الكل بنفس اللحظة
    const rp=opt.reconnectPeriod||2500,MAXD=60000,AGE=10000,PING='{"t":"ping"}',now=()=>Date.now();
    const delay=()=>{const d=Math.min(MAXD,rp*Math.pow(2,Math.min(fails,10)));return d/2+Math.random()*d/2};
    // كان شغال وتسكّر (تحديث السيرفر): نرجع خلال ثانية، كل جوال بوقت. ولو تسكّر أول ما فتح ننتظر أكثر
    const soon=()=>now()-up>10000?100+Math.random()*900:rp*(.75+Math.random()/2);
    // كم نصبر على السكوت: حسب سرعة النت، ونصبر أكثر على اتصال توه فتح وما رد للحين، أو لو فتحنا اتصال ثاني قبل أقل من دقيقة
    const wary=()=>now()-raced>60000?1:calm,slow=()=>Math.min(8000,Math.max(heard===up?3000:700,rtt*4)*wary());
    const c={connected:false};const emit=emitter(c);
    const kill=w=>{if(!w)return;clearTimeout(w.to);w.onopen=w.onclose=w.onmessage=null;try{w.close()}catch(e){}};
    const ping=()=>{if(ws&&ws.readyState===1){if(!pingAt)pingAt=now();ws.send(PING)}};
    // نتوقع رد من السيرفر خلال ms. لو سكت: اتصال ثاني. والعشوائية عشان لو علّق السيرفر ما يفتح الكل بنفس اللحظة
    function expect(ms){if(late)return;const t=now();late=setTimeout(()=>{late=0;if(closed||!ws)return;sent=sent.filter(x=>now()-x.t<AGE);
      if(heard<=t)race();else if(sent.length||said>heard)expect(slow())},ms*(1+Math.random()/2))}
    function race(){if(spare)return;calm=Math.min(8,wary()*2);raced=now();quiet=quiet||raced;ping();spare=dial()}
    // رجع للصفحة أو رجع النت: نتأكد من الاتصال على طول، وما ننتظر دور المحاولة الجاية
    function back(){if(closed||!room||document.visibilityState==="hidden")return;
      if(c.connected){ping();clearTimeout(late);late=0;expect(Math.min(1500,Math.max(400,rtt*2)))}else if(tmr){clearTimeout(tmr);fails=0;open()}else if(ws)race()}
    document.addEventListener("visibilitychange",back);addEventListener("online",back);
    // ping كل 30 ثانية يخلي الاتصال حي، والسيرفر يرد عليه بدون ما تصحى الغرفة
    const beat=setInterval(()=>{if(c.connected){ping();expect(slow())}},30000);
    function open(){tmr=null;if(!closed&&room)ws=dial()}
    function dial(){
      const w=new WebSocket(base.replace(/\/$/,"")+"/room/"+encodeURIComponent(room)),t=now();
      w.to=setTimeout(()=>gone(w),opt.connectTimeout||8000);w.onclose=()=>gone(w);
      w.onopen=()=>{clearTimeout(w.to);const o=w===ws?spare:ws;ws=w;spare=null;
        // الأول يمكن بطيء مو ميت: نسمع منه 10 ثواني ضغطات الناس اللي علقت فيه (اللي معها رقم بس، عشان ما تتكرر)
        if(o&&o.readyState===1){clearTimeout(o.to);o.onclose=null;setTimeout(()=>kill(o),AGE)}else kill(o);
        fails=quiet=pingAt=0;up=heard=now();rtt=(up-t)/3;c.connected=true;
        const lost=sent.filter(x=>up-x.t<AGE);sent=[];emit("connect");for(const x of lost){sent.push(x);w.send(x.s)}if(lost.length)expect(slow())};
      w.onmessage=e=>{const old=w!==ws;if(closed)return;if(!old){heard=now();quiet=0;if(spare){kill(spare);spare=null}}
        if(!old&&e.data==='{"t":"pong"}'){if(pingAt)rtt=heard-pingAt;pingAt=0;return}
        let m;try{m=JSON.parse(e.data)}catch(x){return}if(!m.topic)return;
        const i=old?-1:sent.findIndex(x=>x.p===m.p);if(i>=0)sent.splice(0,i+1); // السيرفر يمشي بالترتيب، فاللي قبله وصل بعد
        // حالة قديمة حقتي وصلت السيرفر متأخرة من الاتصال الأول ومسحت الجديدة: أنشر الجديدة من جديد. ولو غيري نشر بعدي ما أتدخل
        const k=!old&&mine[m.topic];if(k){const j=k.old.indexOf(m.p);if(k.p===m.p)k.ok=1;else if(j<0)delete mine[m.topic];else if(k.ok){k.old.splice(j,1);c.publish(m.topic,k.p,{retain:true})}}
        const id=/\/act$/.test(m.topic)&&/"_":"(\w+)"}$/.exec(m.p);if(id){if(got.has(id[1]))return;got.add(id[1]);if(got.size>300)got.delete(got.values().next().value)}else if(old&&!/\/chat$/.test(m.topic))return;
        emit("message",m.topic,{toString:()=>m.p})};
      return w}
    function gone(w){kill(w);if(closed)return;
      // الثاني ما فتح: نخلي الأول، يمكن السيرفر نفسه علّق. ولو طال السكوت نعتبره مقطوع
      if(w===spare){spare=null;if(now()-quiet<15000){clearTimeout(late);late=0;return expect(rp*(1+Math.random()))}w=ws;kill(w)}
      if(w!==ws)return;ws=spare;spare=null;quiet=pingAt=0;const was=c.connected;if(!was)fails++;c.connected=false;if(was)emit("offline");emit("close");
      if(!ws&&!closed){clearTimeout(tmr);tmr=setTimeout(open,was?soon():delay())}}
    c.subscribe=(f)=>{const add=[].concat(f);subs=[...new Set([...subs,...add])];
      if(!room){room=add[0].replace(/\/[^/]*$/,"");open();return c}
      if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"sub",f:add}));return c};
    c.publish=(topic,p,o)=>{p=String(p);const r=!!(o&&o.retain),act=!r&&/\/(act|chat)$/.test(topic),echo=subs.some(f=>match(f,topic));
      if(act&&/act$/.test(topic)&&/[^{]}$/.test(p)&&!/"_":"\w+"}$/.test(p))p=p.slice(0,-1)+',"_":"'+Math.random().toString(36).slice(2,10)+'"}';
      if(r&&echo){const k=mine[topic]=mine[topic]||{p,old:[]};if(k.p!==p){k.old=[...k.old,k.p].slice(-9);k.p=p;k.ok=0}}
      const s=JSON.stringify({t:"pub",topic,p,r});
      if(act&&echo){sent.push({p,s,t:now()});if(sent.length>20)sent.shift()}
      if(ws&&ws.readyState===1){ws.send(s);if(echo){said=now();expect(slow())}}return c};
    c.end=()=>{closed=true;clearTimeout(tmr);clearTimeout(late);clearInterval(beat);c.connected=false;document.removeEventListener("visibilitychange",back);removeEventListener("online",back);kill(spare);kill(ws)};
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

  // mqtt.connect في المكتبة ما ينكتب فوقه، فنحط نسخة منها فيها connect حقنا
  const W=Object.create(M);
  Object.defineProperty(W,"connect",{value:(url,opt)=>{opt=opt||{};const u=String(url),R=window.ROOMS_URL;
    if(u==="route:hosted")return Route(opt);
    if(R&&u.startsWith(R))return CF(u,opt);
    return orig(url,opt)}});
  window.mqtt=W;
  window.NetRoute={HOSTED,order,roomOf};
})();
