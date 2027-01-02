/* رابط تجربة على Cloudflare: يعرض فرع واحد من المستودع، وله سيرفر غرف خاص فيه، ويحقن فيه اللاعبين الوهميين (bots.js).
   estraha-screen-test هو الرابط العام: REF="main"، فأي شي ينزل في الموقع يطلع فيه لحاله خلال دقيقة أو دقيقتين.
   لرابط جديد لفرع: غيّر REF لفرعك، وارفعه باسم estraha-كذا-test مع binding اسمه ROOMS على الكلاس Room.
   لا ترفعه على عنوان الموقع الأساسي أبدا. */
import { DurableObject } from "cloudflare:workers";
const REF="main",RAW="https://raw.githubusercontent.com/nawvfz-sys/bara-salfa/";
const MIME={html:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",webp:"image/webp",woff2:"font/woff2"};
const MAX_MSG=256*1024,MAX_CONN=64,EMPTY_MS=5*60e3,ROOM_RE=/^[a-z0-9]{2,20}\/v\d+\/[A-Za-z0-9_-]{1,40}$/;
// الغرف لسيرفر رابط التجربة، وسكربت الوهميين أول شي في الصفحة، و__ev (داخل الوهمي بس) عشان يعرف حالة اللعبة والأجوبة
const inject=(html,host)=>html.replaceAll("wss://rooms.playestraha.com","wss://"+host).replace(/<head[^>]*>/i,m=>m+'<script src="/__bots.js"></script>').replace(/<script>\s*\n\{\s*\n/,m=>m+"if(window.__bot)window.__ev=c=>eval(c);\n");
function match(filter,topic){const f=filter.split("/"),t=topic.split("/");for(let i=0;i<f.length;i++){if(f[i]==="#")return true;if(i>=t.length)return false;if(f[i]!=="+"&&f[i]!==t[i])return false}return f.length===t.length}
export class Room extends DurableObject{
 constructor(ctx,env){super(ctx,env);this.ensureTable();ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('{"t":"ping"}','{"t":"pong"}'))}
 ensureTable(){this.ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS kept (topic TEXT PRIMARY KEY, p TEXT)");this.wiped=false}
 async fetch(req){const room=new URL(req.url).searchParams.get("room");if(this.ctx.getWebSockets().length>=MAX_CONN)return new Response("room_full",{status:429});
  const [client,server]=Object.values(new WebSocketPair());this.ctx.acceptWebSocket(server);server.serializeAttachment({room,f:[]});await this.scheduleCleanup();return new Response(null,{status:101,webSocket:client})}
 async webSocketMessage(ws,raw){if(typeof raw!=="string"||raw.length>MAX_MSG)return;let m;try{m=JSON.parse(raw)}catch{return}if(this.wiped)this.ensureTable();
  const a=ws.deserializeAttachment()||{f:[]};const inRoom=s=>typeof s==="string"&&s.startsWith(a.room+"/")&&s.length<200;
  if(m.t==="sub"&&Array.isArray(m.f)){const add=m.f.filter(inRoom).slice(0,8);a.f=[...new Set([...a.f,...add])].slice(0,8);ws.serializeAttachment(a);
   for(const row of this.ctx.storage.sql.exec("SELECT topic, p FROM kept"))if(add.some(f=>match(f,row.topic)))ws.send(JSON.stringify({topic:row.topic,p:row.p}))}
  else if(m.t==="pub"&&inRoom(m.topic)&&!/[+#]/.test(m.topic)){const p=typeof m.p==="string"?m.p:"";
   if(m.r){if(p==="")this.ctx.storage.sql.exec("DELETE FROM kept WHERE topic = ?",m.topic);else this.ctx.storage.sql.exec("INSERT OR REPLACE INTO kept (topic, p) VALUES (?, ?)",m.topic,p)}
   const out=JSON.stringify({topic:m.topic,p});for(const w of this.ctx.getWebSockets()){const wa=w.deserializeAttachment();if(wa&&wa.f.some(f=>match(f,m.topic))){try{w.send(out)}catch{}}}}}
 async webSocketClose(ws,code){try{ws.close(code===1005?1000:code)}catch{}await this.onLeave(ws)}
 async webSocketError(ws){await this.onLeave(ws)}
 async onLeave(ws){if(!this.ctx.getWebSockets().filter(w=>w!==ws&&w.readyState===1).length)await this.scheduleCleanup()}
 async scheduleCleanup(){const at=await this.ctx.storage.getAlarm(),want=Date.now()+EMPTY_MS;if(!at||at<want-60e3)await this.ctx.storage.setAlarm(want)}
 async alarm(){if(this.ctx.getWebSockets().some(w=>w.readyState===1))return;await this.ctx.storage.deleteAll();this.wiped=true}
}
export default{async fetch(req,env){const u=new URL(req.url);let p=u.pathname;
if(p.startsWith("/room/")){if(req.headers.get("Upgrade")!=="websocket")return new Response("expected_websocket",{status:426});if(req.headers.get("Origin")!==u.origin)return new Response("forbidden",{status:403});
 const room=decodeURIComponent(p.slice(6));if(!ROOM_RE.test(room))return new Response("bad_room",{status:400});u.searchParams.set("room",room);return env.ROOMS.getByName(room).fetch(new Request(u,req))}
if(req.method!=="GET"&&req.method!=="HEAD")return new Response("no",{status:405});
if(p==="/robots.txt")return new Response("User-agent: *\nDisallow: /\n");
if(!/^\/[A-Za-z0-9_\/.-]*$/.test(p)||p.includes("..")||/\/\./.test(p))return new Response("not found",{status:404});
if(p.endsWith("/"))p+="index.html";else if(!/\.[a-z0-9]+$/.test(p))return Response.redirect(u.origin+p+"/"+u.search,301);
const ext=p.split(".").pop();if(!MIME[ext])return new Response("not found",{status:404});
const get=x=>fetch(RAW+x,{cf:{cacheTtl:60,cacheEverything:true}}),B="/.github/test-bots/bots.js";
let r=await get(p==="/__bots.js"?"main"+B:REF+p);if(p==="/__bots.js"&&!r.ok)r=await get("claude/project-thread-1iaqf6"+B); // لين ينزل في main
if(!r.ok)return new Response("not found",{status:r.status===404?404:502});
return new Response(ext==="html"?inject(await r.text(),u.host):r.body,{headers:{"content-type":MIME[ext],"cache-control":"public, max-age=60","x-robots-tag":"noindex, nofollow"}})}};
