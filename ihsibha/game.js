/* «احسبها»: وقت مطلوب، وكل واحد يوقّف العداد عنده من جواله. الأقرب يكسب.
   كل جوال يعدّ وقته بنفسه من لحظة ما يخلص عنده 3، 2، 1، فالنت البطيء ما يضر أحد.
   المضيف يرسل goAt (متى يبدأ العد) مرة وحدة، والجوال يثبّت بدايته أول ما توصله ولا يغيّرها بعد كذا.
   الأوقات بأجزاء المية من الثانية (cs): 8 ثواني = 800. تبقى في R.S.a عند المضيف لين تخلص الجولة، ومحد يعرف مين وقّف قبلها.
   المراحل: play (العد والجولة)، reveal، done */
{
const U=Rounds,CD=3400,
  LEN={s:["2 إلى 15","من 2 إلى 15 ثانية",2,15],m:["16 إلى 30","من 16 إلى 30 ثانية",16,30],l:["30 إلى 60","من 30 ثانية إلى دقيقة",30,60]},PT=[3,2,1],BONUS=2;
const Z=Stage({name:"احسبها",tagl:"وقّف العداد عند الوقت المطلوب بالضبط",players:"اللعيبة",ready:n=>`ساعتك جاهزة يا ${n}`,cd:"m_yellow",bar:"m_yellow",q:"جولة",fem:1,cup:"/cup",win:"ساعته مضبوطة",wins:"ساعاتهم مضبوطة"});
const f2=c=>(Math.abs(c)/100).toFixed(2),ft=c=>String(c/100);
const sec=c=>c%100===0&&c>=200&&c<=1000?"ثواني":"ثانية";
const hid=s=>s.set.mode!=="show",ids=s=>s.players.map(x=>x.pid);
// شبه بالضبط: عُشر ثانية والعداد مخفي (وفي الأوقات الطويلة 1% من الوقت)، و0.03 والعداد ظاهر
const tight=s=>hid(s)?Math.max(10,Math.round(s.tg/100)):3;

// بعيد مرة: أكثر من ربع الوقت المطلوب (وأقلها ثانية)، فما ياخذ نقاط حتى لو كان الأقرب
const wide=(s,d)=>Math.abs(d)>Math.max(100,s.tg/4);

/* ---------- المضيف ---------- */
function target(H,R){const[,,a,b]=LEN[H.set.len]||LEN.s;let t,i=0;
  do t=hid(H)?(a+R.rnd(b-a+1))*100-(H.set.len==="s"&&R.rnd(4)===0?50:0):a*100+R.rnd((b-a)*100+1);while((t<200||H.used.includes(t))&&i++<400);
  H.used.push(t);return t}
function ask(H,R){H.rv=null;H.delta={};H.tg=target(H,R);
  // مهلة بعد الوقت المطلوب للي حسبها طويلة
  const more=Math.max(5,Math.min(20,H.tg/100*.35))+1.5;
  R.open("play",CD/1000+H.tg/100+more);H.goAt=Date.now()+CD}
function score(H,R){
  const l=H.inr.filter(p=>R.S.a[p]!==undefined).map(p=>({p,v:R.S.a[p],d:R.S.a[p]-H.tg})).sort((a,b)=>Math.abs(a.d)-Math.abs(b.d)),pts={};
  l.forEach(r=>{r.r=l.filter(x=>Math.abs(x.d)<Math.abs(r.d)).length+1;r.b=Math.abs(r.d)<=tight(H)?1:0;r.n=(wide(H,r.d)?0:PT[r.r-1]||0)+(r.b?BONUS:0);pts[r.p]=r.n;
    const t=H.stat[r.p]=H.stat[r.p]||{n:0,a:0,s:0,m:null};t.n++;t.a+=Math.abs(r.d);t.s+=r.d;if(!t.m||Math.abs(r.d)<Math.abs(t.m[0]))t.m=[r.d,H.tg]});
  H.rv={l,miss:H.inr.filter(p=>R.S.a[p]===undefined)};R.add(pts);R.show("reveal")}

/* ---------- ساعة هالجوال ---------- */
let RR=null;const M={key:""};
const TK="ih_t0";
// تحديث الصفحة وسط الجولة ما يرجّع العد من أوله
function arm(s){if(M.key===s.key)return;let k=null;try{k=JSON.parse(sessionStorage.getItem(TK))}catch(e){}
  const id=s.sid+s.key,now=Date.now(),d0=k&&k.id===id?k.d0:s.goAt-(RR.isHost?0:RR.L.off);
  Object.assign(M,{key:s.key,d0,t0:performance.now()+d0-now,n:0,go:0});try{sessionStorage.setItem(TK,JSON.stringify({id,d0}))}catch(e){}}
// كم مشى بالملي ثانية. لو نام الجوال تتأخر ساعة الصفحة، فناخذ ساعة الجهاز
function gone(ts){const n=performance.now(),p=(ts>0&&ts<=n&&n-ts<500?ts:n)-M.t0,d=Date.now()-M.d0;return d-p>400?d:p}
const canStop=s=>!!s&&s.phase==="play"&&RR.inRound&&RR.sent===undefined&&!s.done[RR.me.pid];
function stop(ts){const s=RR.st;if(!canStop(s))return;arm(s);const v=Math.floor(gone(ts)/10);if(v<50)return;
  // مثل R.submit بس بدون صوت ولا اهتزاز: اللي جنبك ما يدري إنك وقّفت
  RR.L.sent[s.key]=v;RR.ls.set("ih_sent",{k:s.sid+s.key,v});RR.send({k:"sub",key:s.key,v});RR.render()}
// آخر واحد يوقّف تطلع له اللوحة وإصبعه لسا على الشاشة، و«الجولة الجاية» تجي تحت إصبعه. فالضغطة اللي بدأت قبل اللوحة، أو كررها بسرعة، ما تنحسب عليها
// لازم تنسمع قبل ضغطة «وقّف» نفسها
const Q={dn:0,till:0};
const qDown=()=>{Q.dn=1},qUp=()=>{if(Q.dn===2)Q.till=Math.max(Q.till,performance.now()+400);Q.dn=0};
addEventListener("pointerdown",qDown,true);addEventListener("pointerup",qUp,true);addEventListener("pointercancel",qUp,true);
addEventListener("keydown",e=>{if(!e.repeat)qDown()},true);addEventListener("keyup",qUp,true);addEventListener("blur",qUp);
addEventListener("click",e=>{if(RR&&RR.st&&RR.st.phase==="reveal"&&(Q.dn===2||performance.now()<Q.till)&&e.target.closest&&e.target.closest("#app")){e.stopPropagation();e.preventDefault()}},true);
// أول ما يلمس الإصبع، مو لما يرفعه. وقبل نقرة fx.js
addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("[data-stop]");if(!b||e.button>0)return;e.stopPropagation();e.preventDefault();stop(e.timeStamp)},{capture:true,passive:false});
addEventListener("keydown",e=>{if(e.key!==" "&&e.key!=="Enter"||!RR||!RR.st||RR.st.phase!=="play")return;const a=document.activeElement;
  if(a&&a!==document.body&&!a.closest("[data-stop]")&&/^(BUTTON|INPUT|TEXTAREA|A|SUMMARY)$/.test(a.tagName))return;e.preventDefault();if(!e.repeat)stop(e.timeStamp)},true);
