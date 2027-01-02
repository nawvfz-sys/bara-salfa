/* مع الشات: الستريمر يفتح الصفحة في بثه، والمشاهدين يلعبون من شات Twitch أو Kick.
   كل اللعب يصير في هالصفحة، ما فيه غرف ولا أكواد. الأسئلة والقوائم والأسعار ناخذها من صفحات الألعاب نفسها
   (top10 وsaar وjaras)، فأي سؤال ينضاف هناك يطلع هنا لحاله. قوائم المزاد في lists.js.
   S حالة اللعبة، وتنحفظ بالتبويب عشان تحديث الصفحة ما يضيّع اللعب. */
{
const app=document.getElementById("app"),$=id=>document.getElementById(id);
const Q=new URLSearchParams(location.search);
const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/(\d)٫(?=\d)/g,"$1.").replace(/(\d)٬(?=\d)/g,"$1,").replace(/٪/g,"%");
const esc=s=>EN(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const box=s=>({get(k,d){try{const v=s.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{s.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{s.removeItem(k)}catch(e){}}});
const ls=box(localStorage),ss=box(sessionStorage);
const fmt=n=>(+n).toLocaleString("en-US",{maximumFractionDigits:2});
const plus=n=>`<bdi dir="ltr">+${n}</bdi>`;
const fx=n=>window.FX&&FX.sound(n);
const NEXT_MS=9000,BID_MS=25000,MAX_BID=50,NEAR_MS=15000,MAX_REJ=40;

const GAMES={
  mazad:{i:"🔨",n:"المزاد",d:"واحد ضد واحد: مين يقدر يجيب كلمات أكثر؟",c:"#ff5a4d",t:"#fff"},
  top10:{i:"🔟",n:"توب 10",d:"الشات يخمّن القائمة، والأصعب نقاطه أكثر",c:"#24c2a8",t:"#14201e",dur:90,durs:[60,90,120,180]},
  saar:{i:"🏷️",n:"خمّن السعر",d:"الكل يكتب رقم، والأقرب يكسب، بس لازم يكون قريب من السعر",c:"#ffc93c",t:"#1d1a16",dur:45,durs:[30,45,60]},
  jaras:{i:"🔔",n:"الجرس",d:"أول جواب صح في الشات ياخذها",c:"#4b7bff",t:"#fff",dur:45,durs:[30,45,60]},
};
let set=Object.assign({tw:"",kk:"",rounds:10,auto:1,dur:{},off:{},prove:60,ko:1},ls.get("sc_set",{}));
window.FX&&FX.keep("sc_used",()=>used=ls.get("sc_used",{}));
let used=ls.get("sc_used",{}),S=null,view="setup",err="",net={twitch:"",kick:""},demo=false,seen=[],loading=false;
const D={}; // بيانات الألعاب بعد التحميل
// الحفظ يكتب كل المشاهدين من جديد. فكل ما زادوا تباعدت مرات الحفظ مع التخمينات: 100 مشاهد كل 0.2 ثانية، و1500 وفوق كل 3 ثواني
let dirty=false,savedAt=0,gap=0;
const keep=()=>{dirty=false;savedAt=performance.now();gap=S?Math.min(3000,Object.keys(S.names).length*2):0;S?ss.set("sc_live",{S,demo,t:Date.now()}):ss.del("sc_live")};
const save=()=>{ls.set("sc_set",set);ls.set("sc_used",used);keep()};

// ===== الأسئلة من صفحات الألعاب =====
async function load(g){
  if(g==="mazad"||D[g])return;
  const r=await fetch(`../${g}/index.html`);if(!r.ok)throw new Error(r.status);const h=await r.text();
  const cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+1);if(i<0||j<0)throw new Error("ما لقينا "+a);return h.slice(i,j)};
  // كود من نفس موقعنا: القوائم ومعها دوال تصحيح الجواب، مثل ما هي في اللعبة
  if(g==="saar")D.saar=new Function(cut("const CATS=","const NS=")+";return{cats:CATS,qs:QS}")(),D.saar.pics=await fetch("../saar/pics.js").then(r=>r.ok?r.text():"").then(t=>{const w={};new Function("window",t)(w);return w.SAAR_PICS||{}}).catch(()=>({}));
  if(g==="top10")D.top10=new Function(cut("const LISTS=[","const TEAMS=")+cut("function norm(s){","const me=").replace(/^\/\/ =.*$/gm,"")+";return{lists:LISTS,find:findItem}")();
  if(g==="jaras")D.jaras=new Function(cut("const BANK=`","const TEAMS=")+cut("function jn(s)","// المضيف يمشّي")+";return{cats:CATS,qb:QB,ok:ansOk}")();
}
const catsOf=g=>g==="mazad"?MAZAD.map(c=>({id:c.n,n:c.n,e:c.e})):g==="saar"?D.saar.cats.map((n,i)=>({id:String(i),n})):g==="jaras"?D.jaras.cats.map(c=>({id:c.id,n:c.n,e:c.e})):[];
function pool(g){const off=set.off[g]||[],ok=c=>!off.includes(String(c));
  if(g==="mazad")return MAZAD.filter(c=>ok(c.n)).map(c=>c.n);
  if(g==="saar")return D.saar.qs.filter(q=>!q[4]&&ok(q[3])).map(q=>q[0]);
  if(g==="top10")return D.top10.lists.map(l=>l.q);
  return D.jaras.cats.filter(c=>ok(c.id)).flatMap(c=>[...c.q[1],...c.q[2]]);
}
// ما يتكرر سؤال لين تخلص كلها، ومحفوظ في جهاز الستريمر
function pick(g){
  const all=pool(g),u=new Set(used[g]||[]);let p=all.filter(x=>!u.has(x));
  if(!p.length){const old=(used[g]||[]).filter(x=>all.includes(x));toast("خلص الجديد، فنرجع للي مر من زمان");p=[old[0]]}
  // الجرس: 30% سهل و70% متوسط، مثل اللعبة نفسها
  if(g==="jaras"){const lv=Math.random()<.3?1:2,z=p.filter(x=>D.jaras.qb[x].lv===lv);if(z.length)p=z}
  const q=p[rnd(p.length)];used[g]=[...(used[g]||[]).filter(x=>x!==q),q];return q;
}
const qSaar=()=>D.saar.qs.find(q=>q[0]===S.q),qTop=()=>D.top10.lists.findIndex(l=>l.q===S.q),qMz=()=>MAZAD.find(c=>c.n===S.q);

// ===== المشاهدين =====
const nameOf=u=>S.names[u]||"مشاهد";
function meet(m){if(!S.names[m.u])S.names[m.u]=(window.Match?Match.clean(String(m.n).slice(0,25),"name"):m.n)||"مشاهد";if(m.l)S.log[m.u]=m.l}
const give=(u,n)=>{S.sc[u]=(S.sc[u]||0)+n};
const okTxt=t=>window.Match?Match.clean(t,"text"):t;

// ===== تشغيل =====
async function start(g){
  if(loading)return;loading=true;err="";render();
  try{await load(g)}catch(e){console.error(e);loading=false;err="ما قدرنا نحمّل أسئلة اللعبة. تأكد من النت وجرّب مرة ثانية.";return render()}
  loading=false;view="opts";S=null;L_g=g;render();
}
let L_g="";
function begin(){
  const g=L_g;if(!pool(g).length){err="اختر فئة وحدة على الأقل";return render()}
  S={g,ph:"",round:0,names:{},log:{},sc:{},q:null,end:0,nx:0,id:Date.now()};view="game";err="";
  window.FX&&FX.track&&FX.track("مع الشات: "+GAMES[g].n+" · بدأ اللعب");
  if(g==="mazad"){Object.assign(S,{ph:"join",pl:[],duel:null});return paint()}
  nextQ();
}
function nextQ(){
  if(set.rounds&&S.round>=set.rounds)return finish();
  S.round++;ask();fx("go");
}
function ask(){
  S.q=pick(S.g);S.ph="q";S.nx=0;S.gs={};S.found={};S.win=null;S.rank=[];S.cnt=0;S.near=[];S.pickd=null;S.all=0;
  S.end=Date.now()+(set.dur[S.g]||GAMES[S.g].dur)*1000;paint();
}
function finish(){S.ph="end";S.end=S.nx=0;paint();fx("win");if(window.FX&&(Object.values(S.sc).some(v=>v>0)||S.g==="mazad"&&set.ko&&alive().length===1))setTimeout(()=>FX.confetti(),250)}
function reveal(){
  if(S.ph!=="q")return;S.ph="show";S.end=0;
  if(S.g==="saar")scoreSaar();
  S.nx=set.auto?Date.now()+(S.g==="jaras"&&nearL().length?NEAR_MS:NEXT_MS):0;fx(S.g==="jaras"&&!S.win?"bad":"drum");paint();
}

// ===== خمّن السعر =====
function parsePrice(x){
  const m=EN(x).toLowerCase().replace(/,/g,"").match(/^\D{0,4}?(\d{1,8}(?:\.\d{1,2})?)\s*(الف|ألف|k|مليون)?\s*(ريال|ر\.?س|sar|sr|﷼)?\s*[!.؟?]*$/);
  if(!m||/-/.test(x))return null;return +m[1]*(m[2]==="مليون"?1e6:m[2]?1e3:1);
}
// نفس نقاط اللعبة: 3 و2 و1 للأقرب، +2 لو الفرق 5% أو أقل، +3 لو بالضبط. والبعيد مرة ما ياخذ شي
function scoreSaar(){
  const p=qSaar()[2],rows=Object.entries(S.gs).map(([u,v])=>({u,v,d:Math.abs(v-p)})).sort((a,b)=>a.d-b.d),ds=[...new Set(rows.map(r=>r.d))];
  rows.forEach(r=>{const pl=ds.indexOf(r.d);let n=r.v>=p/2&&r.v<=p*2?[3,2,1][pl]||0:0;if(r.d===0)n+=3;else if(r.d/p<=.05)n+=2;r.pts=n;if(n)give(r.u,n)});
  S.cnt=rows.length;S.rank=rows.slice(0,6);S.gs={};
}

// ===== الجرس: الأجوبة اللي ما انحسبت =====
// نحفظها مع قربها من الجواب، وتطلع بعد الكشف بس (قبله تفضح الجواب)، والستريمر يحسب اللي يشوفه صح
function closeness(x,a){
  const g=nrm(x),o=nrm(a);if(!g||!o)return 0;let s=1-lev(g,o)/Math.max(g.length,o.length);
  const W=t=>t.split(/\s+/).map(nrm).filter(w=>w.length>2),A=W(a);
  if(W(x).some(w=>A.some(y=>w===y||w.length>4&&y.length>4&&lev(w,y)<2)))s=Math.max(s,.75);return s}
function nearAdd(m,a){
  const x=m.x.slice(0,60),k=nrm(x);if(!k||m.x.length>60||!S.near||S.near.some(r=>r.k===k))return;
  S.near.push({u:m.u,x,k,s:+Math.max(...[a,a.replace(/\(.*?\)/g," ")].map(v=>closeness(x,v))).toFixed(2)});dirty=true;
  if(S.near.length>60){let w=0;S.near.forEach((r,i)=>{if(r.s<S.near[w].s)w=i});S.near.splice(w,1)}
}
const nearL=()=>(S.near||[]).map((r,i)=>({...r,i})).filter(r=>r.s>=.5||r.i===S.pickd).sort((a,b)=>b.s-a.s||a.i-b.i).slice(0,12);
// يحسبها للمشاهد بدل اللي انحسبت له. وضغطة ثانية على نفس الجواب ترجّعها
function giveNear(i){
  const r=S.near[i];if(!r||S.ph!=="show")return;const lv=D.jaras.qb[S.q].lv;if(S.pickd==null)S.win0=S.win;
  if(S.win)S.sc[S.win]-=S.pts;S.pickd=S.pickd===i?null:i;S.win=S.pickd==null?S.win0:r.u;
  if(S.win){S.pts=lv;give(S.win,lv)}if(S.nx)S.nx=Date.now()+NEXT_MS;fx(S.pickd==null?"tap":"good");paint();
}
function nearHtml(){
  const l=S.all?S.near.map((r,i)=>({...r,i})):nearL(),n=(S.near||[]).length;if(!n)return"";
  return`<div class="card" style="margin:10px 0"><b>${l.length?S.win?"كتبوا قبله وما انحسبت. إذا فيه جواب صح، اضغط عليه وتروح النقطة له:":"أجوبة ما انحسبت. إذا فيه جواب صح، اضغط عليه وينحسب:":"ما فيه جواب قريب"}</b>${l.length?`<div class="rej">${l.map(r=>`<button data-near="${r.i}" class="${r.i===S.pickd?"on":""}" aria-pressed="${r.i===S.pickd}">${N(r.u)}: ${esc(okTxt(r.x))} ✓</button>`).join("")}</div>`:""}${S.all||n>l.length?`<button class="link" id="bAllAns">${S.all?"القريبة بس":`كل اللي كتبه الشات (${n})`}</button>`:""}</div>`}

// ===== المزاد =====
const nrm=s=>EN(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ڤ/g,"ف").replace(/[گڨ]/g,"ق").replace(/[^\p{L}\p{N}&\s]/gu," ").split(/\s+/).filter(Boolean).map(w=>w.length>3&&w.startsWith("ال")?w.slice(2):w).join("");
function lev(a,b){const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const idx=new Map();
function index(c){if(!idx.has(c.n)){const m=new Map();c.items.forEach((al,i)=>al.forEach(a=>{const k=nrm(a);if(!m.has(k))m.set(k,i)}));idx.set(c.n,m)}return idx.get(c.n)}
// رقم الجواب في القائمة، أو -1. الغلطة بحرف تنقبل للكلمات الطويلة بس، وإذا احتارت بين جوابين ما تقبل
function hit(c,t,fuzzy){
  const k=nrm(t),m=index(c);if(!k)return-1;if(m.has(k))return m.get(k);if(!fuzzy||k.length<5)return-1;
  let best=9,at=-1,tie=false;m.forEach((i,n)=>{if(n.length<5||Math.abs(n.length-k.length)>2)return;const d=lev(k,n);if(d>(Math.min(n.length,k.length)>=8?2:1))return;if(d<best){best=d;at=i;tie=false}else if(d===best&&i!==at)tie=true});
  return tie?-1:at;
}
// الرسالة ممكن فيها أكثر من جواب: «ميسي، نيمار» أو «ميسي نيمار سالم الدوسري»
function answers(c,x){
  const got=[],miss=[];
  x.split(/[,،؛;\/\n|+]|\s[-–]\s|\s+و\s+/).map(s=>s.trim()).filter(Boolean).forEach(part=>{
    let i=hit(c,part,true);if(i>=0)return got.push(i);
    const w=part.split(/\s+/);let a=0,left=[[]],any=false;
    while(a<w.length){let ok=-1,n=Math.min(4,w.length-a);
      for(;n>0;n--){const t=w.slice(a,a+n).join(" ");ok=hit(c,t,false);if(ok<0&&n===1&&/^و../.test(t))ok=hit(c,t.slice(1),false);if(ok>=0)break}
      if(ok>=0){got.push(ok);any=true;a+=n;left.push([])}else left[left.length-1].push(w[a++])}
    if(!any)return miss.push(part);
    // الكلام اللي بين الأجوبة وما عرفناه يروح للستريمر يحكم عليه، ما يضيع
    left.forEach(run=>{const no=run.filter(t=>{const j=hit(c,t,true);if(j>=0)got.push(j);return j<0});if(no.length)miss.push(no.join(" "))});
  });
  return{got:[...new Set(got)],miss};
}
const alive=()=>S.pl.filter(p=>!p.out);
const isP=u=>S.pl.find(p=>p.u===u);
function joinP(m){
  const p=isP(m.u);if(p)return!p.out;
  if(set.ko&&S.started||S.pl.length>=300)return false;
  S.pl.push({u:m.u,no:S.pl.length+1,w:0});fx("tap");return true;
}
// «أتحدى 7» أو «أتحدى تركي» أو «أتحدى @turki»
function target(t,me){
  t=t.trim().replace(/^@/,"").replace(/[!.؟?]+$/,"").trim();const L=alive().filter(p=>p.u!==me);if(/^\d+$/.test(EN(t))){const p=L.find(p=>p.no===+EN(t));if(p)return p}
  const k=nrm(t),ns=p=>[nrm(nameOf(p.u)),nrm(S.log[p.u]||"")];if(!k)return null;
  return L.find(p=>ns(p).includes(k))||(k.length>=3&&(L.find(p=>ns(p).some(n=>n.startsWith(k)))||L.find(p=>ns(p).some(n=>n.length>=4&&lev(n,k)<=1))))||null;
}
function duel(a,b){S.started=1;S.duel={a,b,bid:0,by:null};S.q=pick("mazad");S.ph="bid";S.round++;S.nx=0;S.got=[];S.rej=[];S.end=Date.now()+BID_MS;fx("alert");paint()}
const other=u=>S.duel.a===u?S.duel.b:S.duel.a;
const maxBid=()=>Math.min(MAX_BID,qMz().items.length);
function prove(){S.ph="prove";S.got=[];S.rej=[];S.adds=[];S.end=Date.now()+set.prove*1000;fx("go");paint()}
const got=()=>S.got.length;
// t من «مو في القائمة»، وبدونه جواب يحسبه الستريمر من عنده. وقت المراجعة ما تنقفل النتيجة إلا لما يعتمدها
function addGot(t){
  if(got()>=S.duel.bid)return;S.got.push(t||"✓");(S.adds=S.adds||[]).push(t||"");
  if(got()>=S.duel.bid&&S.ph==="prove"){if(t)return settle();return review()}
  fx("tap");paint()}
function undoGot(){if(!S.adds||!S.adds.length)return;const t=S.adds.pop(),i=S.got.lastIndexOf(t||"✓");if(i>=0)S.got.splice(i,1);if(t)S.rej.push(t);paint()}
function review(){S.ph="review";S.end=0;fx("alert");paint()}
// خلص الوقت وما كمّل: الستريمر يراجع دايم قبل ما يطلع أحد
function timeUp(){got()>=S.duel.bid?settle():review()}
function settle(){
  const d=S.duel,ok=got()>=d.bid,w=ok?d.by:other(d.by),l=other(w);d.ok=ok;d.w=w;S.end=0;S.ph="res";
  const p=isP(w);if(p)p.w++;give(w,3);if(set.ko){const q=isP(l);if(q)q.out=1}
  fx(ok?"win":"bad");if(ok&&window.FX)FX.confetti(90);paint();
}
function callPh(){
  S.duel=null;S.q=null;S.end=S.nx=0;
  if(set.ko&&S.started&&alive().length<2)return finish();
  S.ph="call";paint();
}
function randomDuel(){
  const L=alive().map(p=>p.u),last=S.duel&&S.duel.w;if(L.length<2)return;
  for(let i=L.length-1;i>0;i--){const j=rnd(i+1);[L[i],L[j]]=[L[j],L[i]]}
  // اللي لعبوا أقل أول، عشان الكل ياخذ دوره
  const n=u=>S.plays&&S.plays[u]||0;L.sort((a,b)=>n(a)-n(b));if(L[0]===last&&L.length>2)L.push(L.shift());duel(L[0],L[1]);
}
function mazad(m){
  const x=EN(m.x).trim(),u=m.u;
  if((S.ph==="join"||S.ph==="call"||!set.ko)&&/^!?(دخول|دخلني|ادخل|join)\b|^!?(دخول|دخلني|ادخل)([\s!.]|$)/i.test(x)){if(!isP(u)&&joinP(m))paintSoon();return}
  if(S.ph==="call"){
    const c=x.match(/^!?(?:[اأ]?تحد[ىيا]|challenge)\s+(.+)$/i);if(!c||!joinP(m))return;const t=target(c[1],u);if(t)duel(u,t.u);return;
  }
  const d=S.duel;if(!d||u!==d.a&&u!==d.b)return;
  if(S.ph==="bid"){
    const n=x.match(/^(\d{1,3})(?:\s*(?:كلمه|كلمة|كلمات))?[!.]*$/);
    if(n){const v=+n[1];if(v<1||v<=d.bid||d.by===u)return;if(v>maxBid()){if(d.tip!==1){d.tip=1;paint()}return}
      d.bid=v;d.by=u;S.end=Date.now()+BID_MS;fx("alert");if(v===maxBid())return prove();return paint()}
    if(d.by&&d.by!==u&&/^!?[اأ]?ثبت(ها|ه|يها)?[!.]*$/.test(x.replace(/[\u064B-\u0652]/g,"")))return prove();
    return;
  }
  if((S.ph==="prove")&&u===d.by){
    const c=qMz(),r=answers(c,x);let ch=false;
    for(const i of r.got){const w=c.items[i][0];if(S.got.includes(w))continue;S.rej=S.rej.filter(t=>hit(c,t,true)!==i);S.got.push(w);ch=true;if(got()>=d.bid)return settle()}
    for(const t of r.miss){const s=okTxt(t).slice(0,32);if(!s||/^\d+$/.test(s)||s.includes("•••")||S.rej.some(y=>nrm(y)===nrm(s))||S.got.some(y=>nrm(y)===nrm(s)))continue;S.rej.push(s);if(S.rej.length>MAX_REJ)S.rej.shift();ch=true}
    if(ch){fx("tap");paint()}
  }
}

// ===== الشات =====
function onMsg(m){
  seen.push(m);if(seen.length>3)seen.shift();
  if(view!=="game"||!S){if(view!=="game")chatSeen();return}
  if(S.ph==="end")return;
  meet(m);
  if(S.g==="mazad")return mazad(m);
  if(S.ph!=="q"||Date.now()>S.end+400)return;
  if(S.g==="saar"){const v=parsePrice(m.x);if(v==null||v<=0)return;const first=S.gs[m.u]==null;S.gs[m.u]=v;if(first){S.cnt++;const e=$("cnt");if(e)e.textContent=S.cnt;dirty=true}return}
  if(S.g==="jaras"){const q=D.jaras.qb[S.q];if(!D.jaras.ok(m.x,q.a))return nearAdd(m,q.a);S.win=m.u;S.pts=q.lv;give(m.u,q.lv);reveal();fx("good");return}
  if(S.g==="top10"){
    const li=qTop();let ch=false;
    for(const t of m.x.split(/[,،\/\n]/).slice(0,10)){const r=D.top10.find(t,li,S.found);if(!r||!r.avail)continue;S.found[r.i]={u:m.u,c:r.c};give(m.u,r.i+1);ch=true;S.fl=r.i}
    if(ch){fx("good");if(Object.keys(S.found).length>=D.top10.lists[li].items.length)return reveal();paint()}
  }
}
function chatSeen(){const e=$("seen");if(e)e.innerHTML=seenHtml()}
const seenHtml=()=>seen.length?seen.map(m=>`<div>${m.p==="kick"?"🟩":m.p==="twitch"?"🟪":"🧪"} <b>${esc(Match.clean(String(m.n).slice(0,25),"name")||"مشاهد")}:</b> ${esc(okTxt(m.x).slice(0,80))}</div>`).join(""):`<span class="mute">اكتبوا أي شي في الشات، ويطلع هنا.</span>`;

setInterval(()=>{
  if(view!=="game"||!S)return;const now=Date.now();
  if(S.end&&now>=S.end+400){S.end=0;
    if(S.ph==="q")return reveal();
    if(S.ph==="bid"){if(S.duel.by)return prove();toast("محد زايد، نرجع للتحدي");return callPh()}
    if(S.ph==="prove")return timeUp()}
  if(S.nx&&now>=S.nx){S.nx=0;return nextQ()}
  const t=$("tm");if(t&&S.end){const ms=Math.max(0,S.end-now),s=String(Math.ceil(ms/1000));if(t.firstChild.textContent!==s){t.firstChild.textContent=s;t.classList.toggle("low",ms<=10000)}t.querySelector("i").style.transform=`translateX(${Math.max(0,100-ms/S.tot*100)}%)`}
  const c=$("nx");if(c&&S.nx)c.textContent=Math.ceil((S.nx-now)/1000);
  if(dirty&&performance.now()-savedAt>=gap)keep();
},200);
// تحديث الصفحة أو تسكيرها ما يضيّع اللي ما انحفظ
for(const e of["pagehide","visibilitychange"])addEventListener(e,()=>{if(dirty)keep()});

// ===== الواجهة =====
let toastT;function toast(t){let e=document.querySelector(".toast");if(!e){e=document.createElement("div");e.className="toast";e.setAttribute("role","status");document.body.append(e)}e.textContent=EN(t);clearTimeout(toastT);toastT=setTimeout(()=>e.remove(),3000)}
const NET={wait:"يتصل…",on:"متصل",no_channel:"ما لقينا القناة، تأكد من الاسم",not_ready:"Kick مو جاهز في الموقع لسا",down:"ما قدرنا نتصل، نحاول مرة ثانية…"};
const chips=()=>[["twitch","Twitch",set.tw],["kick","Kick",set.kk]].filter(x=>net[x[0]]).map(([k,n,c])=>`<span class="st ${net[k]==="on"?"on":net[k]==="wait"?"":"bad"}"><i></i><bdi>${n}: ${esc(StreamChat.slug(c))}</bdi> · ${NET[net[k]]}</span>`).join(" ")+(demo?`<span class="st on"><i></i>تجربة بدون بث</span>`:"");
const seg=(k,opts,cur)=>`<div class="seg">${opts.map(([v,t])=>`<button data-set="${k}" data-v="${v}" class="${String(cur)===String(v)?"on":""}" aria-pressed="${String(cur)===String(v)}">${t}</button>`).join("")}</div>`;
const secs=n=>n===60?"دقيقة":n===120?"دقيقتين":n===180?"3 دقايق":n+" ث";
const timer=tot=>{S.tot=tot;const ms=Math.max(0,S.end-Date.now());return`<div class="tm ${ms<=10000?"low":""}" id="tm"><b>${Math.ceil(ms/1000)}</b><div><i style="transform:translateX(${Math.max(0,100-ms/tot*100)}%)"></i></div></div>`};
const tryBox=()=>demo?`<form class="card try" id="fTry"><p class="mute">🧪 جرّب كأنك الشات: غيّر الاسم عشان تصير مشاهد ثاني</p><input id="tN" maxlength="20" aria-label="اسم المشاهد" value="${esc(tn)}" autocomplete="off"><input id="tX" maxlength="200" aria-label="الرسالة" placeholder="اكتب رسالة الشات" autocomplete="off"><button type="submit">أرسل</button></form>`:"";
let tn="تركي";

function vSetup(){return`<div class="setup">${Look.hero("مع الشات",{lead:"افتح الصفحة في بثك، والمشاهدين يلعبون من الشات. ما يحتاجون يدخلون أي موقع."})}
<form class="card" id="fNet"><h2>اسم قناتك</h2><p class="mute">عبّ وحدة منهم، أو الثنتين لو تبث على المنصتين. ما نطلب كلمة سر ولا تسجيل دخول.</p>
<div class="two"><div><label for="iT">Twitch</label><input id="iT" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="twitch.tv/…" value="${esc(set.tw)}"></div><div><label for="iK">Kick</label><input id="iK" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="kick.com/…" value="${esc(set.kk)}"></div></div>
${err?`<p class="err" role="alert">${esc(err)}</p>`:""}<button class="go wide" type="submit">اربط الشات</button><button class="link wide" type="button" id="bDemo">جرّب بدون بث</button></form></div>`}
function vPick(){return`<div class="row sp"><button class="link" id="bOut">غيّر القناة</button><div class="row">${chips()}</div></div>
<div class="c"><h1>وش نلعب؟</h1></div>${err?`<p class="err c" role="alert">${esc(err)}</p>`:""}
<div class="picks">${Object.entries(GAMES).map(([k,g])=>`<button class="pick" data-g="${k}" style="--c:${g.c};--t:${g.t}" ${loading?"disabled":""}>${k==="mazad"?`<span aria-hidden="true">${g.i}</span>`:Look.art(k)}<b>${g.n}</b>${g.d}</button>`).join("")}</div>
<div class="card"><h3>تأكد إن الشات يوصل</h3><div id="seen" style="min-height:84px">${seenHtml()}</div></div>${tryBox()}`}
function vOpts(){const g=L_g,G=GAMES[g],cs=catsOf(g),off=set.off[g]||[];return`<div class="setup"><button class="link" id="bPick">كل الألعاب</button><div class="card"><h2>${G.i} ${G.n}</h2>
${g==="mazad"?`<ol style="padding-inline-start:22px;margin:8px 0"><li>المشاهدين يكتبون <b>دخول</b>.</li><li>أي واحد يتحدى الثاني: <b>أتحدى تركي</b>، أو برقمه: <b>أتحدى 7</b>.</li><li>تطلع فئة، ويزايدون بالأرقام على كم كلمة يقدرون يجيبون.</li><li>اللي يبي خصمه يثبتها يكتب <b>ثبتها</b>.</li><li>صاحب أعلى رقم يكتب كلماته قبل ينتهي الوقت. لو كمّلها فاز، ولو ما كمّلها فاز خصمه.</li></ol>
<label>طريقة اللعب</label>${seg("ko",[[1,"خروج المغلوب"],[0,"مفتوح"]],set.ko)}<p class="mute">${set.ko?"اللي يخسر يطلع، وآخر واحد يبقى هو البطل.":"محد يطلع، والدخول مفتوح طول الوقت. تنهيها متى ما تبي."}</p><label>وقت الإثبات</label>${seg("prove",[30,45,60,90,120].map(n=>[n,secs(n)]),set.prove)}`
:`<label>${g==="top10"?"وقت القائمة":"وقت السؤال"}</label>${seg("dur",G.durs.map(n=>[n,secs(n)]),set.dur[g]||G.dur)}<label>كم جولة؟</label>${seg("rounds",[[5,5],[10,10],[15,15],[0,"مفتوح"]],set.rounds)}<label>السؤال الجاي</label>${seg("auto",[[1,"يجي لحاله"],[0,"أنا أضغط"]],set.auto)}`}
${cs.length?`<div class="row sp"><label>الفئات</label><button class="link" id="bAll">${off.length?"اختر الكل":"شيل الكل"}</button></div><div class="cg cats">${cs.map(c=>`<button data-cat="${esc(c.id)}" class="${off.includes(c.id)?"":"on"}" aria-pressed="${!off.includes(c.id)}">${Cats.in(c.n)}</button>`).join("")}</div>`:""}
${err?`<p class="err" role="alert">${esc(err)}</p>`:""}<button class="go wide" id="bGo" style="margin-top:12px">ابدأ</button></div></div>`}

function board(){const r=Object.entries(S.sc).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);return`<aside class="card" style="margin:10px 0"><h2>الترتيب</h2>${r.length?`<ol class="lb">${r.slice(0,10).map(([u,v])=>`<li><span class="k">${r.findIndex(y=>y[1]===v)+1}</span><span class="n"><bdi>${esc(nameOf(u))}</bdi></span><span class="v">${v}</span></li>`).join("")}</ol>${(t=>t.length?`<p class="mute lbx">ومعهم بنفس النقاط (${r[9][1]}): ${namesOf(t)}</p>`:"")(r.slice(10).filter(x=>x[1]===r[9][1]))}`:`<p class="mute">أول نقطة لسا ما راحت لأحد.</p>`}</aside>`}
const last=()=>set.rounds&&S.round>=set.rounds;
const nextBtn=()=>`<button class="go" id="bNext">${last()?"النتيجة النهائية":"السؤال الجاي"}</button>${S.nx?`<span class="cd">بعد <b id="nx">${Math.max(0,Math.ceil((S.nx-Date.now())/1000))}</b> ث</span><button id="bHold">وقّف العد</button>`:""}`;
const swapBtn=`<button id="bSwap">🔄 غيّر السؤال لأنه مكرر</button>`;
const N=u=>`<bdi>${esc(nameOf(u))}</bdi>`;
// كل المتعادلين بأساميهم. مع شات كبير نوقف عند 30 ونقول كم باقي
const namesOf=l=>l.slice(0,30).map(x=>N(x[0])).join("، ")+(l.length>30?` و${l.length-30} غيرهم`:"");

const saarPic=q=>{const p=D.saar.pics[q[0]];return p?`<div class="spic"><img src="../saar/i/${p.slice(0,8)}.webp" alt="" decoding="sync" onerror="this.parentNode.remove()">${p.length>8?"<small>صورة تقريبية</small>":""}</div>`:""};
function pSaar(){const q=qSaar();if(S.ph==="q")return`${saarPic(q)}<div class="q">${esc(q[0])}</div><p class="how">${esc(q[1])}</p><p class="how">اكتبوا السعر بالشات، مثل <mark>25</mark></p><p class="c mute">خمّنوا: <b id="cnt">${S.cnt}</b></p>${timer((set.dur.saar||45)*1000)}`;
  return`<div class="q">${esc(q[0])}</div><div class="huge gold new">${fmt(q[2])} <small style="font-size:.4em">ريال</small></div>${S.rank.length?`<ol class="lb" style="max-width:560px;width:100%;margin:12px auto 0">${S.rank.map(r=>`<li><span class="n">${N(r.u)}</span><span>${fmt(r.v)} ريال</span><span class="v">${r.pts?plus(r.pts):"0"}</span></li>`).join("")}</ol><p class="mute c">خمّن ${S.cnt} من الشات</p>`:`<p class="how">محد خمّن</p>`}`}
function pJaras(){const q=D.jaras.qb[S.q],c=D.jaras.cats.find(x=>x.id===q.c);const h=`<p class="c mute">${Cats.img(c.n,"sm")} ${esc(c.n)} · ${plus(q.lv)}</p><div class="q">${esc(q.q)}</div>`;
  if(S.ph==="q")return h+`<p class="how">أول جواب صح في الشات ياخذها</p>${timer((set.dur.jaras||45)*1000)}`;
  return h+`<div class="q gold new" style="margin-top:14px">${esc(q.a)}</div><p class="how">${S.win?`🎉 ${N(S.win)} ${plus(S.pts)}`:"محد عرفها"}</p>`}
function pTop(){const l=D.top10.lists[qTop()],on=S.ph==="q";return`<div class="q">${esc(l.q)}</div><p class="c mute" style="margin:4px 0 0">${esc(l.s)}</p>
<div class="b10">${l.items.map((it,i)=>{const f=S.found[i],nm=it.g&&f&&f.c!=null?it.mem[f.c][0]:it.label;return`<div class="${f?"f":on?"":"m"} ${on&&S.fl===i&&f?"new":""}"><b>${i+1}</b><span>${f||!on?`${esc(nm)}${f?`<small>${N(f.u)} ${plus(i+1)}</small>`:""}`:"؟"}</span></div>`}).join("")}</div>
${on?`<p class="how">اكتبوا أجوبتكم بالشات. رقم 10 بعشر نقاط</p>${timer((set.dur.top10||90)*1000)}`:""}`}
const who=()=>{const L=S.pl.slice().sort((a,b)=>(a.out||0)-(b.out||0)||b.no-a.no);return`<div class="who">${L.slice(0,60).map(p=>`<span class="${p.out?"out":""}"><b>${p.no}</b><bdi>${esc(nameOf(p.u))}</bdi></span>`).join("")}</div>${L.length>60?`<p class="c mute">و${L.length-60} غيرهم</p>`:""}`};
function vs(){const d=S.duel,one=u=>`<div class="pl ${d.by===u?"on":""}"><div class="nm">${N(u)}</div><div class="bd">${d.by===u?d.bid:u===d.prev?.u?d.prev.n:""}</div></div>`;return`<div class="vs">${one(d.a)}<i>ضد</i>${one(d.b)}</div>`}
function rejHtml(){return S.rej.length?`<div class="card" style="margin:10px 0"><b>مو في القائمة. إذا الجواب صح، اضغط عليه عشان ينحسب:</b><div class="rej">${S.rej.map((t,i)=>`<button data-ok="${i}">${esc(t)} ✓</button>`).join("")}</div></div>`:""}
function pMazad(){const c=S.q&&qMz(),d=S.duel,cat=c?`<div class="q">${Cats.img(c.n,"sm")} ${esc(c.n)}</div>`:"";
  if(S.ph==="join")return`<div class="q">المزاد 🔨</div><p class="how">اكتبوا <mark>دخول</mark> عشان تلعبون</p><p class="c mute">دخل ${S.pl.length}</p>${who()}`;
  if(S.ph==="call")return`<div class="q">مين يتحدى مين؟</div><p class="how">اكتب <mark>أتحدى</mark> وبعدها اسم خصمك أو رقمه، مثل <mark>أتحدى ${alive().slice(-1)[0]?.no||1}</mark></p>${who()}`;
  if(S.ph==="bid")return`${cat}${vs()}<p class="how">${d.by?`${N(other(d.by))}: زايد برقم أعلى، أو اكتب <mark>ثبتها</mark>`:"كم كلمة تقدرون تجيبون؟ اكتبوا رقم"}</p><p class="c mute">أعلى رقم في هالفئة ${maxBid()}</p>${timer(BID_MS)}`;
  const cells=`<div class="cells">${Array.from({length:d.bid},(_,i)=>`<div class="${S.got[i]?"f":""} ${i===got()-1&&S.ph==="prove"?"new":""}">${esc(S.got[i]||"")}</div>`).join("")}</div>`;
  if(S.ph==="prove")return`${cat}<p class="how">${N(d.by)} يثبت: <span class="gold">${got()}</span> من ${d.bid}</p>${cells}<p class="c mute">اكتب الكلمات بالشات، وتقدر تكتب أكثر من وحدة وبينها فاصلة</p>${timer(set.prove*1000)}`;
  if(S.ph==="review")return`${cat}<p class="how">خلص الوقت: <span class="gold">${got()}</span> من ${d.bid}. الستريمر يراجع قبل النتيجة</p>${cells}`;
  const rest=c.items.map(a=>a[0]).filter(a=>!S.got.includes(a)).slice(0,14);
  return`${cat}<div class="huge new" style="font-size:clamp(44px,8vw,92px)">${d.ok?"ثبّتها! 🎉":"ما ثبّتها 💥"}</div><p class="how">${N(d.by)} جاب ${got()} من ${d.bid}</p><p class="how">الفايز <mark>${N(d.w)}</mark>${set.ko?` · طلع ${N(other(d.w))}`:""}</p>${cells}${rest.length?`<p class="c mute" style="margin-top:12px">كان ينفع بعد: ${rest.map(esc).join("، ")}</p>`:""}`}
function pEnd(){const r=Object.entries(S.sc).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  if(S.g==="mazad"&&set.ko&&alive().length===1)return Look.win({t:N(alive()[0].u),s:"بطل المزاد"});
  const w=r.filter(x=>x[1]===r[0][1]);return Look.win({t:!w.length?"محد سجّل":w.length>1?"تعادل!":"فاز "+N(w[0][0]),s:w.length>1?namesOf(w):"",pod:r.length?r.map(([u,v])=>({n:nameOf(u),v})):0,art:w.length?"":"stream"})}
function ctl(){const p=S.ph,g=S.g;
  if(p==="end")return`<button class="go" id="bAgain">لعبة جديدة</button><button id="bGames">كل الألعاب</button>`;
  let h="";
  if(p==="q")h=`<button id="bShow">اكشف الجواب</button>${swapBtn}`;
  if(p==="show")h=nextBtn();
  if(p==="join")h=`<button class="go" id="bCall" ${S.pl.length<2?"disabled":""}>ابدأ التحدي</button>`;
  if(p==="call")h=`<button class="go" id="bRand" ${alive().length<2?"disabled":""}>🎲 اختر اثنين</button>`;
  if(p==="bid")h=`${S.duel.by?`<button class="go" id="bProve">خلّه يثبتها</button>`:""}${swapBtn}<button id="bCancel">الغِ التحدي</button>`;
  const add=p==="prove"||p==="review"?`${got()<S.duel.bid?`<button id="bPlus">+1 احسب له جواب</button>`:""}${S.adds&&S.adds.length?`<button id="bMinus">رجّع آخر وحدة حسبتها</button>`:""}`:"";
  if(p==="prove")h=`<button id="bStop">خلص الوقت</button>${add}${swapBtn}`;
  if(p==="review")h=`<button class="go" id="bSettle">اعتمد: ${got()>=S.duel.bid?"ثبّتها 🎉":"ما ثبّتها 💥"}</button>${add}`;
  if(p==="res")h=`<button class="go" id="bCall">${set.ko&&alive().length<2?"توّج البطل":"التحدي الجاي"}</button>`;
  return h+`<button class="link" id="bEnd">أنهِ اللعبة</button>`}
function vGame(){const G=GAMES[S.g],body=S.ph==="end"?pEnd():{saar:pSaar,jaras:pJaras,top10:pTop,mazad:pMazad}[S.g]();return`<div class="row sp"><h3>${G.i} ${G.n}${S.round&&S.g!=="mazad"&&S.ph!=="end"?` · ${S.round}${set.rounds?" من "+set.rounds:""}`:""}</h3><div class="row">${chips()}</div></div>
<div class="stage"><section><div class="card play">${body}</div>${S.ph==="prove"||S.ph==="review"?rejHtml():""}<div class="row ctl">${ctl()}</div>${S.g==="jaras"&&S.ph==="show"?nearHtml():""}</section>${board()}</div>${tryBox()}`}

let key="";
function render(){
  const ae=document.activeElement,k=ae&&/^(tN|tX|iT|iK)$/.test(ae.id)?{id:ae.id,s:ae.selectionStart,e:ae.selectionEnd}:null,x=$("tX")?.value||"";
  const cy=document.querySelector(".cats")?.scrollTop||0;
  if(window.FX)FX.view=view==="setup"?"home":"room";
  app.innerHTML={setup:vSetup,pick:vPick,opts:vOpts,game:vGame}[view]();
  if(x&&$("tX"))$("tX").value=x;const cs=document.querySelector(".cats");if(cs)cs.scrollTop=cy;
  if(k){const e=$(k.id);if(e){e.focus({preventScroll:true});try{e.setSelectionRange(k.s,k.e)}catch(_){}}}
  const nk=view+(S?S.ph:"");if(nk!==key){key=nk;Look.enter(app);if(!demo)scrollTo(0,0)}
}
let soon=0,drawn=-1e3;
function paint(){clearTimeout(soon);soon=0;drawn=performance.now();save();render()}
// لو دخلوا كثير مع بعض نرسم مرتين بالثانية بس، عشان الشاشة ما تتبدل والستريمر يضغط زر
function paintSoon(){const ms=drawn+500-performance.now();if(ms<=0)return paint();dirty=true;soon=soon||setTimeout(paint,ms)}

// ===== الأزرار =====
function link(){
  StreamChat.open({twitch:set.tw,kick:set.kk,onMsg,onState:s=>{net=s;if(view!=="setup")render()}});net=StreamChat.state;
}
app.addEventListener("submit",e=>{e.preventDefault();
  if(e.target.id==="fNet"){set.tw=$("iT").value.trim();set.kk=$("iK").value.trim();
    if(!StreamChat.slug(set.tw)&&!StreamChat.slug(set.kk)){err="اكتب اسم قناتك في Twitch أو Kick";return render()}
    err="";demo=false;seen=[];view="pick";save();link();window.FX&&FX.track&&FX.track("مع الشات · ربط قناة");return render()}
  if(e.target.id==="fTry"){tn=$("tN").value.trim()||"تركي";const x=$("tX").value.trim();if(!x)return;$("tX").value="";onMsg({u:"d:"+tn,n:tn,l:tn.toLowerCase(),x,p:"demo"})}
});
app.addEventListener("input",e=>{if(e.target.id==="tN")tn=e.target.value});
app.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const id=b.id,d=b.dataset;
  if(id==="bDemo"){set.tw=$("iT").value.trim();set.kk=$("iK").value.trim();err="";StreamChat.close();net=StreamChat.state;demo=true;seen=[];view="pick";return render()}
  if(id==="bOut"){StreamChat.close();net=StreamChat.state;demo=false;err="";view="setup";return render()}
  if(id==="bPick"||id==="bGames"){S=null;err="";view="pick";return paint()}
  if(d.g)return start(d.g);
  if(d.set){const v=+d.v;if(d.set==="dur")set.dur[L_g]=v;else set[d.set]=v;return paint()}
  if(d.cat!=null){const o=set.off[L_g]=set.off[L_g]||[],i=o.indexOf(d.cat);i<0?o.push(d.cat):o.splice(i,1);err="";return paint()}
  if(id==="bAll"){set.off[L_g]=(set.off[L_g]||[]).length?[]:catsOf(L_g).map(c=>c.id);err="";return paint()}
  if(id==="bGo")return begin();
  if(!S)return;
  if(id==="bShow")return reveal();
  if(id==="bNext")return nextQ();
  if(id==="bHold"){S.nx=0;return paint()}
  if(id==="bSwap"){toast("🔄 غيّرنا السؤال لأنه مكرر");
    if(S.g!=="mazad"){for(const i in S.found)S.sc[S.found[i].u]-=+i+1;return ask()}
    S.q=pick("mazad");S.duel={a:S.duel.a,b:S.duel.b,bid:0,by:null};S.got=[];S.rej=[];S.ph="bid";S.end=Date.now()+BID_MS;return paint()}
  if(id==="bCall")return callPh();
  if(id==="bRand")return randomDuel();
  if(id==="bProve")return prove();
  if(id==="bCancel")return callPh();
  if(id==="bStop")return timeUp();
  if(id==="bSettle")return settle();
  if(id==="bPlus")return addGot();
  if(id==="bMinus")return undoGot();
  if(id==="bAllAns"){S.all=S.all?0:1;S.nx=0;return paint()}
  if(d.near!=null)return giveNear(+d.near);
  if(d.ok!=null){const t=S.rej.splice(+d.ok,1)[0];if(t)addGot(t);return}
  if(id==="bAgain"){L_g=S.g;S=null;view="opts";return paint()}
  if(id==="bEnd"){if(!d.sure){d.sure=1;b.textContent="متأكد؟ اضغط مرة ثانية";return}return finish()}
});

// ===== البداية: لو الصفحة تحدّثت وسط اللعب نكمل من نفس المكان =====
(async()=>{
  const v=ss.get("sc_live",null);
  if(v&&v.S&&Date.now()-v.t<2*36e5){
    try{await load(v.S.g);S=v.S;demo=v.demo;view="game";
      if(S.q&&!({mazad:qMz,saar:qSaar,top10:()=>qTop()>=0,jaras:()=>D.jaras.qb[S.q]}[S.g])())throw new Error("السؤال تغيّر");
      if(!demo)link();return render()}catch(e){console.error(e);S=null;view="setup"}
  }
  render();
})();
}
