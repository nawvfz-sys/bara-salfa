/* محرك الجولات: سؤال ورا سؤال، فردي أو فريقين، فوق shared/room.js.
   فيه 3، 2، 1 قبل كل سؤال، وسؤال الذهب، وجولات الحسم لو تعادلوا، وكل الشاشات المشتركة. يستخدمه: أسرع إجابة، قدّرها، التلميحات، جاوب عنه، دقّق.

   Rounds.start({ id,key,name,tag,art,rules,min,max,  مثل Room.start
     data          {cats:[[id,إيموجي,اسم]],q:[[فئة,صعوبة,…]]} لو فيها فئات، وتضيف خيارات الفئات والصعوبة لحالها
     bank,fill(d)  (اختياري) البنك ينزل بعد الصفحة: <link id="bank" href="data.js"> وbank اسم متغيره في window، وfill يعبّيه في data أول ما يوصل. مافي داعي له قبل كذا إلا عند المضيف
     extraQ        كم سؤال عند اللعبة زيادة على data، تطلع بس لو كل الفئات وكل الصعوبات
     noAll:[id]    فئات ما تطلع إلا لو اختاروها
     n,dur         [القيمة الأولى, الخيارات]
     late:0.5      زر «كمّلوا بدون الباقين» للمضيف بالفردي بس: لو أكثرهم جاوبوا وباقي أقل من هالنسبة من الوقت، ولو نصهم فنصها
     cap:1         بالفرق: قائد كل فريق يرسل عنهم، ويتبدل كل جولة
     minTeam       أقل عدد بكل فريق
     tie:0         بدون جولات حسم للأفراد
     set           إعدادات زيادة (القيم الأولى)، extra(s,R) أزرارها، cfg(H,k,v,R)
     prep(H,R)     يختار السؤال: H.qq للكل، وR.S.x السر. false لو ما بقى
     before(H,R)   (اختياري) مرحلة قبل الجواب. true لو فتحت مرحلة
     ended(H,R)    (اختياري) خلصت المرحلة اللي قبل الجواب
     valid(H,p,v)  يفحص الجواب
     score(H,R,a)  يرجع {p:{pid:نقاط}, t:[أ,ب] اختياري}، ويحط اللي ينعرض في H.rv
     q(s,R)        بطاقة السؤال، in(s,R) مكان الجواب، rev(s,R) شاشة الكشف، phase(s,R) شاشة مرحلة before
     click,submit,mute,awards(s,R),result(s,R)
     rpt(s,R)      (اختياري) زر بلاغ على السؤال بعد الكشف: يرجّع {id,q,a,lv,no} مثل Report.btn، والصفحة تحمّل shared/report.js
     tv(s,R)       شاشة العرض: يرجع اللي يخص اللعبة في play وreveal ومرحلة before (shared/tv.js). العد والفرق والترتيب والنهاية جاهزة هنا
     ui            (اختياري) شكل خاص للعبة: hero(R), settings(s,R,قطع), lobby(s,R), cd(s,R,ms), timer(s,R), tie(s,R), finale(s,R), move(s,app)
   })
   غيّر السؤال: زر المضيف يطلع لحاله. الغرف هذي كلها غرف أصحاب بكود. */
