/* «بين بين»: على طريقة Wavelength. واحد يشوف الهدف السري على المقياس ويلمّح، والباقين يحركون المؤشر.
   المكان رقم من 0 (يمين) إلى 180 (يسار). الهدف في R.S.x عند المضيف واللي يلمّح، وينكشف في H.x.
   المراحل: clue التلميح، dial المؤشر، reveal، done. كل لاعب له مؤشره بالسر، ونقاط الفريق مجموع نقاط لاعبيه، واللي يلمّح ياخذ المتوسط لفريقه.
   الطريقة الأولى (مؤشر واحد للفريق، ومرحلة side يخمّن فيها الفريق الثاني يمين أو يسار) باقية بس للغرف اللي انفتحت قبل التغيير: إعداداتها ما فيها set.own */
{
const SC=window.BN_SCALES,U=Rounds,ZONE=[[5,4],[14,3],[23,2]],COLS=["#ff4fa3","#2f6fe2","#ff8420","#1f9d55","#7b3fe4","#e2462f","#12b5cf","#f2b705"];
const pts=d=>{for(const[w,p]of ZONE)if(Math.abs(d)<=w)return p;return 0};
const Z=Stage({name:"بين بين",tagl:"لمّح لهم وين الهدف، وخلهم يحركون المؤشر له",players:"اللعيبة",ready:n=>`مؤشرك جاهز يا ${n}`,cd:"m_yellow",bar:"m_yellow",q:"دور",cup:"/cup",win:"قاري الأفكار",wins:"يقرأون أفكار بعض"});
const lil=n=>/^ال/.test(n)?"لل"+n.slice(2):"لـ"+n;
const tms=s=>U.teams(s),tm=(s,p)=>U.tOf(s,p),onl=(H,l)=>l.filter(p=>!(H.off||[]).includes(p));
const all=s=>s.players.map(x=>x.pid);
// غرفة قديمة بمؤشر واحد للفريق
const shr=s=>tms(s)&&!s.set.own;
// اللي يحركون المؤشر: الكل إلا اللي يلمّح
const gs=s=>(shr(s)?U.mem(s,s.tt):all(s)).filter(p=>p!==s.g);
// كم واحد لازم يوافق عشان يثبت المؤشر: أكثر من النص
const need=s=>{const n=(onl(s,gs(s)).length||gs(s).length);return Math.floor(n/2)+1};
const oks=s=>gs(s).filter(p=>(s.ok||{})[p]).length;
const here=(H,l,i)=>{const r=l.map((_,k)=>l[(i+k)%l.length]);return onl(H,r)[0]||r[0]};
function turn(H,R){
  if(tms(H)){H.tt=(H.round-1+H.st0)%2;const m=U.mem(H,H.tt);H.g=H.lg[H.tt]=here(H,m,m.indexOf(H.lg[H.tt])+1)}
  else{const ps=all(H),i=ps.indexOf(H.g);H.g=here(H,ps,i<0?H.gi%ps.length:i+1);H.gi=ps.indexOf(H.g)}
  H.sk=0;scale(H,R)}
// مقياس وهدف جديدين لنفس اللي يلمّح
function scale(H,R){Object.assign(H,{q:R.pick("q",SC.map((_,i)=>i)),clue:null,x:null,pos:90,pv:0,by:null,ok:{},rv:null,delta:{},td:[0,0]});R.S.x=8+R.rnd(165);R.open("clue",H.set.tc,[H.g])}
function fin(H,R,g){
  const x=R.S.x,d={};H.x=x;const st=H.stat,add=(o,p,n)=>{o[p]=(o[p]||0)+n};
  if(!H.clue)H.rv={none:1,l:[]};
  else if(shr(H)){const n=pts(H.pos-x),o=1-H.tt,right=g&&n<4&&(x>H.pos?"l":"r")===g.v;H.td[H.tt]=n;if(right)H.td[o]=1;H.ts=H.ts.map((v,i)=>v+H.td[i]);
    H.rv={n,sd:g?g.v:null,tie:g&&g.tie||null,ok:right?1:0,l:[]};d[H.g]=n;if(g&&n<4)g.who.forEach(p=>{if((x>H.pos?"l":"r")===R.S.a[p]){add(st.s,p,1);d[p]=1}});for(const p in d)H.ps[p]=(H.ps[p]||0)+d[p];H.delta=d}
  else{const l=H.inr.filter(p=>R.S.a[p]!==undefined).map(p=>({p,v:R.S.a[p],n:pts(R.S.a[p]-x)})).sort((a,b)=>Math.abs(a.v-x)-Math.abs(b.v-x)),n=l.length?Math.round(l.reduce((s,r)=>s+r.n,0)/l.length):0;
    l.forEach(r=>{d[r.p]=r.n;if(r.n===4)add(st.b,r.p,1)});d[H.g]=n;H.rv={n,l};
    if(tms(H)){for(const p in d){const t=tm(H,p);if(t!=null)H.td[t]+=d[p];H.ps[p]=(H.ps[p]||0)+d[p]}H.ts=H.ts.map((v,i)=>v+H.td[i]);H.delta=d}else R.add(d)}
  if(H.clue){const c=st.c[H.g]=st.c[H.g]||[0,0];c[0]+=H.rv.n;c[1]++;const near=shr(H)?Math.abs(H.pos-x):H.rv.l.length?H.rv.l.reduce((s,r)=>s+Math.abs(r.v-x),0)/H.rv.l.length:99;
    if(H.rv.n>=3&&(!st.top||near<st.top.d))st.top={p:H.g,c:H.clue,d:near}}
  R.show("reveal")}
// وصل فريق للنقاط، والفريقين لعبوا نفس عدد الأدوار، وما فيه تعادل
const over=s=>tms(s)?s.round%2===0&&Math.max(...s.ts)>=s.set.goal&&s.ts[0]!==s.ts[1]:s.round>=s.total;
// التلميح: شي من الواقع، مو رقم ولا مكان على المقياس ولا كلمة من طرفيه
const PLACE=["يمين","يسار","وسط","نص","منتصف","شمال"].map(Room.norm);
function bad(t,q){const w=Room.words(t);if(!w.length)return"اكتب تلميح";
  if(/[%٪\d٠-٩]/.test(t))return"بدون أرقام، لمّح بشي نعرفه";
  // «بالنص» و«للحار»: نشيل الحرف اللي قبل الكلمة ونفحصها بعد
  const n=w.flatMap(x=>[x,x.replace(/^و?[بلكف]ال/,""),x.replace(/^و?لل/,""),x.length>4?x.replace(/^[وبلكف]/,""):x]).map(Room.norm);if(n.some(x=>PLACE.includes(x)))return"لا تقول وين المكان، لمّح بشي نعرفه";
  const e=SC[q].flatMap(x=>Room.words(x)).map(Room.norm).filter(x=>x.length>2);if(n.some(x=>e.includes(x)))return"لا تستخدم كلمة من المقياس نفسه";return""}

/* ---------- المقياس ---------- */
const CX=200,CY=206,xy=(v,r)=>{const a=v*Math.PI/180;return[(CX+r*Math.cos(a)).toFixed(1),(CY-r*Math.sin(a)).toFixed(1)]};
const arc=(a,b,r)=>{a=Math.max(0,a);b=Math.min(180,b);return b>a?`<path d="M${CX} ${CY}L${xy(a,r)}A${r} ${r} 0 0 0 ${xy(b,r)}Z"`:`<path d=""`};
const needle=(v,c,n)=>`<g class="nd" ${n?`data-nd="${n}"`:""} style="transform:rotate(${90-v}deg)"><path d="M190 206L196 66L200 52L204 66L210 206Z" fill="${c}" stroke="#1d1a16" stroke-width="4" stroke-linejoin="round"/><path d="M196 190L199 72" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/></g>`;
function dial(o){let num="";const x=o.x,w=(a,b,c,n)=>{const m=(a+b)/2,t=m>2&&m<178?`<text x="${xy(m,134)[0]}" y="${xy(m,134)[1]}">${n}</text>`:"";num+=t;return arc(a,b,152)+` fill="${c}" stroke="#1d1a16" stroke-width="2.5"/>`};
  const tg=x==null?"":w(x-23,x-14,"#4fd1c0",2)+w(x+14,x+23,"#4fd1c0",2)+w(x-14,x-5,"#ff9a3d",3)+w(x+5,x+14,"#ff9a3d",3)+w(x-5,x+5,"#ff4f7b",4);
  return`<svg class="dial ${o.can?"can":""} ${x!=null?"open":""}" data-live viewBox="0 0 400 236" ${o.can?`data-dial tabindex="0" role="slider" aria-label="المؤشر" aria-valuemin="0" aria-valuemax="180" aria-valuenow="${o.nd[0].v}"`:`role="img" aria-label="المقياس"`}>
<defs><linearGradient id="cvg"><stop offset="0" stop-color="#ff8420"/><stop offset=".5" stop-color="#a02ab0"/><stop offset="1" stop-color="#19b5d1"/></linearGradient><linearGradient id="rmg" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#e09a00"/></linearGradient><clipPath id="up"><rect x="0" y="0" width="400" height="206"/></clipPath></defs>
<path d="M4 206A196 196 0 0 1 396 206V218Q396 232 382 232H18Q4 232 4 218Z" fill="url(#rmg)" stroke="#1d1a16" stroke-width="5" stroke-linejoin="round"/><path d="M36 206A164 164 0 0 1 364 206Z" fill="#1d1a16"/>
<g>${Array.from({length:13},(_,i)=>{const[a,b]=xy(6+i*14,180);return`<circle class="lt" cx="${a}" cy="${b}" r="6.5" fill="#fff6c8" stroke="#1d1a16" stroke-width="2.5"/>`}).join("")}</g>
<g clip-path="url(#up)"><path d="M46 206A154 154 0 0 1 354 206Z" fill="#fbf1dc"/>${Array.from({length:17},(_,i)=>`<path d="M${xy(10+i*10,152)}L${xy(10+i*10,i%2?138:144)}" stroke="#c9b98f" stroke-width="3"/>`).join("")}${tg}
<g class="cv"><path d="M46 206A154 154 0 0 1 354 206Z" fill="url(#cvg)" stroke="#1d1a16" stroke-width="4"/>${Array.from({length:9},(_,i)=>arc(i*20+5,i*20+15,152)+` fill="#fff" fill-opacity=".13"/>`).join("")}<path d="M160 206A40 40 0 0 1 240 206Z" fill="#1d1a16" fill-opacity=".28"/></g></g>
${o.nd.map(n=>needle(n.v,n.c,n.id)).join("")}${num?`<g class="nm">${num}</g>`:""}<circle cx="200" cy="206" r="23" fill="url(#rmg)" stroke="#1d1a16" stroke-width="5"/><circle cx="193" cy="199" r="6" fill="#fff" fill-opacity=".75"/></svg>`}
const ends=q=>`<div class="ends"><div><i>▶</i><span>${SC[q][0]}</span></div><div><span>${SC[q][1]}</span><i>◀</i></div></div>`;
const board=(s,o)=>`<div class="dw">${Z.img("stage","bgi")}${o.clue===undefined?"":`<div class="clu"><small>${o.by}</small><b>${o.clue}</b></div>`}${dial(o)}${ends(s.q)}</div>`;

/* ---------- المؤشر عند اللاعب ---------- */
const M={key:"",v:90,drag:0,hold:0,touched:0,sent:0};
let RR=null;
const mine=s=>{if(M.key!==s.key)Object.assign(M,{key:s.key,v:s.pos,drag:0,hold:0,touched:0,sent:0});return M.v};
const canMove=s=>s&&s.phase==="dial"&&(shr(s)?gs(s).includes(RR.me.pid):RR.inRound&&RR.sent===undefined);
function paint(){const n=document.querySelector("[data-nd=me]"),d=document.querySelector(".dial");if(!n)return;n.style.transform=`rotate(${90-M.v}deg)`;d.classList.toggle("drag",!!M.drag);if(d.hasAttribute("data-dial"))d.setAttribute("aria-valuenow",Math.round(M.v))}
function push(last){const s=RR.st;if(!shr(s)||!last&&Date.now()-M.sent<700)return;M.sent=Date.now();M.hold=Date.now()+1500;RR.send({k:"mv",key:s.key,v:Math.round(M.v)})}
function move(v,last){v=Math.max(0,Math.min(180,v));if(Math.floor(v/9)!==Math.floor(M.v/9))window.FX&&FX.sound("tap");M.v=v;M.touched=1;paint();push(last)}
const angle=(e,d)=>{const r=d.getBoundingClientRect(),k=r.width/400,x=e.clientX-r.left-CX*k,y=CY*k-(e.clientY-r.top);return y<=0?(x<0?180:0):Math.atan2(y,x)*180/Math.PI};
addEventListener("pointerdown",e=>{const d=e.target.closest&&e.target.closest("[data-dial]");if(!d||!RR||!canMove(RR.st))return;e.preventDefault();mine(RR.st);M.drag=e.pointerId||1;try{d.setPointerCapture(e.pointerId)}catch(x){}move(angle(e,d))});
addEventListener("pointermove",e=>{if(!M.drag||(e.pointerId||1)!==M.drag)return;const d=document.querySelector("[data-dial]");if(!d||!canMove(RR.st)||M.key!==RR.st.key){M.drag=0;return}move(angle(e,d))});
const up=e=>{if(!M.drag||(e.pointerId||1)!==M.drag)return;M.drag=0;paint();if(canMove(RR.st)&&M.key===RR.st.key)push(1)};
addEventListener("pointerup",up);addEventListener("pointercancel",up);
addEventListener("keydown",e=>{const d=e.target.closest&&e.target.closest("[data-dial]"),k={ArrowRight:-3,ArrowLeft:3}[e.key];if(!d||!k||!canMove(RR.st))return;e.preventDefault();mine(RR.st);move(M.v+k,1)});

/* ---------- اللعبة ---------- */
const plur=n=>U.cnt(n,["دور واحد","دورين","أدوار","دور"]);
const SAY={4:"بالنص! 🎯",3:"قريبين مرة",2:"قريبين",0:"بعيد 😅"};
RR=Room.start({
  id:"bain",key:"bn",name:"بين بين",min:3,max:20,morph:1,tag:"لمّح لهم وين الهدف، وخلهم يحركون المؤشر له",
  hero:Z.ui.hero,top:Z.ui.top,grid:Z.ui.grid,waiting:Z.ui.waiting,
  rules:Z.how([["target","هدف سري","مقياس بين شيئين متعاكسين، مثل «بارد» و«حار». واحد بس يشوف وين الهدف."],
    ["hint","تلميح واحد","يلمّح بشي مكانه على المقياس عند الهدف. الهدف قريب من الحار؟ يقول «قهوة»."],
    ["m_red","كل واحد له مؤشر","الفريقين يخمنون مع بعض، وكل لاعب يحط مؤشره بالسر وين ما يبي. بالنص 4 نقاط، وتنقص إلى 3 ثم 2 كل ما بعدت."],
    ["arrows","نقاط الفريق","نجمع نقاط لاعبين كل فريق. واللي يلمّح ياخذ متوسط نقاط الكل، وتنحسب لفريقه."]])+`<p class="mute"><b>كل واحد لحاله:</b> نفس الطريقة، بس كل لاعب نقاطه له.</p>`,
  head:s=>s.phase==="done"?"النتيجة":tms(s)?`الدور ${s.round}`:`${s.round} من ${s.total}`,
  init(H){H.set={mode:"teams",own:1,goal:30,loops:1,tc:60,tg:60};H.ts=[0,0];H.players.forEach(x=>{x.team=0})},
  join(H,p){H.players.find(x=>x.pid===p).team=U.small(H)},
  settings:(s,R)=>Z.modes("mode",s.set.mode,Z.SOLO.slice().reverse())+`<p class="mute mid" style="margin:0 0 10px">${shr(s)?"فريقك يحرك مؤشر واحد مع بعض":tms(s)?"الكل يخمن، كل واحد بمؤشره بالسر، ونجمع نقاط كل فريق":"كل واحد له مؤشره بالسر، واللي يلمّح ياخذ متوسط نقاطهم"}</p>`
    +(tms(s)?Z.row("الفوز عند",Z.stp("goal",s.set.goal,s.set.own?[10,20,30,50,75,100,150]:[5,7,10,15,20]),"نقاط، والفريقين يلعبون نفس عدد الأدوار"):Z.row("كم مرة يلمّح كل واحد؟",Z.stp("loops",s.set.loops,[1,2,3,4]),`يعني ${plur(s.players.length*s.set.loops)} في اللعبة`))
    +Z.col("وقت التلميح",R.seg("tc",[[45,"45 ث"],[60,"60 ث"],[90,"90 ث"],[0,"بدون"]]))+Z.col("وقت المؤشر",R.seg("tg",[[30,"30 ث"],[60,"60 ث"],[90,"90 ث"],[0,"بدون"]])),
  cfg(H,k,v,R){if(k==="mode"&&v==="teams"&&[0,1].some(t=>U.mem(H,t).length<2))U.deal(H,R)},
  block:s=>tms(s)&&[0,1].some(t=>U.mem(s,t).length<2)?s.players.length<4?"فريقين يحتاجون 4 لاعبين على الأقل. أو اختر «كل واحد لحاله»":"كل فريق يحتاج لاعبين على الأقل":"",
  lobby:(s,R)=>tms(s)?U.split(s,R):"",
  begin(H,R){H.round=1;H.total=H.players.length*H.set.loops;H.ts=[0,0];H.ps={};H.lg=[null,null];H.st0=R.rnd(2);H.g=null;H.gi=R.rnd(H.players.length);H.stat={c:{},s:{},b:{},top:null};turn(H,R)},
  // بعد ما يتحرك المؤشر أو يرسل أحد ما يتغيّر، عشان ما ينقلب دور الفريق الثاني وهو قريب
  swap(H,R){if(!canSw(H))return false;scale(H,R);R.note("🔄 المضيف غيّر المقياس لأنه مكرر")},
  enough:H=>tms(H)?[0,1].every(t=>U.mem(H,t).length>1):H.players.length>2,
  redo(H,R){H.players.some(x=>x.pid===H.g)?scale(H,R):turn(H,R)},
  left(H,p,R){if(["lobby","done"].includes(H.phase))return;
    if(tms(H)?[0,1].some(t=>U.mem(H,t).length<2):H.players.length<3)return R.few();
    if(H.phase==="clue"&&p===H.g){H.g=null;turn(H,R);R.note("اللي يلمّح طلع، والدور على غيره")}},
  every(H,R){if(H.phase==="dial"&&shr(H)&&oks(H)&&oks(H)>=need(H)){lock(H,R);return true}},
  sub(H,p,v){
    if(H.phase==="clue"){const t=String(v||"").trim().slice(0,40);return t&&!bad(t,H.q)?t:undefined}
    if(H.phase==="dial")return!shr(H)&&typeof v==="number"&&v>=0&&v<=180?Math.round(v):undefined;
    if(H.phase==="side")return v==="r"||v==="l"?v:undefined},
  act(H,a,R){if(U.teamAct(H,a))return true;
    if(a.k==="sk"&&H.phase==="clue"&&a.key===H.key&&a.pid===H.g&&!H.sk){scale(H,R);H.sk=1;return true}
    if(H.phase!=="dial"||a.key!==H.key||!shr(H)||!gs(H).includes(a.pid))return;
    if(a.k==="mv"&&typeof a.v==="number"&&a.v>=0&&a.v<=180){const v=Math.round(a.v);if(v===H.pos&&H.pv)return;H.pos=v;H.pv++;H.by=a.pid;H.ok={};return true}
    // الموافقة على مكان معيّن: لو تحرك المؤشر بعدها ما تنحسب
    if(a.k==="ok"&&a.v===H.pos&&!H.ok[a.pid]){H.ok[a.pid]=1;if(oks(H)>=need(H))lock(H,R);return true}},
  close(H,R){
    if(H.phase==="clue"){const c=R.S.a[H.g];if(!c&&(H.off||[]).includes(H.g)){turn(H,R);return R.note("اللي يلمّح انقطع، والدور على غيره")}
      if(!c)return fin(H,R);H.clue=c;return R.open("dial",H.set.tg,gs(H))}
    if(H.phase==="dial")return shr(H)?lock(H,R):fin(H,R);
    // الأكثرية تحكم، ولو تعادلوا ناخذ جواب أول واحد أرسل
    if(H.phase==="side"){const who=Object.keys(H.done),l=who.filter(p=>R.S.a[p]==="l").length,r=who.length-l;fin(H,R,who.length?{v:l===r?R.S.a[who[0]]:l>r?"l":"r",who,tie:l===r?who[0]:null}:null)}},
  next(H,R){if(H.phase!=="reveal")return;if(over(H))return R.show("done");H.round++;turn(H,R)},
  view(s,R){
    const my=R.me.pid,e=R.esc,nm=p=>e(R.nameOf(p)),T=tms(s),O=shr(s),t=tm(s,my),gv=s.g===my,mate=T&&t===s.tt,wait=x=>`<p class="sent dots">${x}</p>`;
    const top=T?U.tug(s,R)+(s.phase==="done"?"":`<p class="goal">الفوز عند <b>${s.set.goal}</b>${O&&s.phase!=="reveal"&&s.round%2===0&&s.ts[1-s.tt]>=s.set.goal&&s.ts[1-s.tt]>s.ts[s.tt]&&s.ts[1-s.tt]-s.ts[s.tt]<=4?` · آخر فرصة ${lil(U.TN[s.tt])}!`:""}</p>`):s.total<=15?`<div class="pps" aria-hidden="true">${Array.from({length:s.total},(_,i)=>`<i class="${i+1<s.round?"on":i+1===s.round?"now":""}"></i>`).join("")}</div>`:"";
    const secret=gv?R.peek().x:null,tools=o=>R.hostTools(Object.assign({swap:"غيّر المقياس لأنه مكرر"},o)),sw=o=>canSw(s)?tools(o):R.isHost&&o&&o.force?`<button class="wide" data-h="force">${o.force}</button>`:"";
    const prog=()=>`<div class="done8">${s.inr.map(p=>`<span class="${s.done[p]?"y":""}">${s.done[p]?"✓ ":window.Live?Live.mark(s,p):""}${nm(p)}</span>`).join("")}</div>`;
    if(s.phase==="clue"){
      if(!gv)return top+board(s,{nd:[{v:90,c:"#e2462f"}]})+Z.tb(s,R)+`<p class="say hot">${T?U.tag(s.tt)+" ":""}${nm(s.g)} يشوف الهدف ويفكر بتلميح 🤔</p><p class="mute mid">${O?mate?"جهزوا أنفسكم، أنتم اللي بتحركون المؤشر":"بعدهم تخمنون: الهدف يمين المؤشر ولا يساره؟":T?"الفريقين بيخمنون، وكل واحد بيحرك مؤشره بالسر":"كل واحد بيحرك مؤشره بالسر"}</p>`+sw({force:!s.dur||(s.off||[]).includes(s.g)?"خل غيره يلمّح":""});
      return top+board(s,{x:secret,nd:[]})+Z.tb(s,R)+(R.sent!==undefined?wait("وصل تلميحك"):`<form data-auto="1" class="card rise"><label for="inC" style="margin:0">وش الشي اللي مكانه بالضبط عند الـ4؟</label><input id="inC" data-keep="c${s.key}" maxlength="40" autocomplete="off" enterkeyhint="send" placeholder="تلميح واحد"><p class="mute" style="margin:6px 0 0">بين «${SC[s.q][0]}» و«${SC[s.q][1]}». بدون أرقام ولا كلمات من المقياس</p><button class="go" type="submit">أرسل التلميح</button></form>${s.sk?"":`<button class="wide" data-c="sk">صعب! عطني مقياس ثاني (مرة وحدة)</button>`}`)+sw()}
    const by=gv?"تلميحك":`تلميح ${nm(s.g)}`,clue=e(s.clue||"");
    if(s.phase==="dial"){
      if(O){const can=mate&&!gv,n=oks(s),k=need(s),v=can?mine(s):s.pos;
        return top+board(s,{x:secret,by,clue,can,nd:[{v,c:"#e2462f",id:"me"}]})+Z.tb(s,R)
          +(can?`<div class="lk3"><button data-c="nr" aria-label="شوي يمين">→</button><button class="go" data-c="ok" ${s.ok[my]?"disabled":""}>${s.ok[my]?"موافق ✓":k>1?"موافق على هالمكان":"ثبّتوه هنا"}</button><button data-c="nl" aria-label="شوي يسار">←</button></div><p class="say">${k>1?`وافق ${n} من ${k}`:"اسحب المؤشر لمكان التلميح"}${s.by&&s.by!==my?` · آخر من حركه ${nm(s.by)}`:""}</p>`
          :gv?`<p class="say hot">لا تتكلم ولا تأشّر 🤐</p>`:`<p class="say hot">${U.tag(s.tt)} يحركون المؤشر</p><p class="mute mid">فكروا من الحين: الهدف يمينه ولا يساره؟</p>`)+sw({force:!s.dur&&!can?"خلص الوقت، ثبّت المؤشر":""})}
      const can=R.inRound&&R.sent===undefined&&!s.done[my],half=s.inr.filter(p=>s.done[p]).length*2>=s.inr.length;
      return top+board(s,{x:secret,by,clue,can,nd:gv?[]:[{v:R.sent!==undefined?R.sent:mine(s),c:"#e2462f",id:"me"}]})+Z.tb(s,R)
        +(can?`<div class="lk3"><button data-c="nr" aria-label="شوي يمين">→</button><button class="go" data-c="put">ثبّت مؤشري</button><button data-c="nl" aria-label="شوي يسار">←</button></div>`:gv?`<p class="say hot">لا تتكلم ولا تأشّر 🤐</p>`:wait(R.inRound?"ثبّت مؤشرك، ننتظر الباقين":"بتدخل معهم الدور الجاي"))+prog()+sw({force:half?"كمّلوا بدون الباقين":""})}
    if(s.phase==="side"){const can=t!==s.tt&&R.inRound&&R.sent===undefined&&!s.done[my],b=(v,x,q)=>`<button data-c="sd" data-v="${v}">${x}<small>أقرب لـ«${q}»</small></button>`;
      return top+board(s,{x:secret,by,clue,nd:[{v:s.pos,c:"#e2462f"}]})+Z.tb(s,R)
        +(can?`<p class="say hot">الهدف وين عن المؤشر؟</p>${s.inr.length%2?"":`<p class="mute mid">اتفقوا على جهة وحدة. لو تعادلتم ناخذ اللي اختار أول</p>`}<div class="sds">${b("r","→ يمينه",SC[s.q][0])}${b("l","يساره ←",SC[s.q][1])}</div>`:t!==s.tt?wait(R.sent?`اخترت ${R.sent==="r"?"يمينه":"يساره"}، ننتظر فريقك`:"فريقك يختار"):`<p class="say hot">ثبّتوا المؤشر! ${U.tag(1-s.tt)} يخمّنون يمينه ولا يساره</p>`)+(t!==s.tt?prog():"")}
    if(s.phase==="reveal"){const r=s.rv,nd=r.none?[]:O?[{v:s.pos,c:"#e2462f"}]:r.l.slice().reverse().map(x=>({v:x.v,c:ndc(s,x.p)})),o=1-s.tt;
      const mineR=O?null:r.l.find(x=>x.p===my),n=O||gv?r.n:mineR?mineR.n:0;
      const head=r.none?`<div class="big">ما فيه تلميح ⏰</div><p>خلص الوقت على ${nm(s.g)}</p>`
        :O?`<div class="big ${r.n?"gt gd":""}">${r.n?U.plus(r.n)+" ":""}${SAY[r.n]}</div><p>${r.n?`${U.tag(s.tt)} ${r.n===4?"قرأوا أفكار بعض":"أخذوا نقاطهم"}`:`${U.tag(s.tt)} ما أخذوا نقاط`}</p>${r.ok?`<p>${U.plus(1)} ${U.tag(o)} عرفوا إنه ${r.sd==="r"?"يمينه":"يساره"}</p>`:r.n===4?"":`<p>${U.tag(o)} ${r.sd?`قالوا ${r.sd==="r"?"يمينه":"يساره"}، غلط`:"ما خمّنوا"}</p>`}${r.tie?`<p class="mute">اختلفوا بينهم بالتساوي، فأخذنا اختيار ${nm(r.tie)} لأنه أول واحد</p>`:""}`
        :`<div class="big ${n?"gt gd":""}">${n?U.plus(n)+" ":""}${gv?n?"تلميحك وصل":"محد فهمك 😅":mineR?{4:"بالنص! 🎯",3:"قريب مرة",2:"قريب",0:"بعيد 😅"}[n]:"ما ثبّت مؤشرك"}</div>${gv?"<p>متوسط نقاطهم</p>":""}${T?`<p>${U.tag(0)} ${U.plus(s.td[0])} · ${U.tag(1)} ${U.plus(s.td[1])}</p>`:""}`;
      const row=x=>`<div class="${x.p===my?"me":""}"><i style="background:${ndc(s,x.p)}"></i><span>${nm(x.p)}${x.g?" <small>لمّح، وله المتوسط</small>":""}</span><em class="${x.n?"":"z"}">+${x.n}</em></div>`,ls=r.none||O?[]:[...r.l,{p:s.g,n:r.n,g:1}];
      return top+board(s,Object.assign({x:s.x,nd},r.none?{}:{by,clue}))+`<div class="res ${n?"":"z"}">${head}</div>`+R.next(over(s)?"النتيجة":"الدور الجاي")
        +(!ls.length?"":T?[0,1].map(i=>`<div class="gl"><div class="gt${i}"><span>${U.TN[i]}</span><em>+${s.td[i]}</em></div>${ls.filter(x=>tm(s,x.p)===i).map(row).join("")}</div>`).join(""):r.l.length?`<div class="gl">${ls.map(row).join("")}</div>`:"")+(T?"":R.scores())}
    const g=s.stat||{c:{},s:{},b:{}},bst=o=>R.tops(o),times=n=>U.cnt(n,["مرة وحدة","مرتين","مرات","مرة"]);
    const cl=Object.entries(g.c).map(([p,[a,b]])=>[p,a/b,a]).filter(x=>x[2]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]).filter((x,_,l)=>x[1]===l[0][1]&&x[2]===l[0][2]),sd=bst(g.s),bl=bst(g.b);
    return Z.ui.finale(s,R)+R.awards([cl[0]&&{i:"💡",t:"أحسن ملمّح",n:R.names(cl.map(x=>x[0])),d:`متوسط التلميحات ${U.fmt(Math.round(cl[0][1]*10)/10)} من 4`},g.top&&{i:"🧠",t:"أدق تلميح",n:g.top.c,d:"من "+R.nameOf(g.top.p)},bl&&{i:"🎯",t:"جابها بالنص",n:bl.n,d:times(bl.v)},sd&&{i:"↔️",t:"أحسن من خمّن الجهة",n:sd.n,d:times(sd.v)}])+R.again()+(T?"":R.scores("النتيجة النهائية"))},
  after(s,R){
    if(s.phase==="dial"&&shr(s)&&M.key===s.key&&!M.drag&&(Date.now()>M.hold||s.pos===Math.round(M.v))){M.hold=0;if(M.v!==s.pos)M.v=s.pos}
    else if(s.phase==="dial"&&shr(s)&&M.key!==s.key)mine(s),M.v=s.pos;
    if(s.phase==="dial"&&(shr(s)||canMove(s)))paint();
    // زر الشات ما يغطي أزرار الاختيار، واللي يلمّح ما يكتب أصلا
    document.body.classList.toggle("hush",s.g===R.me.pid&&["clue","dial","side"].includes(s.phase)||s.phase==="side"&&R.inRound);
    const A=Arena,app=R.$("app"),k=s.phase+s.round+(s.key||"");if(app._k===k)return;const old=app._k;app._k=k;if(!old)return;
    Z.ui.move(s,app);A.pop(A.all(app,".clu"),{duration:.45});A.rise(A.all(app,".rise,.lk3>*,.sds>*"));
    if(s.phase==="reveal"){const r=s.rv,me=R.me.pid,t=tm(s,me),w=shr(s)?s.td[t]:s.delta[me];setTimeout(()=>window.FX&&FX.sound(w>0?"good":"bad"),1050)}
    if(s.phase==="dial"&&canMove(s)||s.phase==="clue"&&s.g===R.me.pid||s.phase==="side"&&R.inRound)window.FX&&FX.sound("tap")},
  submit(f,R){const s=R.st;if(s.phase!=="clue")return;const t=R.$("inC").value.trim(),b=bad(t,s.q);if(b)return R.toast(b);R.submit(t)},
  click(d,b,R){if(U.teamClick(d,R))return;const s=R.st;
    if(d.c==="sk")R.send({k:"sk",key:s.key});
    if(d.c==="nr"||d.c==="nl"){if(!canMove(s))return;mine(s);move(M.v+(d.c==="nr"?-3:3),1)}
    if(d.c==="ok"){mine(s);R.send({k:"ok",key:s.key,v:Math.round(M.v)})};
    if(d.c==="put"){mine(s);R.submit(Math.round(M.v))}
    if(d.c==="sd")R.submit(d.v)},
  // الهدف ومؤشر كل واحد لحاله ما يجون للشاشة إلا بعد الكشف. مؤشر الفريق واحد والكل يشوفه وهو يتحرك
  tv(s){const ph=s.phase,T=tms(s),O=shr(s),nm=p=>TV.names(s,[p]),bg="bain/art/stage",act=["clue","dial","side"].includes(ph),f=p=>p===s.g&&ph!=="lobby"?{r:"يلمّح"}:act&&ph!=="clue"&&s.inr.includes(p)&&!(O&&ph==="dial")?{s:s.done[p]?1:0}:O&&ph==="dial"&&gs(s).includes(p)?{s:s.ok[p]?1:0}:{};
    const side=T?{teams:U.tvTeams(s,{on:!act||!O&&ph==="dial"?-1:ph==="side"?1-s.tt:s.tt,f})}:{ppl:TV.ppl(s,all(s),f)};
    if(ph==="lobby")return T?{teams:side.teams.map(t=>Object.assign(t,{v:null}))}:{};
    if(ph==="done")return T?U.tvEnd(s,bg):TV.win(s,s.scores,{});
    const q=SC[s.q],v={k:ph+s.key+s.round,tag:T?`الدور ${s.round} · الفوز عند ${s.set.goal}`:`الدور ${s.round} من ${s.total}`,bg,...side},d=(nd,x)=>({a:q[0],b:q[1],nd,...(x==null?{}:{x})}),red="#e2462f";
    if(s.end)Object.assign(v,{ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000});
    if(ph==="clue")return Object.assign(v,{kick:`${nm(s.g)} يشوف الهدف`,big:"يفكر بتلميح 🤔",dial:d([])});
    if(s.clue)Object.assign(v,{kick:`تلميح ${nm(s.g)}`,big:s.clue});
    if(ph==="dial")return Object.assign(v,O?{dial:d([{v:s.pos,c:red}])}:{dial:d([]),cnt:[s.inr.filter(p=>s.done[p]).length,s.inr.length,"ثبّت مؤشره"]});
    if(ph==="side")return Object.assign(v,{dial:d([{v:s.pos,c:red}]),sub:`${U.TN[1-s.tt]} يخمّنون: الهدف يمين المؤشر ولا يساره؟`});
    const r=s.rv,o=1-s.tt;if(r.none)return Object.assign(v,{big:"ما فيه تلميح ⏰",dial:d([],s.x)});
    if(O)return Object.assign(v,{dial:d([{v:s.pos,c:red}],s.x),ansK:SAY[r.n],ans:r.n?`+${r.n} ${U.TN[s.tt]}`:"",sub:[r.n?"":`${SAY[0]} ${U.TN[s.tt]} ما أخذوا نقاط`,r.ok?`+1 ${U.TN[o]} عرفوا إنه ${r.sd==="r"?"يمينه":"يساره"}`:""].filter(Boolean).join(" · ")});
    const w=r.l.slice().reverse();
    if(T)return Object.assign(v,{dial:d(w.map(x=>({v:x.v,c:ndc(s,x.p)})),s.x),teams:U.tvTeams(s,{on:-1,f:p=>s.delta[p]===undefined?{}:{r:"+"+s.delta[p]},x:i=>`+${s.td[i]} هالدور`})});
    return Object.assign(v,{dial:d(w.map(x=>({v:x.v,c:col(s,x.p)})),s.x),ppl:null,rows:[...r.l.map(x=>({...TV.one(s,x.p),v:"+"+x.n,x:{4:"بالنص! 🎯",3:"قريب مرة",2:"قريب",0:"بعيد 😅"}[x.n],c:col(s,x.p),hi:x.n===4?1:0})),{...TV.one(s,s.g),v:"+"+r.n,x:"لمّح، وله المتوسط"}]})},
  mute:(s,R)=>s.g===R.me.pid&&["clue","dial","side"].includes(s.phase)?"أنت تلمّح! الشات يفتح لك بعد الكشف":""
});
const col=(s,p)=>COLS[Math.max(0,s.players.findIndex(x=>x.pid===p))%8];
// بالفرق المؤشر بلون فريقه
const ndc=(s,p)=>tms(s)?["#e2462f","#2f6fe2"][tm(s,p)]||"#8a7f94":col(s,p);
const canSw=s=>s.phase==="clue"||s.phase==="dial"&&!s.pv&&!Object.keys(s.done||{}).length;
function lock(H,R){R.open("side",25,U.mem(H,1-H.tt))}
// حرك مؤشره ونسى يثبّته: نرسله عنه قبل يخلص الوقت بلحظة
setInterval(()=>{const s=RR&&RR.st;if(!s||s.phase!=="dial"||shr(s)||!s.end||M.key!==s.key||!M.touched||!canMove(s))return;const l=RR.left();if(l>0&&l<900)RR.submit(Math.round(M.v))},200);
Z.bind(RR);
}
