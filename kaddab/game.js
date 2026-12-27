/* «كذّاب المجلس»: كل جولة لها ورقة مطلوبة. صاحب الدور ينزّل من 1 إلى 3 أوراق مقلوبة ويقول إنها كلها المطلوبة،
   واللي بعده يا ينزّل، يا يقول «كذّاب!» وتنكشف. الغلطان يختار فنجال، وواحد من فناجيله مالح: اللي يطيح فيه يطلع. آخر واحد يبقى يفوز.
   الورقة رقم: النوع*100 + رقمها. الأنواع 0 دلة، 1 تمرة، 2 مبخرة، 3 بشت (يمشي مع أي ورقة).
   المراحل: deal توزيع، turn الدور، reveal كشف، cup اختيار الفنجال، sip يشرب، sipped النتيجة، done.
   السر في R.S عند المضيف: h أوراق كل واحد، lc آخر أوراق نزلت، lz كذبات ما انكشفت. والمالح ما يتحدد إلا لحظة الشرب، فما فيه سر ينكشف قبلها. */
{
const T=[{k:"dallah",n:"دلة",the:"الدلة",c:["دلة وحدة","دلتين","3 دلال"],col:"#7a3fd0"},{k:"tamr",n:"تمرة",the:"التمرة",c:["تمرة وحدة","تمرتين","3 تمرات"],col:"#1f8f52"},{k:"mabkhara",n:"مبخرة",the:"المبخرة",c:["مبخرة وحدة","مبخرتين","3 مباخر"],col:"#1f76c9"},{k:"bisht",n:"بشت",the:"البشت",c:[],col:"#c8361f"}];
const JK=3,HAND=5,SEATS=8,ty=c=>Math.floor(c/100),hit=(c,t)=>ty(c)===t||ty(c)===JK;
const U=Rounds,Z=Stage({name:"كذّاب المجلس",tagl:"نزّل أوراقك مقلوبة، واكذب عليهم بدون ما تنكشف",players:"الجالسين",ready:n=>`فنجالك مصبوب يا ${n}`,cd:"m_yellow",bar:"m_yellow",q:"جولة",cup:"/cup",win:"كذّاب المجلس",wins:"كذّابين المجلس"});
const plur=(n,a)=>U.cnt(n,a),CUPS=["فنجال واحد","فنجالين","فناجيل","فنجال"],CARDS=["ورقة وحدة","ورقتين","أوراق","ورقة"];
const on=(H,p)=>!(H.off||[]).includes(p),here=(H,p)=>H.players.some(x=>x.pid===p);
// أول واحد بعد p على ترتيب الجلسة ينطبق عليه f
const after=(H,p,f)=>{const i=H.seat.indexOf(p);for(let k=1;k<=H.seat.length;k++){const q=H.seat[(i+k)%H.seat.length];if(f(q))return q}return null};
const holds=(H,p)=>(H.nc[p]||0)>0;
const go=(H,R,ph,ms)=>{R.show(ph);H.nextAt=Date.now()+ms};

function deck(n){const[a,j]=n<=4?[6,2]:n<=6?[9,3]:[12,4],d=[];for(let t=0;t<3;t++)for(let i=0;i<a;i++)d.push(t*100+i);for(let i=0;i<j;i++)d.push(JK*100+i);return d}
function round(H,R,start){
  let l=H.al.filter(p=>on(H,p));if(l.length<2)l=H.al.slice();
  const d=R.shuffle(deck(l.length));H.round++;H.rd=H.seat.filter(p=>l.includes(p));H.nc={};R.S.h={};R.S.lc=[];
  H.rd.forEach((p,i)=>{R.S.h[p]=d.slice(i*HAND,(i+1)*HAND);H.nc[p]=HAND});
  let t=R.rnd(3);if(t===H.tbl)t=(t+1+R.rnd(2))%3;
  Object.assign(H,{tbl:t,last:null,pile:0,fc:0,rv:null,sp:null,cur:H.rd.includes(start)?start:after(H,start,p=>H.rd.includes(p))||H.rd[0]});
  go(H,R,"deal",3600)}
const turn=(H,R)=>{H.ofa=0;R.open("turn",H.set.t,[H.cur])};
const cup=(H,R)=>{H.ofa=0;H.sp=null;R.open("cup",20,[H.cur])};
// النقاط هي ترتيب الطلوع: كل ما بقيت أكثر زادت
function score(H){H.scores={};if(!H.dead.length&&H.al.length>1)return;H.dead.forEach((p,i)=>H.scores[p]=i+1);H.al.forEach(p=>H.scores[p]=H.dead.length+1)}
function finish(H,R){score(H);const w=H.al[0];if(w)H.wins[w]=(H.wins[w]||0)+1;H.stat.lz=R.S.lz||{};R.show("done")}
function play(H,R,p,cs){
  R.S.h[p]=R.S.h[p].filter(c=>!cs.includes(c));H.nc[p]-=cs.length;H.pile+=cs.length;R.S.lc=cs;
  const lie=cs.some(c=>!hit(c,H.tbl));if(lie)R.S.lz[p]=(R.S.lz[p]||0)+1;
  H.last={p,n:cs.length};H.cur=after(H,p,q=>q!==p&&H.rd.includes(q)&&holds(H,q));
  // خلصت أوراق الباقين: ما بقى له إلا يكشف
  H.fc=H.rd.filter(q=>holds(H,q)).length<2?1:0;turn(H,R)}
function call(H,R,p){
  const l=H.last,lie=R.S.lc.some(c=>!hit(c,H.tbl)),who=lie?l.p:p,add=(o,q)=>{H.stat[o][q]=(H.stat[o][q]||0)+1};
  if(lie){R.S.lz[l.p]--;add("got",p)}else add("hon",l.p);
  H.rv={by:p,p:l.p,c:R.S.lc.map(ty),lie:lie?1:0,who,fc:H.fc};go(H,R,"reveal",4300+R.S.lc.length*450)}

/* ---------- الرسم ---------- */
const card=(t,c="",x="")=>`<span class="kc ${c}" style="--c:${T[t].col};${x}">${Z.img(T[t].k)}<b>${T[t].n}</b></span>`;
const back=(c="",x="")=>`<span class="kc bk2 ${c}" style="${x}"><i></i></span>`;
const pips=(n,k)=>`<span class="pp" aria-label="شرب ${n} من ${k}">${Array.from({length:k},(_,i)=>`<i class="${i<n?"u":""}"></i>`).join("")}</span>`;
function seats(s,R){const e=R.esc,k=s.set.cups;
  return`<div class="sts n${Math.min(4,s.seat.length)}">${s.seat.map(p=>{const dead=s.dead.includes(p),gone=!dead&&!s.al.includes(p),act=["turn","cup","sip","sipped"].includes(s.phase)&&s.cur===p;
    return`<div class="${dead||gone?"x":""} ${act?"on":""} ${p===R.me.pid?"me":""}">${dead||gone?Z.off():Z.mk(s,p)}<strong>${p===R.me.pid?"أنت":e(R.nameOf(p))}</strong>${dead?"<small>طلع 🧂</small>":gone?"<small>راح</small>":`${pips(s.cl[p].length,k)}${s.rd.includes(p)?`<em class="${holds(s,p)?"":"z"}">${s.nc[p]}</em>`:""}`}</div>`}).join("")}</div>`}
// كومة الأوراق المقلوبة: مكان كل ورقة ثابت من رقمها، عشان ما تنط مع كل تحديث
const pile=s=>{const n=s.pile,k=s.last?s.last.n:0,a=Math.max(0,n-9);return`<div class="pile">${Array.from({length:n-a},(_,j)=>{const i=a+j,new1=i>=n-k;return back(new1?"nw1":"",`--r:${(i*47)%50-25}deg;--x:${(i*31)%44-22}px;--y:${(i*17)%26-13}px`)}).join("")}</div>`};
const table=(s,R,say)=>`<div class="tbl2">${Z.img("stage","bgi")}${say?`<div class="sy">${say}</div>`:""}<div class="md">${pile(s)}<div class="rq"><small>المطلوب</small>${card(s.tbl)}</div></div></div>`;
const Sel={k:"",l:[]};
const mine=(s,R)=>((R.peek().h||{})[R.me.pid]||[]);
function sel(s,R){const k=s.gid+s.round;if(Sel.k!==k)Object.assign(Sel,{k,l:[]});const h=mine(s,R);Sel.l=Sel.l.filter(c=>h.includes(c));return Sel.l}
function hand(s,R){const h=mine(s,R),l=sel(s,R),m=(h.length-1)/2;if(!h.length)return"";
  return`<div class="hnd" role="group" aria-label="أوراقك">${h.map((c,i)=>`<button data-c="cd" data-i="${c}" class="${l.includes(c)?"up":""}" aria-pressed="${l.includes(c)}" aria-label="${T[ty(c)].n}" style="--r:${((i-m)*4).toFixed(1)}deg;--y:${(Math.abs(i-m)**2*3).toFixed(0)}px">${card(ty(c),hit(c,s.tbl)?"ok":"")}</button>`).join("")}</div>`}
const cups=(s,can)=>`<div class="cps c${s.set.cups}">${Array.from({length:s.set.cups},(_,i)=>{const u=s.cl[s.cur].includes(i);return u?`<div class="u">${Z.off()}<span>شربه</span></div>`:can?`<button data-c="cup" data-i="${i}" aria-label="فنجال ${i+1}">${Z.img("m_yellow","bz")}<b class="num">${i+1}</b></button>`:`<div>${Z.img("m_yellow","bz")}<b class="num">${i+1}</b></div>`}).join("")}</div>`;

const RR=Room.start({
  id:"kaddab",key:"kd",name:"كذّاب المجلس",min:2,max:20,morph:1,tag:"نزّل أوراقك مقلوبة، واكذب عليهم بدون ما تنكشف",
  hero:Z.ui.hero,top:Z.ui.top,grid:Z.ui.grid,waiting:Z.ui.waiting,
  rules:Z.how([["dallah","ورقة مطلوبة","كل جولة لها ورقة وحدة: دلة أو تمرة أو مبخرة. ومعك 5 أوراق ما يشوفها غيرك."],
    ["cards","نزّل واكذب","في دورك نزّل من 1 إلى 3 أوراق مقلوبة، وكأنها كلها المطلوبة. صدق ولا كذب، بكيفك."],
    ["bisht","البشت","يمشي مع أي ورقة، فما ينحسب كذب أبد."],
    ["call","كذّاب!","تشك في اللي قبلك؟ اكشف أوراقه. لو كذب يشرب هو، ولو كان صادق تشرب أنت."],
    ["salt","الفنجال المالح","اللي يشرب يختار فنجال من فناجيله، وواحد منها مالح. طحت فيه؟ طلعت. وآخر واحد يبقى يفوز."]]),
  head:s=>s.phase==="done"?"النتيجة":`الجولة ${s.round}`,
  init(H){Object.assign(H,{set:{cups:6,t:30},seat:[],al:[],dead:[],cl:{},rd:[],nc:{},gone:{},wins:{},sat:{},stat:{got:{},hon:{}}})},
  settings:(s,R)=>Z.row("كم فنجال لكل واحد؟",Z.stp("cups",s.set.cups,[3,4,5,6]),"أقل يعني أسرع")
    +Z.col("وقت الدور",R.seg("t",[[20,"20 ث"],[30,"30 ث"],[45,"45 ث"],[0,"بدون"]]))
    +`<p class="mute mid" style="margin:8px 0 0">${s.players.length>SEATS?`المجلس يكفي ${SEATS}، والباقين يتفرجون ويلعبون اللعبة اللي بعدها`:"أحلى شي وأنتم جالسين مع بعض أو على مكالمة"}</p>`,
  begin(H,R){
    let l=H.players.map(x=>x.pid).filter(p=>on(H,p));if(l.length<2)l=H.players.map(x=>x.pid);
    // أكثر من 8: اللي لعبوا أقل أول
    if(l.length>SEATS){const o=l.slice().sort((a,b)=>(H.sat[a]||0)-(H.sat[b]||0)).slice(0,SEATS);l=l.filter(p=>o.includes(p))}
    l.forEach(p=>H.sat[p]=(H.sat[p]||0)+1);
    Object.assign(H,{seat:l,al:l.slice(),dead:[],cl:{},gone:{},tbl:-1,stat:{got:{},hon:{}}});l.forEach(p=>H.cl[p]=[]);R.S.lz={};round(H,R,l[R.rnd(l.length)])},
  enough:H=>H.al.filter(p=>here(H,p)).length>1,
  redo(H,R,w){if(["cup","sip"].includes(w)&&H.al.includes(H.cur))return cup(H,R);round(H,R,H.cur||H.al[0])},
  // طلع وسط اللعبة ورجع: يكمل بنفس فناجيله
  join(H,p){if(!H.gone[p]||["lobby","done"].includes(H.phase))return;delete H.gone[p];H.al=H.seat.filter(q=>q===p||H.al.includes(q))},
  left(H,p,R){
    if(["lobby","done"].includes(H.phase)||!H.al.includes(p))return;
    const nxt=after(H,p,q=>q!==p&&H.al.includes(q));H.al=H.al.filter(q=>q!==p);H.gone[p]=1;
    if(H.al.length<2)return finish(H,R);
    const inR=H.rd.includes(p),drink=H.phase==="reveal"?H.rv.who:H.cur;
    if(["deal","turn"].includes(H.phase)&&inR||["reveal","cup","sip","sipped"].includes(H.phase)&&drink===p){round(H,R,p===H.cur?nxt:H.cur);R.note(`${R.nameOf(p)} طلع، وزّعنا من جديد`)}},
  sub(H,p,v){
    if(p!==H.cur||!v)return;
    if(H.phase==="cup")return Number.isInteger(v.u)&&v.u>=0&&v.u<H.set.cups&&!H.cl[p].includes(v.u)?{u:v.u}:undefined;
    if(H.phase!=="turn")return;
    if(v.l)return H.last?{l:1}:undefined;
    const h=RR.S.h[p]||[],c=Array.isArray(v.c)?[...new Set(v.c)]:[];
    return!H.fc&&c.length&&c.length<4&&c.every(x=>h.includes(x))?{c}:undefined},
  close(H,R){
    const p=H.cur,a=R.S.a[p];
    if(H.phase==="turn"){
      if(a&&a.l||!a&&H.fc)return call(H,R,p);
      if(a)return play(H,R,p,a.c);
      const h=R.S.h[p]||[];play(H,R,p,[h[R.rnd(h.length)]]);R.note(on(H,p)?`⏰ خلص وقت ${R.nameOf(p)}، ونزلت ورقة عنه`:`📵 ${R.nameOf(p)} مو موجود، ونزلت ورقة عنه`)}
    else if(H.phase==="cup"){const l=Array.from({length:H.set.cups},(_,i)=>i).filter(i=>!H.cl[p].includes(i));
      H.sp={u:a?a.u:l[R.rnd(l.length)],n:l.length};go(H,R,"sip",2600)}},
  every(H,R){
    // صاحب الدور انقطع أو قال «راجع لكم»: نعطيه لحظات ثم نمشي عنه
    if(H.key&&["turn","cup"].includes(H.phase)){if(on(H,H.cur)){H.ofa=0;return}H.ofa=H.ofa||Date.now();if(Date.now()-H.ofa>4000&&!R.late()){this.close(H,R);return true}return}
    if(!H.nextAt||Date.now()<H.nextAt||R.late())return;
    if(H.phase==="deal"){turn(H,R);return true}
    if(H.phase==="reveal"){H.cur=H.rv.who;cup(H,R);return true}
    if(H.phase==="sip"){const p=H.cur,bad=R.rnd(H.sp.n)===0;H.cl[p]=[...H.cl[p],H.sp.u];H.sp.bad=bad?1:0;
      if(bad){H.al=H.al.filter(q=>q!==p);H.dead.push(p);score(H)}
      go(H,R,"sipped",bad?5200:3800);return true}
    if(H.phase==="sipped"){if(H.al.length<2)finish(H,R);else round(H,R,H.al.includes(H.cur)?H.cur:after(H,H.cur,q=>H.al.includes(q)));return true}},
  next(){},swap:()=>false,
  view(s,R){
    const my=R.me.pid,e=R.esc,nm=p=>p===my?"أنت":e(R.nameOf(p)),t=T[s.tbl]||T[0],alive=s.al.includes(my),playing=s.rd.includes(my)&&alive;
    const watch=s.dead.includes(my)?`<p class="say8">طحت في المالح 🧂 تفرّج عليهم، ولا تعلّم أحد</p>`:!s.seat.includes(my)?`<p class="say8">تتفرج هاللعبة، وتلعب اللي بعدها</p>`:alive&&!playing?`<p class="say8">بتدخل معهم الجولة الجاية</p>`:"";
    const force=R.isHost&&s.cur!==my&&(!s.end||!on(s,s.cur))?`<button class="wide" data-h="force">مشّ الدور عن ${nm(s.cur)}</button>`:"";
    if(s.phase==="deal")return seats(s,R)+`<div class="tbl2 dl">${Z.img("stage","bgi")}<p class="t1">الجولة ${s.round}</p>${card(s.tbl,"xl flp")}<div class="big gt gd">المطلوب ${t.the}!</div><p>${s.cur===my?"أنت تبدأ":`${nm(s.cur)} يبدأ`}</p></div>`+(watch||hand(s,R));
    if(s.phase==="turn"){
      const me=s.cur===my,l=sel(s,R),can=me&&R.sent===undefined&&!s.done[my],ls=s.last,tm=Z.tb(s,R);
      const say=ls?`<b>${nm(ls.p)}</b> ${ls.p===my?"قلت":"يقول"}: «${t.c[ls.n-1]}»`:`${me?"ابدأ أنت":`<b>${nm(s.cur)}</b> يبدأ`}`;
      const act=can?s.fc?`<p class="say8 hot">خلصت أوراق الباقين! ما لك إلا تكشف ${nm(ls.p)}</p><div class="act one"><button class="liar" data-c="liar">كذّاب!</button></div>`
          :`<div class="act ${ls?"":"one"}"><button class="go" data-c="put" ${l.length?"":"disabled"}>${l.length?`نزّل ${plur(l.length,CARDS)}`:"اختر من 1 إلى 3"}</button>${ls?`<button class="liar" data-c="liar">كذّاب!</button>`:""}</div>`
        :me?`<p class="say8 dots">وصل</p>`:watch||`<p class="say8"><b>${nm(s.cur)}</b> <span class="dots">يفكر</span></p>`;
      return seats(s,R)+table(s,R,say)+tm+(playing?hand(s,R):"")+act+(playing&&!holds(s,my)&&!me?`<p class="mute mid">خلصت أوراقك، أنت بأمان لين تنكشف آخر ورقة لك</p>`:"")+force}
    if(s.phase==="reveal"){const r=s.rv,n=r.c.length;
      return seats(s,R)+`<div class="tbl2 rvl" style="--w:${(.9+n*.45).toFixed(2)}s">${Z.img("stage","bgi")}<p class="t1">${r.fc?`${nm(r.by)} ${r.by===my?"لازم تكشف":"لازم يكشف"} ${nm(r.p)}`:`${r.by===my?"قلت":`${nm(r.by)} قال`} ${r.p===my?"لك":`لـ${nm(r.p)}`}: كذّاب!`}</p><p>المطلوب ${t.the}</p><div class="rcs">${r.c.map((c,i)=>`<div class="fl ${hit(c*100,s.tbl)?"y":"n"}" style="--d:${(.5+i*.45).toFixed(2)}s"><div>${back()}${card(c)}</div><i>${hit(c*100,s.tbl)?"✓":"✕"}</i></div>`).join("")}</div>
<div class="vrd ${r.lie?"l":"h"}"><div class="big gt ${r.lie?"":"gd"}">${r.lie?"كذّاب! 🤥":"صادق! 😎"}</div><p>${r.who===my?"عليك فنجال":`${nm(r.who)} عليه فنجال`} ☕</p></div></div>`+watch}
    if(s.phase==="cup"){const me=s.cur===my,n=s.set.cups-s.cl[s.cur].length,can=me&&R.sent===undefined&&!s.done[my];
      return seats(s,R)+`<div class="tbl2 cpp">${Z.img("stage","bgi")}<div class="big gt gd">${me?"اختر فنجالك":`${nm(s.cur)} يختار`}</div><p>${n<2?"ما بقى إلا المالح! 😬":`واحد من الـ${n} مالح 🧂`}</p>${cups(s,can)}</div>`+Z.tb(s,R)+(me?"":watch)+force}
    if(s.phase==="sip")return seats(s,R)+`<div class="tbl2 spp">${Z.img("stage","bgi")}<p class="t1">${s.cur===my?"تشرب":`${nm(s.cur)} يشرب`} الفنجال ${s.sp.u+1}</p>${Z.img("m_yellow","sip1")}<div class="big gt gd dots">يا ساتر</div></div>`;
    if(s.phase==="sipped"){const me=s.cur===my,b=s.sp.bad,n=s.sp.n-1;
      return seats(s,R)+`<div class="tbl2 spp ${b?"bad":"fine"}">${Z.img("stage","bgi")}<p class="t1">${nm(s.cur)}</p>${Z.img(b?"salt":"m_yellow","sip2")}<div class="big gt ${b?"":"gd"}">${b?"مالح! 🧂":"قهوة زينة ☕"}</div><p>${b?`${me?"طلعت":"طلع"} من المجلس${s.al.length>1?`، وباقي ${s.al.length}`:""}`:`${me?"سلمت":"سلم"}! باقي ${me?"لك":"له"} ${plur(n,CUPS)}`}</p></div>`}
    /* النهاية */
    const w=s.al,one=w.length===1,ord=[...s.al,...s.dead.slice().reverse()].filter(p=>R.nameOf(p)),g=s.stat,bst=o=>Object.entries(o||{}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])[0],times=n=>plur(n,["مرة وحدة","مرتين","مرات","مرة"]),a=bst(g.lz),b=bst(g.got),c=bst(g.hon);
    return`<div ${one?"":"data-nowin"}>${Z.stg(Z.hd(one?"كذّاب المجلس":"وقفتوا قبل النهاية",one?e(R.nameOf(w[0])):"محد فاز")+Z.img("/cup","cup")+(one?`<div class="tw">${Z.mk(s,w[0])}</div><p>${s.gone&&Object.keys(s.gone).length&&!s.dead.length?"الباقين طلعوا":`شرب ${plur((s.cl[w[0]]||[]).length,CUPS).replace(/^0 .*/,"ولا فنجال")} وما طاح في المالح`}</p>`:""),"fin")}</div>`
      +R.awards([a&&{i:"🤥",t:"أكذب واحد",n:R.nameOf(a[0]),d:`كذب وما انكشف ${times(a[1])}`},b&&{i:"🕵️",t:"كشّاف الكذب",n:R.nameOf(b[0]),d:`كشف ${times(b[1])}`},c&&{i:"😇",t:"مظلوم المجلس",n:R.nameOf(c[0]),d:`كان صادق وقالوا له كذّاب ${times(c[1])}`}])+R.again()
      +`<div class="card"><h2>مين بقى أكثر؟</h2><ul class="list">${ord.map((p,i)=>`<li><span class="av">${one||!w.includes(p)?i+1:1}</span><span class="nm">${e(R.nameOf(p))}${p===my?'<span class="you">أنت</span>':""}</span>${s.wins[p]?`<span class="wn1">🏆 ${s.wins[p]}</span>`:""}${pips((s.cl[p]||[]).length,s.set.cups)}</li>`).join("")}</ul></div>`},
  after(s,R){
    // زر الشات ما يغطي أوراقك وأنت عليك الدور
    document.body.classList.toggle("hush",s.cur===R.me.pid&&["turn","cup"].includes(s.phase));
    const A=Arena,app=R.$("app"),k=s.phase+s.round+(s.key||""),F=(n,d)=>setTimeout(()=>window.FX&&FX.sound(n),d||0);if(app._k===k)return;const old=app._k;app._k=k;clearTimeout(app._v);if(!old)return;
    const my=R.me.pid;
    if(s.phase==="deal"&&A.on)A.G.from(A.all(app,".hnd button"),{y:-420,rotation:-60,duration:.5,ease:"back.out(1.1)",stagger:.09,delay:.2,clearProps:"transform"});
    if(s.phase==="turn"){if(s.last&&A.on)A.G.from(A.all(app,".pile .nw1"),{y:s.last.p===my?260:-220,rotation:180,duration:.42,ease:"power3.out",stagger:.07,clearProps:"transform"});if(s.cur===my){F("alert",350);window.FX&&FX.buzz&&FX.buzz([70,50,70])}}
    if(s.phase==="reveal"){const n=s.rv.c.length;for(let i=0;i<n;i++)F("tap",600+i*450);app._v=setTimeout(()=>window.FX&&FX.sound(s.rv.who===my?"bad":"good"),950+n*450)}
    if(s.phase==="cup"){A.pop(A.all(app,".cps>*"),{duration:.4,stagger:.05})}
    if(s.phase==="sip")F("drum");
    if(s.phase==="sipped"){F(s.sp.bad?"bad":"good");if(s.sp.bad&&A.on)A.G.fromTo(app,{x:-10},{x:0,duration:.6,ease:"elastic.out(1.6,.2)",clearProps:"transform"})}
    if(s.phase==="done")Z.ui.move(s,app)},
  click(d,b,R){const s=R.st;if(s.phase==="lobby")return;
    if(d.c==="cd"){const l=sel(s,R),c=+d.i,i=l.indexOf(c);if(i>=0)l.splice(i,1);else if(l.length>2)return R.toast("3 أوراق بالكثير");else l.push(c);window.FX&&FX.sound("tap");return R.render()}
    if(s.cur!==R.me.pid||R.sent!==undefined)return;
    if(d.c==="put"&&s.phase==="turn"){const l=sel(s,R).slice();if(l.length)R.submit({c:l})}
    if(d.c==="liar"&&s.phase==="turn"&&s.last)R.submit({l:1});
    if(d.c==="cup"&&s.phase==="cup")R.submit({u:+d.i})},
  // للشاشة: عدد الأوراق بس. نوع الورق ما يروح إلا بعد الكشف
  tv(s){const nm=p=>TV.names(s,[p]),bg="kaddab/art/stage",ph=s.phase;
    if(ph==="lobby")return{};
    const k=s.set.cups,ppl=TV.ppl(s,s.seat,p=>s.dead.includes(p)?{s:"x",r:"طلع 🧂"}:!s.al.includes(p)?{s:"x",r:"راح"}:Object.assign({r:`☕ ${s.cl[p].length} من ${k}${s.rd.includes(p)?` · 🂠 ${s.nc[p]}`:""}`},["turn","cup"].includes(ph)&&p===s.cur?{s:0}:{}));
    if(ph==="done"){const w=s.al,rows=[...w,...s.dead.slice().reverse()].map((p,i)=>({...TV.one(s,p),v:String(w.length===1?i+1:w.includes(p)?1:i+1),x:`☕ ${(s.cl[p]||[]).length} من ${k}`,hi:w.length===1&&!i?1:0}));
      return{tag:"النتيجة",bg,win:w.length===1?{t:`فاز ${nm(w[0])}!`,s:"كذّاب المجلس",pod:rows.slice(0,3).map((r,i)=>({n:r.n,f:r.f,v:3-i,x:String(i+1)}))}:{t:"محد فاز",s:"وقفتوا قبل النهاية",art:"kaddab/art/salt"},rows}}
    const t=T[s.tbl],v={k:ph+s.key+s.round,tag:`الجولة ${s.round} · المطلوب ${t.the}`,bg,ppl},kd=o=>({kd:Object.assign({t:s.tbl,n:s.pile},o)});
    if(s.end)Object.assign(v,{ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000});
    if(ph==="deal")return Object.assign(v,{kick:"الورقة المطلوبة",big:t.the,sub:`${nm(s.cur)} يبدأ`,...kd({n:0})});
    if(ph==="turn")return Object.assign(v,{kick:s.last?`${nm(s.last.p)} يقول`:"أول الجولة",big:s.last?`«${t.c[s.last.n-1]}»`:`${nm(s.cur)} يبدأ`,sub:s.last?`${nm(s.cur)}: يصدّقه ولا يقول كذّاب؟`:"ينزّل من 1 إلى 3 أوراق",...kd({l:s.last?s.last.n:0})});
    if(ph==="reveal"){const r=s.rv;return Object.assign(v,{kick:`${nm(r.by)} كشف ${nm(r.p)}`,big:r.lie?"كذّاب! 🤥":"صادق! 😎",sub:`${nm(r.who)} عليه فنجال ☕`,...kd({c:r.c.map(c=>[c,hit(c*100,s.tbl)?1:0])})})}
    const cp=o=>kd({u:Array.from({length:k},(_,i)=>s.cl[s.cur].includes(i)?1:0),...o});
    if(ph==="cup")return Object.assign(v,{kick:`${nm(s.cur)} يختار فنجال`,big:`واحد من ${k-s.cl[s.cur].length} مالح 🧂`,...cp()});
    if(ph==="sip")return Object.assign(v,{kick:`${nm(s.cur)} يشرب`,big:"يا ساتر…",...cp({p:s.sp.u})});
    return Object.assign(v,{kick:nm(s.cur),big:s.sp.bad?"مالح! 🧂":"قهوة زينة ☕",sub:s.sp.bad?"طلع من المجلس":"سلم!",...cp({p:s.sp.u,b:s.sp.bad})})}
});
Z.bind(RR);
}