// قارئ الشاشة يضغط بدون لمس
addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-stop]")){e.stopPropagation();if(!e.detail)stop(e.timeStamp)}},true);
const cdN=ms=>Math.min(3,Math.max(1,Math.ceil(-ms/1000)));
// العد والعداد يتحدثون هنا بدون رسم الشاشة من جديد. والعداد المخفي ما يتحرك عنده شي أبد، عشان محد يعدّ على حركة الشاشة
let raf=0;
function frame(){raf=0;const s=RR&&RR.st,el=document.querySelector(".hs");if(!s||s.phase!=="play"||!el)return;
  if(M.key===s.key){const g=gone(),run=g>=0;
    if(!run){const n=cdN(g);if(M.n!==n){M.n=n;const c=el.querySelector("[data-n]");if(c)c.textContent=n;window.FX&&FX.sound("tap");if(Arena.on&&c)Arena.G.fromTo(c,{scale:1.6},{scale:1,duration:.4,ease:"back.out(2)",clearProps:"transform"})}}
    else if(!M.go){M.go=1;el.classList.remove("cd");const b=el.querySelector("[data-stop]");if(b)b.setAttribute("aria-disabled","false");if(g<1500)window.FX&&FX.sound("whoosh")}
    if(run&&!hid(s)&&canStop(s)){const c=el.querySelector("[data-ck]");if(c)c.textContent=f2(Math.floor(g/10))}}
  raf=requestAnimationFrame(frame)}

