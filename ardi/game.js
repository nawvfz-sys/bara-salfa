/* «خذ أرضه»: لعبة على فكرة برامج الأرضية. كل مربع عليه صاحبه وموضوع، والمهاجم يختار مربع جاره ويتواجهون صور ورا صور، ولكل واحد وقته.
   المراحل: own كل لاعب يختار مواضيعه (لو الإعداد كذا)، pick المهاجم يختار، vs المواجهة (جاهزين؟ والباقين يتوقعون)، duel، res النتيجة، done.
   نظامين: sq مربع بمربع (الخسران يخسر مربع واحد، وتخلص بعد عدد مواجهات)، وout الخسران يطلع واللي فاز ياخذ كل أرضه.
   H.cells=[{o:صاحبه,t:رقم الموضوع}]، H.du المواجهة: p:[المهاجم,المدافع] c:[باقي وقت كل واحد] w دور مين، q أرقام الصور الجاية، n عداد الصور، pu لين متى التخطي.
   الوقت ينحسب من جوال اللاعب نفسه (ms من لحظة ما بانت له الصورة) عشان بطء النت ما يظلمه، والمضيف يراجعه. */
(function(){
"use strict";
const TP=window.ARDI,U=Rounds,A=window.Arena,e0=s=>R.esc(s),$=id=>document.getElementById(id),rnd=n=>Math.floor(Math.random()*n);
const PASS=3000,PICK=30,READY=25,WIN2=5000,V="1";
const COL=["#e2462f","#2f6fe2","#f0a500","#1f9d55","#8a4be0","#e0469b","#0f9fb5","#8d5a2b","#5c7a12","#c2185b","#3949ab","#00796b","#b8500f","#6d4c9f","#4b6b8a","#a3303f","#2e7d32","#ad7a00","#7b1fa2","#37617a"];
const Z=Stage({name:"خذ أرضه",tagl:"كل مربع عليه موضوع. هاجم جارك وخذ أرضه!",players:"اللعيبة",ready:n=>`جهّز أرضك يا ${n}`,cd:"clock",bar:"clock",q:"مواجهة",fem:1,cup:"cup",win:"راعي الأرض",wins:"رعاة الأرض"});
let R=null;

/* ---------- الأرضية ---------- */
// صفوف متقاربة وأكثر شي 4 بالصف. الصف الناقص مربعاته أعرض
const rowsOf=n=>{const r=Math.ceil(n/4),b=Math.floor(n/r),x=n%r;return Array.from({length:r},(_,i)=>b+(i<x?1:0))};
const geo={};
// الجيران: جنبه بنفس الصف، أو يلامسه من فوق وتحت
function near(n){if(geo[n])return geo[n];const L=[];rowsOf(n).forEach((k,y)=>{for(let i=0;i<k;i++)L.push([y,i/k,(i+1)/k])});
  return geo[n]=L.map((a,i)=>L.map((b,j)=>j).filter(j=>{const b=L[j];if(i===j)return false;if(a[0]===b[0])return Math.abs(a[1]-b[2])<1e-6||Math.abs(a[2]-b[1])<1e-6;return Math.abs(a[0]-b[0])===1&&Math.min(a[2],b[2])-Math.max(a[1],b[1])>.02}))}
const own=(s,p)=>s.cells.map((c,i)=>i).filter(i=>s.cells[i].o===p);
const targets=(s,p)=>s.cells.map((c,i)=>i).filter(i=>s.cells[i].o!==p&&near(s.cells.length)[i].some(j=>s.cells[j].o===p));
const alive=s=>[...new Set((s.cells||[]).map(c=>c.o))].filter(p=>s.players.some(x=>x.pid===p));
const online=s=>alive(s).filter(p=>!(s.off||[]).includes(p));
const colOf=(s,p)=>COL[Math.max(0,(s.ord||s.players.map(x=>x.pid)).indexOf(p))%COL.length];
/* حجم الأرضية في «يخسر مربع»: نحفظ كم مربع لكل واحد (set.per)، فالمجموع دايم يتقسم بالتساوي ولو تغيّر العدد.
   الخيارات من 2 إلى 6 لكل واحد، ومن 4 لاعبين فيه 1، وأكثر شي 24 مربع عشان تنقرا من الجوال */
const sizes=n=>{const l=[1,2,3,4,5,6].filter(k=>k*n<=24&&(k>1||n>3));return l.length?l:[1]};
const perOf=s=>{const n=Math.max(2,s.players.length),l=sizes(n),w=s.set.per||(n===2?4:n<=4?3:2);return l.includes(w)?w:w<l[0]?l[0]:l[l.length-1]};
const kind=s=>s.set.kind||(s.players.length>=6?"out":"sq");
const sq=(n)=>U.cnt(n,["مربع واحد","مربعين","مربعات","مربع"]);
const secs=ms=>Math.max(0,Math.ceil(ms/1000));

/* ---------- المضيف ---------- */
const chosen=H=>{const c=(H.set.tp||[]).filter(i=>TP[i]);return c.length?c:TP.map((_,i)=>i)};
// موضوع جديد للمربع: الأقل لعباً، ومو موجود على الأرضية لو نقدر
function fresh(H){const c=chosen(H),on=H.cells.map(x=>x.t),k=i=>on.filter(x=>x===i).length*100+(H.tu[i]||0),m=Math.min(...c.map(k)),l=c.filter(i=>k(i)===m);return l[rnd(l.length)]}
function begin(H,R){
  const ps=R.shuffle(H.players.map(x=>x.pid)),n=ps.length;H.kd=kind(H);H.ord=H.players.map(x=>x.pid);
  const m=H.kd==="out"?1:perOf(H),own=[];for(let i=0;i<m;i++)own.push(...R.shuffle(ps));
  H.tu={};H.cells=[];own.forEach(o=>H.cells.push({o,t:fresh(H)}));
  // توزيع يخلي لكل واحد جار غيره
  H.atk={};H.stk={};H.fan={};H.wins={};H.best={};H.fast=null;H.gone=[];H.du=null;H.lastA="";H.round=0;H.total=H.kd==="sq"?H.set.rounds:0;H.tb=0;mark(H);choose(H,R)}
/* قبل أول مواجهة: كل لاعب يختار مواضيع مربعاته من مواضيع اللعبة. H.need كم موضوع يختار، وH.ow اللي اختاروه */
function choose(H,R){
  const c=chosen(H);H.ow={};H.need={};if(c.length<2)return turn(H,R);
  alive(H).forEach(p=>H.need[p]=Math.min(own(H,p).length,c.length));
  R.show("own");H.key="";H.dur=15+6*Math.max(...Object.values(H.need));H.end=Date.now()+H.dur*1000}
const full=(s,p)=>(s.ow[p]||[]).length===s.need[p]; // خلص اختياره. واللي اختار بعضها وانتهى الوقت تنحسب له
// اللي اختاره ينحط على مربعاته، والباقي عشوائي بأقل تكرار
function deal(H,R){H.cells.forEach(c=>c.t=-1);
  for(const p of alive(H)){const l=R.shuffle(own(H,p));(H.ow[p]||[]).forEach((t,i)=>{if(l[i]!==undefined)H.cells[l[i]].t=t})}
  H.cells.forEach(c=>{if(c.t<0)c.t=fresh(H)});turn(H,R)}
function mark(H){for(const p of alive(H)){const n=own(H,p).length;H.best[p]=Math.max(H.best[p]||0,n)}
  H.scores={};H.players.forEach(x=>{H.scores[x.pid]=H.kd==="sq"?own(H,x.pid).length:(H.best[x.pid]||0)})}
function turn(H,R,again){
  const l=online(H);H.du=null;
  if(alive(H).length<2)return end(H,R);
  if(H.total&&H.round>=H.total){const t=leaders(H);if(t.length===2&&!H.tb){H.tb=1;return tie(H,R,t)}return end(H,R)}
  if(l.length<2)return R.few();
  H.round++;
  let a=again;if(!a){const v=p=>H.kd==="out"?Math.min(1,H.atk[p]||0):(H.atk[p]||0),c=l.length>1?l.filter(p=>p!==H.lastA):l,m=Math.min(...c.map(v)),k=c.filter(p=>v(p)===m);a=k[rnd(k.length)]}
  H.at=a;H.lastA=a;H.again=again?1:0;H.atk[a]=(H.atk[a]||0)+1;R.show("pick");H.key="";H.dur=PICK;H.end=Date.now()+PICK*1000+(again?0:1800)}
const leaders=H=>{const l=alive(H),m=Math.max(...l.map(p=>own(H,p).length));return l.filter(p=>own(H,p).length===m)};
function end(H,R){mark(H);H.du=null;R.show("done")}
function attack(H,R,c){const d=H.cells[c].o,a=H.at,from=near(H.cells.length)[c].filter(j=>H.cells[j].o===a);face(H,R,[a,d],H.cells[c].t,c,from[rnd(from.length)])}
function tie(H,R,t){H.round++;const p=R.shuffle(t);face(H,R,p,fresh(H),-1,-1)}
function face(H,R,p,t,cell,from){
  const T=H.set.dur*1000;H.tu[t]=(H.tu[t]||0)+1;
  H.du={p,t,cell,from,c:p.map(x=>T+((H.stk[x]||0)>=2?WIN2:0)),w:0,n:0,sc:[0,0],q:[],rd:{},vt:{},last:null,pu:0};
  H.du.b=p.map(x=>(H.stk[x]||0)>=2?1:0);p.forEach(x=>{if((H.stk[x]||0)>=2)H.stk[x]=0});
  for(let i=0;i<4;i++)more(H,R);judge(H);R.show("vs");H.key="";H.dur=READY;H.end=Date.now()+READY*1000;H.goAt=0}
function more(H,R){const D=H.du,Q=TP[D.t].q,no=D.used||(D.used=[]);let i=R.pick("ar_"+TP[D.t].id,Q.map((_,k)=>k).filter(k=>!no.includes(k)));if(i===undefined)return;no.push(i);D.q.push(i)}
// بالصوت: واحد يتفرج يحكم، ولو ما فيه إلا اثنين فالخصم يحكم
function judge(H){if(H.set.ans!=="voice")return;const D=H.du,on=H.players.map(x=>x.pid).filter(p=>!(H.off||[]).includes(p)),l=on.filter(p=>!D.p.includes(p));D.jd=l.length?(l.includes(H.host)?H.host:l[0]):""}
function start(H,R){H.du.w=0;R.show("duel");H.key="";clock(H)}
// H.n يتغير مع كل صورة، عشان الجوال يعرف إن جوابه وصل وما يعيد إرساله
function clock(H){const D=H.du;H.n=(H.n||0)+1;D.at=Date.now();D.pu=0;H.dur=H.set.dur;H.end=D.at+D.c[D.w]}
const used=(H,ms)=>{const real=Date.now()-H.du.at;ms=+ms;return Math.round(isFinite(ms)?Math.max(200,Math.min(real+100,Math.max(ms,real-3000))):real)};
function next(H,R){const D=H.du;D.q.shift();D.n++;more(H,R);if(!D.q.length)return over(H,R,D.c[0]>=D.c[1]?0:1);clock(H)}
function hit(H,R,ms){const D=H.du,w=D.w,u=used(H,ms);D.c[w]-=u;if(D.c[w]<=0){D.c[w]=0;return over(H,R,1-w)}
  D.sc[w]++;D.last={i:D.q[0],w,ok:1};if(!H.fast||u<H.fast[1])H.fast=[D.p[w],u];D.w=1-w;next(H,R)}
function skip(H,R,ms){const D=H.du,w=D.w;D.c[w]-=used(H,ms);if(D.c[w]<=0){D.c[w]=0;return over(H,R,1-w)}D.last={i:D.q[0],w,ok:0};clock(H);D.pu=D.at+PASS}
function over(H,R,w){
  const D=H.du,W=D.p[w],L=D.p[1-w];D.win=w;D.miss=D.q[0];
  H.wins[W]=(H.wins[W]||0)+1;H.stk[W]=(H.stk[W]||0)+1;H.stk[L]=0;for(const p in D.vt)if(D.vt[p]===w)H.fan[p]=(H.fan[p]||0)+1;
  D.took=[];
  if(D.cell>=0){
    if(H.kd==="sq"){const c=w===0?D.cell:D.from;D.took=[c];H.cells[c]={o:W,t:-1};H.cells[c].t=fresh(H);if(c!==D.cell){H.cells[D.cell].t=-1;H.cells[D.cell].t=fresh(H)}}
    else{ // الموضوع اللي انلعب يروح: المهاجم يبقى على موضوعه، والمدافع لو فاز ياخذ موضوع المهاجم
      const t=H.cells[own(H,D.p[0])[0]].t;D.took=own(H,L);H.cells.forEach(c=>{if(c.o===L)c.o=W;if(c.o===W)c.t=t})}
    if(!own(H,L).length){H.gone.push(L);D.out=1}}
  mark(H);if(D.cell<0)H.scores[W]=(H.scores[W]||0)+1;
  R.show("res");H.key="";
  D.ask=H.kd==="out"&&alive(H).length>2?W:"";H.dur=D.ask?14:9;H.end=Date.now()+H.dur*1000}
function after(H,R,again){const D=H.du;if(D.cell<0)return end2(H,R);turn(H,R,again&&D.ask===again?again:"")}
function end2(H,R){H.du=null;R.show("done")}
// طلع لاعب: أرضه تتوزع على جيرانه
function scatter(H,p,to){let l=own(H,p),g=99;while(l.length&&g--){for(const i of l){const n=near(H.cells.length)[i].map(j=>H.cells[j].o).filter(o=>o!==p);if(n.length)H.cells[i]={o:to&&n.includes(to)?to:n.sort((a,b)=>own(H,a).length-own(H,b).length)[0],t:H.cells[i].t}}l=own(H,p)}}

/* ---------- الجواب ---------- */
// حروف تتلخبط بالكتابة تنحسب وحدة
const fold=t=>Room.norm(t).replace(/ظ/g,"ض").replace(/ذ/g,"د").replace(/ث/g,"ت").replace(/[غجكگ]/g,"ق").replace(/ڤ/g,"ف");
const lev=(a,b)=>{let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
// Q كل أسئلة الموضوع: لو كلامه أقرب لجواب صورة ثانية (بولندا وهولندا، كرة سلة وكرة قدم) ما ينحسب
function right(q,text,Q){
  const x=fold(text);if(!x)return false;const ws=Room.words(text).map(fold),mine=q.slice(1).map(fold);
  if(mine.includes(x))return true;
  const oth=(Q||[]).filter(o=>o!==q).flatMap(o=>o.slice(1).map(fold));if(oth.includes(x))return false;
  return mine.some(y=>{if(/\d/.test(y)&&y.length<4)return false;
    if(y.length>=3&&ws.length<4&&ws.includes(y))return true;
    if(y.length<5||x.length<4)return false;const d=lev(x,y);return d<=(y.length>=8?2:1)&&!oth.some(o=>Math.abs(o.length-x.length)<=d&&lev(x,o)<=d)})}

/* ---------- الشاشة ---------- */
const nm=(s,p)=>R.esc(R.nameOf(p)),tpic=(t,c)=>`<img class="${c||"tp"}" src="../shared/cat-art/${TP[t].a}.webp?v=1" alt="" draggable="false">`;
const chip=(s,p)=>`<span class="pc" style="--c:${colOf(s,p)}">${nm(s,p)}</span>`;
function floor(s,o){o=o||{};let i=0;const me=R.me.pid,N=near(s.cells.length);
  return`<div class="fl ${o.cls||""}" style="--rows:${rowsOf(s.cells.length).length}">${rowsOf(s.cells.length).map(k=>`<div class="rw0">${Array.from({length:k},()=>{const c=s.cells[i],id=i++,can=o.can&&o.can.includes(id),hot=o.hot&&o.hot.includes(id);
    return`<button type="button" class="ce ${can?"can":""} ${o.can&&!can&&c.o!==o.keep?"dim":""} ${hot?"hot":""} ${o.sel===id?"sel":""} ${c.o===me?"mine":""}" style="--c:${colOf(s,c.o)}" data-i="${id}" ${can?`data-c="cell" aria-pressed="${o.sel===id}"`:"disabled"}>${tpic(c.t)}<b>${TP[c.t].n}</b><small>${c.o===me?"أنت":nm(s,c.o)}</small></button>`}).join("")}</div>`).join("")}</div>`}
function legend(s){if(!(s.gone||[]).length&&s.kd==="out")return"";const l=[...new Set([...alive(s),...s.players.map(x=>x.pid)])].filter(p=>(s.ord||[]).includes(p)).map(p=>[p,own(s,p).length]).sort((a,b)=>b[1]-a[1]);
  return`<div class="lg">${l.map(([p,n])=>`<span class="${n?"":"z"}" style="--c:${colOf(s,p)}"><i></i>${p===R.me.pid?"أنت":nm(s,p)}<b class="num">${n}</b></span>`).join("")}</div>`}
const role=s=>s.du?s.du.p.indexOf(R.me.pid):-1;
// يلعب أو يختار الحين: زر الشات يختفي عشان ما يغطي المربعات
const busy=s=>["vs","duel"].includes(s.phase)&&role(s)>=0||s.phase==="own"&&!!(s.need||{})[R.me.pid]&&!full(s,R.me.pid)||s.phase==="pick"&&s.at===R.me.pid;
const isJ=s=>s.set.ans==="voice"&&s.du&&(s.du.jd?s.du.jd===R.me.pid:s.phase==="duel"&&s.du.p[1-s.du.w]===R.me.pid);
const item=(s,i)=>TP[s.du.t].q[i],ansOf=(s,i)=>item(s,i)[1];
const src=(t,q)=>`i/${q[0]}.webp?v=${V}`;
function shown(s){const T=TP[s.du.t],q=item(s,s.du.q[0]);if(!q)return"";
  return T.k==="t"?`<div class="tx0">${R.esc(q[0])}</div>`:`<img id="im" class="${T.k}" src="${src(s.du.t,q)}" alt="" draggable="false">`}
function hud(s){const D=s.du;return`<div class="dh" id="hud">${[0,1].map(i=>`<div class="${s.phase==="duel"&&D.w===i?"on":""}" style="--c:${colOf(s,D.p[i])}"><span>${D.p[i]===R.me.pid?"أنت":nm(s,D.p[i])}<small>${D.sc[i]} صح</small></span><b class="num" data-ck="${i}">${(Math.max(0,D.c[i])/1000).toFixed(1)}</b><i><u data-cb="${i}" style="width:${Math.min(100,D.c[i]/(s.set.dur*10))}%"></u></i></div>`).join("")}</div>`}
const L={sel:-1,key:""};
const ASK={t:"مين الثاني؟",f:"وش الدولة؟",m:"وش الدولة؟"},askOf=s=>ASK[TP[s.du.t].k]||"وش هذا؟";

R=Room.start({
  id:"ardi",key:"ar",name:"خذ أرضه",min:2,max:20,morph:1,tag:"كل مربع عليه موضوع. هاجم جارك وخذ أرضه!",
  hero:Z.ui.hero,top:Z.ui.top,waiting:Z.ui.waiting,
  rules:Z.how([["floor","لكل واحد أرض","تختار مواضيع مربعاتك من جوالك، مثل السيارات أو الأكلات."],
    ["duel","هاجم جارك","إذا جا دورك، اختر مربع جنب أرضك. تتواجهون على موضوعه."],
    ["photo","قول وش بالصورة","جاوب صح ويوقف وقتك ويبدأ وقت خصمك. ما عرفتها؟ تخطّاها وتخسر 3 ثواني."],
    ["clock","اللي يخلص وقته يخسر","والفايز ياخذ أرضه. فزت مرتين ورا بعض؟ لك 5 ثواني زيادة بالمواجهة الجاية."],
    ["cup","الأكبر أرض يفوز","مع عدد قليل كل خسارة بمربع واحد، ومع 6 وأكثر الخسران يطلع ويتوقع مين بيفوز."]]),
  head:s=>s.phase==="done"?"النتيجة":s.phase==="own"?"اختاروا مواضيعكم":s.tb?"مواجهة الحسم ⚔️":s.total?`مواجهة ${Math.max(1,s.round)} من ${s.total}`:`باقي ${U.cnt(alive(s).length,["لاعب","لاعبين","لاعبين","لاعب"])}`,
  init(H){H.set={dur:30,ans:"type",kind:"",rounds:10,per:0,tp:[]}},
  settings(s,R){const k=kind(s),n=s.players.length,pr=perOf(s),tp=s.set.tp||[];
    const mins=Math.max(2,Math.round((k==="sq"?s.set.rounds:Math.max(1,n-1))*(s.set.dur*1.5+30)/60));
    return Z.col("لو خسر المواجهة",`<div class="seg"><button data-cfg="kind" data-v="sq" class="${k==="sq"?"on":""}" aria-pressed="${k==="sq"}">يخسر مربع</button><button data-cfg="kind" data-v="out" class="${k==="out"?"on":""}" aria-pressed="${k==="out"}">يطلع من اللعبة</button></div><p class="mute nt">${k==="sq"?"الأكبر أرض بالآخر يفوز":"كل واحد له مربع وموضوع واحد، وآخر واحد يبقى يفوز"}</p>`)
      +(k==="sq"?Z.col("كم مربع في الأرضية؟",`<div class="seg sz0">${sizes(Math.max(2,n)).map(x=>`<button data-cfg="per" data-v="${x}" class="${pr===x?"on":""}" aria-pressed="${pr===x}">${x*Math.max(2,n)}</button>`).join("")}</div><p class="mute nt">${sq(pr)} لكل لاعب، وكل واحد يختار مواضيع مربعاته بعد ما تبدأ</p>`):"")
      +(k==="sq"?Z.row("عدد المواجهات",Z.stp("rounds",s.set.rounds,[4,6,8,10,12,15,20])):"")
      +Z.row("وقت كل لاعب",Z.stp("dur",s.set.dur,[20,30,45,60],"ث"),"في كل مواجهة")
      +Z.col("طريقة الجواب",R.seg("ans",[["type","⌨️ كتابة"],["voice","🎙️ بالصوت"]])+(s.set.ans==="voice"?`<p class="mute nt">للي جالسين مع بعض: تقولها بصوتك، وواحد يشوف الجواب ويضغط «صح»</p>`:""))
      +`<details class="more" id="tpd"><summary>مواضيع اللعبة: ${tp.length?`اخترت ${tp.length}`:"كلها"} ▾</summary>${Cats.sum(tp.length,(tp.length?tp:TP.map((_,i)=>i)).reduce((n,i)=>n+TP[i].q.length,0),"q")}<p class="mute nt">هذي لكل اللاعبين، وكل واحد يختار أرضه منها${tp.length&&k==="sq"&&tp.length<pr?". قليلة، فبعض المربعات بتتكرر مواضيعها":""}</p><div class="cg"><button data-cfg="tp" data-v="all" data-all class="${tp.length?"":"on"}"><span>كل المواضيع</span></button>${TP.map((t,i)=>`<button data-cfg="tp" data-v="${i}" class="${tp.includes(i)?"on":""}" aria-pressed="${tp.includes(i)}">${tpic(i,"cat-pic")}<span>${t.n}</span></button>`).join("")}</div></details>`
      +`<p class="mute mid">اللعبة تقريبا ${U.cnt(mins,["دقيقة","دقيقتين","دقايق","دقيقة"])}</p>`},
  cfg(H,k,v){if(k==="per"){H.set.per=+v||0;return true}if(k!=="tp")return;const l=H.set.tp||[];H.set.tp=v==="all"?[]:l.includes(v)?l.filter(x=>x!==v):TP[v]?[...l,v].sort((a,b)=>a-b):l;return true},
  grid:Z.ui.grid,
  begin,
  enough:H=>alive(H).length>=2,
  redo(H,R,w){if(w==="own")return deal(H,R);if(w==="res")return after(H,R);H.round=Math.max(0,H.round-1);if(H.du&&H.du.cell<0)return end(H,R);turn(H,R)},
  left(H,p,R){if(["lobby","done"].includes(H.phase)||!H.cells)return;const D=H.du,i=D&&D.win===undefined?D.p.indexOf(p):-1;
    if(D&&D.ask===p){D.ask=""}
    if(i>=0&&D.cell<0)return over(H,R,1-i);
    scatter(H,p,i>=0?D.p[1-i]:"");if(own(H,p).length)H.cells.forEach(c=>{if(c.o===p)c.o=alive(H)[0]});mark(H);
    if(alive(H).length<2)return end(H,R);
    if(i>=0||H.phase==="pick"&&H.at===p||H.phase==="vs"&&D&&D.p.includes(p)){H.round=Math.max(0,H.round-1);return turn(H,R)}
    if(D&&D.jd===p)judge(H)},
  away(H,p,R){if(H.du&&H.du.jd===p)judge(H);if(H.phase==="pick"&&H.at===p)H.end=Math.min(H.end,Date.now()+6000)},
  swap(H,R){if(H.phase!=="duel"||H.du.pu)return false;const D=H.du;D.c[D.w]-=Math.min(D.c[D.w]-1000,Date.now()-D.at);next(H,R);R.note("🔄 المضيف غيّر السؤال لأنه مكرر")},
  every(H,R){const now=Date.now(),D=H.du;
    if(R.late())return false;
    if(H.phase==="own"){if(now>=H.end||online(H).every(p=>full(H,p))){deal(H,R);return true}return false}
    if(H.phase==="pick"&&now>=H.end){const l=targets(H,H.at);if(!l.length)return turn(H,R),true;attack(H,R,l[rnd(l.length)]);return true}
    if(H.phase==="vs"){if(!H.goAt&&(D.p.every(p=>D.rd[p])||now>=H.end)){H.goAt=now+3400;H.end=0;return true}if(H.goAt&&now>=H.goAt){start(H,R);return true}}
    if(H.phase==="duel"){
      if(D.jd&&(H.off||[]).includes(D.jd)){judge(H);return true}
      if(D.pu&&now>=D.pu&&now<H.end){D.c[D.w]-=PASS;next(H,R);return true}
      // ننتظر شوي بعد الصفر، يمكن الجواب بالطريق
      if(now>=H.end+(D.pu||H.set.ans==="type"&&D.p[D.w]===H.host?0:900)){D.c[D.w]=0;over(H,R,1-D.w);return true}}
    if(H.phase==="res"&&now>=H.end){after(H,R);return true}},
  act(H,a,R){const D=H.du,p=a.pid;
    if(a.k==="own"){const c=chosen(H),l=a.l;if(H.phase!=="own"||a.g!==H.gid||!H.need[p]||!Array.isArray(l)||l.length>H.need[p]||new Set(l).size!==l.length||!l.every(t=>c.includes(t)))return false;H.ow[p]=l;return true}
    if(a.k==="atk"){if(H.phase!=="pick"||p!==H.at||a.r!==H.round||!targets(H,p).includes(a.c))return false;attack(H,R,a.c);return true}
    if(a.k==="rdy"){if(H.phase!=="vs"||a.r!==H.round||!D.p.includes(p)||D.rd[p])return false;D.rd[p]=1;return true}
    if(a.k==="vt"){if(H.phase!=="vs"||a.r!==H.round||D.p.includes(p)||a.v!==0&&a.v!==1)return false;D.vt[p]=a.v;return true}
    if(a.k==="go"){if(H.phase!=="res"||a.r!==H.round||D.ask!==p)return false;after(H,R,a.v?p:"");return true}
    if(H.phase!=="duel"||a.r!==H.round||a.n!==D.n||D.pu)return false;
    if(a.k==="ans"){if(H.set.ans!=="type"||p!==D.p[D.w]||typeof a.g!=="string"||!right(TP[D.t].q[D.q[0]],a.g.slice(0,60),TP[D.t].q))return false;hit(H,R,a.ms);return true}
    if(a.k==="ok"){if(H.set.ans!=="voice"||p!==(D.jd||D.p[1-D.w]))return false;hit(H,R,a.ms);return true}
    if(a.k==="pass"){if(p!==D.p[D.w]&&!(H.set.ans==="voice"&&p===(D.jd||D.p[1-D.w])))return false;skip(H,R,a.ms);return true}
    return false},
  next(H,R){if(H.phase==="res")after(H,R)},
  close(){},
  view(s,R){const me=R.me.pid,D=s.du;
    if(s.phase==="own"){const n=s.need[me]||0,c=chosen(s),sent=s.ow[me],all=online(s),dn=all.filter(p=>full(s,p)).length;if(L.og!==s.gid){L.og=s.gid;L.own=sent||[];L.oa=null}
      const cnt=`<p class="mute mid">${dn===all.length?"يلا نبدأ":`اختاروا ${dn} من ${all.length}`}</p>`;
      return`<div class="who0" style="--c:${colOf(s,me)}"><p>${!n?"قبل ما نبدأ":n>1?`لكل مربع موضوع: ${L.own.length} من ${n}`:"لمربعك"}</p><h2 class="gt">${!n?"يختارون مواضيعهم":n>1?"اختر مواضيعك":"اختر موضوعك"}</h2></div>${Z.tb(s,R,"clock")}`
        +(n?`<div class="cg ow0 ${c.length>9?"m":""}">${c.map(i=>`<button type="button" data-c="own" data-i="${i}" class="${L.own.includes(i)?"on":""}" aria-pressed="${L.own.includes(i)}">${tpic(i,"cat-pic")}<span>${TP[i].n}</span></button>`).join("")}</div>`:"")
        +(n&&full(s,me)?`<p class="mid b">✓ وصل اختيارك، وتقدر تغيّره لين يخلصون</p>`:"")+cnt}
    if(s.phase==="pick"){const mine=s.at===me,t=mine?targets(s,me):null;if(!mine||!t.includes(L.sel))L.sel=-1;const c=L.sel>=0?s.cells[L.sel]:null;
      return`<div class="who0" style="--c:${colOf(s,s.at)}"><p>${s.again?"كمّل الهجوم":"الدور على"}</p><h2 class="gt" data-live id="spin">${mine?"أنت!":nm(s,s.at)}</h2></div>${Z.tb(s,R,"clock")}`
        +floor(s,mine?{can:t,keep:me,sel:L.sel}:{hot:own(s,s.at)})
        +(mine?c?`<button type="button" class="go" data-c="atk">⚔️ هاجم ${nm(s,c.o)} في «${TP[c.t].n}»</button>`:`<p class="mid b">اختر مربع جنب أرضك تهاجمه</p>`:`<p class="mute dots mid">${nm(s,s.at)} يختار مين يهاجم</p>`)+legend(s)}
    if(s.phase==="vs"){const i=role(s),T=TP[D.t],n=[0,1].map(k=>Object.values(D.vt).filter(v=>v===k).length),v=D.vt[me];
      return`<div class="vs0">${tpic(D.t,"bg0")}<p class="pill">${D.cell<0?"مواجهة الحسم":"الموضوع"}</p><h1 class="gt">${T.n}</h1><div class="two0">${[0,1].map(k=>{const p=D.p[k];return`<div style="--c:${colOf(s,p)}"><b>${p===me?"أنت":nm(s,p)}</b><small>${k?"يدافع":"يهاجم"}${D.b[k]?" · +5 ثواني":""}</small><em>${D.rd[p]?"✓ جاهز":s.goAt?"":"يجهز"}</em></div>`}).join(`<i class="num">VS</i>`)}</div>${s.goAt?`<div class="cdn gt gd" id="cd0" data-live>3</div>`:""}</div>`
        +(i>=0?D.rd[me]||s.goAt?`<p class="mid b">${i===0?"أنت تبدأ أول، ركّز!":"خصمك يبدأ، وبعده أنت"}</p>`:`<button type="button" class="go" data-c="rdy">أنا جاهز</button><p class="mute mid">${s.set.ans==="type"?"اكتب وش بالصورة، وتنحسب لحالها أول ما تكتبها صح":D.jd?`قولها بصوتك، و${nm(s,D.jd)} يحكم`:"قولها بصوتك، وخصمك يحكم"}</p>`
        :`<div class="card"><h2 class="mid">مين بيفوز؟</h2><div class="pv">${[0,1].map(k=>`<button type="button" data-c="vt" data-v="${k}" class="${v===k?"on":""}" style="--c:${colOf(s,D.p[k])}" aria-pressed="${v===k}">${nm(s,D.p[k])}<b class="num">${n[k]}</b></button>`).join("")}</div>${D.jd===me?`<p class="mid b">🎙️ أنت الحكم: بيطلع لك الجواب، واضغط «صح» أول ما يقولها</p>`:""}</div>`)}
    if(s.phase==="duel"){const i=role(s),my=i===D.w,T=TP[D.t],j=isJ(s),vo=s.set.ans==="voice",l=D.last;
      return hud(s)+`<div class="pic0 ${T.k==="t"?"txt":""} ${D.pu?"ps":""}">${shown(s)}${D.pu?`<div class="an0"><small>الجواب</small><b>${R.esc(ansOf(s,D.q[0]))}</b></div>`:""}</div>`
        +`<div class="st0 ${D.pu?"":my?"me":i>=0?"no":"wa"}" style="--c:${colOf(s,D.p[D.w])}"><b>${D.pu?"⏭️ تخطّاها، 3 ثواني وتجي اللي بعدها":my?`<i>👈</i> دورك! <em>${askOf(s)}</em>`:i>=0?`<i>✋</i> دور ${nm(s,D.p[D.w])}`:`دور ${nm(s,D.p[D.w])}`}</b>${!D.pu&&l&&l.ok?`<span>✓ ${R.esc(ansOf(s,l.i))}</span>`:""}</div>`
        +(j&&!D.pu?`<div class="jd0"><small>الجواب</small><b>${R.esc(ansOf(s,D.q[0]))}</b><div><button type="button" class="ok0" data-c="ok">✓ قالها صح</button><button type="button" data-c="pass">تخطّى</button></div></div>`:"")
        +(vo&&my&&!D.pu?`<button type="button" class="wide" data-c="pass">تخطّى (−3 ثواني)</button>`:"")+`<div class="ho">${R.hostTools()}</div>`}
    if(s.phase==="res"){const W=D.p[D.win],Lo=D.p[1-D.win],i=role(s),v=D.vt[me],n=D.took.length;
      const t=D.cell<0?`${W===me?"فزت":nm(s,W)+" فاز"} بمواجهة الحسم!`:W===me?`خذيت ${sq(n)}!`:Lo===me?`راح عليك ${sq(n)}`:`${nm(s,W)} خذ ${sq(n)}`;
      return`<div class="rs0 ${i>=0&&W!==me?"bad":""}" style="--c:${colOf(s,W)}"><p>${D.cell<0?"":D.win===0?"الهجوم نجح ⚔️":"الدفاع صمد 🛡️"}</p><h2 class="gt">${t}</h2><p><bdi dir="ltr">${D.sc[D.win]} - ${D.sc[1-D.win]}</bdi> · باقي له ${(D.c[D.win]/1000).toFixed(1)} ث</p>${D.miss!==undefined&&D.c[1-D.win]<=0?`<p>كانت: <b>${R.esc(ansOf(s,D.miss))}</b></p>`:""}${D.out?`<p><b>${Lo===me?"طلعت من اللعبة، بس توقعاتك تنحسب":nm(s,Lo)+" طلع من اللعبة 🚪"}</b></p>`:""}${v!==undefined?`<p>${v===D.win?"توقعك صح ✓":"توقعك غلط ✕"}</p>`:""}</div>`
        +floor(s,{hot:D.took,cls:"fx"})
        +(D.ask===me?`<div class="two1"><button type="button" class="go" data-c="go" data-v="1">⚔️ كمّل الهجوم</button><button type="button" class="wide" data-c="go" data-v="0">ارتاح</button></div><p class="mute mid">${(s.stk[me]||0)>=2?"لك 5 ثواني زيادة بالمواجهة الجاية":"فوز ثاني ورا بعض يعطيك 5 ثواني زيادة"}</p>`:D.ask?`<p class="mute dots mid">${nm(s,D.ask)} يفكر: يكمّل الهجوم أو يرتاح</p>`:R.next("التالي","يكمّل"))+legend(s)}
    return fin(s,R)},
  tv:tvView,after:after2,
  click(d,b,R){const s=R.st;if(!s)return;
    if(d.c==="cell"){L.sel=+d.i;window.FX&&FX.sound("tap");return R.render()}
    if(d.c==="own"&&s.phase==="own"){const i=+d.i,n=s.need[R.me.pid];if(!n)return;window.FX&&FX.sound("tap");
      L.own=n===1?[i]:L.own.includes(i)?L.own.filter(x=>x!==i):L.own.length<n?[...L.own,i]:[...L.own.slice(1),i];
      L.oa={k:"own",g:s.gid,l:L.own};L.ot=Date.now();R.send({...L.oa});return R.render()}
    if(d.c==="atk"&&L.sel>=0){R.keep({k:"atk",c:L.sel,r:s.round});return}
    if(d.c==="rdy"){if(s.set.ans==="type"){kf.hidden=false;ki.focus()}L.rdy=s.gid+"|"+s.round;L.rt=Date.now();return R.send({k:"rdy",r:s.round})}
    if(d.c==="vt"){window.FX&&FX.sound("tap");return R.send({k:"vt",v:+d.v,r:s.round})}
    if(d.c==="go")return R.keep({k:"go",v:+d.v,r:s.round});
    if(d.c==="ok")return fire("ok");
    if(d.c==="pass")return fire("pass")},
  mute:s=>busy(s)?"الشات يفتح بعد ما تخلص دورك":""
});
function fin(s,R){const sc=s.scores,ids=Object.keys(sc).filter(p=>(s.ord||[]).includes(p)),ord=s.kd==="out"?[...alive(s).sort((a,b)=>own(s,b).length-own(s,a).length),...s.gone.slice().reverse().filter(p=>ids.includes(p))]:ids.sort((a,b)=>sc[b]-sc[a]);
  const top=s.kd==="out"?ord.slice(0,1):ord.filter(p=>sc[p]===sc[ord[0]]),pl=p=>s.kd==="out"?ord.indexOf(p)+1:ids.filter(q=>sc[q]>sc[p]).length+1,p3=ord.slice(0,3),Hh=[0,140,120,106],C=["","#ffd23f","#d9dde6","#eda768"];
  const best=o=>Object.entries(o||{}).filter(([p,v])=>v>0&&s.names[p]).sort((a,b)=>b[1]-a[1])[0],f=best(s.fan),w=best(s.wins);
  return Z.stg(`<p class="t1">${top.length>1?"رعاة الأرض":"راعي الأرض"}</p><div class="big gt gd">${top.length>2?"كلكم أبطال":top.map(p=>nm(s,p)).join(" و")}</div>${Z.img("cup","cup")}<div class="pz">${[p3[1],p3[0],p3[2]].filter(Boolean).map(p=>{const n=Math.min(3,pl(p));return`<div><div class="bk" style="--h:${Hh[n]}px;--c:${C[n]}"><b class="num">${pl(p)}</b><span>${nm(s,p)}</span><small>${sq(sc[p]||0)}</small></div></div>`}).join("")}</div>`,"fin")
    +R.awards([w&&{i:"⚔️",t:"أكثر واحد فاز بمواجهات",n:R.nameOf(w[0]),d:U.cnt(w[1],["مواجهة وحدة","مواجهتين","مواجهات","مواجهة"])},s.fast&&s.names[s.fast[0]]&&{i:"⚡",t:"أسرع جواب",n:R.nameOf(s.fast[0]),d:`${(s.fast[1]/1000).toFixed(1)} ثانية`},f&&{i:"🔮",t:"أحسن توقعات",n:R.nameOf(f[0]),d:U.cnt(f[1],["توقع واحد صح","توقعين صح","توقعات صح","توقع صح"])}])
    +R.again()+floor(s)+legend(s)}

/* ---------- الكتابة: الخانة ثابتة برا الشاشة اللي تنرسم، عشان الكيبورد يبقى مفتوح طول المواجهة ---------- */
const kf=$("kf"),ki=$("ki"),km=$("km"),app=$("app");
let seen={n:"",t:0},lastK="",sentK="";
const kOf=s=>s.gid+"|"+s.round+"|"+s.du.n;
const on=()=>{const s=R&&R.st;return s&&s.du&&s.set.ans==="type"&&role(s)>=0&&(s.phase==="duel"||s.phase==="vs"&&(s.goAt||s.du.rd[R.me.pid]||L.rdy===s.gid+"|"+s.round))?s:null};
function fire(k,g){const s=R.st;if(!s||s.phase!=="duel"||s.du.pu)return;const key=kOf(s);if(sentK===key)return;sentK=key;
  const a={k,r:s.round,n:s.du.n,ms:Math.round(performance.now()-seen.t)};if(g!==undefined)a.g=g;window.FX&&FX.sound(k==="pass"?"tap":"good");FX.buzz&&FX.buzz(15);R.keep(a)}
const myTurn=s=>s.phase==="duel"&&s.du.p[s.du.w]===R.me.pid&&!s.du.pu;
function tryIt(submit){const s=on();if(!s||!myTurn(s)||sentK===kOf(s))return;const x=ki.value.trim();if(!x)return;
  if(right(TP[s.du.t].q[s.du.q[0]],x,TP[s.du.t].q)){ki.value="";km.textContent="";return fire("ans",x)}
  if(submit){ki.value="";km.textContent=`«${R.EN(x)}» مو صح`;ki.classList.remove("shake");void ki.offsetWidth;ki.classList.add("shake");window.FX&&FX.sound("bad")}}
ki.addEventListener("input",()=>tryIt(false));
kf.addEventListener("submit",e=>{e.preventDefault();ki.focus();tryIt(true)});
// زر التخطي وزر تغيير السؤال ما ياخذون التركيز من الخانة، وإلا يتقفل الكيبورد
$("kp").addEventListener("mousedown",e=>e.preventDefault());
app.addEventListener("mousedown",e=>{if(document.activeElement===ki&&e.target.closest(".ho"))e.preventDefault()});
$("kp").addEventListener("click",()=>{const s=on();ki.focus();if(s&&myTurn(s)){ki.value="";fire("pass")}});
function form(){const s=on(),hid=!s;if(kf.hidden!==hid){kf.hidden=hid;if(hid){ki.blur();ki.value="";km.textContent=""}}
  document.documentElement.classList.toggle("typing",!hid);if(!s)return fit();const my=myTurn(s);
  kf.classList.toggle("off",!my);ki.placeholder=s.phase==="vs"?"استعد…":my?askOf(s):s.du.pu&&s.du.p[s.du.w]===R.me.pid?"ثواني…":"دور خصمك…";
  const k=kOf(s)+s.phase;if(k!==lastK){lastK=k;ki.value="";km.textContent=""}fit()}
const vv=window.visualViewport;
function fit(){const h=vv?vv.height:innerHeight,r=document.documentElement;r.style.setProperty("--vh",h+"px");const kb=document.activeElement===ki&&!kf.hidden&&h<560;if(r.classList.contains("kb")!==kb)r.classList.toggle("kb",kb);if(kb){const x=$("hud");if(x&&Math.abs(x.getBoundingClientRect().top-6)>14)scrollTo(0,scrollY+x.getBoundingClientRect().top-6)}}
if(vv)vv.addEventListener("resize",fit);addEventListener("resize",fit);document.addEventListener("focusin",()=>setTimeout(fit,50));document.addEventListener("focusout",()=>setTimeout(fit,50));

/* ---------- الحركة والوقت ---------- */
const pre={};let ak="",spinT=[];
function preload(s){const D=s.du;if(!D||TP[D.t].k==="t")return;D.q.slice(0,4).forEach(i=>{const u=src(D.t,TP[D.t].q[i]);if(!pre[u]){pre[u]=new Image();pre[u].src=u}})}
// مين دوره؟ الشاشة كلها تقولها: mt دوري (منوّرة بلوني)، ot دور خصمي (مطفية)، wt أتفرج (لون خفيف للي يلعب)
let lastT="";
function turnLook(s){const b=document.body,d=s.phase==="duel",i=role(s),w=d?s.du.w:-1;
  b.classList.toggle("mt",d&&i===w);b.classList.toggle("ot",d&&i>=0&&i!==w);b.classList.toggle("wt",d&&i<0);
  if(d)b.style.setProperty("--tc",colOf(s,s.du.p[w]));if(!d)lastT="";
  const m=document.querySelector("meta[name=theme-color]");if(m){m.dataset.o=m.dataset.o||m.content;m.content=d&&i===w?colOf(s,R.me.pid):d&&i>=0?"#05070a":m.dataset.o}}
function after2(s){
  document.body.classList.toggle("hush",busy(s));preload(s);form();
  turnLook(s);
  if(s.phase==="duel"){const k=kOf(s);if(seen.n!==k){if(role(s)>=0){const my=s.du.p[s.du.w]===R.me.pid,t=s.gid+s.round+my;if(t!==lastT){lastT=t;if(window.FX){FX.sound(my?"go":"whoosh");if(my&&FX.buzz)FX.buzz([80,50,80])}}}seen={n:k,t:performance.now()};const im=$("im");if(im&&!im.complete)im.addEventListener("load",()=>{if(seen.n===k)seen.t=performance.now()},{once:true});
    const l=s.du.last;if(s.du.n&&l&&role(s)<0&&window.FX)FX.sound(l.ok?"good":"tap");if(A.on)A.G.fromTo(app.querySelector(".pic0"),{scale:.93},{scale:1,duration:.25,ease:"back.out(2)",clearProps:"transform"})}}
  const k=[s.gid,s.phase,s.round,s.goAt?1:0].join("|");if(k===ak)return;const first=!ak;ak=k;spinT.forEach(clearTimeout);spinT=[];if(first)return;
  const q=x=>A.all(app,x);
  if(s.phase==="own"){A.pop(q(".ow0 button"),{scale:.7,duration:.35,stagger:.02});window.FX&&FX.sound("whoosh")}
  if(s.phase==="pick"){const h=$("spin"),mine=s.at===R.me.pid,end=mine?"أنت!":R.EN(R.nameOf(s.at)),l=alive(s);
    if(h&&!s.again&&A.on&&l.length>1){let t=0;for(let i=0;i<13;i++){t+=55+i*13;spinT.push(setTimeout(()=>{if(h.isConnected){h.textContent=i===12?end:R.EN(R.nameOf(l[i%l.length]));window.FX&&FX.sound("tap")}},t))}spinT.push(setTimeout(()=>{A.pop([h],{scale:.5,duration:.45});window.FX&&FX.sound(mine?"go":"good");if(mine&&FX.buzz)FX.buzz([40,40,40])},t+20))}
    else if(h)h.textContent=end;A.pop(q(".ce"),{scale:.7,duration:.35,stagger:.02})}
  if(s.phase==="vs"&&!s.goAt){A.pop(q(".vs0 h1"),{duration:.5});if(A.on){A.G.from(q(".two0>div:first-child"),{x:160,duration:.45,ease:"back.out(1.4)",clearProps:"transform"});A.G.from(q(".two0>div:last-child"),{x:-160,duration:.45,ease:"back.out(1.4)",clearProps:"transform"})}window.FX&&FX.sound("whoosh")}
  if(s.phase==="res"){const D=s.du,i=role(s),c=D.took.map(x=>app.querySelector(`.ce[data-i="${x}"]`)).filter(Boolean);
    if(A.on&&c.length){const old=colOf(s,D.p[1-D.win]);c.forEach((x,n)=>{const nw=x.style.getPropertyValue("--c");x.style.setProperty("--c",old);A.G.timeline({delay:.5+n*.12}).to(x,{rotationY:90,scale:1.12,duration:.2,ease:"power2.in",onComplete(){x.style.setProperty("--c",nw);window.FX&&FX.sound("tap")}}).to(x,{rotationY:0,scale:1,duration:.4,ease:"back.out(2)",clearProps:"transform"})})}
    A.pop(q(".rs0 h2"),{duration:.5});window.FX&&FX.sound(i<0?"good":D.p[D.win]===R.me.pid?"win":"bad")}
  if(s.phase==="done"){Z.ui.move(s,app);window.FX&&FX.sound("win");if((s.scores[R.me.pid]||0)>=Math.max(...Object.values(s.scores))&&FX.confetti)FX.confetti()}}
let lastS="";
setInterval(()=>{const s=R&&R.st;
  // اختياره ما وصل المضيف؟ نعيده
  if(s&&s.phase==="own"&&L.oa&&L.oa.g===s.gid&&String(s.ow[R.me.pid]||"")!==String(L.oa.l)&&Date.now()-L.ot>2500){L.ot=Date.now();R.send({...L.oa})}
  if(!s||!s.du){if(!kf.hidden)form();return}
  const now=Date.now()+(R.isHost?0:R.L.off);
  // «جاهز» ما وصل المضيف؟ نعيده
  if(s.phase==="vs"&&!s.goAt&&L.rdy===s.gid+"|"+s.round&&!s.du.rd[R.me.pid]&&Date.now()-L.rt>2500){L.rt=Date.now();R.send({k:"rdy",r:s.round})}
  if(s.phase==="vs"&&s.goAt){const e=$("cd0"),n=String(Math.max(1,Math.min(3,Math.ceil((s.goAt-now)/1000))));if(e&&e.textContent!==n){e.textContent=n;window.FX&&FX.sound("tap");if(A.on)A.G.fromTo(e,{scale:1.6},{scale:1,duration:.4,ease:"back.out(2)",clearProps:"transform"})}}
  if(s.phase==="duel"){const w=s.du.w,ms=sentK===kOf(s)&&!s.du.pu?null:Math.max(0,s.end-now),b=app.querySelector(`[data-ck="${w}"]`),u=app.querySelector(`[data-cb="${w}"]`);
    if(ms!==null&&b){b.textContent=(ms/1000).toFixed(1);u.style.width=Math.min(100,ms/(s.set.dur*10))+"%";b.parentNode.classList.toggle("low",ms<6000);const n=secs(ms)+"|"+w;if(n!==lastS){lastS=n;if(ms<5500&&ms>0&&window.FX)FX.sound("tap")}}}
  if(!kf.hidden&&(!on()||!app.querySelector("#hud,.vs0")))form()},100);
Z.bind(R);

/* ---------- شاشة العرض: الصورة بدون جوابها، والجواب يطلع بعد ما تنحل ---------- */
function tvView(s){
  const D=s.du,bg="ardi/art/stage",v={bg,k:[s.phase,s.gid,s.round].join(),tag:s.tb?"مواجهة الحسم ⚔️":s.total?`مواجهة ${s.round} من ${s.total}`:`باقي ${alive(s).length}`};
  if(s.phase==="lobby")return{bg};
  const N=p=>s.names[p]||"لاعب",fl=o=>({r:rowsOf(s.cells.length),c:s.cells.map((c,i)=>({t:TP[c.t].n,n:N(c.o),c:colOf(s,c.o),a:"shared/cat-art/"+TP[c.t].a,h:o&&o.includes(i)?1:0}))});
  const lg=alive(s).map(p=>[p,own(s,p).length]).sort((a,b)=>b[1]-a[1]).map(([p,n])=>Object.assign(TV.one(s,p),{v:String(n),c:colOf(s,p)}));
  if(s.phase==="own"){const l=online(s);return Object.assign(v,{tag:"قبل ما نبدأ",dark:1,art:"ardi/art/floor",big:"اختاروا مواضيعكم",sub:"كل واحد من جواله",cnt:[l.filter(p=>full(s,p)).length,l.length,"اختاروا"],ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000})}
  if(s.phase==="pick")return Object.assign(v,{kick:s.again?"كمّل الهجوم":"الدور على",big:N(s.at),floor:fl(own(s,s.at)),rows:lg,ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000});
  const T=D&&TP[D.t],ck=D&&D.p.map((p,i)=>({n:N(p),c:colOf(s,p),ms:Math.max(0,Math.round(s.phase==="duel"&&D.w===i?s.end-Date.now():D.c[i])),on:s.phase==="duel"&&D.w===i?1:0,x:D.sc[i]}));
  if(s.phase==="vs")return Object.assign(v,{k:v.k+(s.goAt?1:0),dark:1,art:"shared/cat-art/"+T.a,big:T.n,sub:`${N(D.p[0])} ضد ${N(D.p[1])}`},s.goAt?{cd:1,ms:Math.max(1,s.goAt-Date.now())}:{cnt:[D.p.filter(p=>D.rd[p]).length,2,"جاهز"]});
  if(s.phase==="duel"){const q=T.q[D.q[0]];if(!q)return v;return Object.assign(v,{tag:T.n,clk:{l:ck,t:s.set.dur*1000}},T.k==="t"?{big:q[0]}:{img:"ardi/i/"+q[0],imgb:1},D.q[1]!==undefined&&T.k!=="t"?{pre:"ardi/i/"+T.q[D.q[1]][0]}:{},D.pu?{ans:q[1]}:{})}
  if(s.phase==="res")return Object.assign(v,{kick:D.cell<0?"":D.win===0?"الهجوم نجح ⚔️":"الدفاع صمد 🛡️",big:D.cell<0?N(D.p[D.win])+" فاز بالحسم!":`${N(D.p[D.win])} خذ ${sq(D.took.length)}`,floor:fl(D.took),rows:lg});
  const w=TV.win(s,s.scores);if(s.kd==="out"&&alive(s).length===1)w.win.t="فاز "+N(alive(s)[0]);(w.win.pod||[]).forEach(p=>p.x=sq(p.v));return w}
window.Ardi={right,near,rowsOf,targets,TP,get R(){return R}}; // للاختبار
})();
