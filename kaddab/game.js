/* «كذّاب المجلس»: كل جولة لها ورقة مطلوبة. صاحب الدور ينزّل من 1 إلى 3 أوراق مقلوبة ويقول إنها كلها المطلوبة،
   واللي بعده يا ينزّل، يا يقول «كذّاب!» وتنكشف. الغلطان يختار فنجال، وواحد من فناجيله مالح: اللي يطيح فيه يطلع. آخر واحد يبقى يفوز.
   الورقة رقم: النوع*100 + رقمها. الأنواع 0 إكه، 1 شايب، 2 بنت، 3 جوكر (يمشي مع أي ورقة).
   المراحل: deal توزيع، turn الدور، reveal كشف، pick اختيار مين يشرب (وضع «صبّها لغيرك»)، cup اختيار الفنجال، sip يشرب، sipped النتيجة، done.
   السر في R.S عند المضيف: h أوراق كل واحد، lc آخر أوراق نزلت، lz كذبات ما انكشفت، tp ورقة الفخ. وH.q اللي باقي عليهم يشربون بعد الحالي. والمالح ما يتحدد إلا لحظة الشرب، فما فيه سر ينكشف قبلها. */
{
const T=[{k:"ka",l:"A",n:"إكه",the:"الإكه",c:["إكه وحدة","إكتين","3 إكك"],col:"#1d1a16"},{k:"kk",l:"K",n:"شايب",the:"الشايب",c:["شايب واحد","شايبين","3 شيّاب"],col:"#c2241c"},{k:"kq",l:"Q",n:"بنت",the:"البنت",c:["بنت وحدة","بنتين","3 بنات"],col:"#a3278f"},{k:"kj",l:"★",n:"جوكر",the:"الجوكر",c:[],col:"#1f8f52"}];
// أوضاع اللعب: n الاسم، d وش يفرق
const MD={basic:{n:"العادي",d:"الغلطان يشرب"},trap:{n:"ورقة الفخ",d:"ورقة وحدة فيها فخ: لو كذّبوك وهي بين أوراقك وأنت صادق، يشربون كلهم إلا أنت. يحلى من 3 وفوق"},pass:{n:"صبّها لغيرك",d:"اللي يكسب التحدي يختار مين يشرب. يحلى من 3 وفوق"}};
// في «صبّها لغيرك» لو ما بقى إلا اثنين ما فيه اختيار: الغلطان يشرب
const pours=s=>s.set.mode==="pass"&&s.al.length>2;
const JK=3,HAND=5,SEATS=6,SK=6,ty=c=>Math.floor(c/100),hit=(c,t)=>ty(c)===t||ty(c)===JK;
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
  // الفخ ورقة مطلوبة عند واحد من الجالسين، ولو محد عنده منها فما فيه فخ هالجولة
  R.S.tp=-1;if(H.set.mode==="trap"){const w=[].concat(...Object.values(R.S.h)).filter(c=>ty(c)===t);if(w.length)R.S.tp=w[R.rnd(w.length)]}
  Object.assign(H,{q:[],tbl:t,last:null,pile:0,fc:0,rv:null,sp:null,cur:H.rd.includes(start)?start:after(H,start,p=>H.rd.includes(p))||H.rd[0]});
  go(H,R,"deal",3600)}
const turn=(H,R)=>{H.ofa=0;R.open("turn",H.set.t,[H.cur])};
const cup=(H,R)=>{H.ofa=0;H.sp=null;R.open("cup",20,[H.cur])};
const pick1=(H,R)=>{H.ofa=0;R.open("pick",20,[H.cur])};
const targets=H=>H.al.filter(p=>p!==H.cur);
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
  // الفخ: كان صادق وفيها ورقة الفخ، فيشربون كلهم إلا هو، واللي كذّبه أول واحد
  const tp=!lie&&R.S.lc.includes(R.S.tp),i=H.seat.indexOf(p);
  H.q=tp?[...H.seat.slice(i+1),...H.seat.slice(0,i)].filter(q=>q!==l.p&&H.al.includes(q)):[];
  H.rv={by:p,p:l.p,c:R.S.lc.map(ty),lie:lie?1:0,who,fc:H.fc,win:lie?p:l.p,...(tp?{tp:R.S.lc.indexOf(R.S.tp)}:{})};go(H,R,"reveal",4300+R.S.lc.length*450)}

/* ---------- الشخصيات ---------- */
// كل واحد له شخصية: اللي اختارها، وإلا أول وحدة ما أخذها أحد
const skin=(s,p)=>{const k=s.skin||{};if(k[p]>=0)return k[p];const u=new Set(Object.values(k)),l=s.players.map(x=>x.pid).filter(q=>!(k[q]>=0));let i=l.indexOf(p),f=[0,1,2,3,4,5].filter(x=>!u.has(x));if(!f.length)f=[0,1,2,3,4,5];return f[Math.max(0,i)%f.length]};
Z.mk=(s,p,c="",x="")=>Z.img("h"+(skin(s,p)+1),"bz hd8 "+c,x);
const pickSkin=(s,R)=>{const my=skin(s,R.me.pid),t=s.players.filter(x=>x.pid!==R.me.pid).map(x=>skin(s,x.pid)),many=s.players.length>SK;return`<div class="card"><h2>اختر شخصيتك</h2><div class="sks">${Array.from({length:SK},(_,i)=>`<button data-c="skin" data-i="${i}" class="${i===my?"on":""}" aria-pressed="${i===my}" aria-label="شخصية ${i+1}" ${!many&&t.includes(i)?"disabled":""}>${Z.img("h"+(i+1),"hd8")}</button>`).join("")}</div></div>`};

