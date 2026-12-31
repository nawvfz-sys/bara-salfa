/* «فاميلي فيود»: سؤال أجوبته آراء مرتبة من الأشهر، وفريقين يدورونها على اللوحة.
   المراحل: face مواجهة واحد من كل فريق، pick نلعب أو نمررها، play فريق بالدور و3 غلطات، steal الفريق الثاني يسرق بجواب واحد، reveal.
   بعدها الكنز للفريق الفايز: fintro، fast (لاعب ورا لاعب، 5 أسئلة)، fmid بينهم، frev، done.
   الجواب ينرسل كـ act ومعه H.n، وكل جواب انحسب يزيد H.n عشان المكرر ما ينحسب مرتين. أجوبة الكنز سر في R.S.f لين frev */
{
const U=Rounds,GOLD=200,FQ=5,FT=[50,60];
/* ---------- الأسئلة والمطابقة ---------- */
const CN=[],QQ=[];let CC=0; // نفس الفئة ممكن تنكتب مرتين، والسطر اللي يبدأ بـ - ملغي ويحفظ رقمه
FEUD.trim().split("\n").forEach(l=>{if(l[0]==="#"){const n=l.slice(1).trim();CC=CN.indexOf(n);if(CC<0)CC=CN.push(n)-1;return}const off=l[0]==="-",[q,...a]=(off?l.slice(1):l).split("|");
  QQ.push({c:CC,off,q,a:a.map(x=>{const[t,v,k]=x.split(":");const l=(k||"").split(",");return{t,v:+v,k:[t,...l.filter(y=>y&&y[0]!=="!")],no:l.filter(y=>y[0]==="!").map(y=>Room.words(y.slice(1))[0])}}).sort((x,y)=>y.v-x.v)})});
const bare=w=>{const x=w.replace(/^و?(ال|بال|لل|كال)(?=..)/,"");return x.length>1?x:w};
const toks=t=>Room.words(t).map(bare);
// أشكال الكلمة بدون حروف المضارع والضماير: يتعطر، تتعطر، عطره. والتا قبل الضمير ترجع ه: ريحتي وخبرته هي ريحه وخبره
const forms=w=>{const o=new Set([w]),add=x=>{if(x.length>2)o.add(x)},pre=x=>[x,x.replace(/^[بو](?=[يتناا])/,""),x.replace(/^ب?[يتنا]ت?/,""),x.replace(/^ب?[يتنا]/,"")],suf=x=>[x,x.replace(/(ها|هم|نا|وا|ون|ين|ات|كم)$/,""),x.replace(/[هيكت]$/,"")];
  for(const a of pre(w))for(const b of suf(a))add(b);const m=w.match(/^(.{3,})ت(ي|ه|ك|ها|هم|نا|كم)$/);if(m)add(m[1]+"ه");return o};
const lev1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;let x=a.length-1,y=b.length-1;while(x>=i&&y>=i&&a[x]===b[y]){x--;y--}return x-i<1&&y-i<1};
// كلمات لها نفس المعنى بالعامية
const SYN={};`فلوس دراهم كاش مصاري بيزات قروش|سياره موتر سيارات|اطفال بزران عيال ورعان طفل بزر ورع|جوال موبايل تلفون هاتف جوالات|نت انترنت|مويه ماء ما ماي موي|مطعم مطاعم|حرمه زوجه|يروح يمشي|ثوب ملابس لبس هدوم|زحمه زحام ازدحام`.split("|").forEach(g=>g.split(" ").forEach(w=>{if(w!=="ما"&&w!=="يمشي"&&w!=="يروح")SYN[w]=g}));
const COM=new Set("يقول تقول يسوي تسوي نفسه نفسك شي كل فيه على من في بدون ما وش مين وين كم هذا يشوف اول مره واحد احد انت".split(" "));
const one=(k,w)=>{if(k===w||SYN[k]&&SYN[k]===SYN[w])return true;if(k.length>3&&w.includes(k))return true;if(k.length<3||w.length<3)return false;
  const a=forms(k);for(const f of forms(w))if(a.has(f))return true;return k.length>4&&w.length>4&&k[0]===w[0]&&lev1(k,w)};
// رقم الجواب على اللوحة، أو -1. لو طابق أكثر من جواب ناخذ اللي كلامه أطول
function hit(q,t){const w=toks(t);if(!w.length)return-1;let best=-1,bs=0;
  QQ[q].a.forEach((a,i)=>a.no.some(x=>w.includes(x))||a.k.forEach((k,j)=>{const kt=toks(k);if(!kt.length||!kt.every(x=>w.some(y=>one(x,y))))return;
    const s=kt.reduce((n,x)=>n+(w.includes(x)?x.length+.5:w.some(y=>SYN[x]&&SYN[x]===SYN[y])?2:x.length),0)+(kt.length===w.length?.3:0);if(s>bs){bs=s;best=i}}));
  // كلمة وحدة من جواب طويل («يخفف» من «يخفف السرعة») تكفي، لو ما فيه جواب ثاني يشاركه فيها
  if(best<0&&w.length===1&&w[0].length>3&&!COM.has(w[0])){const m=QQ[q].a.map((a,i)=>toks(a.t).some(x=>x.length>3&&!COM.has(x)&&one(x,w[0]))?i:-1).filter(i=>i>=0);if(m.length===1)return m[0]}
  return best}
