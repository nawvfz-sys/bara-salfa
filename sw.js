/* يحفظ في الجوال كل ملف رابطه فيه بصمة محتواه (‎?v= من ‎.github/stamp.js)، فما ينزل مرة ثانية بعد كل نشر.
   GitHub Pages يغيّر etag كل الملفات مع كل نشر، حتى اللي ما تغيرت. الصفحات نفسها وأي رابط ثاني ما نلمسها أبد.
   الملف ما ينحفظ إلا لو محتواه يطابق بصمته، فمستحيل يعلق ملف قديم أو ناقص على رابط جديد.
   الإطفاء: خل ON=0 وانشر، وكل جوال يمسح المحفوظ من أول صفحة يفتحها وترجع الملفات من النت. ولو انحذف هذا الملف (revert) يطفي نفسه لحاله */
const ON=1,C="v1",RE=/^\?v=([0-9a-f]{8})$/;
let off=!ON,asked;
const bye=async()=>{off=true;for(const k of await caches.keys())await caches.delete(k);await registration.unregister()};
const stamp=url=>{const u=new URL(url),m=u.origin===location.origin&&RE.exec(u.search);return m&&m[1]};
// لو ذاكرة الجوال خربانة أو معلقة نكمل من النت
const hit=async url=>{try{return await Promise.race([caches.match(url,{cacheName:C,ignoreVary:true}),new Promise(r=>setTimeout(r,1e3))])}catch(e){}};
async function keep(url,v,r){try{
  if(r.status!==200||r.type!=="basic"||r.redirected)return;
  const copy=r.clone();if(md5(await r.arrayBuffer())!==v)return;
  const c=await caches.open(C);await c.put(url,copy);if(off)return caches.delete(C);
  for(const o of await c.keys(url,{ignoreSearch:true}))if(o.url!==url)await c.delete(o); // نسخة وحدة لكل ملف
}catch(e){}}
// ملف جديد يعني فيه نشر: نتأكد مرة إن هذا الملف باقي في الموقع
const alive=()=>asked=asked||fetch(location.href,{cache:"no-store"}).then(r=>r.status===404&&bye()).catch(()=>{});
addEventListener("install",e=>{skipWaiting();
  // Chrome: فتح الصفحة ما ينتظر هذا الملف يشتغل
  try{e.addRoutes&&e.waitUntil(e.addRoutes({condition:{requestMode:"navigate"},source:"network"}).catch(()=>{}))}catch(x){}});
addEventListener("activate",e=>e.waitUntil(ON?caches.keys().then(a=>Promise.all(a.map(k=>k!==C&&caches.delete(k)))):bye()));
// وهو مطفي ما له مستمع fetch أبد، فالمتصفح يتخطاه
if(ON)addEventListener("fetch",e=>{
  const q=e.request,v=!off&&q.method==="GET"&&q.mode!=="navigate"&&!q.headers.has("range")&&stamp(q.url);
  if(v)e.respondWith(hit(q.url).then(h=>h||fetch(q).then(r=>{e.waitUntil(Promise.all([keep(q.url,v,r.clone()),alive()]));return r})));
});
// كل صفحة ترسل روابط ملفاتها بعد ما تخلص، واللي ما انحفظ (أول زيارة) نحفظه من ذاكرة المتصفح بدون ما ينزل ثاني
async function seed(a){if(off)return bye();
  for(const u of Array.isArray(a)?a:[]){const v=stamp(u);if(v&&!await hit(u))try{await keep(u,v,await fetch(u,{cache:"force-cache"}))}catch(e){}}}
addEventListener("message",e=>e.waitUntil(seed(e.data)));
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