(function(){
"use strict";
const A=window.Arena,CD=3000,TN=["الأحمر","الأزرق"];
window.Party&&Party.names&&Party.names(TN); // أسماء فرق الجَمعة
const TC=[{n:TN[0],c:"#e2462f"},{n:TN[1],c:"#2f6fe2"}]; // لون الفريقين على شاشة العرض
const num=(v,c)=>A.num(v,c),fmt=n=>(+n).toLocaleString("en-US",{maximumFractionDigits:2});
// الحركات الدايمة تكمل من نفس مكانها حتى لو انرسمت الشاشة من جديد
const spin=()=>`<div class="rays" style="animation-delay:-${(Date.now()/1000%90).toFixed(1)}s"></div>`;
const bst=(cls,inner)=>`<div class="bst ${cls||""}">${spin()}${inner}</div>`;
const art=(n,w,c)=>n?A.art("../game-art/"+n,w,c):"";
const teams=s=>s.set.mode==="teams"||!!s.set.vs;
const tOf=(s,p)=>{const x=s.players.find(y=>y.pid===p);return x&&(x.team===0||x.team===1)?x.team:null};
const mem=(s,t)=>s.players.filter(x=>x.team===t).map(x=>x.pid);
const small=H=>{const c=[0,1].map(t=>mem(H,t).length);return c[0]<=c[1]?0:1};
const deal=(H,R)=>R.shuffle(H.players).forEach((x,i)=>{x.team=i%2});
const tag=t=>`<span class="tn t${t}">${TN[t]}</span>`;
const plus=n=>`<bdi dir="ltr">+${fmt(n)}</bdi>`;
const cnt=(n,a)=>n===1?a[0]:n===2?a[1]:n+" "+(n<11?a[2]:a[3]);

const UI={num,fmt,bst,art,teams,tOf,mem,small,deal,tag,plus,cnt,TN,
  hero:(G)=>()=>bst("hero",`${art(G.art,230,"cut")}<h1 class="out">${G.name}</h1>`)+`<p class="tagl">${G.tag}</p>`,
  timer(s,R){if(!s.end)return"";const ms=R.left();return`<div class="tbar ${ms<5500?"hot":""}"><b class="num" data-tm>${Math.ceil(ms/1000)}</b><span><i data-tb style="transform:translateX(${Math.max(0,100-ms/(s.dur*10)).toFixed(1)}%)"></i></span></div>`},
  tug(s,R){const[a,b]=s.ts||[0,0],w=a+b?Math.max(37,Math.min(63,a/(a+b)*100)):50,me=tOf(s,R.me.pid);
    return`<div class="hudt" style="--w:${w.toFixed(0)}%"><div><b class="num">${fmt(a)}</b><span>${TN[0]}${me===0?"<small>فريقك</small>":""}</span></div><div><b class="num">${fmt(b)}</b><span>${TN[1]}${me===1?"<small>فريقك</small>":""}</span></div></div>`},
  pips(s){if(s.tb||!s.total||s.total>15||!s.round)return"";return`<div class="pps" aria-hidden="true">${Array.from({length:s.total},(_,i)=>`<i class="${i+1<s.round?"on":i+1===s.round?"now":""}"></i>`).join("")}</div>`},
  // تقسيم الفرق باللوبي. كل واحد ينقل نفسه، والمضيف ينقل أي أحد
  split(s,R){return`<div class="card"><div class="top"><h2>الفرق</h2>${R.isHost?`<button class="x" data-c="shuf">🔀 وزّع</button>`:""}</div><div class="tms">${[0,1].map(t=>`<div><b>${TN[t]}</b>${s.players.filter(x=>x.team===t).map(x=>{const can=R.isHost||x.pid===R.me.pid;return`<button data-c="mv" data-team="${R.esc(x.pid)}" ${can?"":"disabled"} aria-label="انقل ${R.esc(x.name)} للفريق الثاني">${R.esc(x.name)}${can?" ⇄":""}</button>`}).join("")}</div>`).join("")}</div></div>`},
  teamAct(H,a){if(a.k!=="team"||H.phase!=="lobby")return false;const x=H.players.find(y=>y.pid===(a.pid===H.host?a.p:a.pid));if(!x)return false;x.team=a.t?1:0;return true},
  teamClick(d,R){if(d.c==="shuf"&&R.isHost){deal(R.H,R);R.commit();return true}
    if(d.c==="mv"){const t=tOf(R.st,d.team);R.send({k:"team",p:d.team,t:t?0:1});return true}},
  board(s,R){const ps=s.ps||{};return`<div class="card"><h2>نقاط اللاعبين</h2><ul class="list">${s.players.filter(x=>x.pid!==s.pr).map(x=>[x,ps[x.pid]||0]).sort((a,b)=>b[1]-a[1]).map(([x,v],i,l)=>`<li><span class="av">${l.findIndex(y=>y[1]===v)+1}</span><span class="nm">${R.esc(x.name)}${x.pid===R.me.pid?'<span class="you">أنت</span>':""}</span>${x.team===0||x.team===1?tag(x.team):""}<span class="pts">${fmt(v)}</span></li>`).join("")}</ul></div>`},
  // شاشة العرض: عمود الفرق، ونهاية ألعاب الفرق
  tvTeams:(s,o)=>TV.teams(s,TC,s.ts,o),
  tvEnd(s,bg){const[a,b]=s.ts,w=a===b?-1:a>b?0:1;
    return{tag:"النتيجة",bg,win:{t:w<0?"تعادل!":"فاز "+TN[w]+"!",s:w<0?"":TV.names(s,mem(s,w)),pod:[0,1].sort((x,y)=>s.ts[y]-s.ts[x]).map(t=>({n:TN[t],c:TC[t].c,v:s.ts[t]}))},rows:TV.rank(s,Object.fromEntries(s.players.filter(x=>x.pid!==s.pr).map(x=>[x.pid,(s.ps||{})[x.pid]||0])))}},
  // نهاية اللعبة: منصة للأفراد، أو الفريق الفايز
  finale(s,R,G,img){
    const e=R.esc;
    if(teams(s)){const[a,b]=s.ts,w=a===b?null:a>b?0:1;
      return bst(w==null?"dk":"t"+w,`${art(G.art,200,"cut")}<div class="big out">${w==null?"تعادل!":`فاز ${TN[w]}! 🏆`}</div><p><span class="pill" dir="ltr">${num(fmt(b))} - ${num(fmt(a))}</span></p><p>${w==null?"":mem(s,w).map(p=>e(R.nameOf(p))).join("، ")}</p>`)}
    const rows=Object.entries(s.scores||{}).filter(([,v])=>v>0).sort((x,y)=>y[1]-x[1]);
    if(!rows.length)return bst("dk",`${art(G.art,180,"cut")}<div class="big out">محد جاب نقاط 🤷</div>`);
    const top=rows.filter(r=>r[1]===rows[0][1]),place=v=>rows.filter(r=>r[1]>v).length+1,H=[0,150,112,84],C=["","#ffc93c","#d9dde6","#eda768"];
    const p3=rows.slice(0,3),ord=[p3[1],p3[0],p3[2]].filter(Boolean);
    return bst("",`<p><span class="pill">${top.length>1?"تعادل!":"الفايز"}</span></p><div class="big out">${top.length>3?"كلكم أبطال":top.map(r=>e(R.nameOf(r[0]))).join(" و")}</div>${top.length>3?`<p>${top.map(r=>e(R.nameOf(r[0]))).join("، ")}</p>`:""}${art(G.art,130,"sm")}<div class="pod">${ord.map(([p,v])=>{const k=Math.min(3,place(v));return`<div style="--h:${H[k]}px;--c:${C[k]}"><b class="num">${place(v)}</b><span>${e(R.nameOf(p))}</span><small>${fmt(v)}</small></div>`}).join("")}</div>`)}
};

function start(G){
  const X=G.ui||{},D=G.data,cats=D?D.cats:[],nDef=G.n||[10,[5,8,10,15,20]],dDef=G.dur||[20,[10,20,30]];
  // بنك الأسئلة: المضيف بس اللي يقراه، فما نوقف الصفحة عليه. ينزل على طول، إلا اللي داخل بكود فبعد ما تهدا صفحته (عشان لو صار هو المضيف ما ينتظر). ولو فشل أو علّق أو جا ناقص نطلبه من جديد
  const bk=G.bank&&document.getElementById("bank"),t0=Date.now();let ready=!bk,tries=0,due=0;
  if(!bk&&G.bank&&window[G.bank])G.fill(window[G.bank]); // صفحة فيها <script src="data.js"> القديم
  function bank(){const n=Date.now();if(ready||!RR||n<due||!tries&&!RR.isHost&&RR.code&&(document.readyState!=="complete"||n-t0<4000))return;
    const s=document.createElement("script"),bad=()=>{due=Math.min(due,Date.now()+3000)};
    s.src=bk.href+(tries++?"&r="+n:"");due=n+30000*tries;s.onerror=bad;
    s.onload=()=>{const d=window[G.bank];if(ready)return;if(!d||!(d.q||d).length)return bad();G.fill(d);ready=true;if(RR.isHost&&RR.st&&RR.st.phase==="lobby")RR.render()};document.head.append(s)}
  const WB="ننزّل الأسئلة، لحظة…";
  const pr=H=>H.players.filter(x=>x.pid!==H.pr);
  const can=H=>{const ps=pr(H).filter(x=>!teams(H)||x.team===0||x.team===1).map(x=>x.pid);return H.who&&!teams(H)?ps.filter(p=>H.who.includes(p)):ps};
  const isGold=s=>!s.tb&&s.round===s.gr;
  // أرقام الأسئلة المسموحة حسب الفئات والصعوبة. لو الاختيار ضيّق مرة نوسّع الصعوبة
  function pool(H){const c=H.set.cats||[],f=d=>{const o=[];D.q.forEach((q,i)=>{if(!q.off&&(c.length?c.includes(q[0]):!(G.noAll||[]).includes(q[0]))&&(!d||q[1]===d))o.push(i)});return o};const a=f(H.set.diff);return a.length?a:f(0)}
  // keep: نفس الجولة بسؤال ثاني، فالقائد ما يتغير إلا لو طلع
  function caps(H,keep){if(keep&&H.cap&&[0,1].every(t=>mem(H,t).includes(H.cap[t])&&!(H.off||[]).includes(H.cap[t])))return;if(!keep)H.ci=(H.ci||0)+1;H.cap=[0,1].map(t=>{const m=mem(H,t).filter(p=>!(H.off||[]).includes(p)),l=m.length?m:mem(H,t);return l.length?l[H.ci%l.length]:null})}
  const answerers=H=>G.cap&&teams(H)?H.cap.filter(Boolean):G.who?G.who(H,can(H)):can(H);
  function ask(H,R,keep){
    // صار مضيف وبنكه ما وصل: العد ينتظر، وأول ما يوصل نسأل (every)
    if(!ready){R.show("cd");H.goAt=Date.now()+CD;H.nb={t:H.goAt,k:keep};return R.note(WB)}
    H.rv=null;H.delta={};H.td=[0,0];H.fix={};H.scored=0;R.S.x=null;
    if(G.cap&&teams(H))caps(H,keep);
    if(G.prep(H,R)===false)return R.show("done"),false;
    R.show("cd");H.goAt=Date.now()+CD+(isGold(H)?1300:0)}
  function open(H,R){R.open("play",G.time?G.time(H):H.set.dur,answerers(H))}
  function apply(H,R){
    if(H.scored){if(teams(H)){H.ts=H.ts.map((v,i)=>v-H.td[i]);for(const p in H.delta)H.ps[p]-=H.delta[p]}else for(const p in H.delta)H.scores[p]-=H.delta[p]}
    const r=G.score(H,R,R.S.a),k=isGold(H)?2:1,d={};for(const p in r.p)d[p]=r.p[p]*k;H.scored=1;
    if(teams(H)){const t=r.t||[0,1].map(i=>Object.keys(d).reduce((n,p)=>n+(tOf(H,p)===i?r.p[p]:0),0));H.td=t.map(v=>v*k);H.ts=H.ts.map((v,i)=>v+H.td[i]);H.delta=d;for(const p in d)H.ps[p]=(H.ps[p]||0)+d[p]}
    else R.add(d)}
  function finish(H,R){
    if((H.tb||0)<3&&(teams(H)||G.tie!==0)){
      if(teams(H)){if(H.ts[0]===H.ts[1]){H.tb=(H.tb||0)+1;return R.show("tie")}}
      else{const l=pr(H).map(x=>x.pid),m=Math.max(0,...l.map(p=>H.scores[p]||0)),w=l.filter(p=>(H.scores[p]||0)===m);if(m>0&&w.length>1){H.who=w;H.tb=(H.tb||0)+1;return R.show("tie")}}}
    R.show("done")}
  const again=(H,R,t)=>{if(["cd","play","reveal"].includes(H.phase)||H.phase===H.mid){ask(H,R,1);R.note(t)}};
  const late=(s,R)=>{const n=(s.inr||[]).filter(p=>s.done[p]).length;return!!(G.late&&R.isHost&&s.phase==="play"&&!teams(s)&&n*2>=s.inr.length&&n<s.inr.length&&R.left()<s.dur*1000*G.late*(n*2>s.inr.length?1:.5))};
  // بلاغ على السؤال بعد كشف الجواب (shared/report.js، اللعبة تناديه). rpt(s,R) يرجّع {id,q,a,lv,no} أو null
  const rpt=(s,R)=>{const o=G.rpt&&window.Report&&G.rpt(s,R);return o?Report.btn(Object.assign({g:G.id},o)):""};
  const L={k:""},mute=G.mute||(s=>s.phase==="play"?"الشات يفتح بعد كشف الجواب":"");

  const RR=Room.start({
    id:G.id,key:G.key,name:G.name,min:G.min||2,max:G.max||30,tag:G.tag,rules:G.rules,morph:1,hero:X.hero||UI.hero(G),top:X.top,grid:X.grid,waiting:X.waiting,
    took:G.took,
    head:s=>s.phase==="done"?"النتيجة":s.tb?"جولة حسم ⚔️":`${s.round} من ${s.total}`,
    init(H,R){H.set=Object.assign({mode:"solo",n:nDef[0],dur:dDef[0],gold:1,cats:[],diff:0},G.set);H.ts=[0,0];H.players.forEach(x=>{x.team=0});G.init&&G.init(H,R)},
    join(H,p){H.players.find(x=>x.pid===p).team=small(H)},
    enough:H=>pr(H).length>=2&&!(teams(H)&&[0,1].some(t=>!mem(H,t).length)),
    redo(H,R){G.redo&&G.redo(H,R);if(H.tb&&!teams(H)&&H.who.length<2)return R.show("done");ask(H,R)},
    left(H,p,R){
      if(H.who)H.who=H.who.filter(x=>x!==p);
      if(H.phase==="lobby"||H.phase==="done")return;
      if(pr(H).length<2||teams(H)&&[0,1].some(t=>!mem(H,t).length))return R.few()
      if(H.cap&&H.cap.includes(p)){const t=H.cap.indexOf(p);H.cap[t]=mem(H,t)[0]||null;if(H.key&&H.phase==="play"&&H.cap[t])H.inr.push(H.cap[t])}
      if(H.tb&&!teams(H)&&H.who.length<2&&H.phase!=="reveal")return R.show("done");
      G.left&&G.left(H,p,R,t=>again(H,R,t))},
    away(H,p,R){G.left&&G.left(H,p,R,t=>again(H,R,t))},
    settings(s,R){const st=s.set;
      const chips=()=>!ready?`<p class="mute">${WB}</p>`:`${Cats.sum(st.cats.length,pool(s).length+(st.cats.length||st.diff?0:G.extraQ||0),"q")}<div class="cg"><button data-c="cat" data-v="" data-all class="${st.cats.length?"":"on"}"><span>الكل</span></button>${cats.map(c=>`<button data-c="cat" data-v="${c[0]}" class="${st.cats.includes(c[0])?"on":""}" aria-pressed="${st.cats.includes(c[0])}">${Cats.in(c[2])}</button>`).join("")}</div>`;
      if(X.settings)return X.settings(s,R,{chips,nDef,dDef,catN:st.cats.length?cnt(st.cats.length,["فئة وحدة","فئتين","فئات","فئة"]):"كلها"});
      return`<label>طريقة اللعب</label>${R.seg("mode",[["solo","كل واحد لحاله"],["teams","فريقين"]])}${G.extra?G.extra(s,R):""}
${G.noN&&G.noN(s)?"":`<label>عدد الأسئلة</label>${R.seg("n",nDef[1].map(v=>[v,v]))}`}
${G.noDur?"":`<label>${G.durName||"وقت الجواب"}</label>${R.seg("dur",dDef[1].map(v=>[v,v+" ث"]))}`}
${D&&!(G.noCats&&G.noCats(s))?`${G.noDiff?"":`<label>الصعوبة</label>${R.seg("diff",[[0,"منوّع"],[1,"سهل"],[2,"وسط"],[3,"صعب"]])}`}
<details class="more"><summary>الفئات: ${st.cats.length?cnt(st.cats.length,["فئة وحدة","فئتين","فئات","فئة"]):"كلها"} ▾</summary>${chips()}</details>`:""}
<label>سؤال الذهب ⭐ نقاطه دبل</label>${R.seg("gold",[[1,"مرة وحدة"],[0,"بدون"]])}`},
    cfg(H,k,v,R){if(k==="mode"&&v==="teams"&&[0,1].some(t=>!mem(H,t).length))deal(H,R);return G.cfg&&G.cfg(H,k,v,R)},
    block(s){const m=G.minTeam||1;if(teams(s)&&[0,1].some(t=>mem(s,t).filter(p=>!s.set.vsHost||p!==s.host).length<m))return m>1?`كل فريق يحتاج ${cnt(m,["لاعب","لاعبين","لاعبين"])} على الأقل`:"كل فريق يحتاج لاعب على الأقل";return G.block&&G.block(s)||(ready||!RR.isHost?"":WB)},
    lobby:(s,R)=>X.lobby?X.lobby(s,R):teams(s)?UI.split(s,R):"",
    begin(H,R){H.ts=[0,0];H.td=[0,0];H.ps={};H.tb=0;H.who=null;H.mid=G.mid||"";H.ci=R.rnd(9);H.total=H.set.n;H.pr=null;G.begin&&G.begin(H,R);
      H.gr=H.set.gold&&H.total>=4?2+R.rnd(H.total-1):0;H.round=1;ask(H,R)},
    swap(H,R){if(!["cd","play"].includes(H.phase)&&H.phase!==H.mid)return false;if(G.canSwap&&!G.canSwap(H,R))return false;ask(H,R,1);R.note("🔄 المضيف غيّر السؤال لأنه مكرر")},
    every(H,R){
      // القائد انقطع وما أرسل: واحد متصل من فريقه يصير القائد
      if(G.cap&&teams(H)&&H.phase==="play"&&H.cap){let ch=0;H.cap.forEach((c,t)=>{if(!c||H.done[c]||!(H.off||[]).includes(c))return;const m=mem(H,t).find(p=>!(H.off||[]).includes(p));if(m){H.cap[t]=m;H.inr=H.inr.map(p=>p===c?m:p);ch=1}});if(ch)return true}
      if(H.phase==="cd"&&H.nb&&H.nb.t===H.goAt){if(!ready)return;ask(H,R,H.nb.k);return true}
      if(H.phase==="cd"&&Date.now()>=H.goAt){if(!(G.before&&G.before(H,R)))open(H,R);return true}
      if(H.midAt&&H.phase===H.mid&&Date.now()>=H.midAt){H.midAt=0;open(H,R);return true}},
    sub(H,p,v,R){if(H.phase==="play"||H.phase===H.mid)return G.valid(H,p,v,R)},
    act(H,a,R){if(UI.teamAct(H,a))return true;return G.act&&G.act(H,a,R)},
    close(H,R){
      if(H.phase===H.mid){if(G.ended(H,R)==="ask")ask(H,R);else open(H,R);return}
      if(H.phase!=="play")return;H.miss={};(H.inr||[]).forEach(p=>{if(!H.done[p])H.miss[p]=1});apply(H,R);R.show("reveal")},
    next(H,R){
      if(H.phase==="tie")return void ask(H,R);
      if(H.phase!=="reveal")return;
      if(H.tb||H.round>=H.total)return finish(H,R);
      H.round++;ask(H,R)},
    view(s,R){
      const e=R.esc,me=R.me.pid,t=tOf(s,me),tm=teams(s);
      const hud=()=>{if(tm)return UI.tug(s,R)+UI.pips(s);const l=[...new Set([...pr(s).map(x=>x.pid),...Object.keys(s.scores||{})])].filter(p=>p!==s.pr).map(p=>s.scores[p]||0),v=s.scores[me]||0;
        return(s.pr===me?"":`<div class="huds"><div><small>نقاطك</small><b class="num" data-n="${v}">${fmt(v)}</b></div><div><small>ترتيبك</small><b class="num">${l.filter(x=>x>v).length+1}</b></div></div>`)+UI.pips(s)};
      const tools=o=>R.hostTools(Object.assign({swap:G.swapT},o));
      if(s.phase==="cd"){const g=isGold(s),ms=s.goAt-(Date.now()+(R.isHost?0:R.L.off));
        if(X.cd)return X.cd(s,R,ms)+(G.pre?G.pre(s,R):"")+tools();
        return bst(g?"gold":s.tb?"dk":"",`<div class="cdw"><p><span class="pill">${s.tb?"جولة حسم":g?"سؤال الذهب":`السؤال ${s.round}`}</span></p>${g?`<div class="big out g">النقاط دبل ×2</div>`:""}<div class="cdn out" data-cd>${Math.min(3,Math.max(1,Math.ceil(ms/1000)))}</div>${s.tb&&s.who&&!tm?`<p>${s.who.map(p=>e(R.nameOf(p))).join(" ضد ")}</p>`:""}${G.cap&&tm&&s.cap?`<p>القائد يرسل عن فريقه: ${s.cap.filter(Boolean).map(p=>e(R.nameOf(p))).join(" و")}</p>`:""}</div>`)+(G.pre?G.pre(s,R):"")+tools()}
      if(s.phase===s.mid)return hud()+G.phase(s,R)+tools();
      if(s.phase==="play"){
        const did=R.sent!==undefined||s.done[me],n=s.inr.filter(p=>s.done[p]).length,cap=G.cap&&tm;
        const wait=s.pr===me?"أنت تقدّم":cap&&t!=null&&s.cap[t]!==me&&!s.done[s.cap[t]]?`تشاوروا، و${e(R.nameOf(s.cap[t]))} يرسل جوابكم`:s.who&&!tm&&!s.who.includes(me)?"جولة حسم بين المتعادلين، تفرّج 🍿":!R.inRound?G.sit&&G.sit(s,R)||(cap?"وصل جواب فريقكم ✓":"بتدخل معهم السؤال الجاي"):"";
        const inp=G.in(s,R,{did,can:R.inRound&&!did});
        return hud()+G.q(s,R)+(X.timer||UI.timer)(s,R)+inp+`<div class="sent">${did&&R.inRound?`${G.sentT||"وصل جوابك ✓"} `:wait?wait+" ":""}<span class="mute">أرسل ${n} من ${s.inr.filter(p=>s.done[p]||!(s.off||[]).includes(p)).length}</span></div>${s.inr.length<=10?`<div class="done8">${s.inr.map(p=>`<span class="${s.done[p]?"y":""}">${s.done[p]?"✓ ":window.Live?Live.mark(s,p):""}${e(R.nameOf(p))}</span>`).join("")}</div>`:""}`+tools({force:s.pr===me?"اكشف الجواب الحين":late(s,R)?"كمّلوا بدون الباقين":""})}
      if(s.phase==="reveal"){
        const last=s.tb||s.round>=s.total,d=s.delta[me],v=tm&&t!=null?s.td[t]:d,played=s.inr.includes(me)||d!==undefined||tm&&t!=null&&!s.pr;
        const rb=!played?"":bst("rb "+(v>0?"ok":"no"),G.result&&G.result(s,R,v)||`<div class="big out">${v>0?plus(v):tm?"0":s.miss&&s.miss[me]?"ما جاوبت ⏰":"غلط"}</div>${tm?`<p>${v>0?"لفريقك":"فريقك ما أخذ نقاط"}</p>`:""}`);
        return hud()+G.q(s,R)+rb+G.rev(s,R)+rpt(s,R)+R.next(last?"النتيجة":"السؤال الجاي")+(tm?`<details class="more"><summary>نقاط اللاعبين ▾</summary>${UI.board(s,R)}</details>`:R.scores())}
      if(s.phase==="tie")return X.tie?X.tie(s,R)+R.next("ابدأ جولة الحسم","يبدأ جولة الحسم"):bst("dk",`<div class="cdw">${art(G.art,150,"sm")}<div class="big out g">تعادل! ⚔️</div><p>${tm?"الفريقين متساوين، وسؤال واحد يحسمها":s.who.map(p=>e(R.nameOf(p))).join(" و")+" متساوين، وسؤال يحسمها"}</p></div>`)+R.next("ابدأ جولة الحسم","يبدأ جولة الحسم");
      return(X.finale||UI.finale)(s,R,G)+(G.awards?R.awards(G.awards(s,R)):"")+R.again()+(tm?UI.board(s,R):R.scores("النتيجة النهائية"))},
    after(s,R){
      document.body.classList.toggle("hush",!!mute(s)); // الشات مقفل وقت الجواب، فزره ما يغطي الخيارات
      const app=document.getElementById("app"),k=s.gid+"|"+s.phase+"|"+(s.key||"")+s.round+(s.tb||"")+(s.phase==="cd"?s.goAt:"");if(k===L.k)return;const old=L.k;L.k=k;if(!old)return;
      if(s.phase==="play"){A.pop(A.all(app,".qq"),{scale:.8,duration:.35});A.rise(A.all(app,".ops>*,form.card,.rise"))}
      if(s.phase==="reveal"){A.pop(A.all(app,".rb .big"),{duration:.5});A.rise(A.all(app,".anb,.rw,.o"));const x=app.querySelector("[data-n]"),d=s.delta[R.me.pid]||0;if(x&&d&&A.on){const v=+x.dataset.n,o={v:v-d};A.G.to(o,{v,duration:.8,delay:.3,ease:"power2.out",onUpdate(){x.textContent=fmt(Math.round(o.v))}})}
        const w=teams(s)?s.td[tOf(s,R.me.pid)]:d;window.FX&&FX.sound(w>0?"good":"bad")}
      if(s.phase==="done"){A.rise(A.all(app,".pod>div"),{y:120,stagger:.18,duration:.6});A.pop(A.all(app,".bst .big"),{delay:.2})}
      X.move&&X.move(s,app,R);G.after&&G.after(s,R)},
    submit(f,R){G.submit&&G.submit(f,R)},
    // شاشة العرض. نعطيها أشياء محددة بالاسم، ولا شي من R.S
    tv(s,R){
      const tm=teams(s),g=isGold(s),ids=pr(s).map(x=>x.pid),inr=s.inr||[],f=p=>(s.phase==="play"||s.phase===s.mid)&&inr.includes(p)?{s:s.done[p]?1:0}:{};
      const v={k:[s.phase,s.key,s.round,s.tb||0,s.phase==="cd"?s.goAt:""].join(),tag:s.tb?"جولة حسم":`${G.tvQ||"السؤال"} ${s.round} من ${s.total}`,bg:G.id+"/art/stage"};
      if(tm)v.teams=UI.tvTeams(s,{f,not:p=>p===s.pr,x:t=>s.phase==="reveal"&&s.td[t]?"+"+fmt(s.td[t])+" هالسؤال":""});else v.ppl=TV.ppl(s,ids,f);
      if(s.phase==="lobby")return tm?{teams:v.teams.map(t=>Object.assign(t,{v:null}))}:{};
      if(s.phase==="cd")return Object.assign(v,{dark:1,cd:1,ms:Math.max(1,s.goAt-Date.now()),kick:g?(G.tvQ?"صورة الذهب ⭐":"سؤال الذهب ⭐"):s.tb?"جولة حسم ⚔️":v.tag,big:g?"النقاط دبل ×2":"استعدوا!",sub:s.tb&&s.who&&!tm?s.who.map(R.nameOf).join(" ضد "):G.cap&&tm&&s.cap?"القائد يرسل عن فريقه: "+TV.names(s,s.cap.filter(Boolean)):"",art:G.tvArt},G.tvPre?{pre:G.tvPre(s)}:{});
      if(s.phase==="tie")return Object.assign(v,{dark:1,tag:"جولة حسم",art:G.tvArt,big:"تعادل! ⚔️",sub:tm?"الفريقين متساوين، وسؤال واحد يحسمها":TV.names(s,s.who)+" متساوين، وسؤال يحسمها"});
      if(s.phase==="done"){return tm?UI.tvEnd(s,v.bg):TV.win(s,s.scores)}
      if(s.phase==="play"||s.phase===s.mid){if(s.end)v.ms=Math.max(1,s.end-Date.now()),v.dur=s.dur*1000;if(s.phase==="play")v.cnt=[inr.filter(p=>s.done[p]).length,inr.length,"جاوب"]}
      if(s.phase==="reveal"&&!tm){v.rows=TV.rank(s,Object.fromEntries(ids.map(p=>[p,s.scores[p]||0])),s.delta);delete v.ppl}
      const o=G.tv?G.tv(s,R):{};if(g)o.kick=(G.tvQ?"صورة":"سؤال")+" الذهب ×2"+(o.kick?" · "+o.kick:"");return Object.assign(v,o)},
    click(d,b,R){
      if(UI.teamClick(d,R))return;
      if(d.c==="cat"&&R.isHost&&R.H.phase==="lobby"){const c=R.H.set.cats;R.H.set.cats=!d.v?[]:c.includes(d.v)?c.filter(x=>x!==d.v):[...c,d.v];return R.commit()}
      // المضيف يعدّل حكم جواب بعد الكشف
      if(d.c==="flip"&&R.isHost&&R.H.phase==="reveal"){R.H.fix[d.p]=d.v==="1"?1:0;apply(R.H,R);return R.commit()}
      G.click&&G.click(d,b,R)},
    mute
  });
  let cd="";queueMicrotask(bank);
  setInterval(()=>{bank();const el=document.querySelector("[data-cd]"),s=RR&&RR.st;
    if(el&&s){const n=String(Math.min(3,Math.max(1,Math.ceil((s.goAt-(Date.now()+(RR.isHost?0:RR.L.off)))/1000)))),k=s.goAt+n;if(el.textContent!==n)el.textContent=n;if(cd!==k){cd=k;window.FX&&FX.sound("tap");if(A.on)A.G.fromTo(el,{scale:1.7},{scale:1,duration:.45,ease:"back.out(2)",clearProps:"transform"})}}
    const b=document.querySelector(".tbar");if(b&&RR)b.classList.toggle("hot",RR.left()<5500);
    if(s&&G.late&&s.phase==="play"&&late(s,RR)&&!document.querySelector('[data-h="force"]'))RR.render();
    G.tick&&s&&G.tick(s,RR)},120);
  Object.assign(H0,{pool,isGold});
  return RR;
}
const H0={};
window.Rounds=Object.assign({start,pool:H=>H0.pool(H),isGold:s=>H0.isGold(s)},UI);
})();
