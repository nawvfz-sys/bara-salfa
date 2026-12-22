// ثلاث سيرفرات وهمية بنفس بروتوكول سيرفر الغرف، فيها تأخير وضياع رسائل عشان نقرب من الواقع
const {WebSocketServer}=require('ws');
function match(f,t){f=f.split("/");t=t.split("/");for(let i=0;i<f.length;i++){if(f[i]==="#")return true;if(i>=t.length)return false;if(f[i]!=="+"&&f[i]!==t[i])return false}return f.length===t.length}
const cfg={9991:{conn:[100,600],lat:[30,150],drop:0},9992:{conn:[800,4000],lat:[80,400],drop:0.25},9993:{conn:[300,2500],lat:[50,300],drop:0.1}};
const stats={};
for(const port in cfg){const C=cfg[port];const rooms={};stats[port]={pub:0,drop:0};
  const wss=new WebSocketServer({port:+port});
  const r=a=>a[0]+Math.random()*(a[1]-a[0]);
  wss.on('connection',(ws,req)=>{
    const room=decodeURIComponent(req.url.replace(/^\/room\//,""));
    const R=rooms[room]=rooms[room]||{kept:new Map(),socks:new Set()};ws.f=[];ws.ready=false;const q=[];
    // تأخير قبول الاتصال: الرسائل قبله تنتظر
    setTimeout(()=>{ws.ready=true;R.socks.add(ws);q.forEach(h);q.length=0},r(C.conn));
    const send=(w,o)=>setTimeout(()=>{try{w.readyState===1&&w.send(o)}catch(e){}},r(C.lat));
    function h(raw){let m;try{m=JSON.parse(raw)}catch(e){return}
      if(m.t==="ping")return ws.send('{"t":"pong"}');
      if(m.t==="sub"){ws.f.push(...m.f);for(const [t,p] of R.kept)if(m.f.some(f=>match(f,t)))send(ws,JSON.stringify({topic:t,p}))}
      if(m.t==="pub"){stats[port].pub++;if(Math.random()<C.drop){stats[port].drop++;return}
        if(m.r){if(m.p==="")R.kept.delete(m.topic);else R.kept.set(m.topic,m.p)}
        const o=JSON.stringify({topic:m.topic,p:m.p});for(const w of R.socks)if(w.f.some(f=>match(f,m.topic)))send(w,o)}}
    ws.on('message',raw=>{raw=String(raw);if(!ws.ready)q.push(raw);else h(raw)});
    ws.on('close',()=>R.socks.delete(ws));
  });
}
setInterval(()=>require('fs').writeFileSync('/tmp/pt2/stats.json',JSON.stringify(stats)),2000);
console.log("up");