/* ---------- المجلس المرسوم ---------- */
// يشتغل من أول الغرفة في الخلفية. لو الجوال ما يدعمه أو ما تحمّل، تبقى اللعبة بالرسم العادي
const D3={ok:0,try(){if(this.t||!window.Majlis||window.__bot)return; // لاعبين رابط التجربة الوهميين مخفيين، فما يحتاجون رسم
    this.t=1;const h=document.createElement("div");h.id="mj";document.body.prepend(h);
    Majlis.start(h).then(()=>{this.ok=1;RR.st&&RR.render()}).catch(()=>{h.remove()})},
  // طلع من الغرفة: المجلس ما يبقى فوق الصفحة الرئيسية
  off:()=>document.body.classList.remove("m3","mnu","hush"),
  on:s=>D3.ok&&Majlis.live&&s&&!["lobby","done","wait","ended"].includes(s.phase),
  sync(s,R){if(this.ok&&Majlis.live&&s.players.length<=SK)Majlis.warm(s.players.map(x=>skin(s,x.pid)));const on=this.on(s)&&!!document.querySelector(".hud");document.body.classList.toggle("m3",!!on);if(!on)return;
    const b=document.querySelector(".hud .hb"),pad=Math.min(innerHeight*.45,b?b.offsetHeight:0);
    const tp=document.querySelector("main>.top"),ht=document.querySelector(".hud .ht");if(tp)document.body.style.setProperty("--tph",tp.offsetHeight+"px");
    Majlis.set(s,{me:R.me.pid,pad,top:ht?ht.getBoundingClientRect().bottom:110,skin:p=>skin(s,p),lost:()=>{this.ok=0;R.render()},tag:p=>tag3(RR.st||s,p,R)});if(this.pad!==pad){this.pad=pad;Majlis.size()}}};
// اسم الشارب ما يقول «طلع» إلا بعد ما يشرب قدامهم
const Sip={k:"",t:0},sipping=(s,p)=>{if(s.phase!=="sipped"||s.cur!==p)return false;const k=s.gid+s.round+p+s.cl[p].length;if(Sip.k!==k)Object.assign(Sip,{k,t:Date.now()});return Date.now()-Sip.t<1900};
const tag3=(s,p,R)=>{const wt=sipping(s,p),dead=!wt&&s.dead.includes(p),gone=!wt&&!dead&&!s.al.includes(p),l=s.last,act=["turn","pick","cup","sip","sipped"].includes(s.phase)&&s.cur===p;
  return`${s.phase==="turn"&&l&&l.p===p?`<q>${T[s.tbl].c[l.n-1]}</q>`:s.phase==="reveal"&&s.rv.by===p?`<q class="r">كذّاب!</q>`:""}<div class="${act?"on":""} ${dead||gone?"x":""}"><strong>${R.esc(R.nameOf(p))}</strong>${dead?"<small>طلع 🧂</small>":gone?"<small>راح</small>":`${s.rd.includes(p)?`<em class="${holds(s,p)?"":"z"}">${s.nc[p]}</em>`:""}${pips(s.cl[p].length,s.set.cups)}`}</div>`};
const hud=(s,R,o)=>`<div class="hud"><div class="ht">${o.rq===0?"":`<span class="rq3" aria-label="المطلوب ${T[s.tbl].the}">${card(s.tbl)}</span>`}<p>${o.t}</p><button class="mn3" data-c="mn" aria-label="خيارات الغرفة">⋯</button></div>${o.big?`<div class="hm ${o.cls||""}"><div class="big gt ${o.red?"":"gd"}">${o.big}</div>${o.sub?`<p>${o.sub}</p>`:""}</div>`:""}<div class="hb">${o.b||""}</div></div><div class="card mr8"><p class="mid"><b>${cfg(s)}</b></p><p class="mute mid">${(MD[s.set.mode]||MD.basic).d}</p><details class="hw8"><summary>طريقة اللعب</summary>${RULES}</details></div>`;

/* ---------- الرسم ---------- */
const card=(t,c="",x="")=>`<span class="kc ${c}" style="--c:${T[t].col};${x}"><u>${T[t].l}</u>${Z.img(T[t].k)}<b>${T[t].n}</b></span>`;
const back=(c="",x="")=>`<span class="kc bk2 ${c}" style="${x}"><i></i></span>`;
const pips=(n,k)=>`<span class="pp" aria-label="شرب ${n} من ${k}">${Array.from({length:k},(_,i)=>`<i class="${i<n?"u":""}"></i>`).join("")}</span>`;
function seats(s,R){const e=R.esc,k=s.set.cups;
  return`<div class="sts n${Math.min(4,s.seat.length)}">${s.seat.map(p=>{const dead=s.dead.includes(p),gone=!dead&&!s.al.includes(p),act=["turn","pick","cup","sip","sipped"].includes(s.phase)&&s.cur===p;
    return`<div class="${dead||gone?"x":""} ${act?"on":""} ${p===R.me.pid?"me":""}">${dead||gone?Z.off():Z.mk(s,p)}<strong>${p===R.me.pid?"أنت":e(R.nameOf(p))}</strong>${dead?"<small>طلع 🧂</small>":gone?"<small>راح</small>":`${pips(s.cl[p].length,k)}${s.rd.includes(p)?`<em class="${holds(s,p)?"":"z"}">${s.nc[p]}</em>`:""}`}</div>`}).join("")}</div>`}