window.FeudBank={QQ,CN,hit};

/* ---------- قوانين اللعبة ---------- */
const Z=Stage({name:"فاميلي فيود",tagl:"وش أول شي بيقولونه الناس؟ دوروا الأجوبة قبل الفريق الثاني",players:"اللعيبة",ready:n=>`مكانك جاهز يا ${n}`,cd:"m_yellow",bar:"m_yellow",q:"جولة",fem:1,teams:1,cup:"/cup",win:"فاميلي فيود",wins:"جابوا أشهر الأجوبة"});
const on=(H,p)=>!!p&&!(H.off||[]).includes(p)&&H.players.some(x=>x.pid===p);
const mem=(s,t)=>U.mem(s,t),tm=(s,p)=>U.tOf(s,p);
// اللي بعده في الفريق، من المتصلين لو فيه
const after=(H,t,p)=>{const m=mem(H,t),i=m.indexOf(p),r=m.map((_,k)=>m[(i+1+k)%m.length]);return r.find(x=>on(H,x))||r[0]||null};
const pool=H=>{const c=H.set.cats||[],o=[];QQ.forEach((q,i)=>{if(!q.off&&(!c.length||c.includes(q.c)))o.push(i)});return o};
const mult=s=>s.tb?1:s.round===s.total?(s.total>4?3:2):s.total>4&&s.round===s.total-1?2:1;
const left=s=>QQ[s.q].a.length-s.f.filter(Boolean).length;
const bank=s=>s.f.reduce((n,x,i)=>n+(x&&!x.fx?QQ[s.q].a[i].v:0),0)*mult(s);
function round(H,R,keep){
  Object.assign(H,{q:R.pick("q",pool(H)),log:[],x:0,last:null,rv:null,td:[0,0],fails:0,tt:null,tn:null});H.f=QQ[H.q].a.map(()=>null);H.n=(H.n||0)+1;
  if(!keep||!H.rep)H.rep=[0,1].map(t=>after(H,t,(H.rep||[])[t]));face(H,R)}
function face(H,R){H.fd=null;R.open("face",H.set.dur,H.rep.slice())}
function found(H,i,p,t){H.f[i]={p,t,g:tm(H,p)};H.ps[p]=(H.ps[p]||0)+QQ[H.q].a[i].v;if(!i)H.stat.top[p]=(H.stat.top[p]||0)+1}
// t فاضي: خلص وقته
function say(H,p,t,i,dup){H.n++;H.last={id:H.n,p,t,i,dup:dup?1:0,x:i<0&&H.phase==="play"?H.x+1:0};if(i<0&&t)H.log.push({p,t,g:tm(H,p)})}
function win(H,R,t){H.tt=t;R.open("pick",15,[H.rep[t]])}
function play(H,R){R.open("play",H.set.dur,[H.tn])}
function steal(H,R){H.sp=on(H,H.rep[1-H.tt])?H.rep[1-H.tt]:after(H,1-H.tt,H.rep[1-H.tt]);R.open("steal",H.set.dur+15,[H.sp])}
function end(H,R,w,st){const b=bank(H);H.td=[0,0];H.td[w]=b;H.ts=H.ts.map((v,i)=>v+H.td[i]);H.rv={w,st:st?1:0,b};R.show("reveal")}
function guess(H,R,p,t){
  const i=t?hit(H.q,t):-1,dup=i>=0&&H.f[i];
  if(dup)return say(H,p,t,i,1);
  if(H.phase==="face"){
    say(H,p,t,i);if(i>=0)found(H,i,p,t);H.done[p]=1;const me=tm(H,p);
    if(!H.fd){H.fd={p,i};if(i===0)return win(H,R,me);const o=H.rep[1-me];if(!on(H,o))return faceEnd(H,R);H.end=Math.max(H.end,Date.now()+15000);H.dur=Math.max(H.dur,15);return}
    const a=H.fd.i,w=a<0&&i<0?null:i<0||a>=0&&a<i?1-me:me;return w===null?miss(H,R):win(H,R,w)}
  if(H.phase==="play"){
    say(H,p,t,i);if(i>=0)found(H,i,p,t);else{H.x++;H.stat.x[p]=(H.stat.x[p]||0)+1}
    if(!left(H))return end(H,R,H.tt);if(H.x>2)return steal(H,R);
    H.tn=after(H,H.tt,p);return play(H,R)}
  if(H.phase==="steal"){say(H,p,t,i);if(i>=0){found(H,i,p,t);H.stat.st[p]=(H.stat.st[p]||0)+1}end(H,R,i>=0?1-H.tt:H.tt,i>=0)}}
