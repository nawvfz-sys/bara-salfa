/* يخلي الألعاب تتصل بسيرفر الغرف في Cloudflare بنفس كود MQTT الحالي.
   ينضاف بعد mqtt.min.js، وأي رابط في BROKERS يبدأ بـ ROOMS_URL يروح لسيرفرنا،
   والباقي يكمل على MQTT عادي. */
(function(){
  if(!window.mqtt)return;
  const M=window.mqtt,orig=M.connect.bind(M);
  function Client(base,opt){
    const ev={},q=[];let ws=null,room=null,subs=[],closed=false,tmr=null,wait=opt.reconnectPeriod||2500;
    const c={connected:false};
    const emit=(n,...a)=>(ev[n]||[]).forEach(f=>{try{f(...a)}catch(e){}});
    c.on=(n,f)=>{(ev[n]=ev[n]||[]).push(f);return c};
    function open(){
      if(closed||!room)return;
      ws=new WebSocket(base.replace(/\/$/,"")+"/room/"+encodeURIComponent(room));
      const to=setTimeout(()=>{try{ws.close()}catch(e){}},opt.connectTimeout||8000);
      ws.onopen=()=>{clearTimeout(to);c.connected=true;wait=opt.reconnectPeriod||2500;emit("connect");while(q.length&&ws.readyState===1)ws.send(q.shift())};
      ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.topic)emit("message",m.topic,{toString:()=>m.p})};
      ws.onclose=()=>{clearTimeout(to);const was=c.connected;c.connected=false;if(was){emit("offline");emit("close")}else emit("close");if(!closed){tmr=setTimeout(open,wait);wait=Math.min(wait*2,60000)}};
      ws.onerror=()=>{};
    }
    c.subscribe=(f)=>{const add=[].concat(f);subs=[...new Set([...subs,...add])];
      if(!room){room=add[0].replace(/\/[^/]*$/,"");open();return c}
      if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"sub",f:add}));return c};
    c.publish=(topic,p,o)=>{const s=JSON.stringify({t:"pub",topic,p:String(p),r:!!(o&&o.retain)});
      if(ws&&ws.readyState===1)ws.send(s);else q.push(s);return c};
    c.end=()=>{closed=true;clearTimeout(tmr);c.connected=false;try{ws&&ws.close()}catch(e){}};
    // الألعاب تشترك داخل حدث connect، فأول connect نطلقه قبل فتح الاتصال عشان نعرف الغرفة
    setTimeout(()=>emit("connect"),0);
    return c;
  }
  // mqtt.connect في المكتبة ما ينكتب فوقه، فنحط نسخة منها فيها connect حقنا
  const W=Object.create(M);
  Object.defineProperty(W,"connect",{value:(url,opt)=>{const R=window.ROOMS_URL;return R&&String(url).startsWith(R)?Client(url,opt||{}):orig(url,opt)}});
  window.mqtt=W;
})();