// كومة الأوراق المقلوبة: مكان كل ورقة ثابت من رقمها، عشان ما تنط مع كل تحديث
const pile=s=>{const n=s.pile,k=s.last?s.last.n:0,a=Math.max(0,n-9);return`<div class="pile">${Array.from({length:n-a},(_,j)=>{const i=a+j,new1=i>=n-k;return back(new1?"nw1":"",`--r:${(i*47)%50-25}deg;--x:${(i*31)%44-22}px;--y:${(i*17)%26-13}px`)}).join("")}</div>`};
const table=(s,R,say)=>`<div class="tbl2">${Z.img("stage","bgi")}${say?`<div class="sy">${say}</div>`:""}<div class="md">${pile(s)}<div class="rq"><small>المطلوب</small>${card(s.tbl)}</div></div></div>`;
const Sel={k:"",l:[]};
const mine=(s,R)=>((R.peek().h||{})[R.me.pid]||[]);
function sel(s,R){const k=s.gid+s.round;if(Sel.k!==k)Object.assign(Sel,{k,l:[]});const h=mine(s,R);Sel.l=Sel.l.filter(c=>h.includes(c));return Sel.l}
function hand(s,R){const h=mine(s,R),l=sel(s,R),m=(h.length-1)/2;if(!h.length)return"";
  return`<div class="hnd" role="group" aria-label="أوراقك">${h.map((c,i)=>`<button data-c="cd" data-i="${c}" class="${l.includes(c)?"up":""} ${R.peek().tp===c?"tp":""}" aria-pressed="${l.includes(c)}" aria-label="${T[ty(c)].n}" style="--r:${((i-m)*4).toFixed(1)}deg;--y:${(Math.abs(i-m)**2*3).toFixed(0)}px">${card(ty(c),hit(c,s.tbl)?"ok":"")}</button>`).join("")}</div>`}
const cups=(s,can)=>`<div class="cps c${s.set.cups}">${Array.from({length:s.set.cups},(_,i)=>{const u=s.cl[s.cur].includes(i);return u?`<div class="u">${Z.off()}<span>${can?"شربته":"شربه"}</span></div>`:can?`<button data-c="cup" data-i="${i}" aria-label="فنجال ${i+1}">${Z.img("m_yellow","bz")}<b class="num">${i+1}</b></button>`:`<div>${Z.img("m_yellow","bz")}<b class="num">${i+1}</b></div>`}).join("")}</div>`;

const RULES=Z.how([["ka","ورقة مطلوبة","كل جولة لها ورقة وحدة: إكه أو شايب أو بنت. ومعك 5 أوراق ما يشوفها غيرك."],
    ["cards","نزّل واكذب","في دورك نزّل من 1 إلى 3 أوراق مقلوبة، وكأنها كلها المطلوبة. صدق ولا كذب، بكيفك."],
    ["kj","الجوكر","يمشي مع أي ورقة، فما ينحسب كذب أبد."],
    ["call","كذّاب!","تشك في اللي قبلك؟ اكشف أوراقه. لو كذب يشرب هو، ولو كان صادق تشرب أنت. وآخر واحد باقي معه ورق لازم يكشف اللي قبله."],
    ["kk","كم ورقة؟","لين 4 لاعبين: 6 من كل نوع وجوكرين. ومع 5 أو 6: 9 من كل نوع و3 جوكر. وبعد كل كشف نوزّع ورق جديد، والفناجيل اللي شربتها تبقى محسوبة عليك."],
    ["salt","الفنجال المالح","اللي يشرب يختار فنجال من فناجيله، وواحد منها مالح. طحت فيه؟ طلعت. وآخر واحد يبقى يفوز."],["kq","أوضاع اللعب","غير العادي فيه «ورقة الفخ»: لو كذّبوك وهي بين أوراقك وأنت صادق، يشربون كلهم إلا أنت. و«صبّها لغيرك»: اللي يكسب التحدي يختار مين يشرب."]]);
// سطر الإعدادات للضيوف، وطريقة اللعب لأنهم يدخلون بالرابط وما يمرون على الرئيسية
const cfg=s=>`${(MD[s.set.mode]||MD.basic).n} · ${plur(s.set.cups,CUPS)} · ${s.set.t?`${s.set.t} ثانية للدور`:"بدون وقت"}`;
const guide=(s,R)=>R.isHost?"":`<div class="card"><h2>إعدادات المضيف</h2><p class="mid" style="margin:0 0 4px"><b>${cfg(s)}</b></p><p class="mute mid" style="margin:0 0 10px">${(MD[s.set.mode]||MD.basic).d}</p><details class="hw8"><summary>طريقة اللعب</summary>${RULES}</details></div>`;