// ولا واحد جابها: اثنين غيرهم. بعد 3 مرات القرعة تحكم
function miss(H,R){if(++H.fails>2){R.note("محد جابها، والقرعة اختارت الفريق");return win(H,R,R.rnd(2))}H.rep=[0,1].map(t=>after(H,t,H.rep[t]));face(H,R)}
function faceEnd(H,R){H.n++;H.fd&&H.fd.i>=0?win(H,R,tm(H,H.fd.p)):miss(H,R)}
/* ---------- الكنز ---------- */
function treasure(H,R){const t=H.ts[0]>H.ts[1]?0:1,l=mem(H,t).sort((a,b)=>on(H,b)-on(H,a)||(H.ps[b]||0)-(H.ps[a]||0));H.fs={t,pl:[l[0],l[1]||l[0]],i:0,q:fastQ(H,R),r:null};R.S.f=[[],[]];R.show("fintro")}
const fastSum=f=>{f.sum=f.r.reduce((n,l)=>n+l[0].v+l[1].v,0);f.won=f.sum>=GOLD?1:0};
const fastQ=(H,R)=>Array.from({length:FQ},()=>R.pick("q",pool(H)));
function fast(H,R){R.open("fast",FT[H.fs.i],[H.fs.pl[H.fs.i]])}
function fastRes(H,R){H.fs.r=H.fs.q.map((q,k)=>{const l=[0,1].map(j=>{const t=(R.S.f[j]||[])[k]||"",i=t?hit(q,t):-1;return{t,i,v:i<0?0:QQ[q].a[i].v}});if(l[0].i>=0&&l[1].i===l[0].i)l[1].v=0;return l});fastSum(H.fs);R.show("frev")}

/* ---------- الشاشات ---------- */
const X3=(n,c="")=>`<span class="x3 ${c}" aria-label="${n} غلطات من 3">${[0,1,2].map(i=>`<i class="${i<n?"on":""}">✗</i>`).join("")}</span>`;
function board(s,R,o={}){const m=mult(s),e=R.esc;
  return`<ol class="fb">${QQ[s.q].a.map((a,i)=>{const f=s.f[i],nw=s.last&&!s.last.dup&&s.last.i===i&&s.phase!=="reveal",tap=o.fix&&(f?f.fx:1);
    if(!f&&!o.all)return`<li class="hid"><b class="num">${i+1}</b></li>`;
    return`<li class="${f?"got t"+f.g:"ms"} ${nw?"new":""}" ${f?"":`style="--i:${i}"`}>${tap?`<button data-c="slot" data-i="${i}" aria-label="${f?"رجّعها":"احسبها هنا"}"></button>`:""}<span>${e(a.t)}${f&&o.all?`<small>${e(R.nameOf(f.p))}</small>`:""}</span><b class="num">${a.v*m}</b></li>`}).join("")}</ol>`}
const qcard=(s,R)=>{const m=mult(s);return`<div class="fq"><small>${s.tb?"جولة الحسم":`الجولة ${s.round} من ${s.total}`} · ${CN[QQ[s.q].c]}</small>${m>1?`<em>النقاط <bdi dir="ltr">×${m}</bdi></em>`:""}<b>${R.esc(QQ[s.q].q)}</b></div>`};
const form=(s,ph)=>`<form class="gf" data-auto="1"><input id="inG" data-keep="g${s.key}.${s.last&&s.last.dup?s.last.id:""}" maxlength="30" autocomplete="off" enterkeyhint="send" aria-label="جوابك" placeholder="${ph}"><button class="go" type="submit">قولها</button></form>`;
function lastMsg(s,R){const l=s.last;if(!l)return"";const n=R.esc(R.nameOf(l.p)),t=R.esc(l.t||"");
  return l.dup?`<p class="lm dup">«${t}» انقالت، ${l.p===R.me.pid?"قول غيرها":n+" يقول غيرها"}</p>`:l.i>=0?`<p class="lm ok">${n}: «${t}» ✓</p>`:`<p class="lm no">${l.t?`${n}: «${t}» مو على اللوحة`:`خلص الوقت على ${n}`}</p>`}
let RR=null;
const F={k:"",i:0,a:[]};
const fkey=s=>{if(F.k!==s.key)Object.assign(F,{k:s.key,i:0,a:[]});return F};
const secret=(s,R)=>(R.peek().f||[])[0]||[];
const cats=(s)=>{const c=s.set.cats||[];return`<div class="cg"><button data-c="cat" data-v="" data-all class="${c.length?"":"on"}"><span>الكل</span></button>${CN.map((n,i)=>`<button data-c="cat" data-v="${i}" class="${c.includes(i)?"on":""}" aria-pressed="${c.includes(i)}">${Cats.in(n)}</button>`).join("")}</div>`};

