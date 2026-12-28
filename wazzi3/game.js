/* «وزّع فلوسك»: كل سؤال توزّع كل فلوسك على 4 خيارات، واللي على الجواب الصح يبقى لك والباقي يطيح.
   قبل كل سؤال الكل ياخذ مبلغ جديد يكبر مع الأسئلة، عشان اللي فلّس يقدر يرجع.
   المراحل: cd المبلغ الجديد، play التوزيع (بالسر)، reveal، tie، done. الفلوس في H.scores، ومكان الصح في R.S.x لين الكشف */
{
const D=window.WZ_DATA,U=Rounds,fmt=U.fmt,START=1e5,UP=1e4,MIN=5e3,CD=3600;
const Z=Stage({name:"وزّع فلوسك",tagl:"حط فلوسك على الجواب اللي تحسه صح، والباقي يطير!",players:"اللعيبة",ready:n=>`فلوسك جاهزة يا ${n}`,cd:"m_yellow",bar:"m_yellow",q:"سؤال",cup:"/cup",win:"أغنى واحد",wins:"أغنى ناس"});
const short=v=>v>=1e6?fmt(Math.round(v/1e4)/100)+" مليون":fmt(v/1e3)+" ألف";
const sum=a=>a.reduce((x,y)=>x+y,0),all=s=>s.players.map(x=>x.pid);
const grant=r=>r===1?START:UP*(r-1); // 100 ألف، وبعدها 10 ثم 20 ثم 30…
const again=n=>U.cnt(n,["مرة وحدة","مرتين","مرات","مرة"]);
// المكان ضيق على البطاقة: الاسم الأول يكفي، و«أبو سلطان» يبقى كامل
const first=n=>{const w=String(n).trim().split(/\s+/);return/^(أبو|ابو|أم|ام|بنت|ابن|عبد|آل)$/.test(w[0])?w.slice(0,2).join(" "):w[0]};
let RR=null;

/* ---------- الجولة عند المضيف ---------- */
// السهل بالبداية والصعب بالآخر
function level(H){if(H.tb)return 3;const f=(H.round-1)/Math.max(1,H.total-1);return f<.3?1:f<.75?2:3}
function ask(H,R){
  const l=level(H),i=R.pick("q",D.map((_,i)=>i).filter(i=>D[i].d===l)),q=D[i],o=R.shuffle([0,1,2,3]);
  Object.assign(H,{qi:i,qq:{q:q.q,o:o.map(k=>q.o[k])},x:null,rv:null,delta:{}});R.S.x=o.indexOf(0);
  R.show("cd");H.goAt=Date.now()+CD}
function round(H,R){H.gv=grant(H.round);all(H).forEach(p=>{if(H.round===1||!(H.aw||[]).includes(p))H.scores[p]=(H.scores[p]||0)+H.gv});ask(H,R)} // الطالع «راجع لكم» تبقى فلوسه، بس ما ياخذ المبلغ الجديد
const who=H=>H.tb?H.who:all(H);
function finish(H,R){
  const l=all(H),m=Math.max(...l.map(p=>H.scores[p]||0)),w=l.filter(p=>(H.scores[p]||0)===m);
  if(w.length>1&&(H.tb||0)<3){H.tb=(H.tb||0)+1;H.who=w;H.gv=m?0:START;return R.show("tie")}
  R.show("done")}

/* ---------- التوزيع عند اللاعب ---------- */
const M={key:"",b:[0,0,0,0],st:1};
const mine=s=>{const k=s.sid+s.key;if(M.key!==k){const o=RR.ls.get("wz_b",null);M.key=k;M.b=o&&o.k===k?o.b:[0,0,0,0]}return M.b};
const save=()=>RR.ls.set("wz_b",{k:M.key,b:M.b});
const cash=s=>s.scores[RR.me.pid]||0,rest=s=>cash(s)-sum(mine(s));
const steps=w=>w>=4e5?[1e4,5e4,1e5]:w>=1e5?[5e3,1e4,5e4]:[5e3,1e4,2e4];
const can=s=>s&&s.phase==="play"&&RR.inRound&&RR.sent===undefined&&!s.done[RR.me.pid]&&cash(s)>0;
function put(i){const s=RR.st;if(!can(s))return;const b=mine(s),r=rest(s);
  if(!r)return RR.toast("وزّعت كل فلوسك. اضغط − عشان ترجّع منها");
  if(!b[i]&&b.filter(Boolean).length===3)return RR.toast("خلّ خيار واحد فاضي على الأقل");
  b[i]+=M.st===3?r:Math.min(r,steps(cash(s))[M.st]);save();window.FX&&FX.sound("tap");RR.render()}
function take(i){const s=RR.st;if(!can(s))return;const b=mine(s);b[i]-=M.st===3?b[i]:Math.min(b[i],steps(cash(s))[M.st]);save();window.FX&&FX.sound("tap");RR.render()}

/* ---------- قطع الشاشة ---------- */
const stack=(v,w)=>{const n=v?Math.max(1,Math.min(5,Math.ceil(v/w*5))):0;return`<span class="stk" aria-hidden="true">${Array.from({length:n},(_,i)=>Z.img("cash","",`style="--i:${i}"`)).join("")}</span>`};
const qbox=(s,R)=>`<div class="qq"><span>${R.esc(s.qq.q)}</span></div>`;
function money(s,R,cls,before){const l=all(s).map(p=>[p,s.scores[p]||0]).sort((a,b)=>b[1]-a[1]);
  return`<div class="mny ${cls||""}">${l.map(([p,v])=>{const lost=before&&before[p]!==undefined?before[p]-v:0;return`<div class="${p===R.me.pid?"me":""}"><i>${l.filter(x=>x[1]>v).length+1}</i>${Z.mk(s,p)}<span>${R.esc(R.nameOf(p))}</span><b>${v?fmt(v):"مفلّس"}${lost?`<small>طار ${short(lost)}</small>`:""}</b></div>`}).join("")}</div>`}
// ترتيب الأبواب: اللي ما عليها فلوس تنفتح مع بعض، وبعدها وحدة وحدة لين أكثر وحدة عليها فلوس
function order(s){const t=s.rv.t,w=[0,1,2,3].filter(i=>i!==s.x),e=w.filter(i=>!t[i]),f=w.filter(i=>t[i]).sort((a,b)=>t[a]-t[b]),d={};let at=.9;
  if(e.length){e.forEach(i=>d[i]=at);at+=1.5}f.forEach(i=>{d[i]=at;at+=1.7});return{d,e:at}}
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

RR=Room.start({
  id:"wazzi3",key:"wz",name:"وزّع فلوسك",min:2,max:20,morph:1,tag:"حط فلوسك على الجواب اللي تحسه صح، والباقي يطير!",
  hero:Z.ui.hero,top:Z.ui.top,grid:Z.ui.grid,waiting:Z.ui.waiting,
  rules:Z.how([["pile","معك 100,000 ريال","كل سؤال له 4 خيارات. وزّع كل فلوسك عليها بالسر، وخلّ خيار واحد فاضي على الأقل."],
    ["vault","متأكد؟ حطها كلها","أو وزّعها على خيارين أو ثلاثة عشان تضمن شي يبقى لك."],
    ["door","الغلط يطيح","الأبواب تنفتح وحدة وحدة، وما يبقى لك إلا اللي على الجواب الصح."],
    ["cash","محد يطلع من اللعبة","قبل كل سؤال الكل ياخذ مبلغ جديد يكبر كل مرة، فاللي فلّس يقدر يرجع. والأغنى بالآخر يفوز."]]),
  head:s=>s.phase==="done"?"النتيجة":s.tb?"سؤال الحسم ⚔️":`${s.round} من ${s.total}`,
  init(H){H.set={n:10,dur:45}},
  settings:(s,R)=>Z.row("عدد الأسئلة",Z.stp("n",s.set.n,[5,10,15]),"تبدأ سهلة وتصعب")+Z.row("وقت التوزيع",Z.stp("dur",s.set.dur,[30,45,60,90],"ث")),
  // اللي يدخل متأخر يبدأ بمبلغ البداية، بس مو أكثر من أي واحد يلعب
  join(H,p){if(["lobby","done"].includes(H.phase)||H.scores[p]!==undefined)return;H.scores[p]=Math.min(START,...all(H).filter(x=>x!==p).map(x=>H.scores[x]||0))},
  begin(H,R){H.scores={};H.round=1;H.total=H.set.n;H.tb=0;H.who=null;H.stat={hit:{},loss:{},all:{}};round(H,R)},
  enough:H=>H.players.length>1,
  redo(H,R){if(H.tb&&H.who.length<2)return R.show("done");ask(H,R)},
  left(H,p,R){if(["lobby","done"].includes(H.phase))return;if(H.who)H.who=H.who.filter(x=>x!==p);if(H.players.length<2)return R.few();
    if(H.tb&&H.who.length<2&&H.phase!=="reveal")R.show("done")},
  swap(H,R){if(!["cd","play"].includes(H.phase))return false;ask(H,R);R.note("🔄 المضيف غيّر السؤال لأنه مكرر")},
  every(H,R){if(H.phase==="cd"&&Date.now()>=H.goAt){R.open("play",H.set.dur,who(H).filter(p=>H.scores[p]>0));return true}},
  sub(H,p,v){if(H.phase!=="play"||!Array.isArray(v)||v.length!==4||v.some(x=>!Number.isInteger(x)||x<0||x%MIN)||sum(v)>H.scores[p]||!v.includes(0))return;return v},
  close(H,R){if(H.phase!=="play")return;const x=R.S.x,t=[0,0,0,0],b={},was={},st=H.stat;
    // قال «راجع لكم» وما ثبّت: نتخطاه وفلوسه تبقى له. في سؤال الحسم لازم يجاوب
    H.inr.filter(p=>R.S.a[p]||H.tb||!(H.aw||[]).includes(p)).forEach(p=>{const a=R.S.a[p]||[0,0,0,0],w=H.scores[p],k=a[x];b[p]=a;was[p]=w;a.forEach((v,i)=>t[i]+=v);H.scores[p]=k;
      if(a.includes(w)){st.all[p]=(st.all[p]||0)+1;if(k)st.hit[p]=Math.max(st.hit[p]||0,k)}
      if(w-k)st.loss[p]=Math.max(st.loss[p]||0,w-k)});
    H.x=x;H.rv={t,b,was};R.show("reveal")},
  next(H,R){if(H.phase==="tie"){if(H.gv)H.who.forEach(p=>{H.scores[p]=(H.scores[p]||0)+H.gv});return ask(H,R)}
    if(H.phase!=="reveal")return;if(H.tb||H.round>=H.total)return finish(H,R);H.round++;round(H,R)},
  view(s,R){
    const e=R.esc,me=R.me.pid,w=cash(s),plays=!s.tb||s.who.includes(me);
    if(s.phase==="cd")return Z.stg(`<p class="pl"><span class="pill">${s.tb?"سؤال الحسم ⚔️":`السؤال ${s.round} من ${s.total}`}</span></p>${s.tb&&!plays?`<p class="t1">${s.who.map(p=>e(R.nameOf(p))).join(" ضد ")}</p>`:`<p class="t1">${s.round===s.total&&!s.tb?"آخر سؤال! معك":"معك الحين"}</p><div class="big gt">${fmt(w)}</div>${s.gv&&s.round>1?`<div class="gr">${Z.img("cash")}<bdi dir="ltr">+${fmt(s.gv)}</bdi></div><p>${s.tb?"للكل":"مبلغ جديد للكل"}</p>`:s.round===1?"<p>كل واحد يبدأ بنفس المبلغ</p>":""}`}${Z.mk(s,me,"me press")}`,"ask")+R.hostTools();
    if(s.phase==="play"){
      const ok=can(s),sent=R.sent,b=sent||(R.inRound?mine(s):[0,0,0,0]),r=w-sum(b),stp=steps(w);
      const wait=ok?"":R.inRound?"ثبّتّ فلوسك، ننتظر الباقين":s.tb?"سؤال حسم بين المتعادلين، تفرّج 🍿":"بتدخل معهم السؤال الجاي";
      return`<div class="wal ${r||!R.inRound?"":"z"}">${Z.mk(s,me)}<div><small>${ok?r?"باقي توزّع":"وزّعتها كلها ✓":"فلوسك"}</small><b class="num">${fmt(ok?r:w)}</b></div>${ok?`<div><small>من</small><b>${fmt(w)}</b></div>`:""}</div>`+qbox(s,R)+Z.tb(s,R)
        +`<div class="bx">${s.qq.o.map((t,i)=>`<div><button class="tl c${i} ${b[i]?"has":""}" data-c="put" data-i="${i}" ${ok?"":"disabled"}><span class="t">${e(t)}</span>${stack(b[i],w)}<span class="a ${b[i]?"":"e"}">${b[i]?fmt(b[i]):ok?"اضغط تحط":"فاضي"}</span></button>${ok&&b[i]?`<button class="mn" data-c="take" data-i="${i}" aria-label="رجّع من ${e(t)}">−</button>`:""}</div>`).join("")}</div>`
        +(ok?`<p class="lb">كل ضغطة تحط:</p><div class="stps">${[...stp.map(short),"كل الباقي"].map((t,i)=>`<button data-c="st" data-i="${i}" class="${M.st===i?"on":""}" aria-pressed="${M.st===i}">${t}</button>`).join("")}</div><div class="r2"><button class="go" data-c="ok" ${r?"disabled":""}>${r?`باقي ${short(r)}`:"ثبّت فلوسك"}</button><button data-c="clr" ${sum(b)?"":"disabled"}>من جديد</button></div><p class="mute mid" style="margin:8px 0 0">اللي ما توزّعه قبل يخلص الوقت يطير</p>`:`<p class="sent dots">${wait}</p>`)
        +`<div class="done8">${s.inr.map(p=>`<span class="${s.done[p]?"y":""}">${s.done[p]?"✓ ":window.Live?Live.mark(s,p):""}${e(R.nameOf(p))}</span>`).join("")}</div>`+R.hostTools()}
    if(s.phase==="reveal"){
      const v=s.rv,o=order(s),b=v.b[me],had=v.was[me],last=s.tb||s.round>=s.total,T=Math.max(1,...v.t);
      const names=i=>{const l=Object.keys(v.b).filter(p=>v.b[p][i]).sort((x,y)=>v.b[y][i]-v.b[x][i]);return l.slice(0,3).map(p=>`${e(first(R.nameOf(p)))} ${short(v.b[p][i])}`).join("، ")+(l.length>3?` و${l.length-3} غيرهم`:"")};
      const front=i=>`<div class="tl fr c${i}"><span class="t">${e(s.qq.o[i])}</span>${stack(v.t[i],T)}${v.t[i]?`<span class="wh">${names(i)}</span>`:`<span class="a e">محد حط</span>`}</div>`;
      const doors=[0,1,2,3].map(i=>i===s.x?`<div class="dr r">${front(i)}</div>`:`<div class="dr" style="--at:${o.d[i]}s"><div class="hl">${Z.img("door","h")}<span class="t">${e(s.qq.o[i])}</span>${v.t[i]?`<span class="a">طار ${short(v.t[i])}</span>`:"<span></span>"}</div>${front(i)}${v.t[i]?[14,42,66].map((x,n)=>Z.img("cash","fl",`style="left:${x}%;--n:${n};--r:${[-70,40,95][n]}deg"`)).join(""):""}</div>`).join("");
      const kept=b?b[s.x]:0,res=!b?`<div class="res n aft"><p>${s.tb?"كنت تتفرج على الحسم":s.inr.includes(me)?"كنت طالع شوي، وفلوسك مثل ما هي":"بتدخل معهم السؤال الجاي"}</p></div>`
        :kept===had?`<div class="res aft"><div class="big gt gd">ولا ريال طار! 🤑</div><p>معك ${fmt(kept)}</p></div>`
        :kept?`<div class="res aft"><div class="big gt gd">بقى لك ${fmt(kept)}</div><p>طار منك ${fmt(had-kept)}</p></div>`
        :`<div class="res z aft"><div class="big">فلّست! 💸</div><p>${last?`طار منك ${fmt(had)}`:`طار منك ${fmt(had)}، ومعك ${fmt(grant(s.round+1))} جديدة السؤال الجاي`}</p></div>`,un=b?had-sum(b):0;
      return`<div style="--e:${o.e}s">${b?`<div class="wal">${Z.mk(s,me)}<div><small>فلوسك</small><b class="num" data-live data-w="1">${fmt(calm?kept:had)}</b></div></div>`:""}${qbox(s,R)}<div class="bx">${doors}</div>${res}${un?`<p class="mid b aft">⏰ ${fmt(un)} منها ما وزّعتها قبل يخلص الوقت</p>`:""}<div class="aft" style="--w:.6s"><p class="fct"><i>💡</i><span>${e(D[s.qi].f)}</span></p>${R.next(last?"النتيجة":"السؤال الجاي")}${money(s,R,"",v.was)}</div></div>`}
    if(s.phase==="tie")return(s.gv?Z.stg(`<p class="t1">كلكم فلّستوا!</p><div class="big gt gd">تعادل على صفر</div>${Z.img("door","cup")}<p>كل واحد ياخذ ${fmt(s.gv)}، وسؤال واحد يحسمها</p>`,"fin tie"):Z.ui.tie(s,R))+R.next("ابدأ سؤال الحسم","يبدأ سؤال الحسم");
    const g=s.stat||{hit:{},loss:{},all:{}},top=o=>Object.entries(o||{}).sort((a,b)=>b[1]-a[1])[0],h=top(g.hit),l=top(g.loss),a=top(g.all);
    return Z.ui.finale(s,R)+R.awards([h&&{i:"😎",t:"أقوى مغامرة",n:R.nameOf(h[0]),d:`حط ${short(h[1])} على خيار واحد وطلع صح`},l&&{i:"💸",t:"أكبر طيحة",n:R.nameOf(l[0]),d:`طارت ${short(l[1])} في سؤال واحد`},a&&a[1]>1&&{i:"🎲",t:"ما يعرف يوزّع",n:R.nameOf(a[0]),d:`حطها كلها على خيار واحد ${again(a[1])}`}])+R.again()+money(s,R)},
  // شاشة العرض: المحافظ معروفة للكل، بس التوزيع والصح ما يوصلون لها إلا بعد الكشف
  tv(s,R){
    const ph=s.phase,sc=s.scores,ids=all(s),money=p=>sc[p]?short(sc[p]):"مفلّس",tag=s.tb?"سؤال الحسم ⚔️":`السؤال ${s.round} من ${s.total}`;
    if(ph==="lobby")return{bg:"wazzi3/art/stage"};
    const v={k:[ph,s.key,s.round,s.tb||0,ph==="cd"?s.goAt:""].join(),tag,bg:"wazzi3/art/stage",
      ppl:TV.ppl(s,ids,p=>Object.assign({r:money(p)},ph==="play"&&s.inr.includes(p)?{s:s.done[p]?1:0}:{}))};
    if(ph==="cd")return Object.assign(v,{dark:1,cd:1,ms:Math.max(1,s.goAt-Date.now()),art:"wazzi3/art/pile",kick:s.round===s.total&&!s.tb?"آخر سؤال!":"",
      big:s.tb?s.who.map(R.nameOf).join(" ضد "):s.round===1?`${fmt(START)} لكل واحد`:`+${fmt(s.gv)} للكل`,sub:s.tb?"":"وزّعوا فلوسكم على اللي تحسونه صح"});
    if(ph==="play")return Object.assign(v,{big:s.qq.q,box:{l:s.qq.o.map(t=>({t}))},ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000,cnt:[s.inr.filter(p=>s.done[p]).length,s.inr.length,"ثبّت فلوسه"]});
    if(ph==="reveal"){const r=s.rv,o=order(s),T=Math.max(1,...r.t),lost=p=>(r.was[p]||0)-(sc[p]||0);delete v.ppl;
      return Object.assign(v,{big:s.qq.q,box:{wait:o.e*1000,f:D[s.qi].f,l:s.qq.o.map((t,i)=>Object.assign({t,v:r.t[i]?short(r.t[i]):"",h:Math.ceil(r.t[i]/T*5),p:Object.keys(r.b).filter(p=>r.b[p][i]).sort((x,y)=>r.b[y][i]-r.b[x][i]).map(p=>TV.one(s,p))},i===s.x?{}:{at:o.d[i]*1000}))},
        rows:TV.rank(s,sc,null,p=>r.was[p]===undefined?"":lost(p)?`طار ${short(lost(p))}`:"ولا ريال طار 🤑").map(x=>Object.assign(x,x.v==="0"?{v:"مفلّس"}:{}))})}
    if(ph==="tie")return Object.assign(v,{dark:1,tag:"سؤال الحسم",art:s.gv?"wazzi3/art/door":"wazzi3/art/vault",big:s.gv?"كلكم فلّستوا!":"تعادل! ⚔️",sub:s.gv?`كل واحد ياخذ ${fmt(s.gv)}، وسؤال واحد يحسمها`:TV.names(s,s.who)+" متساوين، وسؤال يحسمها"});
    const w=TV.win(s,sc);if(!ids.some(p=>sc[p]))w.win.t="الكل فلّس!";(w.win.pod||[]).forEach(p=>p.x=short(p.v));return w},
  after(s,R){
    document.body.classList.toggle("hush",s.phase==="play"&&R.inRound); // زر الشات ما يغطي الخيارات
    const A=Arena,app=R.$("app"),k=s.gid+s.phase+s.round+(s.tb||"")+(s.key||"")+(s.phase==="cd"?s.goAt:"");if(app._k===k)return;const old=app._k;app._k=k;(app._t||[]).forEach(clearTimeout);app._t=[];
    if(s.phase==="reveal"){const o=order(s),v=s.rv,b=v.b[R.me.pid],at=(t,f)=>app._t.push(setTimeout(f,calm?0:t*1000)),seen={};let now=b?v.was[R.me.pid]:0;
      const el=()=>app.querySelector("[data-w]"),set=n=>{const x=el();if(!x)return;x.closest(".wal").classList.toggle("lost",n<now);if(A.on&&n!==now){const c={v:now};A.G.to(c,{v:n,duration:.55,ease:"power2.out",onUpdate(){x.textContent=fmt(Math.round(c.v/100)*100)},onComplete(){x.textContent=fmt(n)}})}else x.textContent=fmt(n);now=n};
      for(const i in o.d)at(o.d[i]+.5,()=>{if(b&&b[i]){set(now-b[i]);window.FX&&FX.sound("bad")}else if(!seen[o.d[i]]&&window.FX)FX.sound("tap");seen[o.d[i]]=1});
      // اللي ما وزّعه قبل الوقت يطير مع آخر باب
      at(o.e,()=>{if(b){if(now!==b[s.x])set(b[s.x]);window.FX&&FX.sound(b[s.x]?"good":"bad")}})}
    if(!old)return;Z.ui.move(s,app);
    if(s.phase==="cd"){A.pop(A.all(app,".ask .big"),{duration:.5});A.pop(A.all(app,".gr"),{delay:.45});window.FX&&FX.sound("good")}
    if(s.phase==="play"){A.pop(A.all(app,".qq"),{scale:.8,duration:.35});A.rise(A.all(app,".bx>*"))}},
  click(d,b,R){const s=R.st,i=+d.i;
    if(d.c==="put")put(i);if(d.c==="take")take(i);
    if(d.c==="st"){M.st=i;R.render()}
    if(d.c==="clr"&&can(s)){M.b=[0,0,0,0];mine(s);save();R.render()}
    if(d.c==="ok"&&can(s)&&!rest(s))R.submit(mine(s).slice())},
  mute:(s,R)=>s.phase==="play"&&R.inRound?"الشات يفتح بعد الكشف":""
});
// خلص الوقت وما ثبّت: نرسل اللي وزّعه قبل يقفل بلحظة
setInterval(()=>{const s=RR&&RR.st;if(!s||!s.end||!can(s))return;const l=RR.left();if(l>0&&l<900&&sum(mine(s)))RR.submit(mine(s).slice())},200);
Z.bind(RR);
}