const How={o:false,y:0};
const RR=Room.start({
  id:"kaddab",key:"kd",name:"كذّاب المجلس",min:2,max:20,morph:1,tag:"نزّل أوراقك مقلوبة، واكذب عليهم بدون ما تنكشف",
  hero:(...a)=>(D3.off(),Z.ui.hero(...a)),top:(...a)=>(D3.off(),Z.ui.top(...a)),
  waiting:(s,R)=>Z.stg(`<p class="t1">${`فنجالك مصبوب يا ${R.esc(R.nameOf(R.me.pid))}`}</p><p>${R.waitT()}</p>${Z.mk(s,R.me.pid,"me press")}`,"","270px"),
  grid:(s,R)=>`<div class="card"><h2>الجالسين (${s.players.length})</h2><div class="slots">${s.players.map(x=>`<div class="${x.pid===R.me.pid?"me":""}">${Z.mk(s,x.pid)}<strong>${x.pid===s.host?"👑 ":""}${R.esc(x.name)}${x.pid===R.me.pid?"<em>أنت</em>":""}</strong>${R.isHost&&x.pid!==R.me.pid?`<span class="hb"><button data-give="${R.esc(x.pid)}" aria-label="سلّم الغرفة لـ${R.esc(x.name)}">سلّمه</button><button data-kick="${R.esc(x.pid)}" aria-label="طلّع ${R.esc(x.name)}">طلّع</button></span>`:""}</div>`).join("")}</div></div>`,
  lobby:(s,R)=>pickSkin(s,R)+guide(s,R),
  act(H,a,R){const v=a.v;if(a.k!=="skin"||H.phase!=="lobby"||!Number.isInteger(v)||v<0||v>=SK)return;if(H.players.length<=SK&&H.players.some(x=>x.pid!==a.pid&&skin(H,x.pid)===v))return;
    // نثبّت شخصيات الباقين عشان ما تتبدل عليهم
    H.players.forEach(x=>H.skin[x.pid]=skin(H,x.pid));H.skin[a.pid]=v;return true},
  rules:RULES,
  head:s=>s.phase==="done"?"النتيجة":`الجولة ${s.round}`,
  init(H){Object.assign(H,{set:{mode:"basic",cups:6,t:30},seat:[],al:[],dead:[],cl:{},rd:[],nc:{},gone:{},skin:{},wins:{},sat:{},stat:{got:{},hon:{}}})},
  settings:(s,R)=>Z.col("وضع اللعب",R.seg("mode",Object.entries(MD).map(([k,m])=>[k,m.n])))+`<p class="mute mid" style="margin:2px 0 8px">${(MD[s.set.mode]||MD.basic).d}</p>`+Z.row("كم فنجال لكل واحد؟",Z.stp("cups",s.set.cups,[3,4,5,6]),"أقل يعني أسرع")
    +Z.col("وقت الدور",R.seg("t",[[20,"20 ث"],[30,"30 ث"],[45,"45 ث"],[0,"بدون"]]))
    +`<p class="mute mid" style="margin:8px 0 0">${s.players.length>SEATS?`المجلس يكفي ${SEATS}، والباقين يتفرجون ويلعبون اللعبة اللي بعدها`:"أحلى شي وأنتم جالسين مع بعض أو على مكالمة"}</p>`,
  begin(H,R){
    let l=H.players.map(x=>x.pid).filter(p=>on(H,p));if(l.length<2)l=H.players.map(x=>x.pid);
    // أكثر من 6: اللي لعبوا أقل أول
    if(l.length>SEATS){const o=l.slice().sort((a,b)=>(H.sat[a]||0)-(H.sat[b]||0)).slice(0,SEATS);l=l.filter(p=>o.includes(p))}
    H.players.forEach(x=>H.skin[x.pid]=skin(H,x.pid));
    l.forEach(p=>H.sat[p]=(H.sat[p]||0)+1);
    Object.assign(H,{seat:l,al:l.slice(),dead:[],cl:{},gone:{},tbl:-1,stat:{got:{},hon:{}}});l.forEach(p=>H.cl[p]=[]);R.S.lz={};round(H,R,l[R.rnd(l.length)])},
  // لو بقى واحد في المجلس ما نوقف: خلها توصل للنتيجة
  enough:H=>H.al.length<2||H.al.filter(p=>here(H,p)).length>1,
  redo(H,R,w){if(H.al.includes(H.cur)){if(["cup","sip"].includes(w))return cup(H,R);if(w==="pick")return pick1(H,R)}round(H,R,H.cur||H.al[0])},
  // طلع وسط اللعبة ورجع: يكمل بنفس فناجيله
  join(H,p){if(!H.gone[p]||["lobby","done"].includes(H.phase))return;delete H.gone[p];H.al=H.seat.filter(q=>q===p||H.al.includes(q))},
  left(H,p,R){
    if(["lobby","done"].includes(H.phase)||!H.al.includes(p))return;
    const nxt=after(H,p,q=>q!==p&&H.al.includes(q));H.al=H.al.filter(q=>q!==p);H.gone[p]=1;
    if(H.al.length<2)return finish(H,R);
    H.q=(H.q||[]).filter(q=>q!==p);
    const inR=H.rd.includes(p),drink=H.phase==="reveal"?(pours(H)?H.rv.win:H.rv.who):H.cur;
    if(["deal","turn"].includes(H.phase)&&inR||["reveal","pick","cup","sip","sipped"].includes(H.phase)&&drink===p){round(H,R,p===H.cur?nxt:H.cur);R.note(`${R.nameOf(p)} طلع، وزّعنا من جديد`)}},
  sub(H,p,v){
    if(p!==H.cur||!v)return;
    if(H.phase==="cup")return Number.isInteger(v.u)&&v.u>=0&&v.u<H.set.cups&&!H.cl[p].includes(v.u)?{u:v.u}:undefined;
    if(H.phase==="pick")return targets(H).includes(v.w)?{w:v.w}:undefined;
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
    else if(H.phase==="pick"){const l=targets(H);H.cur=a&&l.includes(a.w)?a.w:l.includes(H.rv.who)?H.rv.who:l[0];cup(H,R)}
    else if(H.phase==="cup"){const l=Array.from({length:H.set.cups},(_,i)=>i).filter(i=>!H.cl[p].includes(i));
      H.sp={u:a?a.u:l[R.rnd(l.length)],n:l.length};go(H,R,"sip",2600)}},
  every(H,R){
    // انطرد أو طلع واللعبة موقفة: نشيله أول ما نكمل
    const g=!["lobby","done"].includes(H.phase)&&H.al.find(p=>!here(H,p));if(g){this.left(H,g,R);return true}
    // صاحب الدور انقطع أو قال «راجع لكم»: نعطيه لحظات ثم نمشي عنه
    if(H.key&&["turn","pick","cup"].includes(H.phase)){if(on(H,H.cur)){H.ofa=0;return}H.ofa=H.ofa||Date.now();if(Date.now()-H.ofa>4000&&!R.late()){this.close(H,R);return true}return}
    if(!H.nextAt||Date.now()<H.nextAt||R.late())return;
    if(H.phase==="deal"){turn(H,R);return true}
    if(H.phase==="reveal"){if(pours(H)){H.cur=H.rv.win;pick1(H,R)}else{H.cur=H.rv.who;cup(H,R)}return true}
    if(H.phase==="sip"){const p=H.cur,bad=R.rnd(H.sp.n)===0;H.cl[p]=[...H.cl[p],H.sp.u];H.sp.bad=bad?1:0;
      if(bad){H.al=H.al.filter(q=>q!==p);H.dead.push(p);score(H)}
      go(H,R,"sipped",bad?5200:3800);return true}
    if(H.phase==="sipped"){if(H.al.length<2)finish(H,R);else if((H.q||[]).length){H.cur=H.q.shift();cup(H,R)}else round(H,R,H.al.includes(H.cur)?H.cur:after(H,H.cur,q=>H.al.includes(q)));return true}},
  next(){},swap:()=>false,
  view(s,R){
    const my=R.me.pid,e=R.esc,nm=p=>p===my?"أنت":e(R.nameOf(p)),t=T[s.tbl]||T[0],alive=s.al.includes(my),playing=s.rd.includes(my)&&alive;
    const watch=s.dead.includes(my)?`<p class="say8">طحت في المالح 🧂 تفرّج عليهم، ولا تعلّم أحد</p>`:!s.seat.includes(my)?`<p class="say8">تتفرج هاللعبة، وتلعب اللي بعدها</p>`:alive&&!playing?`<p class="say8">بتدخل معهم الجولة الجاية</p>`:"";
    const force=R.isHost&&s.cur!==my&&(!s.end||!on(s,s.cur))?`<button class="wide" data-h="force">مشّ الدور عن ${nm(s.cur)}</button>`:"";
    const d3=D3.on(s),live=me=>me&&R.sent===undefined&&!s.done[my];
    if(d3&&s.phase==="deal")return hud(s,R,{t:`الجولة ${s.round}`,rq:0,big:`المطلوب ${t.the}!`,sub:s.cur===my?"أنت تبدأ":`${nm(s.cur)} يبدأ`,cls:"dl3",b:`<div class="q3">${card(s.tbl,"xl flp")}</div>`+(watch||hand(s,R))});
    if(s.phase==="deal")return seats(s,R)+`<div class="tbl2 dl">${Z.img("stage","bgi")}<p class="t1">الجولة ${s.round}</p>${card(s.tbl,"xl flp")}<div class="big gt gd">المطلوب ${t.the}!</div><p>${s.cur===my?"أنت تبدأ":`${nm(s.cur)} يبدأ`}</p></div>`+(watch||hand(s,R));
    if(s.phase==="turn"){
      const me=s.cur===my,l=sel(s,R),can=me&&R.sent===undefined&&!s.done[my],ls=s.last,tm=Z.tb(s,R);
      const say=ls?`<b>${nm(ls.p)}</b> ${ls.p===my?"قلت":"يقول"}: «${t.c[ls.n-1]}»`:`${me?"ابدأ أنت":`<b>${nm(s.cur)}</b> يبدأ`}`;
      const act=can?s.fc?`<p class="say8 hot">خلصت أوراق الباقين! ما لك إلا تكشف ${nm(ls.p)}</p><div class="act one"><button class="liar" data-c="liar">كذّاب!</button></div>`
          :`<div class="act ${ls?"":"one"}"><button class="go" data-c="put" ${l.length?"":"disabled"}>${l.length?`نزّل ${plur(l.length,CARDS)}`:"اختر من 1 إلى 3"}</button>${ls?`<button class="liar" data-c="liar">كذّاب!</button>`:""}</div>`
        :me?`<p class="say8 dots">وصل</p>`:watch||`<p class="say8"><b>${nm(s.cur)}</b> <span class="dots">يفكر</span></p>`;
      if(d3)return hud(s,R,{t:me&&ls?`${say}<br>تصدّقه؟`:me||!ls?say:`${say}<br><small>دور ${nm(s.cur)}</small>`,b:tm+(alive?`<p class="my8">شربت ${s.cl[my].length} من ${s.set.cups} ${pips(s.cl[my].length,s.set.cups)}</p>`:"")+(playing?hand(s,R):"")+(me||watch?act:"")+force});
      return seats(s,R)+table(s,R,say)+tm+(playing?hand(s,R):"")+act+(playing&&!holds(s,my)&&!me?`<p class="mute mid">خلصت أوراقك، أنت بأمان لين تنكشف آخر ورقة لك</p>`:"")+force}
    if(s.phase==="reveal"){const r=s.rv,n=r.c.length;
      if(d3)return hud(s,R,{t:`${r.fc?`${nm(r.by)} ${r.by===my?"لازم تكشف":"لازم يكشف"} ${nm(r.p)}`:`${r.by===my?"قلت":`${nm(r.by)} قال`} ${r.p===my?"لك":`لـ${nm(r.p)}`}: كذّاب!`}`,b:`<div class="vrd ${r.lie?"l":"h"}" style="--w:${(1.4+n*.45).toFixed(2)}s"><div class="big gt ${r.lie?"":"gd"}">${r.tp>=0?"فخ! 💥":r.lie?"كذّاب! 🤥":"صادق! 😎"}</div><p>${r.tp>=0?`${r.p===my?"كنت صادق":`${nm(r.p)} كان صادق`}، ويشربون كلهم إلا ${r.p===my?"أنت":"هو"} ☕`:pours(s)?`${r.win===my?"تختار":`${nm(r.win)} يختار`} مين يشرب ☕`:`${r.who===my?"عليك فنجال":`${nm(r.who)} عليه فنجال`} ☕`}</p></div>`+watch});
      return seats(s,R)+`<div class="tbl2 rvl" style="--w:${(.9+n*.45).toFixed(2)}s">${Z.img("stage","bgi")}<p class="t1">${r.fc?`${nm(r.by)} ${r.by===my?"لازم تكشف":"لازم يكشف"} ${nm(r.p)}`:`${r.by===my?"قلت":`${nm(r.by)} قال`} ${r.p===my?"لك":`لـ${nm(r.p)}`}: كذّاب!`}</p><p>المطلوب ${t.the}</p><div class="rcs">${r.c.map((c,i)=>`<div class="fl ${hit(c*100,s.tbl)?"y":"n"}" style="--d:${(.5+i*.45).toFixed(2)}s"><div>${back()}${card(c)}</div><i>${hit(c*100,s.tbl)?"✓":"✕"}</i></div>`).join("")}</div>
<div class="vrd ${r.lie?"l":"h"}"><div class="big gt ${r.lie?"":"gd"}">${r.tp>=0?"فخ! 💥":r.lie?"كذّاب! 🤥":"صادق! 😎"}</div><p>${r.tp>=0?`${r.p===my?"كنت صادق":`${nm(r.p)} كان صادق`}، ويشربون كلهم إلا ${r.p===my?"أنت":"هو"} ☕`:pours(s)?`${r.win===my?"تختار":`${nm(r.win)} يختار`} مين يشرب ☕`:`${r.who===my?"عليك فنجال":`${nm(r.who)} عليه فنجال`} ☕`}</p></div></div>`+watch}
    if(s.phase==="pick"){const me=s.cur===my,can=me&&R.sent===undefined&&!s.done[my];
      if(d3)return hud(s,R,{rq:0,t:me?"صبّها لمين؟":`${nm(s.cur)} يختار مين بيشرب 😬`,b:Z.tb(s,R)+(can?`<div class="pk8">${targets(s).map(p=>`<button data-c="who" data-p="${e(p)}">${Z.mk(s,p)}<strong>${nm(p)}</strong>${pips(s.cl[p].length,s.set.cups)}</button>`).join("")}</div>`:"")+(me?"":watch)+force});
      return seats(s,R)+`<div class="tbl2 cpp">${Z.img("stage","bgi")}<div class="big gt gd">${me?"صبّها لمين؟":`${nm(s.cur)} يختار`}</div><p>${me?"اختر مين يشرب":"مين بيشرب؟ 😬"}</p>${can?`<div class="pk8">${targets(s).map(p=>`<button data-c="who" data-p="${e(p)}">${Z.mk(s,p)}<strong>${nm(p)}</strong>${pips(s.cl[p].length,s.set.cups)}</button>`).join("")}</div>`:""}</div>`+Z.tb(s,R)+(me?"":watch)+force}
    if(s.phase==="cup"){const me=s.cur===my,n=s.set.cups-s.cl[s.cur].length,can=me&&R.sent===undefined&&!s.done[my];
      if(d3)return hud(s,R,{rq:0,t:`${s.rv&&s.rv.tp>=0?`فخ ${e(R.nameOf(s.rv.p))}! `:""}${me?(pours(s)&&s.rv&&s.rv.win!==my?`${nm(s.rv.win)} صبّها لك! `:"")+"اختر فنجالك":`${nm(s.cur)} يختار فنجاله`}<br><small>${n<2?"ما بقى إلا المالح! 😬":`واحد من الـ${n} مالح 🧂`}</small>`,b:Z.tb(s,R)+(can?cups(s,1):"")+(me?"":watch)+force});
      return seats(s,R)+`<div class="tbl2 cpp">${Z.img("stage","bgi")}<div class="big gt gd">${me?"اختر فنجالك":`${nm(s.cur)} يختار`}</div><p>${n<2?"ما بقى إلا المالح! 😬":`واحد من الـ${n} مالح 🧂`}</p>${cups(s,can)}</div>`+Z.tb(s,R)+(me?"":watch)+force}
    if(d3&&s.phase==="sip")return hud(s,R,{rq:0,t:`القهوجي يصب ${s.cur===my?"لك":`لـ${nm(s.cur)}`} ☕`});
    if(s.phase==="sip")return seats(s,R)+`<div class="tbl2 spp">${Z.img("stage","bgi")}<p class="t1">${s.cur===my?"تشرب":`${nm(s.cur)} يشرب`} الفنجال ${s.sp.u+1}</p>${Z.img("m_yellow","sip1")}<div class="big gt gd dots">يا ساتر</div></div>`;
    if(s.phase==="sipped"){const me=s.cur===my,b=s.sp.bad,n=s.sp.n-1;
      if(d3)return hud(s,R,{rq:0,t:`${me?"تشرب":`${nm(s.cur)} يشرب`} الفنجال ${s.sp.u+1}`,b:`<div class="vrd" style="--w:1.9s"><div class="big gt ${b?"":"gd"}">${b?"مالح! 🧂":"قهوة زينة ☕"}</div><p>${b?`${me?"طلعت":"طلع"} من المجلس${s.al.length>1?`، وباقي ${s.al.length}`:""}`:`${me?"سلمت":"سلم"}! باقي ${me?"لك":"له"} ${plur(n,CUPS)}${n===1?"، وهو المالح 😬":""}`}</p></div>`});
      return seats(s,R)+`<div class="tbl2 spp ${b?"bad":"fine"}">${Z.img("stage","bgi")}<p class="t1">${nm(s.cur)}</p>${Z.img(b?"salt":"m_yellow","sip2")}<div class="big gt ${b?"":"gd"}">${b?"مالح! 🧂":"قهوة زينة ☕"}</div><p>${b?`${me?"طلعت":"طلع"} من المجلس${s.al.length>1?`، وباقي ${s.al.length}`:""}`:`${me?"سلمت":"سلم"}! باقي ${me?"لك":"له"} ${plur(n,CUPS)}${n===1?"، وهو المالح 😬":""}`}</p></div>`}
    /* النهاية */
    const w=s.al,one=w.length===1,ord=[...s.al,...s.dead.slice().reverse()].filter(p=>R.nameOf(p)),g=s.stat,bst=o=>Object.entries(o||{}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])[0],times=n=>plur(n,["مرة وحدة","مرتين","مرات","مرة"]),a=bst(g.lz),b=bst(g.got),c=bst(g.hon);
    return`<div ${one?"":"data-nowin"}>${Z.stg(Z.hd(one?"كذّاب المجلس":"وقفتوا قبل النهاية",one?e(R.nameOf(w[0])):"محد فاز")+Z.img("/cup","cup")+(one?`<div class="tw">${Z.mk(s,w[0])}</div><p>${s.gone&&Object.keys(s.gone).length&&!s.dead.length?"الباقين طلعوا":`شرب ${plur((s.cl[w[0]]||[]).length,CUPS).replace(/^0 .*/,"ولا فنجال")} وما طاح في المالح`}</p>`:""),"fin")}</div>`
      +R.awards([a&&{i:"🤥",t:"أكذب واحد",n:R.nameOf(a[0]),d:`كذب وما انكشف ${times(a[1])}`},b&&{i:"🕵️",t:"كشّاف الكذب",n:R.nameOf(b[0]),d:`كشف ${times(b[1])}`},c&&{i:"😇",t:"مظلوم المجلس",n:R.nameOf(c[0]),d:`كان صادق وقالوا له كذّاب ${times(c[1])}`}])+R.again()
      +`<div class="card"><h2>مين بقى أكثر؟</h2><ul class="list">${ord.map((p,i)=>`<li><span class="av">${one||!w.includes(p)?i+1:1}</span><span class="nm">${e(R.nameOf(p))}${p===my?'<span class="you">أنت</span>':""}</span>${s.wins[p]?`<span class="wn1">🏆 ${s.wins[p]}</span>`:""}${pips((s.cl[p]||[]).length,s.set.cups)}</li>`).join("")}</ul></div>`},
  after(s,R){
    D3.try();D3.sync(s,R);if(!D3.on(s))document.body.classList.remove("mnu");
    // اللي يقرا طريقة اللعب ما تتقفل عليه كل ما تبدل الدور
    const hw=document.querySelector("#app .hw8");if(hw&&How.o){if(!hw.open)hw.open=true;const c=hw.closest(".mr8");if(c&&c.scrollTop!==How.y)c.scrollTop=How.y}
    // زر الشات ما يغطي أوراقك وأنت عليك الدور
    document.body.classList.toggle("hush",s.cur===R.me.pid&&["turn","pick","cup"].includes(s.phase));
    const A=Arena,app=R.$("app"),k=s.phase+s.round+(s.key||""),F=(n,d)=>setTimeout(()=>window.FX&&FX.sound(n),d||0);if(app._k===k)return;const old=app._k;app._k=k;clearTimeout(app._v);if(!old)return;
    const my=R.me.pid;
    if(s.phase==="deal"&&A.on)A.G.from(A.all(app,".hnd button"),{y:-420,rotation:-60,duration:.5,ease:"back.out(1.1)",stagger:.09,delay:.2,clearProps:"transform"});
    if(s.phase==="turn"){if(s.last&&A.on)A.G.from(A.all(app,".pile .nw1"),{y:s.last.p===my?260:-220,rotation:180,duration:.42,ease:"power3.out",stagger:.07,clearProps:"transform"});if(s.cur===my){F("alert",350);window.FX&&FX.buzz&&FX.buzz([70,50,70])}}
    if(s.phase==="reveal"&&s.rv){const n=s.rv.c.length,who=s.rv.who;for(let i=0;i<n;i++)F("tap",600+i*450);app._v=setTimeout(()=>window.FX&&FX.sound(who===my?"bad":"good"),(D3.on(s)?1450:950)+n*450)}
    const d3=D3.on(s);
    if(s.phase==="cup"){A.pop(A.all(app,".cps>*"),{duration:.4,stagger:.05})}
    if(s.phase==="sip")F("drum",d3?1300:0);
    if(s.phase==="sipped"){F(s.sp.bad?"bad":"good",d3?1800:0);if(s.sp.bad&&!d3&&A.on)A.G.fromTo(app,{x:-10},{x:0,duration:.6,ease:"elastic.out(1.6,.2)",clearProps:"transform"})}
    if(s.phase==="done")Z.ui.move(s,app)},
  click(d,b,R){const s=R.st;if(d.c==="skin"&&s.phase==="lobby")return R.send({k:"skin",v:+d.i});if(d.c==="mn")return document.body.classList.toggle("mnu");if(s.phase==="lobby")return;
    if(d.c==="cd"){const l=sel(s,R),c=+d.i,i=l.indexOf(c);if(i>=0)l.splice(i,1);else if(l.length>2)return R.toast("3 أوراق بالكثير");else l.push(c);window.FX&&FX.sound("tap");return R.render()}
    if(s.cur!==R.me.pid||R.sent!==undefined)return;
    if(d.c==="put"&&s.phase==="turn"){const l=sel(s,R).slice();if(l.length)R.submit({c:l})}
    if(d.c==="liar"&&s.phase==="turn"&&s.last)R.submit({l:1});
    if(d.c==="who"&&s.phase==="pick")R.submit({w:d.p});
    if(d.c==="cup"&&s.phase==="cup")R.submit({u:+d.i})},
  // للشاشة: عدد الأوراق بس. نوع الورق ما يروح إلا بعد الكشف
  tv(s){const nm=p=>TV.names(s,[p]),bg="kaddab/art/stage",ph=s.phase;
    if(ph==="lobby")return{};
    const k=s.set.cups,ppl=TV.ppl(s,s.seat,p=>s.dead.includes(p)?{s:"x",r:"طلع 🧂"}:!s.al.includes(p)?{s:"x",r:"راح"}:Object.assign({r:`☕ ${s.cl[p].length} من ${k}${s.rd.includes(p)?` · 🂠 ${s.nc[p]}`:""}`},["turn","pick","cup"].includes(ph)&&p===s.cur?{s:0}:{}));
    if(ph==="done"){const w=s.al,rows=[...w,...s.dead.slice().reverse()].map((p,i)=>({...TV.one(s,p),v:String(w.length===1?i+1:w.includes(p)?1:i+1),x:`☕ ${(s.cl[p]||[]).length} من ${k}`,hi:w.length===1&&!i?1:0}));
      return{tag:"النتيجة",bg,win:w.length===1?{t:`فاز ${nm(w[0])}!`,s:"كذّاب المجلس",pod:rows.slice(0,3).map((r,i)=>({n:r.n,f:r.f,v:3-i,x:String(i+1)}))}:{t:"محد فاز",s:"وقفتوا قبل النهاية",art:"kaddab/art/salt"},rows}}
    const t=T[s.tbl],v={k:ph+s.key+s.round,tag:`الجولة ${s.round} · المطلوب ${t.the}`,bg,ppl},kd=o=>({kd:Object.assign({t:s.tbl,n:s.pile},o)});
    if(s.end)Object.assign(v,{ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000});
    if(ph==="deal")return Object.assign(v,{kick:"الورقة المطلوبة",big:t.the,sub:`${nm(s.cur)} يبدأ`,...kd({n:0})});
    if(ph==="turn")return Object.assign(v,{kick:s.last?`${nm(s.last.p)} يقول`:"أول الجولة",big:s.last?`«${t.c[s.last.n-1]}»`:`${nm(s.cur)} يبدأ`,sub:s.last?`${nm(s.cur)}: يصدّقه ولا يقول كذّاب؟`:"ينزّل من 1 إلى 3 أوراق",...kd({l:s.last?s.last.n:0})});
    if(ph==="reveal"){const r=s.rv;return Object.assign(v,{kick:`${nm(r.by)} كشف ${nm(r.p)}`,big:r.tp>=0?"فخ! 💥":r.lie?"كذّاب! 🤥":"صادق! 😎",sub:r.tp>=0?`${nm(r.p)} كان صادق، ويشربون كلهم إلا هو`:pours(s)?`${nm(r.win)} يختار مين يشرب`:`${nm(r.who)} عليه فنجال ☕`,...kd({c:r.c.map(c=>[c,hit(c*100,s.tbl)?1:0])})})}
    if(ph==="pick")return Object.assign(v,{kick:nm(s.cur),big:"صبّها لمين؟",sub:"يختار مين يشرب"});
    const cp=o=>kd({u:Array.from({length:k},(_,i)=>s.cl[s.cur].includes(i)?1:0),...o});
    if(ph==="cup")return Object.assign(v,{kick:`${s.rv&&s.rv.tp>=0?`فخ ${nm(s.rv.p)}! `:""}${nm(s.cur)} يختار فنجال`,big:`واحد من ${k-s.cl[s.cur].length} مالح 🧂`,...cp()});
    if(ph==="sip")return Object.assign(v,{kick:`${nm(s.cur)} يشرب`,big:"يا ساتر…",...cp({p:s.sp.u})});
    return Object.assign(v,{kick:nm(s.cur),big:s.sp.bad?"مالح! 🧂":"قهوة زينة ☕",sub:s.sp.bad?"طلع من المجلس":"سلم!",...cp({p:s.sp.u,b:s.sp.bad})})}
});
Z.bind(RR);
// المضيف لما يحدّث الصفحة ينرسم قبل ما يتحمّل ملف المجلس
addEventListener("DOMContentLoaded",()=>RR.st&&RR.render());
addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("hw8")&&e.target.isConnected){How.o=e.target.open;if(!How.o)How.y=0}},true);
addEventListener("scroll",e=>{if(e.target.classList&&e.target.classList.contains("mr8")&&e.target.isConnected&&e.target.offsetHeight)How.y=e.target.scrollTop},true);
// لمسة برا القائمة تقفلها
document.addEventListener("click",e=>{if(document.body.classList.contains("mnu")&&!e.target.closest(".hud~*,[data-c=mn]"))document.body.classList.remove("mnu")});
}