RR=Room.start({
  id:"feud",key:"ln",name:"فاميلي فيود",min:2,max:20,morph:1,tag:"وش أول شي بيقولونه الناس؟",
  hero:Z.ui.hero,top:Z.ui.top,grid:Z.ui.grid,waiting:Z.ui.waiting,
  rules:Z.how([["board","لوحة مخفية","سؤال مثل «شي تنساه إذا سافرت»، وأشهر الأجوبة مخفية على اللوحة. الأشهر نقاطه أكثر."],
    ["buzz","المواجهة","واحد من كل فريق يكتب جواب، والأسرع ينحسب أول. اللي جوابه أشهر يختار: فريقه يلعبها أو يمررها."],
    ["strike","3 غلطات","الفريق يجاوب بالدور لين يكمل اللوحة. 3 غلطات وتطير منهم."],
    ["steal","السرقة","الفريق الثاني يتشاور ويقول جواب واحد. لو طلع على اللوحة ياخذ كل نقاطها."],
    ["fast","الكنز","الفريق الفايز يرسل اثنين، وكل واحد يجاوب 5 أسئلة بسرعة. لو جمعوا 200 فتحوا الكنز."]])+`<p class="mute"><b>من وين النقاط؟</b> تقديرنا إحنا لأشهر الأجوبة، مو استطلاع حقيقي. ولو قلتوا جواب صح وما انحسب، المضيف يحسبه بعد الجولة.</p>`,
  head:s=>s.phase==="done"?"النتيجة":s.fs?"الكنز":s.tb?"جولة الحسم":`${s.round} من ${s.total}`,
  init(H){H.set={n:5,dur:30,fast:1,cats:[]};H.ts=[0,0];H.players.forEach(x=>{x.team=0})},
  join(H,p){H.players.find(x=>x.pid===p).team=U.small(H)},
  settings:(s,R)=>Z.row("عدد الجولات",Z.stp("n",s.set.n,[3,4,5,6,8]),s.set.n>4?"آخر جولتين النقاط ×2 ثم ×3":"آخر جولة النقاط ×2")+Z.col("وقت الجواب",R.seg("dur",[[20,"20 ث"],[30,"30 ث"],[45,"45 ث"],[60,"60 ث"]]))
    +Z.row("جولة الكنز",Z.sw("fast",s.set.fast,"جولة الكنز"),"للفريق الفايز في الآخر")
    +`<details class="more"><summary>الفئات: ${s.set.cats.length?U.cnt(s.set.cats.length,["فئة وحدة","فئتين","فئات","فئة"]):"كلها"} ▾</summary><p class="mute">اختاروا وحدة أو أكثر</p>${cats(s)}</details>`,
  block:s=>[0,1].some(t=>!mem(s,t).length)?"كل فريق يحتاج لاعب على الأقل":"",
  lobby:(s,R)=>U.split(s,R),
  begin(H,R){Object.assign(H,{round:1,total:H.set.n,ts:[0,0],td:[0,0],ps:{},tb:0,fs:null,rep:null,stat:{top:{},x:{},st:{}}});R.S.f=[[],[]];round(H,R)},
  swap(H,R){if(H.phase==="face"||H.phase==="pick"){for(const f of H.f)if(f)H.ps[f.p]-=QQ[H.q].a[H.f.indexOf(f)].v;if(H.f[0])H.stat.top[H.f[0].p]--;round(H,R,1)}
    else if(H.phase==="fast"&&!H.fs.i){H.fs.q=fastQ(H,R);fast(H,R)}else return false;R.note("🔄 المضيف غيّر السؤال لأنه مكرر")},
  enough:H=>[0,1].every(t=>mem(H,t).length>0),
  redo(H,R,w){if(H.fs){fixFast(H);return w==="fast"?fast(H,R):R.show(w)}
    H.rep=[0,1].map(t=>mem(H,t).includes(H.rep[t])?H.rep[t]:after(H,t,null));
    if(w==="play"){if(!mem(H,H.tt).includes(H.tn))H.tn=after(H,H.tt,null);return play(H,R)}if(w==="steal")return steal(H,R);if(w==="pick")return win(H,R,H.tt);round(H,R,1)},
  left(H,p,R){if(["lobby","done"].includes(H.phase))return;if([0,1].some(t=>!mem(H,t).length))return R.few();gone(H,p,R)},
  away(H,p,R){gone(H,p,R)},
  sub(H,p,v){if(H.phase==="pick")return v==="play"||v==="pass"?v:undefined;
    if(H.phase==="fast")return Array.isArray(v)?Array.from({length:FQ},(_,i)=>String(v[i]||"").trim().slice(0,30)):undefined},
  act(H,a,R){if(U.teamAct(H,a))return true;
    if(a.k==="g"&&a.key===H.key&&a.n===H.n&&["face","play","steal"].includes(H.phase)&&H.inr.includes(a.pid)&&!H.done[a.pid]){const t=String(a.t||"").trim().slice(0,30);if(!Room.words(t).length)return;guess(H,R,a.pid,t);return true}
    // المضيف يحسب جواب صح ما تعرفت عليه اللعبة، أو يرجّعه
    if(a.k==="fix"&&a.pid===H.host&&H.phase==="reveal"&&QQ[H.q].a[a.i]){const f=H.f[a.i],v=QQ[H.q].a[a.i].v;
      if(f){if(!f.fx)return;const t=f.g;delete H.log[f.l].u;H.f[a.i]=null;H.ps[f.p]-=v;H.ts[t]-=v*mult(H);H.td[t]-=v*mult(H);return true}
      const l=H.log[a.l];if(!l||l.u||l.g==null)return;const t=l.g;l.u=1;H.f[a.i]={p:l.p,t:l.t,g:t,fx:1,l:a.l};H.ps[l.p]=(H.ps[l.p]||0)+v;H.ts[t]+=v*mult(H);H.td[t]+=v*mult(H);return true}
    // ونفس الشي في الكنز: a.q رقم السؤال، وa.j أي لاعب، وa.i مكان الجواب
    if(a.k==="ffix"&&a.pid===H.host&&H.phase==="frev"){const f=H.fs,l=f.r[a.q],x=l&&(a.j===0||a.j===1)&&l[a.j];if(!x)return;
      if(x.fx){x.i=-1;x.v=0;delete x.fx}else{const o=QQ[f.q[a.q]].a[a.i];if(!o||!x.t||x.i>=0||l[1-a.j].i===a.i)return;x.i=a.i;x.v=o.v;x.fx=1}f.still=1;fastSum(f);return true}},
  close(H,R){
    if(H.phase==="face")return faceEnd(H,R);
    if(H.phase==="pick"){const w=H.tt;if(R.S.a[H.rep[w]]==="pass")H.tt=1-w;H.last=null;H.n++;H.tn=after(H,H.tt,H.rep[H.tt]);return left(H)?play(H,R):end(H,R,H.tt)}
    if(H.phase==="play")return guess(H,R,H.tn,"");
    if(H.phase==="steal")return guess(H,R,H.sp,"");
    if(H.phase==="fast"){const f=H.fs;R.S.f[f.i]=R.S.a[f.pl[f.i]]||[];if(!f.i){f.i=1;return R.show("fmid")}fastRes(H,R)}},
  next(H,R){const p=H.phase;
    if(p==="reveal"){if(!H.tb&&H.round<H.total){H.round++;return round(H,R)}
      if(H.ts[0]===H.ts[1]&&H.tb<3){H.tb++;H.round++;return round(H,R)}
      return H.set.fast&&H.ts[0]!==H.ts[1]?treasure(H,R):R.show("done")}
    if(p==="fintro"||p==="fmid")return fast(H,R);
    if(p==="frev")R.show("done")},
  view(s,R){
    const my=R.me.pid,e=R.esc,nm=p=>e(R.nameOf(p)),t=tm(s,my),hud=()=>U.tug(s,R),ph=s.phase,wait=x=>`<p class="say dots">${x}</p>`,can=s.inr&&s.inr.includes(my)&&!s.done[my];
    if(ph==="face"){const vs=`<div class="vs">${[0,1].map(i=>`<div class="t${i} ${s.done[s.rep[i]]?"dn":""}">${Z.mk(s,s.rep[i])}<b>${nm(s.rep[i])}</b></div>`).join("<i>ضد</i>")}</div>`;
      return hud()+qcard(s,R)+vs+Z.tb(s,R)+(can?form(s,s.fd&&s.fd.i>=0?"جواب أشهر منه":"أول شي ببالك"):`<p class="say">${s.rep.includes(my)?"وصل جوابك":s.fd?`باقي ${nm(s.rep[1-tm(s,s.fd.p)])}`:"المواجهة بينهم، والأسرع ينحسب أول"}</p>`)+lastMsg(s,R)+board(s,R)+R.hostTools()}
    if(ph==="pick")return hud()+qcard(s,R)+lastMsg(s,R)+Z.tb(s,R)+(can&&R.sent===undefined?`<p class="say hot">كسبت المواجهة! وش تختار؟</p><div class="sds"><button data-c="pp" data-v="play">نلعبها<small>فريقك يجاوب بالدور</small></button><button data-c="pp" data-v="pass">نمررها<small>${U.TN[1-t]} يلعبون، وأنتم تسرقون</small></button></div>`:wait(`${U.tag(s.tt)} كسبوا المواجهة، و${nm(s.rep[s.tt])} يختار`))+board(s,R)+R.hostTools();
    if(ph==="play")return hud()+qcard(s,R)+`<div class="tr2">${U.tag(s.tt)}${X3(s.x)}<span class="bk2">على اللوحة ${U.num(bank(s))}</span></div>`+Z.tb(s,R)+(can?form(s,"دورك! جوابك؟"):`<p class="say">الدور على <b>${nm(s.tn)}</b>${t===s.tt?"، ساعدوه":""}</p>`)+lastMsg(s,R)+board(s,R);
    if(ph==="steal"){const me=t===1-s.tt;return hud()+qcard(s,R)+`<div class="stl">${Z.img("steal")}<div><b>فرصة سرقة!</b><span>${U.tag(1-s.tt)} جواب واحد<br>على ${U.num(bank(s))} نقطة</span></div></div>`+Z.tb(s,R)+(can?`<p class="say hot">تشاوروا، وأنت اللي تكتب</p>`+form(s,"جواب واحد بس"):`<p class="say">${me?`تشاوروا، و<b>${nm(s.sp)}</b> يكتب الجواب`:`ادعوا إن ${nm(s.sp)} يغلط`}</p>`)+lastMsg(s,R)+board(s,R)}
    if(ph==="reveal"){const r=s.rv,w=s.log.map((l,i)=>({...l,i})).filter(l=>l.g!=null),sel=R.isHost&&R.L.fx&&R.L.fx.k===s.round?R.L.fx.l:null,sl=sel!=null&&s.log[sel]&&!s.log[sel].u;
      return hud()+`<div class="res t${r.w}"><p>${r.st?"سرقوها! 😱":left(s)?s.x>2?"السرقة ما ضبطت":"":"كملوا اللوحة! 👏"}</p><div class="big">${U.tag(r.w)} ${U.plus(r.b)}</div></div>`+R.next(!s.tb&&s.round<s.total?"الجولة الجاية":s.ts[0]===s.ts[1]&&s.tb<3?"تعادل! جولة حسم":s.set.fast&&s.ts[0]!==s.ts[1]?"للكنز 💰":"النتيجة")+qcard(s,R)
        +(sl?`<p class="say hot">وين مكان «${e(s.log[sel].t)}»؟ اضغط عليه باللوحة</p>`:"")+board(s,R,{all:1,fix:R.isHost&&(sl||s.f.some(x=>x&&x.fx))})
        +(window.Report?Report.btn({g:"feud",id:"q"+s.q,q:QQ[s.q].q,a:QQ[s.q].a.map(x=>x.t+" "+x.v).join("، ").slice(0,200),no:["wrong"],unreal:1}):"")
        +(w.length?`<div class="card"><h2>ما انحسبت</h2>${R.isHost?`<p class="mute">فيه جواب صح ظلمناه؟ اضغط عليه وبعدها على مكانه</p>`:""}<div class="wr">${w.map(l=>`<button data-c="wr" data-i="${l.i}" class="${l.u?"u":sel===l.i?"on":""}" ${R.isHost&&!l.u?"":"disabled"}>${l.u?"✓ ":""}${e(l.t)}<small>${nm(l.p)}</small></button>`).join("")}</div></div>`:"")}
    const f=s.fs;
    if(ph==="fintro"||ph==="fmid"){const p=f.pl[f.i],two=f.pl[0]!==f.pl[1];
      return Z.stg(`<p class="t1">${ph==="fintro"?`${U.TN[f.t]} وصلوا للكنز`:`${nm(f.pl[0])} خلّص`}</p>${Z.img("fast","cup")}<div class="big gt gd">${nm(p)}</div><p>${ph==="fintro"?`5 أسئلة في ${FT[0]} ثانية. ${two?`بعده ${nm(f.pl[1])}، و`:""}المطلوب ${GOLD} نقطة`:two?`نفس الأسئلة في ${FT[1]} ثانية. لا تقولون له وش انقال!`:"نفس الأسئلة مرة ثانية، بأجوبة غيرها"}</p>`,"fin mid")+(p===my?`<p class="say hot">جهّز أصابعك، أنت اللي بتكتب</p>`:"")+R.next(`ابدأ، ${nm(p)} جاهز`,"يبدأ")}
    if(ph==="fast"){if(!can||R.sent!==undefined)return Z.stg(`<p class="t1">الكنز</p>${Z.img("fast","cup")}<div class="big gt gd">${nm(f.pl[f.i])}</div><p class="dots">يجاوب بسرعة</p>`,"fin mid")+Z.tb(s,R)+(f.i?"":R.hostTools({swap:"غيّر الأسئلة لأنها مكررة"}));
      fkey(s);const q=f.q[F.i];return Z.tb(s,R)+`<div class="pps">${f.q.map((_,i)=>`<i class="${i<F.i?"on":i===F.i?"now":""}"></i>`).join("")}</div><div class="fq big2"><small>${F.i+1} من ${FQ}</small><b>${e(QQ[q].q)}</b></div><form class="gf"><input id="inF" data-keep="f${s.key}.${F.i}" maxlength="30" autocomplete="off" enterkeyhint="next" aria-label="جوابك" placeholder="أول شي ببالك"><button class="go" type="submit">التالي</button></form><button class="wide" data-c="skp">تخطّى</button>`+(f.i?"":R.hostTools({swap:"غيّر الأسئلة لأنها مكررة"}))}
    if(ph==="frev"){const sl=R.isHost&&R.L.ff&&R.L.ff.k===f.q.join()?R.L.ff:null,may=x=>R.isHost&&x.t&&(x.i<0||x.fx),still=f.still||sl;
      return`<div class="fr ${still?"still":""}">${f.r.map((l,k)=>`<div style="--i:${k}"><p>${e(QQ[f.q[k]].q)}</p>${l.map((x,j)=>{const g=may(x)?"button":"span";return`<${g} class="${x.v?"":"z"}${sl&&sl.q===k&&sl.j===j?" on":""}"${may(x)?` data-c="ff" data-q="${k}" data-j="${j}"`:""}>${x.t?(x.fx?"✓ ":"")+e(x.t):"ما جاوب"}<b class="num">${x.v}</b></${g}>`}).join("")}${sl&&sl.q===k?`<div class="wr"><small>وش يقصد؟</small>${QQ[f.q[k]].a.map((o,n)=>l[1-sl.j].i===n?"":`<button data-c="fs" data-i="${n}">${e(o.t)}<small>${o.v}</small></button>`).join("")}</div>`:""}</div>`).join("")}</div>${f.r.some(l=>l.some(may))?`<p class="mute mid">فيه جواب صح ظلمناه؟ اضغط عليه وبعدها على اللي يقصده</p>`:""}<div class="res ${still?"":"late"} ${f.won?"gd2":"z"}"><p>${f.pl[0]===f.pl[1]?nm(f.pl[0]):nm(f.pl[0])+" و"+nm(f.pl[1])}</p><div class="big">${U.num(f.sum)} من ${GOLD}</div><p>${f.won?"فتحوا الكنز! 💰":`باقي عليهم ${GOLD-f.sum}، والكنز يبقى مقفل`}</p></div>`+R.next("النتيجة","يعرض النتيجة")}
    const g=s.stat,bst=o=>Object.entries(o||{}).filter(x=>x[1]>0&&R.nameOf(x[0])).sort((a,b)=>b[1]-a[1])[0],times=n=>U.cnt(n,["مرة وحدة","مرتين","مرات","مرة"]),a=bst(s.ps),b=bst(g.top),c=bst(g.st),d=bst(g.x);
    return Z.ui.finale(s,R)+(f&&f.won?`<div class="res gd2"><div class="big">وفتحوا الكنز 💰</div><p>${U.num(f.sum)} نقطة</p></div>`:"")+R.awards([a&&{i:"💬",t:"لسان الناس",n:R.nameOf(a[0]),d:`جاب ${a[1]} نقطة`},b&&{i:"🥇",t:"يجيب الأشهر",n:R.nameOf(b[0]),d:times(b[1])},c&&{i:"🦹",t:"حرامي اللوحة",n:R.nameOf(c[0]),d:`سرق ${times(c[1])}`},d&&d[1]>1&&{i:"✗",t:"ملك الغلطات",n:R.nameOf(d[0]),d:times(d[1])}])+R.again()+U.board(s,R)},
  after(s,R){
    const A=Arena,app=R.$("app"),l=s.last,mine=s.inr&&s.inr.includes(R.me.pid)&&!s.done[R.me.pid];
    // زر الشات يغطي اللوحة، ويصير باب غش في الكنز: يرجع بعد كل جولة
    document.body.classList.toggle("hush",["face","pick","play","steal","fast","fmid"].includes(s.phase));
    // أول رسمة بعد فتح الصفحة ما نعيد معها صوت آخر جواب
    if(app._l===undefined)app._l=l?l.id:0;
    else if(l&&l.id!==app._l){app._l=l.id;window.FX&&FX.sound(l.i>=0&&!l.dup?"good":"bad");if(l.x)strike(l.x)}
    const k=s.phase+(s.key||"")+s.round;if(app._k===k)return;const old=app._k;app._k=k;
    const i=R.$("inG")||R.$("inF");if(i&&mine)i.focus({preventScroll:true});
    if(!old)return;Z.ui.move(s,app);A.rise(A.all(app,".sds>*,.vs>div"));A.pop(A.all(app,".stl img,.res:not(.late)"));
    if(mine&&s.phase!=="fast")window.FX&&FX.sound("tap");
    if(s.phase==="reveal")window.FX&&FX.sound(s.rv.w===tm(s,R.me.pid)?"good":"bad")},
  submit(f,R){const s=R.st,i=f.querySelector("input"),v=i.value.trim();
    if(s.phase==="fast"){fkey(s);if(!Room.words(v).length)return R.toast("اكتب جواب أو تخطّى");
      if(s.fs.i){const o=secret(s,R)[F.i],q=s.fs.q[F.i],h=hit(q,v);if(o&&(h>=0?h===hit(q,o):Room.same(o,v))){i.value="";window.FX&&FX.sound("bad");return R.toast("انقالت! قول غيرها")}}
      return step(R,v)}
    if(!Room.words(v).length)return R.toast("اكتب جواب");R.keep({k:"g",key:s.key,n:s.n,t:v})},
  click(d,b,R){if(U.teamClick(d,R))return;
    if(d.c==="cat"&&R.isHost&&R.H.phase==="lobby"){const c=R.H.set.cats,v=+d.v;R.H.set.cats=d.v===""?[]:c.includes(v)?c.filter(x=>x!==v):[...c,v];return R.commit()}
    if(d.c==="pp")R.submit(d.v);
    if(d.c==="skp"){fkey(R.st);step(R,"")}
    if(d.c==="wr"){R.L.fx={k:R.st.round,l:+d.i};R.render()}
    if(d.c==="ff"){const q=+d.q,j=+d.j,f=R.st.fs;if(f.r[q][j].fx){R.L.ff=null;return R.send({k:"ffix",q,j})}R.L.ff={k:f.q.join(),q,j};R.render()}
    if(d.c==="fs"&&R.L.ff){const{q,j}=R.L.ff;R.L.ff=null;R.send({k:"ffix",q,j,i:+d.i})}
    if(d.c==="slot"){const l=R.L.fx&&R.L.fx.k===R.st.round?R.L.fx.l:-1;R.L.fx=null;R.send({k:"fix",i:+d.i,l})}},
  // الشاشة ما يوصلها إلا الأجوبة اللي انكشفت، ومن الكنز ولا شي لين النتيجة
  mute:s=>["face","pick","play","steal","fast","fmid"].includes(s.phase)?"الشات يفتح بعد الجولة":"",
  tv(s){const ph=s.phase,nm=p=>TV.names(s,[p]),bg="feud/art/stage",act=["face","play","steal","pick"].includes(ph);
    const teams=U.tvTeams(s,{on:ph==="play"||ph==="pick"?s.tt:ph==="steal"?1-s.tt:-1,f:p=>act&&(s.inr||[]).includes(p)?{s:s.done[p]?1:0}:{}});
    if(ph==="lobby")return{teams:teams.map(t=>Object.assign(t,{v:null}))};
    if(ph==="done")return U.tvEnd(s,bg);
    const v={bg,teams};if(s.end)Object.assign(v,{ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000});
    if(s.fs){const f=s.fs,p=nm(f.pl[f.i]);Object.assign(v,{tag:"الكنز",teams:teams.map((t,i)=>Object.assign(t,{on:i===f.t?1:0}))});
      if(ph==="frev")return Object.assign(v,{big:f.won?"فتحوا الكنز! 💰":"الكنز يبقى مقفل",clu:f.r.map((l,k)=>[k+1,l.map(x=>x.t||"ما جاوب").join(" · "),l[0].v+l[1].v]),ansK:"المجموع",ans:`${f.sum} من ${GOLD}`});
      return Object.assign(v,{k:ph+f.i,kick:ph==="fast"?"يجاوب بسرعة":"الدور على",big:p,art:"feud/art/fast",sub:ph==="fast"?"لا أحد يساعده!":`المطلوب ${GOLD} نقطة`})}
    const m=mult(s),all=ph==="reveal",l=s.last;
    Object.assign(v,{k:"r"+s.round+"."+s.q+(all?"v":""),tag:(s.tb?"جولة الحسم":`الجولة ${s.round} من ${s.total}`)+(m>1?` · النقاط ×${m}`:""),big:QQ[s.q].q,
      fam:{l:QQ[s.q].a.map((a,i)=>{const f=s.f[i];return f||all?{t:a.t,v:a.v*m,c:f?teams[f.g||0].c:"",m:f?0:1}:0}),x:ph==="play"||ph==="steal"?s.x:0,b:bank(s)}});
    v.kick=ph==="face"?`${nm(s.rep[0])} ضد ${nm(s.rep[1])}`:ph==="pick"?`${nm(s.rep[s.tt])} يختار: نلعبها أو نمررها؟`:ph==="play"?`الدور على ${nm(s.tn)}`:ph==="steal"?`فرصة سرقة لـ${nm(s.sp)}!`:s.rv.st?`${U.TN[s.rv.w]} سرقوها! +${s.rv.b}`:`${U.TN[s.rv.w]} +${s.rv.b}`;
    if(l&&act&&!l.dup)v.sub=l.i>=0?`${nm(l.p)}: ${l.t} ✓`:l.t?`${nm(l.p)}: ${l.t} ✗`:`خلص الوقت على ${nm(l.p)}`;return v}
});
// جواب من أجوبة الكنز، وبعد الخامس ترسل كلها مرة وحدة
function step(R,v){F.a[F.i++]=v;const i=R.$("inF");if(F.i>=FQ)return R.submit(Array.from({length:FQ},(_,k)=>F.a[k]||""));window.FX&&FX.sound("tap");R.render();const n=R.$("inF");if(n&&n!==i)n.focus({preventScroll:true})}
// خلص الوقت وهو يكتب: نرسل اللي كتبه
setInterval(()=>{const s=RR&&RR.st;if(!s||s.phase!=="fast"||!RR.inRound||RR.sent!==undefined||F.k!==s.key)return;const l=RR.left();if(l>0&&l<900){const i=RR.$("inF");if(i&&i.value.trim()&&F.i<FQ)F.a[F.i]=i.value.trim();RR.submit(Array.from({length:FQ},(_,k)=>F.a[k]||""))}},200);
function fixFast(H){const f=H.fs,m=mem(H,f.t);f.pl=f.pl.map((p,i)=>m.includes(p)?p:m.find(x=>x!==f.pl[1-i]&&on(H,x))||m[0])}
// صاحب الدور طلع أو انقطع: غيره من فريقه يكمل بدون غلطة
function gone(H,p,R){const n=()=>R.note("صاحب الدور طلع، والدور على غيره");
  if(H.fs){if(!H.fs.pl.includes(p)||H.phase==="frev")return;const f=H.fs,was=f.pl[f.i]===p,m=mem(H,f.t).filter(x=>x!==p&&on(H,x));if(!m.length)return;f.pl=f.pl.map((x,i)=>x!==p||i<f.i?x:m.find(y=>y!==f.pl[1-i])||m[0]);if(H.phase==="fast"&&was){fast(H,R);n()}return}
  if(H.phase==="play"&&H.tn===p){const x=after(H,H.tt,p);if(x&&x!==p){H.tn=x;play(H,R);n()}}
  else if(H.phase==="steal"&&H.sp===p){const x=after(H,1-H.tt,p);if(x&&x!==p){H.rep[1-H.tt]=x;steal(H,R);n()}}
  else if(H.phase==="pick"&&H.rep[H.tt]===p){const x=after(H,H.tt,p);if(x&&x!==p){H.rep[H.tt]=x;win(H,R,H.tt);n()}}
  else if(H.phase==="face"&&H.rep.includes(p)&&!H.done[p]){const t=H.rep.indexOf(p),x=after(H,t,p);if(x&&x!==p){H.rep[t]=x;H.inr=H.rep.slice();n()}}}
let xT;function strike(n){let d=document.querySelector(".bigx");if(d)d.remove();d=document.createElement("div");d.className="bigx";d.setAttribute("aria-hidden","true");d.innerHTML=Z.img("strike").repeat(n);document.body.append(d);clearTimeout(xT);xT=setTimeout(()=>d.remove(),1100)}
Z.bind(RR);
}