/* ---------- الشاشات ---------- */
const word=d=>d===0?"بالضبط!":(d<0?"بدري ":"متأخر ")+f2(d);
const about=s=>{const[,,a,b]=LEN[s.set.len]||LEN.s,m=Math.max(1,Math.round(s.set.n*((a+b)/2+16)/60));return`حوالي ${U.cnt(m,["دقيقة","دقيقتين","دقايق","دقيقة"])}`};
RR=Room.start({
  id:"ihsibha",key:"ih",name:"احسبها",min:2,max:20,morph:1,tag:"وقّف العداد عند الوقت المطلوب بالضبط",
  hero:Z.ui.hero,top:Z.ui.top,grid:Z.ui.grid,waiting:Z.ui.waiting,
  rules:Z.how([["target","وقت مطلوب","كل جولة لها وقت، مثل 8 ثواني، والكل يشوفه."],
    ["blind","عدّ بقلبك","بعد 3، 2، 1 يمشي العداد وهو مخفي. اضغط «وقّف» لما تحس إنه وصل."],
    ["eye","أو العداد ظاهر","الطور الأسهل: تشوف العداد يجري، وتصيده عند الرقم."],
    ["m_yellow","الأقرب يكسب",`3 نقاط للأقرب، و2 للثاني، و1 للثالث. واللي يجيبها شبه بالضبط ياخذ ${BONUS} زيادة. والبعيد مرة ما ياخذ شي.`]])+`<p class="mute">محد يشوف مين وقّف قبله. الأوقات تنكشف كلها مع بعض.</p>`,
  head:s=>s.phase==="done"?"النتيجة":`الجولة ${s.round} من ${s.total}`,
  init(H){H.set={mode:"hide",len:"s",n:5}},
  settings:(s,R)=>Z.modes("mode",s.set.mode,[["hide","العداد مخفي","blind"],["show","العداد ظاهر","eye"]])+`<p class="mute mid" style="margin:0 0 10px">${hid(s)?"تشوفون الوقت المطلوب بس، وكل واحد يعدّ بقلبه":"تشوفون العداد يجري، والسرعة تحكم"}</p>`
    +Z.col("الوقت المطلوب",R.seg("len",Object.entries(LEN).map(([k,v])=>[k,v[0]]))+`<small class="mid" style="margin-top:6px">${(LEN[s.set.len]||LEN.s)[1]}</small>`)
    +Z.row("عدد الجولات",Z.stp("n",s.set.n,[3,5,10,15]),about(s)),
  begin(H,R){H.total=H.set.n;H.round=1;H.used=[];H.stat={};ask(H,R)},
  enough:H=>H.players.length>1,
  redo(H,R){ask(H,R)},
  left(H,p,R){if(!["lobby","done"].includes(H.phase)&&H.players.length<2)R.few()},
  sub(H,p,v,R){if(H.phase!=="play")return;if(H.done[p])return R.S.a[p];return Number.isInteger(v)&&v>=50&&v<=20000?v:undefined},
  close(H,R){if(H.phase==="play")score(H,R)},
  next(H,R){if(H.phase!=="reveal")return;if(H.round>=H.total)return R.show("done");H.round++;ask(H,R)},
  view(s,R){
    const my=R.me.pid,nm=p=>R.esc(R.nameOf(p)),pips=U.pips(s);
    if(s.phase==="play"){arm(s);
      const g=gone(),cd=g<0,mine=R.sent!==undefined,did=mine||s.done[my],inn=R.inRound,h=hid(s);
      return pips+`<div class="hs ${cd?"cd":""} ${did?"did":""} ">${Z.img("stage","bgi")}
<p class="wq">وقّف عند</p><div class="tg gt" dir="ltr">${ft(s.tg)}</div><p class="un">${sec(s.tg)}</p>
<div class="md"><b class="cdn gt" data-n data-live>${cdN(Math.min(g,-1))}</b>${h?Z.img(did?"m_off":"blind","bl"):`<b class="ck num" ${did||!inn?"":"data-ck data-live"}>${mine?f2(R.sent):"0.00"}</b>`}</div>
${inn?`<button class="stp1" data-stop aria-disabled="${cd||!!did}" aria-label="وقّف الوقت"><span class="c1">استعد</span><span class="c2">وقّف!</span><span class="c3">وقّفت ✓</span></button>`:""}
<p class="nt">${!inn?"بتدخل معهم الجولة الجاية":did?h?"وقتك ينكشف مع الكل، لا تعلّمهم 🤐":"ننتظر الباقين":h?"العداد مخفي، عدّ بقلبك":"صيده عند الرقم"}</p></div>`}
    if(s.phase==="reveal"){const r=s.rv,m=r.l.find(x=>x.p===my),far=Math.max(1,...r.l.map(x=>Math.abs(x.d))),last=s.round>=s.total,w=r.l.filter(x=>x.r===1);
      const head=m?`<p class="t1">${m.r===1?m.d===0?"بالضبط! 🎯":w.length>1?"تعادلتوا على الأقرب":!m.n?"أنت الأقرب، بس بعيد مرة":"أنت الأقرب! 🎯":m.b?"شبه بالضبط! 🎯":m.n?"قريب":"مو هالمرة 😅"}</p><div class="big gt ${m.n?"gd":""}" dir="ltr">${f2(m.v)}</div><p><span class="pill">${word(m.d)}</span> ${m.n?`<span class="pill n">${U.plus(m.n)}</span>`:""}</p>`
        :`<p class="t1">${s.inr.includes(my)?"ما وقّفت ⏰":"الأقرب"}</p><div class="big gt gd">${w.length?w.map(x=>nm(x.p)).join(" و"):"محد وقّف!"}</div>`;
      return pips+Z.stg(head,"mid rvl")+`<p class="wt">الوقت المطلوب <b class="num">${ft(s.tg)}</b> ${sec(s.tg)}</p>`
        +(r.l.length||r.miss.length?`<div class="hl"><div class="hx" aria-hidden="true"><span>بدري</span><span>متأخر</span></div>${r.l.map(x=>`<div class="hr ${x.p===my?"me":""} ${x.r===1?"w":""}">${Z.mk(s,x.p)}<span class="nm">${nm(x.p)}</span><small><b class="num">${f2(x.v)}</b><span class="wd"> ${word(x.d)}</span>${x.b?" 🎯":""}</small><i class="tk"><i class="${x.d<0?"e":"l"}" style="--w:${(Math.abs(x.d)/far*50).toFixed(1)}%"></i></i><em class="${x.n?"":"z"}">+${x.n}</em></div>`).join("")}${r.miss.map(p=>`<div class="hr ${p===my?"me":""}">${Z.off()}<span class="nm">${nm(p)}</span><small>ما وقّف</small><i class="tk"></i><em class="z">+0</em></div>`).join("")}</div>`:"")
        +R.next(last?"النتيجة":"الجولة الجاية",last?"يعرض النتيجة":"يبدأ الجولة الجاية")+R.scores()}
    const st=Object.entries(s.stat||{}).filter(([p,x])=>x.n&&R.nameOf(p)),by=(f,l=st)=>{l=l.slice().sort((a,b)=>f(b[1])-f(a[1]));if(!l[0])return;const t=l.filter(x=>Math.abs(f(x[1])-f(l[0][1]))<1e-6).map(x=>x[0]);return[...l[0],R.names(t),t.length>1]};
    const acc=st.length>1&&by(x=>-x.a/x.n),one=by(x=>-Math.abs(x.m[0])),ear=by(x=>-x.s/x.n,st.filter(([,x])=>x.s/x.n<=-5)),lt=by(x=>x.s/x.n,st.filter(([,x])=>x.s/x.n>=5));
    return Z.ui.finale(s,R)+R.awards([acc&&{i:"⏱️",t:"أدق ساعة",n:acc[2],d:`يفرق ${f2(acc[1].a/acc[1].n)} بالمتوسط`},one&&{i:"🎯",t:"أقرب وقفة",n:one[2],d:one[3]?one[1].m[0]?`فرق ${f2(Math.abs(one[1].m[0]))}`:"جابوها بالضبط":one[1].m[0]?`فرق ${f2(one[1].m[0])} عن ${ft(one[1].m[1])}`:`جاب ${ft(one[1].m[1])} بالضبط`},ear&&{i:"🐇",t:"المستعجل",n:ear[2],d:`بدري ${f2(ear[1].s/ear[1].n)} بالمتوسط`},lt&&{i:"🐢",t:"الرايق",n:lt[2],d:`متأخر ${f2(lt[1].s/lt[1].n)} بالمتوسط`}])+R.again()+R.scores("النتيجة النهائية")},
  after(s,R){
    document.body.classList.toggle("hush",s.phase==="play");if(s.phase==="play"&&!raf)raf=requestAnimationFrame(frame);
    const A=Arena,app=R.$("app"),k=s.phase+s.round+(s.key||"");if(app._k===k)return;const old=app._k;app._k=k;if(!old)return;
    if(s.phase==="reveal"){Q.till=performance.now()+900;if(Q.dn)Q.dn=2;A.pop(A.all(app,".rvl .big"),{duration:.5});A.rise(A.all(app,".hr"));if(A.on)A.G.from(A.all(app,".tk>i"),{scaleX:0,duration:.6,delay:.25,stagger:.07,ease:"back.out(1.4)",clearProps:"transform"});
      window.FX&&FX.sound(s.delta[R.me.pid]>0?"good":"bad")}
    if(s.phase==="done")Z.ui.move(s,app)},
  // الشاشة ما تعرض مين وقّف ولا كم باقي، لأن أي تلميح يخرب العد
  tv(s){const bg="ihsibha/art/stage",ph=s.phase;
    if(ph==="lobby")return{};if(ph==="done")return{...TV.win(s,s.scores),bg};
    const v={tag:`الجولة ${s.round} من ${s.total}`,bg},want=`وقّفوا عند ${ft(s.tg)} ${sec(s.tg)}`;
    if(ph==="play"){const ms=s.goAt-Date.now();v.ppl=TV.ppl(s,ids(s));return Object.assign(v,{k:ph+s.key+(ms>0?"c":"g"),big:want},ms>0?{cd:1,ms}:{art:hid(s)?"ihsibha/art/blind":"ihsibha/art/eye",sub:hid(s)?"العداد يمشي وهو مخفي. عدّوا بقلوبكم":"العداد على جوالاتكم، صيدوه عند الرقم"})}
    const r=s.rv;Object.assign(v,{k:ph+s.round,kick:`المطلوب ${ft(s.tg)} ${sec(s.tg)}`,rows:TV.rank(s,s.scores,s.delta)});
    return Object.assign(v,r.l.length?{big:"مين الأقرب؟",line:{v:s.tg/100,u:sec(s.tg),wait:2200,p:r.l.map(x=>({...TV.one(s,x.p),v:x.v/100}))}}:{big:"محد وقّف!"})},
  mute:(s,R)=>s.phase==="play"?"الشات يفتح بعد الجولة، عشان محد يعدّ لغيره":""
});
Z.bind(RR);
}
