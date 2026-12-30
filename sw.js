/* يحفظ في الجوال كل ملف رابطه فيه بصمة محتواه (‎?v= من ‎.github/stamp.js)، فما ينزل مرة ثانية بعد كل نشر.
   GitHub Pages يغيّر etag كل الملفات مع كل نشر، حتى اللي ما تغيرت. الصفحات نفسها وأي رابط ثاني ما نلمسها أبد.
   الملف ما ينحفظ إلا لو محتواه يطابق بصمته، فمستحيل يعلق ملف قديم أو ناقص على رابط جديد. وأي خطأ يعني نكمل من النت.
   مين يشتغل عنده: SWP في shared/fx.js.
   الإطفاء: خل ON=0 وانشر، وكل جوال يمسح المحفوظ من أول صفحة أو صفحتين يفتحها وترجع الملفات من النت. ولو انحذف هذا الملف (revert) يطفي نفسه لحاله */
const ON=1,C="es-v1",MAX=400,BIG=4e6,RE=/^\?v=([0-9a-f]{8})$/,TYPE=/^(text\/css|(application|text)\/javascript|image\/|font\/)/;
let off=!ON,asked=0;
const mine=async all=>{for(const k of await caches.keys())if(k.startsWith("es-")&&(all||k!==C))await caches.delete(k)};
const bye=async()=>{off=true;try{await mine(1)}catch(e){}await registration.unregister()};
const stamp=url=>{const u=new URL(url),m=u.origin===location.origin&&RE.exec(u.search);return m&&m[1]};
// المحفوظ نقراه كامل قبل نعطيه الصفحة: لو ناقص أو خربان نمسحه وننزله من النت
async function read(url){
  const h=await caches.match(url,{cacheName:C});if(!h)return;
  try{const b=await h.arrayBuffer();if(b.byteLength===+h.headers.get("x-n"))return new Response(b,{headers:h.headers})}catch(e){}
  await(await caches.open(C)).delete(url)}
// لو ذاكرة الجوال معلقة نعطيها ثانية وحدة، وبعدها ما نرجع لها أبد
const hit=url=>{let t;return Promise.race([read(url).catch(()=>{}),new Promise(r=>t=setTimeout(()=>{off=true;r()},1e3))]).then(h=>(clearTimeout(t),h))};
async function keep(url,v,r){try{
  const type=r.headers.get("content-type")||"";
  if(off||r.status!==200||r.type!=="basic"||r.redirected||!TYPE.test(type))return;
  const b=await r.arrayBuffer();if(b.byteLength>BIG||md5(b)!==v)return;
  const c=await caches.open(C);await c.put(url,new Response(b,{headers:{"content-type":type,"x-n":b.byteLength}}));if(off)return mine(1);
  const p=new URL(url).pathname,all=await c.keys();
  for(const o of all)if(o.url!==url&&new URL(o.url).pathname===p)await c.delete(o); // نسخة وحدة لكل ملف
  for(const o of all.slice(0,-MAX))await c.delete(o);
}catch(e){}}
// ملف جديد يعني فيه نشر: نتأكد إن هذا الملف باقي في الموقع
const alive=async()=>{if(Date.now()-asked<5e3)return;asked=Date.now();try{if((await fetch(location.href,{cache:"no-store"})).status===404)await bye()}catch(e){}};
addEventListener("install",e=>{skipWaiting();
  // Chrome: فتح الصفحة ما ينتظر هذا الملف يشتغل
  try{e.addRoutes&&e.waitUntil(e.addRoutes({condition:{requestMode:"navigate"},source:"network"}).catch(()=>{}))}catch(x){}});
addEventListener("activate",e=>e.waitUntil(ON?mine().catch(()=>{}):bye()));
// وهو مطفي ما له مستمع fetch أبد، فالمتصفح يتخطاه
if(ON)addEventListener("fetch",e=>{
  const q=e.request,v=!off&&q.method==="GET"&&q.mode!=="navigate"&&!/^(reload|no-store|no-cache)$/.test(q.cache)&&!q.headers.has("range")&&stamp(q.url);
  if(v)e.respondWith(hit(q.url).then(async h=>{if(h)return h;
    const r=await fetch(q);try{e.waitUntil(Promise.all([keep(q.url,v,r.clone()),alive()]))}catch(x){}return r}));
});
const S=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],K=Int32Array.from({length:64},(_,i)=>Math.abs(Math.sin(i+1))*2**32|0);
// أول 8 أحرف من md5، مثل stamp.js
function md5(buf){
  const n=buf.byteLength,b=new Uint8Array((n+72>>6)*64),w=new DataView(b.buffer),M=new Int32Array(16);b.set(new Uint8Array(buf));b[n]=128;
  w.setUint32(b.length-8,n*8,true);w.setUint32(b.length-4,n/2**29,true);
  let A=0x67452301,B=0xefcdab89|0,X=0x98badcfe|0,D=0x10325476;
  for(let o=0;o<b.length;o+=64){for(let i=0;i<16;i++)M[i]=w.getInt32(o+i*4,true);
    let a=A,x=B,c=X,d=D;
    for(let i=0;i<64;i++){const r=i>>4,f=r<1?x&c|~x&d:r<2?d&x|~d&c:r<3?x^c^d:c^(x|~d),g=(r<1?i:r<2?5*i+1:r<3?3*i+5:7*i)&15;
      const t=a+f+K[i]+M[g]|0,s=S[r*4+(i&3)];a=d;d=c;c=x;x=x+(t<<s|t>>>32-s)|0}
    A=A+a|0;B=B+x|0;X=X+c|0;D=D+d|0}
  w.setInt32(0,A,true);return Array.from(b.subarray(0,4),z=>z.toString(16).padStart(2,"0")).join("");
}
