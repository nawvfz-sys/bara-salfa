/* يخلي الألعاب تتصل بسيرفر الغرف في Cloudflare بنفس كود MQTT الحالي.
   ينضاف بعد mqtt.min.js، وأي رابط في BROKERS يبدأ بـ ROOMS_URL يروح لسيرفرنا،
   والباقي يكمل على MQTT عادي. */
(function(){
  if(!window.mqtt)return;
  const M=window.mqtt,orig=M.connect.bind(M);
  function Client(base,opt){
    const ev={},q=[];let ws=null,room=null,subs=[],closed=false,tmr=null,ping=null,fails=0;
    // تأخير متزايد بين محاولات إعادة الاتصال: ٢٫٥ث ثم ٥ ثم ١٠… لين ٥ دقايق، مع شوية عشوائية عشان ما يرجع الكل بنفس اللحظة
    const rp=opt.reconnectPeriod||2500,MAXD=300000;
    const delay=()=>{const d=Math.min(MAXD,rp*Math.pow(2,Math.min(fails,10)));return d/2+Math.random()*d/2};
    const c={connected:false};
    const emit=(n,...a)=>(ev[n]||[]).forEach(f=>{try{f(...a)}catch(e){}});
    c.on=(n,f)=>{(ev[n]=ev[n]||[]).push(f);return c};
    function open(){
      if(closed||!room)return;
      ws=new WebSocket(base.replace(/\/$/,"")+"/room/"+encodeURIComponent(room));
      const to=setTimeout(()=>{try{ws.close()}catch(e){}},opt.connectTimeout||8000);
      ws.onopen=()=>{clearTimeout(to);fails=0;c.connected=true;
        // ping كل ٣٠ ثانية يخلي الاتصال حي، والسيرفر يرد عليه بدون ما تصحى الغرفة
        clearInterval(ping);ping=setInterval(()=>{if(ws&&ws.readyState===1)ws.send('{"t":"ping"}')},30000);emit("connect");while(q.length&&ws.readyState===1)ws.send(q.shift())};
      ws.onmessage=e=>{if(e.data==='{"t":"pong"}')return;let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.topic)emit("message",m.topic,{toString:()=>m.p})};
      ws.onclose=()=>{clearTimeout(to);clearInterval(ping);const was=c.connected;if(!was)fails++;c.connected=false;if(was){emit("offline");emit("close")}else emit("close");if(!closed)tmr=setTimeout(open,was?rp:delay())};
      ws.onerror=()=>{};
    }
    c.subscribe=(f)=>{const add=[].concat(f);subs=[...new Set([...subs,...add])];
      if(!room){room=add[0].replace(/\/[^/]*$/,"");open();return c}
      if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"sub",f:add}));return c};
    c.publish=(topic,p,o)=>{const s=JSON.stringify({t:"pub",topic,p:String(p),r:!!(o&&o.retain)});
      if(ws&&ws.readyState===1)ws.send(s);else{q.push(s);if(q.length>50)q.shift()}return c};
    c.end=()=>{closed=true;clearTimeout(tmr);clearInterval(ping);c.connected=false;try{ws&&ws.close()}catch(e){}};
    // الألعاب تشترك داخل حدث connect، فأول connect نطلقه قبل فتح الاتصال عشان نعرف الغرفة
    setTimeout(()=>emit("connect"),0);
    return c;
  }
  // mqtt.connect في المكتبة ما ينكتب فوقه، فنحط نسخة منها فيها connect حقنا
  const W=Object.create(M);
  Object.defineProperty(W,"connect",{value:(url,opt)=>{const R=window.ROOMS_URL;return R&&String(url).startsWith(R)?Client(url,opt||{}):orig(url,opt)}});
  window.mqtt=W;
})();
