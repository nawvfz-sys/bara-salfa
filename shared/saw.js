/* محد يشوف سؤال مر عليه (طلب نواف). كل جوال يرسل للمضيف وش مر عليه، والمضيف يختار سؤال ما مر على أي واحد في الغرفة.
   لو خلص الجديد: الأقل شوفة، ثم اللي مر من زمان. ما نمسح السجل ونبدأ من جديد أبد.
     const SAW=Saw({key:"bs",me:me.pid,st:()=>st,host:()=>isHost,up:()=>netUp(),send:a=>send(a),lists:()=>({اسم:[أرقام، الأقدم أول]})})
     SAW.sort(اسم,ids,f)   نفس ids والأفضل أول. f يحوّل العنصر لرقمه لو مو رقم
     SAW.n(اسم,رقم)        كم واحد في الغرفة مر عليه
     SAW.old(اسم,رقم)      true مرة وحدة في الغرفة، أول ما نضطر نعيد سؤال
     SAW.got(m)            في استقبال act عند المضيف: SAW.got(m)||hostAct(m)
     Saw.add(قائمة,عنصر)   القائمة والعنصر في آخرها
   الرسالة: قائمتين بت لكل اسم (كل اللي مر، والنص الأحدث منه). 15,000 سؤال = 5KB، مرة لكل لاعب ومرة احتياط */
(()=>{
const enc=a=>{let n=-1;for(const i of a)if(i>n)n=i;const b=new Uint8Array((n>>3)+1);for(const i of a)b[i>>3]|=1<<(i&7);let s="";for(const x of b)s+=String.fromCharCode(x);return btoa(s)};
const dec=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),has=(b,i)=>b[i>>3]>>(i&7)&1;
const num=a=>a.filter(i=>Number.isInteger(i)&&i>=0&&i<48000),half=a=>a.slice(a.length>>1);
window.Saw=o=>{
  const K="saw_"+o.key;let M=null,mem={},to="",at=0,again=false,told="";
  const lists=()=>{const l=o.lists(),r={};for(const k in l)r[k]=num(l[k]);return r};
  // المضيف: محفوظ مع رقم الغرفة، عشان ما يضيع لو حدّث صفحته
  const all=()=>{const s=o.st(),sid=s&&s.sid||"";if(!M||M.sid!==sid){try{M=JSON.parse(localStorage.getItem(K))}catch(e){}if(!M||M.sid!==sid)M={sid,m:{}};mem={}}return M.m};
  const others=name=>{const s=o.st(),m=all(),r=[];if(s&&o.host())for(const x of s.players||[]){if(x.pid===o.me||!m[x.pid]||!m[x.pid][name])continue;const k=x.pid+" "+name;r.push(mem[k]=mem[k]||m[x.pid][name].map(dec))}return r};
  function look(name){const l=lists()[name]||[],age=new Map(l.map((x,i)=>[x,i+1])),us=others(name);
    return i=>{const g=age.get(i)||0;let n=g?1:0,r=g>l.length/2?1:0;for(const [a,b] of us)if(has(a,i)){n++;if(has(b,i))r++}return[n,r,g]}}
  function got(a){if(!a||a.k!=="seen")return false;const s=o.st(),m=all();
    if(!s||!a.s||typeof a.s!=="object"||!(s.players||[]).some(x=>x.pid===a.pid))return true;
    const v={};for(const k of Object.keys(a.s).slice(0,40)){const x=a.s[k];if(Array.isArray(x)&&x.length===2&&x.every(y=>typeof y==="string"&&y.length<=8000&&/^[\w+/]*=*$/.test(y)))try{x.map(dec);v[k]=x}catch(e){}}
    if(!m[a.pid]&&Object.keys(m).length>=60)delete m[Object.keys(m)[0]];
    m[a.pid]=v;mem={};try{localStorage.setItem(K,JSON.stringify(M))}catch(e){}return true}
  // اللاعب: أول ما يدخل، ولو تغيّر المضيف، ولو وصلت أسئلة من حسابه
  function tell(){const s=o.st();if(!s||o.host()||s.one||!o.up()||!(s.players||[]).some(x=>x.pid===o.me))return;
    const k=s.sid+s.host;if(to===k&&!(again&&Date.now()-at>6000))return;again=to!==k;to=k;at=Date.now();
    const l=lists(),v={};for(const n in l)if(l[n].length)v[n]=[enc(l[n]),enc(half(l[n]))];o.send({k:"seen",s:v})}
  setInterval(tell,1000);addEventListener("saw",()=>{to=""});
  return{got,tell,n:(name,i)=>look(name)(i)[0],
    count(name){const f=look(name);return i=>f(i)[0]},
    sort(name,ids,f=x=>x){const g=look(name);return ids.map(x=>[x,...g(f(x)),Math.random()]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]||a[3]-b[3]||a[4]-b[4]).map(x=>x[0])},
    old(name,i){const s=o.st(),k=s&&s.sid||"-";if(told===k||!look(name)(i)[0])return false;told=k;return true}}};
Saw.add=(l,x)=>{l=l.filter(y=>y!==x);l.push(x);return l};
Saw.OLD="شفتوا كل الجديد هنا، فنرجع للي مر من زمان";
})();
