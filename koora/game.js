/* طور الكورة: غرف أصحاب بكود. لاعبين اثنين = 1v1، وأكثر = فريقين. المضيف يختار 3 ألعاب من 12 وعدد أسئلة كل وحدة.
   الغرفة نفسها من shared/room.js، والبيانات من data.js، والصور في i/.
   المراحل: lobby | intro بداية الجولة | play الجواب | judge حكم الخصم في إكس أو | reveal الكشف | done

   كل لعبة في M:
     n,d,one     الاسم، سطر يشرحها، واسم الدور («السؤال»، «الصورة»...)، وf:1 لو مؤنث
     c,def       خيارات العدد والعدد الأساسي
     ask,show    ثواني الجواب والكشف (ask ممكن تكون دالة من H.q)
     prep(H,R)   يختار ويرجع H.q
     race        أول جواب صح يقفل السؤال (ننتظر 600 جزء من الثانية عشان اللي نته أبطأ)
     type        {ph,num,check(text,s) => القيمة اللي تنرسل، أو undefined لو غلط}
     sub(H,p,v)  يفحص الجواب عند المضيف
     score(H,a)  {t:[أحمر,أزرق],p:{pid:نقاط},…} يصير H.rv
     act,late    (اختياري) لعبة بأدوار: حركة، وانتهاء الوقت. true من late يعني لا تكشف
     view(s,R)   الشاشة، ونفسها وقت الكشف (s.rv موجود)
   وشاشة التلفزيون لكل لعبة في TVV تحت: بس اللي يشوفه الكل، والجواب ما يجي فيها إلا بعد الكشف */
(function(){
"use strict";
const A=window.Arena,U=window.Rounds,V="1",N=Room.norm,TN=["الأحمر","الأزرق"],CL=["var(--me)","var(--op)"];
const $=i=>document.getElementById(i),rows=t=>t.trim().split("\n"),rnd=n=>Math.floor(Math.random()*n);
const Z=Stage({name:"طور الكورة",tagl:"1v1 أو فريقين، و3 ألعاب كورة تختارونها",heroH:"min(68vw,400px)",teams:1,players:"اللاعبين",ready:n=>`جاهز يا ${n}`,cd:"m_red",bar:"cup",q:"سؤال",cup:"cup",win:"الفايز",wins:"الفايزين"});
const icon=(n,c="")=>`<img class="ic ${c}" src="art/${n}.webp?v=${V}" alt="" draggable="false">`;

/* ---------- البيانات ---------- */
const QZ=rows(QUIZ).map(l=>l.split("|"));
const PL=rows(PLAYERS).map(l=>{const[k,n,c,b]=l.split("|"),a=n.split("/");return{k,n:a[0],a:[...a,k],c,b:b?b.split(","):[]}}),PK=Object.fromEntries(PL.map(p=>[p.k,p]));
const TB=TABLES.trim().split("\n").reduce((o,l)=>{const m=l.split("|");if(m.length>=5)o.push({low:l[0]==="^",q:m[1],r:m[2],u:m[3]==="-"?"":m[3],gap:+m[4]});else o[o.length-1].i=l.split(",").map(x=>{const j=x.lastIndexOf("=");return[x.slice(0,j),+x.slice(j+1)]});return o},[]);
const FE=rows(FEES).map(l=>l.split("|")),SC=rows(SCORES).map(l=>l.split("|")),LK=rows(LINKS).map(l=>l.split("|")),WH=rows(WHO).map(l=>l.split("|"));
const LU=rows(LINEUPS).map(l=>{const[t,x]=l.split("|");return{t,r:x.split(";").map(r=>r.split(",").map(n=>n.split("/")))}});
const BD=rows(BIDS).map(l=>{const[t,x]=l.split("|");return{t,a:x.split(",").map(n=>n.split("/"))}});
// مين أكثر: كل اثنين قريبين من بعض في نفس الجدول، عشان الجواب يحتاج تفكير
const MORE=TB.flatMap((t,k)=>t.i.flatMap((x,i)=>t.i.map((y,j)=>[k,i,j]).filter(([,,j])=>{const d=Math.abs(x[1]-t.i[j][1]),m=Math.max(x[1],t.i[j][1]);return j>i&&d>=t.gap&&(m>1000?d<=9:m>12?d<=m*.2:d<=2&&m>0)})));
const all=a=>a.map((_,i)=>i),CAR=all(PL).filter(i=>new Set(PL[i].b).size>=3);

/* ---------- تصحيح الأسماء ---------- */
const lev=(a,b)=>{let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const nz=t=>N(t).replace(/[گ]/g,"ك").replace(/ڤ/g,"ف").replace(/ج/g,"غ"); // ج وغ نفس الصوت بالأسماء الأجنبية: جيرارد وغيرارد
const close=(g,o)=>o.length>=4&&g.length>=4&&lev(g,o)<=(Math.min(o.length,g.length)>=8?2:1);
// يرجع أماكن الأسماء المطابقة: المطابقة التامة أول، ولو ما فيه نسامح بغلطة إملائية
function find(text,lists){const g=nz(text);if(g.length<2)return[];const L=lists.map(l=>l.map(nz)),x=all(L).filter(i=>L[i].includes(g));return x.length?x:all(L).filter(i=>L[i].some(o=>close(g,o)))}
const PA=PL.map(p=>p.a),isP=(t,k)=>{const g=nz(t),own=PK[k].a.map(nz);return own.includes(g)||find(t,PA).length>0&&!PL.some((p,i)=>p.k!==k&&p.a.some(x=>nz(x)===g))&&own.some(o=>close(g,o))};

/* ---------- أدوات ---------- */
const tOf=U.tOf,mem=U.mem,duo=s=>s.players.length<=2;
const online=(H,t)=>{const m=mem(H,t),l=m.filter(p=>!(H.off||[]).includes(p));return l.length?l:m};
const side=(s,t,e)=>{const m=mem(s,t);return duo(s)&&m.length?e((s.players.find(x=>x.pid===m[0])||{}).name):TN[t]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sec=ms=>(ms/1000).toFixed(1);
const gone=(s,R)=>s.key&&s.end?s.dur*1000-Math.max(0,R.left()):1e9; // كم مر من وقت السؤال
const avg=(H,p)=>[0,1].map(t=>{const m=mem(H,t).filter(q=>H.done[q]||!(H.off||[]).includes(q)&&H.inr.includes(q));return m.length?Math.round(m.reduce((n,q)=>n+(p[q]||0),0)/m.length):0});
// اختيار من خيارات: الصح 10 نقاط، والسرعة لين 10 زيادة. نقاط الفريق متوسط لاعبيه
const pickSc=x=>(H,a)=>{const p={};for(const q of H.inr){const v=a[q];p[q]=v&&v.i===x(H)?10+clamp(Math.ceil(10*(1-(v.ms-1000)/(H.dur*1000-1000))),0,10):0}return{t:avg(H,p),p,a}};
const pickSub=n=>(H,p,v)=>Number.isInteger(v.i)&&v.i>=0&&v.i<n?{i:v.i}:undefined;
// أول من كتب الصح
const raceSc=pt=>(H,a)=>{const l=Object.entries(a).sort((x,y)=>x[1].ms-y[1].ms),t=[0,0],p={};if(l.length){const b=l[0][1].ms,v=pt?pt(b,H):20;l.filter(x=>x[1].ms-b<30).forEach(([q])=>{const k=tOf(H,q);if(k!=null)t[k]=v;p[q]=v})}return{t,p,a,w:l.length?l[0][0]:null}};
const whoWon=(s,R)=>{const r=s.rv;if(!r.w)return"محد عرفها";const both=r.t[0]&&r.t[1];return both?"جاوبتوا بنفس اللحظة!":`${r.w===R.me.pid?"عرفتها":R.esc(R.nameOf(r.w))+" عرفها"} في ${sec(r.a[r.w].ms)} ث`};
const ans=(t,sub)=>`<div class="ans pop1"><b>${t}</b>${sub?`<span>${sub}</span>`:""}</div>`;
// اختيارات بأزرار. مين اختار وش يطلع وقت الكشف
const unit=(u,v)=>u==="مرات"?v===1?"مرة":u:u==="نادي"&&v>1&&v<11?"أندية":u;
const AB=["أ","ب","ج","د"];
const ops=(s,R,o,x,c="")=>{const r=s.rv,me=R.me.pid,v=r?(r.a[me]||{}).i:(R.sent||{}).i,can=!r&&R.inRound&&v===undefined;
  return`<div class="op ${c}">${o.map((h,i)=>`<button type="button" class="k${i} ${r?i===x?"r":i===v?"w":"off":i===v?"sel":v!==undefined?"off":""}" ${can?`data-c="o" data-i="${i}"`:"disabled"}>${c?"":`<i class="ab">${r&&i===x?"✓":r&&i===v?"✗":AB[i]}</i>`}<span class="tx">${h}</span>${r?`<span class="who">${s.inr.filter(p=>r.a[p]&&r.a[p].i===i).slice(0,4).map(p=>`<i style="--c:${CL[tOf(s,p)||0]}">${p===me?"أنت":R.esc(R.nameOf(p))}</i>`).join("")}</span>`:""}</button>`).join("")}</div>`};
const card=(t,sub)=>`<div class="card q"><span>${t}</span>${sub?`<small>${sub}</small>`:""}</div>`;

/* ---------- الألعاب ---------- */
const ZOOM=[7.5,6,4.9,4,3.3,2.7,2.2,1.75,1.35,1],LAY=[["",1],["m",2.6],["n",5.1]];
const zi=(s,R)=>s.rv?9:clamp(Math.floor(gone(s,R)/2400),0,9);
const carN=(s,R)=>s.rv?99:1+Math.floor(gone(s,R)/3000),whoN=(s,R)=>s.rv?4:clamp(1+Math.floor(gone(s,R)/7000),1,4),WP=[20,15,10,5];
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const XC=["ريال مدريد","برشلونة","مانشستر يونايتد","تشيلسي","ليفربول","أرسنال","مانشستر سيتي","بايرن ميونخ","دورتموند","يوفنتوس","ميلان","إنتر ميلان","باريس سان جيرمان","أتلتيكو مدريد","توتنهام","روما","موناكو"],XN=["البرازيل","فرنسا","إسبانيا","الأرجنتين","إيطاليا","ألمانيا","إنجلترا","هولندا","البرتغال"];
const fits=(p,c)=>p.b.includes(c)||p.c===c,cell=(q,i)=>[q.r[i/3|0],q.c[i%3]];
function board(R){for(let k=0;k<4000;k++){const a=R.shuffle(XC),n=rnd(3)+1,r=a.slice(0,3),c=R.shuffle([...R.shuffle(XN).slice(0,n),...a.slice(3,6-n)]);
  if(r.every(x=>c.every(y=>PL.filter(p=>fits(p,x)&&fits(p,y)).length>=3)))return{r,c}}
  return{r:["ريال مدريد","برشلونة","ميلان"],c:["البرازيل","الأرجنتين","هولندا"]}}
const xWin=q=>{for(const l of LINES){const v=q.b[l[0]];if(v&&l.every(i=>q.b[i]&&q.b[i].t===v.t))return{t:v.t,l}}return null};
const G0={ // أدوار إكس أو والمزايدة: وقت جديد لفريق واحد
  turn(H,R,t,sec,ph){H.q.turn=t;R.open(ph||"play",sec,online(H,t))}};

const M={
quiz:{n:"أسئلة كورة",one:"السؤال",d:"سؤال وأربع خيارات. الصح له 10 نقاط، والأسرع ياخذ لين 10 زيادة.",c:[3,5,7,10,15],def:5,ask:15,show:5,
  prep(H,R){const i=R.pick("quiz",all(QZ)),o=R.shuffle([0,1,2,3]);return{i,o,x:o.indexOf(0)}},
  sub:pickSub(4),score:pickSc(H=>H.q.x),
  view(s,R){const q=QZ[s.q.i];return card(R.esc(q[0]))+ops(s,R,s.q.o.map(k=>R.esc(q[k+1])),s.q.x)}},

zoom:{n:"زوم أوت",one:"الصورة",f:1,d:"صورة لاعب مقرّبة مرة، وتبعد شوي شوي. أول واحد يكتب اسمه ياخذ 20 نقطة.",c:[3,5,7,10],def:5,ask:27,show:5,race:1,
  prep:(H,R)=>({i:R.pick("zoom",all(PICS))}),
  type:{ph:"مين اللاعب؟",check:(t,s)=>isP(t,PICS[s.q.i][0])?{g:t}:undefined},
  sub:(H,p,v)=>isP(v.g,PICS[H.q.i][0])?{}:undefined,score:raceSc(),
  view(s,R){const p=PICS[s.q.i],z=ZOOM[zi(s,R)];
    return`<div class="pic ${s.rv?"show":""}" data-live><span class="dots">الصورة تحمّل</span><div class="z" id="im" style="transform-origin:${p[1]}% ${p[2]}%;transform:scale(${s.rv?ZOOM[5]:z})">${LAY.map(([x,k])=>`<img src="i/${p[0]}${x}.webp?v=${V}" alt="" draggable="false" style="width:${100/k}%;height:${100/k}%;left:${p[1]*(1-1/k)}%;top:${p[2]*(1-1/k)}%">`).join("")}</div><div class="lens" aria-hidden="true">${ZOOM.map(()=>"<i></i>").join("")}</div></div>`
      +(s.rv?ans(R.esc(PK[p[0]].n),whoWon(s,R))+`<p class="credit">📷 <a href="credits.html#${p[0]}" target="_blank" rel="noopener"><bdi>${R.esc(p[3])}</bdi> · ${p[4]}</a></p>`:"")},
  tick(s,R){const im=$("im"),k=zi(s,R),z=`scale(${ZOOM[k]})`;if(im&&im.style.transform!==z)im.style.transform=z;document.querySelectorAll(".lens i").forEach((e,j)=>e.classList.toggle("on",j<=k))}},

career:{n:"مسيرة لاعب",one:"اللاعب",d:"أنديته تطلع وحدة ورا وحدة بالترتيب. أول واحد يعرف اللاعب ياخذ 20 نقطة.",c:[3,5,7,10],def:5,ask:q=>PK[q.k].b.length*3+15,show:6,race:1,
  prep:(H,R)=>({k:PL[R.pick("career",CAR)].k}),
  type:{ph:"مين هاللاعب؟",check:(t,s)=>isP(t,s.q.k)?{g:t}:undefined},
  sub:(H,p,v)=>isP(v.g,H.q.k)?{}:undefined,score:raceSc(),
  view(s,R){const p=PK[s.q.k],n=carN(s,R),L=p.b.length;
    return`<div class="card car"><p class="ttl">أهم أنديته بالترتيب</p><ol>${p.b.map((c,i)=>`<li class="${i<n?"on":""}"><i class="num">${i+1}</i><span>${i<n?R.esc(c):"؟"}</span></li>`).join("")}</ol><p class="nat ${n>L+1?"on":""}">${n>L+1?`منتخبه: ${R.esc(p.c)}`:"المنتخب يطلع في الآخر"}</p></div>`+(s.rv?ans(R.esc(p.n),whoWon(s,R)):"")},
  step:carN},

lineup:{n:"كمّل التشكيلة",one:"التشكيلة",f:1,d:"تشكيلة مباراة مشهورة ناقصها 4 لاعبين. كل لاعب تكتبه قبل خصمك بـ10 نقاط.",c:[1,2,3,5],def:2,ask:60,show:7,
  prep(H,R){const i=R.pick("lineup",all(LU)),n=LU[i].r.flat().length;return{i,h:R.shuffle([...Array(n).keys()]).slice(0,4),g:{}}},
  type:{ph:"اكتب لاعب ناقص",many:1,check(t,s){const f=LU[s.q.i].r.flat(),l=s.q.h.filter(i=>!s.q.g[i]),m=find(t,l.map(i=>f[i]));if(m.length)return{k:"ln",i:l[m[0]],t};
    const d=s.q.h.filter(i=>s.q.g[i]);return find(t,d.map(i=>f[i])).length?"هذا انكتب قبل، جرّب غيره":undefined}},
  act(H,a,R){if(a.k!=="ln"||H.phase!=="play")return false;const t=tOf(H,a.pid),q=H.q,f=LU[q.i].r.flat();if(t==null||!q.h.includes(a.i)||q.g[a.i]||!find(a.t,[f[a.i]]).length)return false;
    q.g[a.i]={t,p:a.pid};if(q.h.every(i=>q.g[i]))finish(H,R);return true},
  score(H){const t=[0,0],p={};Object.values(H.q.g).forEach(x=>{t[x.t]+=10;p[x.p]=(p[x.p]||0)+10});return{t,p,a:{}}},
  view(s,R){const L=LU[s.q.i];let k=0;const r=L.r.map(x=>x.map(n=>({n:n[0],i:k++})));
    return card(R.esc(L.t))+`<div class="pitch"><u></u>${r.reverse().map(x=>`<div>${x.map(({n,i})=>{const h=s.q.h.includes(i),g=s.q.g[i],on=!h||g||s.rv;return`<span class="${h?g?"got":s.rv?"mis":"hid":""}" ${g?`style="--c:${CL[g.t]}"`:""}><i>${on?"":"؟"}</i><b>${on?R.esc(n):"ناقص"}</b></span>`}).join("")}</div>`).join("")}</div>`}},

more:{n:"مين أكثر؟",one:"السؤال",d:"اثنين قدامك، ومين منهم أكثر؟ أهداف، أسعار، بطولات. الصح 10 والسرعة لين 10.",c:[5,7,10,15],def:7,ask:10,show:4,
  prep(H,R){const k=R.pick("moret",all(TB)),[t,i,j]=MORE[R.pick("more",all(MORE).filter(x=>MORE[x][0]===k))],o=rnd(2)?[i,j]:[j,i],v=o.map(k=>TB[t].i[k][1]);return{t,o,x:(v[0]>v[1])!==TB[t].low?0:1}},
  sub:pickSub(2),score:pickSc(H=>H.q.x),
  view(s,R){const t=TB[s.q.t];return card(R.esc(t.q))+ops(s,R,s.q.o.map(k=>{const[n,v]=t.i[k];return`<b>${R.esc(n)}</b>${s.rv?`<em class="num">${v}</em><small>${unit(t.u,v)}</small>`:`<em class="num">؟</em>`}`}),s.q.x,"two")}},

whoami:{n:"من أنا؟",one:"اللاعب",d:"4 تلميحات من الأصعب للأسهل. كل ما عرفته أبدر أخذت أكثر: 20 ثم 15 ثم 10 ثم 5.",c:[3,5,7,10],def:5,ask:36,show:6,race:1,
  prep:(H,R)=>({i:R.pick("whoami",all(WH))}),
  type:{ph:"من أنا؟",check:(t,s)=>isP(t,WH[s.q.i][0])?{g:t}:undefined},
  sub:(H,p,v)=>isP(v.g,WH[H.q.i][0])?{}:undefined,score:raceSc(ms=>WP[clamp(ms/7000|0,0,3)]),
  view(s,R){const w=WH[s.q.i],n=whoN(s,R);return`<div class="clues">${[1,2,3,4].map(i=>`<div class="${i<=n?"on":""} ${i===n&&!s.rv?"now":""}"><i class="num">${WP[i-1]}</i><span>${i<=n?R.esc(w[i]):"التلميح الجاي"}</span></div>`).join("")}</div>`+(s.rv?ans(R.esc(PK[w[0]].n),whoWon(s,R)):"")},
  step:whoN},

xo:{n:"إكس أو الكورة",one:"اللوحة",f:1,d:"اختر مربع واكتب لاعب يجمع الصف والعمود. 3 مربعات على خط وحدة تفوز بـ30 نقطة.",c:[1,2,3],def:1,ask:35,show:9,turns:1,
  prep(H,R){const b=board(R);return{...b,b:Array(9).fill(null),turn:H.qn%2,mv:0,u:[]}},
  open(H,R){G0.turn(H,R,H.q.turn,35)},
  take(H,R,c,n,k,p,t){const q=H.q;q.b[c]={t,n,p};if(k)q.u.push(k);q.pd=null;M.xo.pass(H,R)},
  pass(H,R){const q=H.q;q.mv++;q.pd=null;if(xWin(q)||q.b.every(Boolean)||q.mv>=16)return finish(H,R);G0.turn(H,R,1-q.turn,35)},
  act(H,a,R){const q=H.q,t=tOf(H,a.pid);if(a.key!==H.key)return false;
    if(a.k==="jd"&&H.phase==="judge"&&t===1-q.pd.t){const d=q.pd;if(a.v){q.turn=d.t;M.xo.take(H,R,d.c,d.n,null,d.p,d.t)}else{q.turn=d.t;q.msg=`«${d.n}» انرفض`;M.xo.pass(H,R)}return true}
    if(a.k!=="xo"||H.phase!=="play"||t!==q.turn||!(a.c>=0&&a.c<9)||q.b[a.c])return false;
    const n=String(a.t||"").trim().slice(0,30),m=find(n,PA).map(i=>PL[i]),[r,c]=cell(q,a.c),ok=m.find(p=>fits(p,r)&&fits(p,c)&&!q.u.includes(p.k));if(nz(n).length<2)return false;
    q.msg="";
    if(ok){M.xo.take(H,R,a.c,ok.n,ok.k,a.pid,t);return true}
    if(m.length&&m.every(p=>q.u.includes(p.k))){q.msg=`«${n}» انلعب قبل`;M.xo.pass(H,R);return true}
    // منتخبه غلط أكيد. أما النادي فيمكن قائمتنا ناقصة، فالخصم يحكم
    if(m.length&&m.every(p=>[r,c].some(x=>XN.includes(x)&&p.c!==x))){q.msg=`«${m[0].n}» مو من هالمنتخب`;M.xo.pass(H,R);return true}
    q.pd={c:a.c,n:m.length===1?m[0].n:n,p:a.pid,t};R.open("judge",20,online(H,1-t));return true},
  late(H,R){const q=H.q;if(H.phase==="judge"){const d=q.pd;q.turn=d.t;M.xo.take(H,R,d.c,d.n,null,d.p,d.t)}else{q.msg="خلص الوقت";M.xo.pass(H,R)}return true},
  score(H){const q=H.q,w=xWin(q),t=[0,1].map(k=>w?w.t===k?30:0:q.b.filter(x=>x&&x.t===k).length*4),p={};q.b.forEach(x=>{if(x)p[x.p]=(p[x.p]||0)+4});return{t,p,a:{},l:w?w.l:null}},
  view(s,R){const q=s.q,me=tOf(s,R.me.pid),my=!s.rv&&s.phase==="play"&&me===q.turn,e=R.esc,sel=my&&R.L.xk===s.key?R.L.xc:-1;
    const head=s.rv?"":s.phase==="judge"?q.pd.t===me?`<p class="trn">الخصم يحكم على «${e(q.pd.n)}»</p>`:"":`<p class="trn" style="--c:${CL[q.turn]}">${q.msg?`<small>${e(q.msg)}</small>`:""}${my?sel>=0?`لاعب من ${e(cell(q,sel).join(" و"))}`:"دورك! اختر مربع":`دور ${side(s,q.turn,e)}`}</p>`;
    const hint=i=>{const[r,c]=cell(q,i),p=PL.find(p=>fits(p,r)&&fits(p,c)&&!q.u.includes(p.k));return p?p.n:""};
    return head+`<div class="xo"><span></span>${q.c.map(c=>`<b>${e(c)}</b>`).join("")}${q.r.map((r,y)=>`<b>${e(r)}</b>`+[0,1,2].map(x=>{const i=y*3+x,v=q.b[i];return`<button type="button" class="${v?"t"+v.t:""} ${sel===i?"sel":""} ${s.rv&&s.rv.l&&s.rv.l.includes(i)?"win3":""}" ${my&&!v?`data-c="xc" data-i="${i}"`:"disabled"} aria-label="${e(r)} و${e(q.c[x])}">${v?`<i>${v.t?"O":"X"}</i><small>${e(v.n)}</small>`:s.rv?`<small class="h">${e(hint(i))}</small>`:""}</button>`}).join("")).join("")}</div>`
      +(s.phase==="judge"&&me===1-q.pd.t?`<div class="card jd"><p>${e(R.nameOf(q.pd.p))} يقول <b>«${e(q.pd.n)}»</b> يجمع ${e(cell(q,q.pd.c).join(" و"))}. ما لقيناه عندنا، أنت الحكم:</p><div><button type="button" class="y" data-c="jd" data-v="1">صح، مقبول</button><button type="button" class="n" data-c="jd" data-v="0">غلط، مرفوض</button></div></div>`:"")},
  type:{ph:"اكتب اسم اللاعب",many:1,on:(s,R)=>s.phase==="play"&&tOf(s,R.me.pid)===s.q.turn&&R.L.xk===s.key&&R.L.xc>=0,check:(t,s,R)=>nz(t).length>1?{k:"xo",c:R.L.xc,t,key:s.key,keep:1}:undefined}},

link:{n:"وش يجمعهم؟",one:"السؤال",d:"4 لاعبين بينهم شي مشترك واحد. وش هو؟ الصح 10 والسرعة لين 10.",c:[3,5,7,10],def:5,ask:18,show:5,
  prep(H,R){const i=R.pick("link",all(LK)),o=R.shuffle([0,1,2,3]);return{i,o,x:o.indexOf(0)}},
  sub:pickSub(4),score:pickSc(H=>H.q.x),
  view(s,R){const q=LK[s.q.i];return`<div class="four">${q[0].split("، ").map(n=>`<span>${R.esc(n)}</span>`).join("")}</div>`+ops(s,R,s.q.o.map(k=>R.esc(q[k+1])),s.q.x)}},

fee:{n:"بكم انتقل؟",one:"الصفقة",f:1,d:"خمّن سعر الصفقة بالمليون يورو. الأقرب ياخذ 20 نقطة.",c:[3,5,7,10],def:5,ask:22,show:9,
  prep:(H,R)=>({i:R.pick("fee",all(FE))}),
  type:{ph:"كم مليون يورو؟",num:1,check(t){const v=num(t);return v>=0&&v<10000?{v}:undefined},bad:"اكتب رقم بس، مثل 35 أو 100"},
  sub:(H,p,v)=>typeof v.v==="number"&&v.v>=0&&v.v<10000?{v:v.v}:undefined,
  score(H,a){const x=+FE[H.q.i][4],b=[0,1].map(t=>Object.keys(a).filter(p=>tOf(H,p)===t).sort((p,q)=>Math.abs(a[p].v-x)-Math.abs(a[q].v-x))[0]),d=b.map(p=>p?Math.abs(a[p].v-x):1e9),m=Math.min(...d),t=d.map(v=>v===m&&v<1e9?20:0),p={};b.forEach((q,k)=>{if(q&&t[k])p[q]=20});return{t,p,a,b}},
  view(s,R){const q=FE[s.q.i];return`<div class="card fee"><h2>${R.esc(q[0])}</h2><p><span>${R.esc(q[1])}</span><i>←</i><span>${R.esc(q[2])}</span></p><small class="num">${q[3]}</small></div>`+(s.rv?line(s,R,+q[4]):R.sent?`<p class="mid b">تخمينك <bdi class="num">${R.sent.v}</bdi> مليون</p>`:"")}},

score:{n:"كم النتيجة؟",one:"المباراة",f:1,d:"مباراة ما تنسي، وكم كانت نتيجتها؟ الصح 10 والسرعة لين 10.",c:[3,5,7,10],def:5,ask:15,show:5,
  prep(H,R){const i=R.pick("score",all(SC)),o=R.shuffle([0,1,2,3]);return{i,o,x:o.indexOf(0)}},
  sub:pickSub(4),score:pickSc(H=>H.q.x),
  view(s,R){const q=SC[s.q.i],e=R.esc,x=q[3].split("-");return`<div class="card mt"><small>${e(q[2])}</small><div><b>${e(q[0])}</b><i class="num">${s.rv?`${x[0]}<u>-</u>${x[1]}`:"؟<u>-</u>؟"}</i><b>${e(q[1])}</b></div></div>`+ops(s,R,s.q.o.map(k=>{const[a,b]=q[k+3].split("-");return`<span class="rs num">${a}<u>-</u>${b}</span>`}),s.q.x,"sc")}},

rank:{n:"رتّبهم",one:"الترتيب",d:"4 أسماء، اضغطهم بالترتيب الصح. كل واحد في مكانه بـ5 نقاط.",c:[2,3,5,7],def:3,ask:28,show:7,
  prep(H,R){const t=R.pick("rank",all(TB)),l=[];for(const k of R.shuffle(all(TB[t].i)))if(l.length<4&&l.every(j=>Math.abs(TB[t].i[j][1]-TB[t].i[k][1])>=TB[t].gap))l.push(k);
    if(l.length<4)return M.rank.prep(H,R);return{t,o:l,x:l.map((_,i)=>i).sort((a,b)=>(TB[t].i[l[b]][1]-TB[t].i[l[a]][1])*(TB[t].low?-1:1))}},
  sub:(H,p,v)=>Array.isArray(v.o)&&v.o.length===4&&[0,1,2,3].every(i=>v.o.includes(i))?{o:v.o.map(Number)}:undefined,
  score(H,a){const p={};for(const q of H.inr)p[q]=a[q]?H.q.x.filter((v,i)=>a[q].o[i]===v).length*5:0;return{t:avg(H,p),p,a}},
  view(s,R){const t=TB[s.q.t],it=s.q.o.map(k=>t.i[k]),e=R.esc,me=s.rv?(s.rv.a[R.me.pid]||{}).o:(R.sent||{}).o,l=me||(R.L.rk===s.key?R.L.ro:[]);
    if(s.rv)return card(e(t.r))+`<div class="rk">${s.q.x.map((k,i)=>`<div class="${me?me[i]===k?"y":"n":""}"><i class="num">${i+1}</i><b>${e(it[k][0])}</b><em class="num">${it[k][1]}</em></div>`).join("")}</div>`;
    return card(e(t.r))+`<div class="rk">${it.map((x,k)=>{const j=l.indexOf(k);return`<button type="button" class="${j>=0?"on":""}" ${me||!R.inRound?"disabled":`data-c="rk" data-i="${k}"`}><i class="num">${j>=0?j+1:""}</i><b>${e(x[0])}</b></button>`}).join("")}</div>`+(l.length===4&&!me?`<button type="button" class="go" data-c="rs">ثبّت الترتيب</button>`:"")}},

bid:{n:"زايد عليه",one:"المزاد",d:"كم واحد تقدر تعد؟ زايد على خصمك أو قل له أثبت. اللي يثبت كلامه ياخذ 20 نقطة، ولو ما قدر راحت لخصمه.",c:[1,2,3,5],def:2,ask:20,show:9,turns:1,
  prep:(H,R)=>({i:R.pick("bid",all(BD)),cur:0,by:null,up:[],st:"bid",turn:H.qn%2,g:[],ps:0}),
  open(H,R){G0.turn(H,R,H.q.turn,20)},
  prove(H,R){const q=H.q;q.st="prove";G0.turn(H,R,q.by,15+q.cur*6)},
  act(H,a,R){const q=H.q,t=tOf(H,a.pid),n=BD[q.i].a.length;if(H.phase!=="play"||a.key!==H.key||t!==q.turn)return false;
    if(q.st==="bid"){if(a.k==="up"&&Number.isInteger(a.v)&&a.v>q.cur&&a.v<=n){q.cur=a.v;q.by=t;q.up=[...q.up.slice(-5),[a.v,t]];if(a.v===n)M.bid.prove(H,R);else G0.turn(H,R,1-t,20);return true}
      if(a.k==="no"&&q.cur){M.bid.prove(H,R);return true}return false}
    if(a.k==="nm"&&!q.g.includes(a.i)&&BD[q.i].a[a.i]&&find(a.t,[BD[q.i].a[a.i]]).length){q.g.push(a.i);if(q.g.length>=q.cur)finish(H,R);return true}return false},
  late(H,R){const q=H.q;if(q.st!=="bid")return false;if(q.cur){M.bid.prove(H,R);return true}if(++q.ps>=2)return false;G0.turn(H,R,1-q.turn,20);return true},
  score(H){const q=H.q,t=[0,0],p={};if(q.by!=null){const ok=q.g.length>=q.cur;t[ok?q.by:1-q.by]=20;mem(H,ok?q.by:1-q.by).forEach(x=>p[x]=20)}return{t,p,a:{}}},
  view(s,R){const q=s.q,b=BD[q.i],e=R.esc,me=tOf(s,R.me.pid),my=me===q.turn,n=b.a.length;let x="";
    const got=l=>`<div class="gt2">${l.map(([i,c])=>`<span class="${c}">${e(b.a[i][0])}</span>`).join("")}</div>`;
    if(s.rv)x=(q.by==null?`<p class="trn">محد زايد</p>`:`<p class="trn" style="--c:${CL[q.by]}">${side(s,q.by,e)} قال ${q.cur} وجاب ${q.g.length}</p>`)+got([...q.g.map(i=>[i,"y"]),...all(b.a).filter(i=>!q.g.includes(i)).slice(0,24).map(i=>[i,""])]);
    else if(q.st==="bid"){const u=[1,2,3].map(k=>q.cur+k).concat(q.cur+5).filter(v=>v<=n);
      x=`<div class="bidc" style="--c:${q.by==null?"var(--soft)":CL[q.by]}"><small>${q.by==null?"محد زايد للحين":`${side(s,q.by,e)} يقول إنه يعد`}</small><b class="num">${q.cur}</b></div>`+(my?`<p class="trn" style="--c:${CL[q.turn]}">دورك، كم تقدر تعد؟</p><div class="ups">${u.map(v=>`<button type="button" class="num" data-c="up" data-v="${v}">${v}</button>`).join("")}</div>${q.cur?`<button type="button" class="go" data-c="no">أثبت كلامك!</button>`:""}`:`<p class="trn" style="--c:${CL[q.turn]}">دور ${side(s,q.turn,e)}، يزايد أو يقول «أثبت»</p>`)}
    else x=`<div class="bidc" style="--c:${CL[q.by]}"><small>${my?"أثبت كلامك! اكتبهم واحد واحد":`${side(s,q.by,e)} يثبت كلامه`}</small><b class="num">${q.g.length}<u>/</u>${q.cur}</b></div>`+got(q.g.map(i=>[i,"y"]));
    return card(e(b.t))+x},
  type:{ph:"اكتب واحد منهم",many:1,on:(s,R)=>s.phase==="play"&&s.q.st==="prove"&&tOf(s,R.me.pid)===s.q.turn,check(t,s){const b=BD[s.q.i].a,m=find(t,b);if(!m.length)return undefined;const f=m.find(i=>!s.q.g.includes(i));return f===undefined?"كتبته قبل":{k:"nm",i:f,t,key:s.key}}}}
};
if(!PICS.length)delete M.zoom; // بدون صور مرخصة ما فيه زوم أوت
// شكل كل لعبة: سطر قصير يشرحها تحت اسمها، ولونها، وظل اللون
const LOOK={
quiz:["سؤال وأربع خيارات","#2f6fed","#173f96"],
zoom:["صورة مقرّبة تبعد شوي شوي، اعرف اللاعب","#c2368f","#7a1a57"],
career:["أندية اللاعب بالترتيب، وأنت تعرف مين هو","#0f8f7e","#07564b"],
lineup:["تشكيلة مشهورة ناقصها 4، كمّلهم","#23893f","#115225"],
more:["اثنين قدامك، مين رقمه أعلى؟","#d9601a","#8a370a"],
whoami:["4 تلميحات، وكل ما بدّرت أخذت أكثر","#7b3be8","#4a1a9e"],
xo:["كل مربع يبي لاعب يجمع النادي والمنتخب","#c23a4b","#7a1b28"],
link:["4 لاعبين بينهم شي واحد، وش هو؟","#1787a8","#0a5168"],
fee:["خمّن سعر الصفقة، والأقرب يفوز","#a97400","#694700"],
score:["مباراة مشهورة، كم انتهت؟","#4a56d8","#282f8a"],
rank:["رتّب 4 أسماء من الأول للأخير","#a13bc4","#621d7b"],
bid:["قل كم واحد تعرف، وأثبت كلامك","#b8542f","#703015"]};
const skin=k=>{const l=LOOK[k]||[0,"",""],r=document.documentElement.style;for(const[p,v]of[["--vio",l[1]],["--viod",l[2]]])if(r.getPropertyValue(p)!==v)v?r.setProperty(p,v):r.removeProperty(p)};
const IDS=Object.keys(M),num=t=>{const s=String(t).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".").replace(/[,،٬\s]|مليون|يورو/g,"");return/^\d+(\.\d+)?$/.test(s)?+s:NaN};

/* كشف السعر: المؤشر يلف ثم يوقف على السعر (نفس شاشة السعر في 1v1) */
function line(s,R,price){
  const g=[0,1].filter(t=>s.rv.b[t]).map(t=>({t,v:s.rv.a[s.rv.b[t]].v})),vs=[price,...g.map(x=>x.v)],hi0=Math.max(...vs),lg=hi0/Math.max(.5,Math.min(...vs))>6,tf=v=>lg?Math.log(Math.max(v,.3)):v;
  let lo=Math.min(...vs.map(tf)),hi=Math.max(...vs.map(tf));const pad=(hi-lo)*.16||(lg?.3:price*.25||10);lo-=pad;hi+=pad;const pos=v=>clamp((tf(v)-lo)/(hi-lo)*100,3,97),P=pos(price),pts=g.map(x=>({...x,x:pos(x.v)})).sort((a,b)=>a.x-b.x);
  pts.forEach(x=>x.l=clamp(x.x,16,84));if(pts.length>1&&pts[1].l-pts[0].l<38){const m=clamp((pts[0].l+pts[1].l)/2,35,65);pts[0].l=m-19;pts[1].l=m+19}
  return`<div class="card pl" id="pl"><div class="trk" dir="ltr"><span class="rail"></span>${pts.map(x=>`<span class="gap" style="--c:${CL[x.t]};left:${Math.min(x.x,P)}%;width:${Math.abs(x.x-P)}%"></span><span class="dot" style="--c:${CL[x.t]};left:${x.x}%"></span>`).join("")}<span class="ndl" style="left:${P}%"><span class="ntag" style="--sh:${P<20?"-15%":P>80?"-85%":"-50%"}"><b class="num">${price||"مجاني"}</b>${price?"<small>مليون يورو</small>":""}</span></span></div><div class="lbs" dir="ltr">${pts.map(x=>`<span class="lb" style="--c:${CL[x.t]};left:${x.l}%"><span>${side(s,x.t,R.esc)}</span><b class="num">${x.v}</b></span>`).join("")}${pts.length?"":`<p class="mid b" dir="rtl">محد خمّن</p>`}</div></div>`}

/* ---------- سير اللعبة عند المضيف ---------- */
const mode=s=>M[(s.pl||[])[s.rd]&&s.pl[s.rd].m];
function intro(H,R){H.q=null;H.rv=null;R.show("intro");H.nextAt=Date.now()+6000}
function ask(H,R){const m=mode(H);H.rv=null;H.race=0;H.pend=0;H.q=m.prep(H,R);H.q.id=(H.qid=(H.qid||0)+1);H.round=H.qid;if(m.open)m.open(H,R);else R.open("play",typeof m.ask==="function"?m.ask(H.q):m.ask,[0,1].flatMap(t=>mem(H,t)))}
function finish(H,R){const m=mode(H),inr=H.inr,r=m.score(H,R.S.a);H.rv=r;H.ts=H.ts.map((v,i)=>v+r.t[i]);H.rs[H.rd]=H.rs[H.rd].map((v,i)=>v+r.t[i]);for(const p in r.p)H.ps[p]=(H.ps[p]||0)+r.p[p];R.show("reveal");H.inr=inr;H.nextAt=Date.now()+m.show*1000}
function next(H,R){
  if(H.phase==="intro")return ask(H,R);if(H.phase!=="reveal")return;
  if(++H.qn<H.pl[H.rd].n)return ask(H,R);
  H.qn=0;if(++H.rd<H.pl.length)return intro(H,R);
  H.rd=H.pl.length-1;H.rv=null;H.nextAt=0;R.show("done")}
const deal=(H,R)=>{const off=H.off||[];[...R.shuffle(H.players.filter(x=>!off.includes(x.pid))),...H.players.filter(x=>off.includes(x.pid))].forEach((x,i)=>{x.team=i%2})};
const lone=H=>[0,1].some(t=>!mem(H,t).length),small=H=>mem(H,0).length<=mem(H,1).length?0:1;
const mins=s=>Math.max(1,Math.round(s.set.m.reduce((n,k)=>{const m=M[k];return n+7+s.set.n[k]*(m.turns?150:(typeof m.ask==="function"?26:m.ask)*(m.race?.65:.7)+m.show)},0)/60));

/* ---------- الشاشات ---------- */
const plays=s=>s.phase==="play"||s.phase==="judge";
function hud(s,R){const e=R.esc,r=s.rv,x=[0,1].map(t=>s.ts[t]),o=[0,1].map(t=>x[t]-(r?r.t[t]:0)),me=tOf(s,R.me.pid),w=50-clamp((x[0]-x[1])/60,-1,1)*11,n=t=>(s.inr||[]).some(p=>tOf(s,p)===t)&&(s.inr||[]).filter(p=>tOf(s,p)===t).every(p=>(s.done||{})[p]);
  return`<div id="hud"><div class="bg"><div class="tug" style="transform:translateX(${w/1.3}%) skewX(-12deg)"></div></div>${[0,1].map(t=>`<div class="sd ${t?"l":"r"}"><div class="av ${plays(s)&&!mode(s).turns&&n(t)?"ok":""}" style="background-image:url(art/m_${t?"blue":"red"}.webp?v=${V})"><i>✓</i></div><div class="tx"><span>${side(s,t,e)}${me===t?"<em> (أنت)</em>":""}</span><b class="num" data-live data-sc="${t}" data-v="${o[t]}" data-t="${x[t]}">${o[t]}</b></div></div>`).join("")}<div class="ring ${r?me!=null&&r.t[me]?"y":"n":""}"><svg viewBox="0 0 78 78" aria-hidden="true"><circle class="t" cx="39" cy="39" r="31"/><circle class="p" id="tb" data-live cx="39" cy="39" r="31" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${r?100:0}"/></svg><b class="num" id="tm" data-live>${r?me!=null&&r.t[me]?"✓":"✗":""}</b></div></div>`}
const pips=s=>{const n=s.pl[s.rd].n;return`<div class="pips"><span>${M[s.pl[s.rd].m].one} ${s.qn+1} من ${n}</span>${Array.from({length:n},(_,i)=>`<i class="${i===s.qn?"now":i<s.qn?"on":""}"></i>`).join("")}</div>`};
const gain=(s,R)=>`<div class="gain">${[0,1].map(t=>`<div class="${s.rv.t[t]?"":"z"}" style="--c:${CL[t]}"><small>${side(s,t,R.esc)}</small><b class="num">+${s.rv.t[t]}</b></div>`).join("")}</div>`;
const status=(s,R)=>{const m=mode(s);if(m.turns||m.type&&m.type.many||s.rv)return"";const n=s.inr.filter(p=>s.done[p]).length;if(m.race)return n?`<p class="sent">فيه أحد عرفها، نشوف مين الأسرع</p>`:"";return`<p class="sent">${R.sent?"وصل جوابك ✓ ":!R.inRound?"بتدخل معهم السؤال الجاي ":""}<span class="mute">جاوب ${n} من ${s.inr.length}</span></p>`};
const slots=s=>`<div class="lst">${s.set.m.map((k,i)=>`<div><i class="num">${i+1}</i>${icon(k)}<b>${M[k].n}<small>${LOOK[k][0]}</small></b><span><bdi dir="ltr">×${s.set.n[k]}</bdi></span></div>`).join("")}</div>`;

function end(s,R){const e=R.esc,[x,y]=s.ts,w=x===y?-1:x>y?0:1,top=Math.max(x,y,1),h=v=>Math.round(92+v/top*86)+"px",best=R.tops(s.ps);
  return`<div class="end">${A.stage(`<h1 class="out g" id="ttl">${w<0?"تعادلتوا!":`فاز ${side(s,w,e)}!`}</h1><div class="cols">${[0,1].map(t=>`<div>${w===t?icon("cup","cp"):`<img class="ic cp ${w<0?"":"sad"}" src="art/m_${t?"blue":"red"}.webp?v=${V}" alt="">`}<div class="bar" style="--c:var(--${t?"op":"me"}2);--h:${h(s.ts[t])}"><b class="num" data-t="${s.ts[t]}">${s.ts[t]}</b><span>${side(s,t,e)}</span></div></div>`).join("")}</div>`,"auto")}
<div class="card res"><h2>الجولات</h2>${s.pl.map((p,i)=>{const r=s.rs[i];return`<div><b class="num ${r[0]>r[1]?"w":""}" style="--c:var(--me)">${r[0]}</b><span>${icon(p.m)}${M[p.m].n}</span><b class="num ${r[1]>r[0]?"w":""}" style="--c:var(--op)">${r[1]}</b></div>`}).join("")}</div>
${!duo(s)&&best?`<div class="card mvp">${icon("cup")}<p><small>${best.l.length>1?"نجوم المباراة":"نجم المباراة"}</small><b>${e(best.n)}</b><span>${best.v} نقطة</span></p></div>`:""}${R.again()}</div>`}

/* ---------- شاشة التلفزيون (shared/tv.js) ---------- */
const HX=["#e2462f","#2f6fe2"],nmT=(s,t)=>side(s,t,x=>x);
const tvWho=s=>{const r=s.rv;if(!r.w)return"محد عرفها";return r.t[0]&&r.t[1]?"الاثنين جاوبوا بنفس اللحظة!":`${TV.names(s,[r.w])} عرفها في ${sec(r.a[r.w].ms)} ث`};
const tvOps=(s,f)=>s.q.o.map((k,i)=>s.rv?{t:f(k),g:i===s.q.x?1:0,p:TV.ppl(s,s.inr.filter(p=>s.rv.a[p]&&s.rv.a[p].i===i))}:{t:f(k)});
const TVV={
quiz(s){const q=QZ[s.q.i];return{big:q[0],opts:tvOps(s,k=>q[k+1])}},
zoom(s,R){const p=PICS[s.q.i];return Object.assign({zm:{p:"koora/i/"+p[0],x:p[1],y:p[2],z:s.rv?1:ZOOM[zi(s,R)],i:zi(s,R)+1,n:ZOOM.length}},s.rv?{ansK:tvWho(s),ans:PK[p[0]].n,credit:`📷 ${p[3]} · ${p[4]}`}:{kick:"مين اللاعب؟"})},
career(s,R){const p=PK[s.q.k],n=carN(s,R),L=p.b.length;return Object.assign({kick:"أهم أنديته بالترتيب",cards:p.b.map((c,i)=>i<n?{n:i+1,t:c}:{n:i+1,t:"؟"}),sub:n>L+1?`منتخبه: ${p.c}`:""},s.rv?{ansK:tvWho(s),ans:p.n}:{})},
lineup(s){const L=LU[s.q.i];let k=0;return{wide:1,kick:L.t,pch:L.r.map(x=>x.map(n=>{const i=k++,h=s.q.h.includes(i),g=s.q.g[i];return!h?{t:n[0]}:g?{t:n[0],c:HX[g.t]}:s.rv?{t:n[0],m:1}:{q:1}})).reverse()}},
more(s){const t=TB[s.q.t];return{big:t.q,cards:s.q.o.map((k,i)=>{const[n,v]=t.i[k];return s.rv?{n:v,t:n,x:unit(t.u,v),g:i===s.q.x?1:0,p:TV.ppl(s,s.inr.filter(p=>s.rv.a[p]&&s.rv.a[p].i===i))}:{n:"؟",t:n}})}},
whoami(s,R){const w=WH[s.q.i],n=whoN(s,R);return Object.assign({kick:"من أنا؟",clu:[1,2,3,4].map(i=>[WP[i-1],i<=n?w[i]:0])},s.rv?{ansK:tvWho(s),ans:PK[w[0]].n}:{})},
xo(s){const q=s.q,j=s.phase==="judge"&&q.pd;return Object.assign({wide:1,xo:{r:q.r,c:q.c,b:q.b.map(v=>v?[v.n,v.t]:0),l:s.rv&&s.rv.l||[]}},s.rv?{}:j?{kick:`${nmT(s,1-j.t)} يحكم: «${j.n}» يجمع ${cell(q,j.c).join(" و")}؟`}:{kick:(q.msg?q.msg+" · ":"")+`دور ${nmT(s,q.turn)}`})},
link(s){const q=LK[s.q.i];return{kick:"وش يجمعهم؟",cards:q[0].split("، ").map(t=>({t})),opts:tvOps(s,k=>q[k+1])}},
fee(s){const q=FE[s.q.i],x=+q[4];return Object.assign({kick:`من ${q[1]} إلى ${q[2]} · ${q[3]}`,big:q[0]},s.rv?{line:{v:x,u:"مليون يورو",wait:1700,p:[0,1].filter(t=>s.rv.b[t]).map(t=>({...TV.one(s,s.rv.b[t]),v:s.rv.a[s.rv.b[t]].v}))}}:{line:{idle:1},sub:"بكم مليون يورو؟"})},
score(s){const q=SC[s.q.i],x=q[3].split("-");return{kick:q[2],mt:{a:q[0],b:q[1],s:s.rv?x:["؟","؟"]},opts:tvOps(s,k=>{const[a,b]=q[k+3].split("-");return`${q[0]} ${a} · ${q[1]} ${b}`})}},
rank(s){const t=TB[s.q.t],it=s.q.o.map(k=>t.i[k]);return{big:t.r,clu:s.rv?s.q.x.map((k,i)=>[i+1,it[k][0],it[k][1]]):null,cards:s.rv?null:it.map(x=>({t:x[0]}))}},
bid(s){const q=s.q,b=BD[q.i],got=q.g.map(i=>({t:b.a[i][0],g:1}));
  if(s.rv)return{big:b.t,sub:q.by==null?"محد زايد":`${nmT(s,q.by)} قال ${q.cur} وجاب ${q.g.length}`,cards:[...got,...all(b.a).filter(i=>!q.g.includes(i)).map(i=>({t:b.a[i][0]}))].slice(0,14)};
  return q.st==="bid"?{big:b.t,lad:q.up.map(([n,t])=>[n,HX[t]]),sub:q.by==null?`${nmT(s,q.turn)} يبدأ المزاد`:`${nmT(s,q.by)} يقول إنه يعد ${q.cur}. ${nmT(s,q.turn)} يزايد أو يقول «أثبت»`}
    :{big:b.t,kick:`${nmT(s,q.by)} يثبت كلامه`,dots:Array.from({length:q.cur},(_,i)=>i<q.g.length?1:2),cards:got}}
};
const tvTeams=(s,o)=>{const l=U.tvTeams(s,o);return duo(s)?l.map((t,i)=>Object.assign(t,{n:nmT(s,i)})):l};
function tvView(s){
  if(s.phase==="lobby")return duo(s)?{}:{teams:tvTeams(s).map(t=>Object.assign(t,{v:null}))};
  if(s.phase==="done"){const[a,b]=s.ts,w=a===b?-1:a>b?0:1,ps=duo(s)?[]:Object.entries(s.ps).filter(([p,v])=>v>0&&s.players.some(x=>x.pid===p)),mx=Math.max(...ps.map(x=>x[1])),best=ps.filter(x=>x[1]===mx).map(x=>x[0]);
    return{tag:"النتيجة",bg:"koora/art/stage",win:{t:w<0?"تعادل!":`فاز ${nmT(s,w)}!`,s:best.length?`${best.length>1?"نجوم":"نجم"} المباراة ${TV.names(s,best)} بـ${mx} نقطة`:"",pod:[0,1].sort((x,y)=>s.ts[y]-s.ts[x]).map(t=>({n:nmT(s,t),c:HX[t],v:s.ts[t]}))},rows:duo(s)?null:TV.rank(s,s.ps),teams:tvTeams(s,{x:t=>s.pl.map((p,i)=>`${M[p.m].n} ${s.rs[i][t]}`).join(" · ")})}}
  const P=s.pl[s.rd],m=M[P.m],one=m.turns||m.type&&m.type.many,v={bg:"koora/art/stage"};
  if(s.phase==="intro")return Object.assign(v,{k:"intro"+s.rd,dark:1,tag:`الجولة ${s.rd+1} من ${s.pl.length}`,art:"koora/art/"+P.m,big:m.n,sub:m.d,ms:Math.max(1,s.nextAt-Date.now()),dur:6000,teams:tvTeams(s)});
  Object.assign(v,{k:[s.rv?"r":"p",s.gid,s.rd,s.q.id].join(),tag:`${m.n} · ${m.one} ${s.qn+1} من ${P.n}`,
    teams:tvTeams(s,{on:m.turns&&!s.rv?s.phase==="judge"?1-s.q.pd.t:s.q.turn:-1,x:t=>s.rv&&s.rv.t[t]?`+${s.rv.t[t]} هالسؤال`:"",f:p=>!s.rv&&!one&&!m.race&&s.inr.includes(p)?{s:s.done[p]?1:0}:{}})});
  if(!s.rv&&s.end)Object.assign(v,{ms:Math.max(1,s.end-Date.now()),dur:s.dur*1000});
  if(!s.rv&&!one&&!m.race)v.cnt=[s.inr.filter(p=>s.done[p]).length,s.inr.length,"جاوب"];
  return Object.assign(v,TVV[P.m](s,R))}

/* ---------- الغرفة ---------- */
let R=null,last="",lastS=-1,lastStep="";
const kf=$("kf"),ki=$("ki"),km=$("km"),app=$("app");
R=Room.start({
  id:"koora",key:"kr",name:"طور الكورة",min:2,max:16,morph:1,tag:"1v1 أو فريقين، و3 ألعاب كورة تختارونها",
  hero:Z.ui.hero,top:Z.ui.top,
  rules:Z.how([["m_red","1v1 أو فريقين","لاعبين اثنين يصير 1v1، وأكثر يصير أحمر ضد أزرق."],["lineup","اختاروا 3 ألعاب",`المضيف يختار 3 من ${IDS.length} لعبة، وكم سؤال في كل وحدة.`],["cup","اجمعوا النقاط","نقاط الجولات الثلاث تنجمع، والأعلى يفوز."]]),
  head:s=>s.phase==="done"?"النتيجة":`الجولة ${s.rd+1} من ${s.pl.length}`,
  init(H){H.set={m:[],n:Object.fromEntries(IDS.map(k=>[k,M[k].def]))};H.ts=[0,0];H.players.forEach(x=>x.team=0)},
  join(H,p){H.players.find(x=>x.pid===p).team=small({players:H.players.filter(x=>x.pid!==p)})},
  enough:H=>H.players.length>=2&&!lone(H),
  alt:{t:"وزّعوا الفرق من جديد وكمّلوا",ok:H=>H.players.length>=2,go:deal},
  redo(H,R,w){if(w==="intro"||!H.pl)intro(H,R);else ask(H,R)},
  left(H,p,R){if(["lobby","done"].includes(H.phase))return;if(H.players.length<2||lone(H))return R.few();
    if(plays(H)&&mode(H).turns&&!H.inr.length)H.inr=online(H,H.phase==="judge"?1-H.q.pd.t:H.q.turn)},
  settings(s,R){const m=s.set.m;
    return`<p class="lbl">${m.length?`اخترت ${m.length} من 3`:"اختر 3 ألعاب بالترتيب اللي تبي"}</p><div class="md3">${IDS.map(k=>{const i=m.indexOf(k);return`<button type="button" data-cfg="tog" data-v="${k}" class="${i>=0?"on":""}" style="--c:${LOOK[k][1]};--k:${LOOK[k][2]}" aria-pressed="${i>=0}">${i>=0?`<i class="num">${i+1}</i>`:""}${icon(k)}<b>${M[k].n}</b><small>${LOOK[k][0]}</small></button>`}).join("")}</div>
${m.length?`<p class="lbl" style="margin-top:18px">كم سؤال في كل لعبة؟</p><div class="ord">${m.map((k,i)=>`<div class="hd"><i class="num">${i+1}</i><b>${M[k].n}</b>${i?`<button type="button" class="x" data-cfg="up" data-v="${i}" aria-label="قدّم ${M[k].n}">▲</button>`:""}${Z.stp("n_"+k,s.set.n[k],M[k].c)}</div>`).join("")}</div>`:""}${m.length===3?`<p class="mute mid">اللعبة تقريبا ${U.cnt(mins(s),["دقيقة","دقيقتين","دقايق","دقيقة"])}</p>`:""}`},
  cfg(H,k,v){const m=H.set.m;if(k==="tog"){if(m.includes(v))H.set.m=m.filter(x=>x!==v);else if(M[v])H.set.m=[...m.slice(0,m.length<3?3:2),v]}
    else if(k==="up"&&v>0&&v<m.length)[m[v-1],m[v]]=[m[v],m[v-1]];else if(k.startsWith("n_")){const i=k.slice(2);if(M[i]&&M[i].c.includes(v))H.set.n[i]=v}return true},
  block:s=>s.set.m.length<3?`باقي ${s.set.m.length===2?"لعبة وحدة":s.set.m.length===1?"لعبتين":"3 ألعاب"} تختارها`:s.players.length>2&&lone(s)?"كل فريق يحتاج لاعب على الأقل":"",
  waiting:(s,R)=>Z.ui.waiting(s,R)+`<div class="card"><h2>بتلعبون</h2>${s.set.m.length?slots(s):`<p class="mute dots">المضيف يختار 3 ألعاب</p>`}</div>`,
  grid(s,R){skin("");const e=R.esc,me=R.me.pid,d=duo(s);
    return`<div class="vs">${A.stage(`<p class="vst out">${d?"1v1":"فريقين"}</p><div class="sq">${[0,1].map(t=>`<div>${icon(t?"m_blue":"m_red","bt")}${d?"":`<b class="tn">${TN[t]}</b>`}${(d?[s.players[t]].filter(Boolean):s.players.filter(x=>x.team===t)).map(x=>`<div class="pp"><strong>${x.pid===s.host?"👑 ":""}${e(x.name)}${x.pid===me?" (أنت)":""}</strong>${R.isHost||x.pid===me&&!d?`<span>${d?"":`<button type="button" data-c="mv" data-p="${e(x.pid)}" aria-label="انقل ${e(x.name)} للفريق الثاني">⇄ انقله</button>`}${R.isHost&&x.pid!==me?`<button type="button" data-give="${e(x.pid)}" aria-label="سلّم الغرفة لـ${e(x.name)}">سلّمه</button><button type="button" data-kick="${e(x.pid)}" aria-label="طلّع ${e(x.name)}">طلّع</button>`:""}</span>`:""}</div>`).join("")||`<p class="dots">ننتظر</p>`}</div>`).join("")}</div>${d?`<p class="vsn">لو دخل ثالث تصير فريقين</p>`:R.isHost?`<button type="button" class="sf" data-c="shuf">🔀 وزّع الفرق عشوائي</button>`:""}`,"auto")}</div>`},
  begin(H,R){if(H.players.length===2){H.players.forEach((x,i)=>x.team=i)}else if(lone(H))deal(H,R);
    H.pl=H.set.m.map(m=>({m,n:H.set.n[m]}));H.rd=0;H.qn=0;H.ts=[0,0];H.rs=H.pl.map(()=>[0,0]);H.ps={};intro(H,R)},
  swap(H,R){if(!plays(H))return false;ask(H,R);R.note("🔄 المضيف غيّر السؤال لأنه مكرر")},
  sub(H,p,v,R){const m=mode(H);if(H.phase!=="play"||!m.sub||!v||typeof v!=="object"||H.done[p])return H.done[p]?R.S.a[p]:undefined;const x=m.sub(H,p,v);if(x===undefined)return undefined;
    // الوقت من جوال اللاعب نفسه عشان بطء النت ما يظلمه، وما يصير أقل من المعقول
    const T=H.dur*1000,real=Date.now()-(H.end-T);x.ms=Math.round(clamp(+v.ms||0,H.slack===H.key?150:Math.max(150,real-3000),Math.min(T,Math.max(150,real+300))));if(m.race&&!H.race)H.race=Date.now();return x},
  act(H,a,R){if(a.k==="team"){if(H.phase!=="lobby")return false;const x=H.players.find(y=>y.pid===(a.pid===H.host?a.p:a.pid));if(!x)return false;x.team=x.team?0:1;return true}
    const m=mode(H);return!!(m&&m.act&&plays(H)&&m.act(H,a,R))},
  close(H,R){if(!plays(H))return;const m=mode(H);if(m.late&&m.late(H,R))return;finish(H,R)},
  every(H,R){if(H.phase==="play"&&H.race&&Date.now()-H.race>=600){finish(H,R);return true}
    if((H.phase==="intro"||H.phase==="reveal")&&H.nextAt&&Date.now()>=H.nextAt){next(H,R);return true}},
  next,
  view(s,R){const e=R.esc;skin(s.phase==="done"?"":s.pl[s.rd].m);
    if(s.phase==="done")return end(s,R);const m=mode(s);
    if(s.phase==="intro")return`<div class="stg intro"><img class="bgi" src="art/stage.webp?v=${V}" alt=""><p class="pill rn">الجولة ${s.rd+1} من ${s.pl.length}</p>${icon(s.pl[s.rd].m,"big1")}<h1 class="gt">${m.n}</h1><p class="d">${m.d}</p><div class="cdn num gt" id="tm" data-live></div></div>`+(R.isHost?`<button type="button" class="wide ho go" data-h="next">يلا نبدأ</button>`:"");
    return hud(s,R)+pips(s)+m.view(s,R)+(s.rv?gain(s,R)+(R.isHost?`<button type="button" class="wide ho" data-h="next">التالي</button>`:""):status(s,R)+(R.isHost?`<button type="button" class="wide ho" data-h="swap">🔄 غيّر السؤال لأنه مكرر</button>`:""))},
  after,tv:tvView,
  click(d,b,R){const s=R.st;if(!s)return;
    if(d.c==="shuf"&&R.isHost){deal(R.H,R);return R.commit()}
    if(d.c==="mv")return R.send({k:"team",p:d.p});
    if(!plays(s))return;
    if(d.c==="o")return put({i:+d.i});
    if(d.c==="xc"){R.L.xk=s.key;R.L.xc=+d.i;R.render();ki.focus();return}
    if(d.c==="jd")return R.keep({k:"jd",v:+d.v,key:s.key});
    if(d.c==="up")return FX.sound("tap"),R.keep({k:"up",v:+d.v,key:s.key});
    if(d.c==="no")return FX.sound("drum"),R.keep({k:"no",key:s.key});
    if(d.c==="rk"){if(R.L.rk!==s.key){R.L.rk=s.key;R.L.ro=[]}const l=R.L.ro,i=+d.i;R.L.ro=l.includes(i)?l.filter(x=>x!==i):[...l,i];FX.sound("tap");return R.render()}
    if(d.c==="rs"&&R.L.ro.length===4)return put({o:R.L.ro})},
  mute:s=>plays(s)?"الشات يفتح بعد كشف الجواب":""
});
function put(v){const s=R.st;if(!plays(s)||!R.inRound||R.sent!==undefined)return;v.ms=Math.round(gone(s,R));FX.buzz&&FX.buzz(15);R.submit(v)}

/* خانة الكتابة ثابتة برا الشاشة اللي تنرسم، عشان الكيبورد ما يتقفل بين سؤال وسؤال */
const typing=s=>{const m=s&&s.pl&&mode(s);if(!m||!m.type)return null;
  if(m.type.on)return m.type.on(s,R)?m.type:null;
  if(s.phase==="reveal")return s.qn<s.pl[s.rd].n-1&&!m.type.num?m.type:null; // تبقى مفتوحة بين الأسئلة
  return s.phase==="play"&&R.inRound?m.type:null};
const say=(t,c)=>{km.className="msg "+(c||"");km.textContent=t};
let fkey="";
function form(s){const t=active()?typing(s):null,hid=!t;if(kf.hidden!==hid){kf.hidden=hid;if(hid&&document.activeElement===ki)ki.blur()}document.documentElement.classList.toggle("typing",!hid);if(!t)return fit();
  const wait=s.phase!=="play"||R.sent!==undefined;ki.placeholder=s.phase!=="play"?"جهّز نفسك للي بعده":t.ph;ki.inputMode=t.num?"decimal":"text";kf.querySelector("button").textContent=t.num?"ثبّت":"جاوب";
  const k=s.q.id+"|"+(t.many?s.key:s.phase);if(k!==fkey){fkey=k;ki.value="";say("")}
  if(s.phase==="play"&&R.sent!==undefined&&!t.num)say("صح! نشوف مين الأسرع","ok");kf.classList.toggle("off",wait)}
const active=()=>R&&R.st&&R.isPlayer&&R.code&&!!app.querySelector("#hud");
kf.addEventListener("submit",e=>{e.preventDefault();const s=R.st,t=typing(s),x=ki.value.trim();ki.focus();if(!t||!x||s.phase!=="play"||R.sent!==undefined)return;
  const v=t.check(x,s,R);
  if(v===undefined||typeof v==="string"){say(v||t.bad||`«${R.EN(x)}» غلط، جرّب ثاني`,"bad");if(!t.num)ki.value="";ki.classList.remove("shake");void ki.offsetWidth;ki.classList.add("shake");FX.sound("bad");return}
  if(v.k){ki.value="";if(v.keep){delete v.keep;ki.blur();R.keep(v)}else{say("صح!","ok");FX.sound("good");R.send(v)}return}
  if(t.num)ki.blur();put(v)});
// الكيبورد مفتوح: نصغّر الشاشة عشان السؤال يبان معه
const vv=window.visualViewport;
function fit(){const h=vv?vv.height:innerHeight,r=document.documentElement;r.style.setProperty("--vh",h+"px");const kb=document.activeElement===ki&&h<560;if(r.classList.contains("kb")!==kb){r.classList.toggle("kb",kb);if(kb)setTimeout(()=>{const x=$("hud");x&&x.scrollIntoView({block:"start"})},60)}}
if(vv)vv.addEventListener("resize",fit);addEventListener("resize",fit);document.addEventListener("focusin",()=>setTimeout(fit,50));document.addEventListener("focusout",()=>setTimeout(fit,50));

/* ---------- الحركة ---------- */
const pre={};
function preload(s){if(!s.pl||!s.pl.some(p=>p.m==="zoom")||!s.q||s.pl[s.rd].m!=="zoom")return;LAY.forEach(([x])=>{const u=`i/${PICS[s.q.i][0]}${x}.webp?v=${V}`;if(!pre[u]){pre[u]=new Image();pre[u].src=u}})}
function after(s){
  document.body.classList.toggle("hush",plays(s));form(s);preload(s);
  const k=s.gid+"|"+s.phase+"|"+s.rd+"|"+(s.q?s.q.id:"")+"|"+(mode(s)&&mode(s).turns?s.key:""),q=x=>A.all(app,x);if(k===last){tick();return}const first=!last;last=k;lastStep="";
  const fresh=!first;tick();
  if(s.phase==="intro"){A.pop(q(".big1"),{duration:.7,rotation:-25});A.rise(q(".intro h1,.intro .d"),{delay:.15,y:40});FX.sound("go")}
  if(s.phase==="play"&&fresh){A.rise(q(".card.q,.four span,.card.fee,.card.mt"),{y:-22});A.rise(q(".op button,.rk button,.ups button"),{delay:.04});if(A.on&&q(".pic").length)A.G.from(q(".pic"),{scale:.9,duration:.35,ease:"back.out(1.6)",clearProps:"transform"});if(mode(s).race)FX.sound("whoosh")}
  if(s.phase==="reveal"){const me=tOf(s,R.me.pid),won=me!=null&&s.rv.t[me]>0,d=s.pl[s.rd].m==="fee"&&A.on?1.7:.2;
    q("[data-sc]").forEach(e=>{const t=+e.dataset.sc,g=s.rv.t[t];if(g)A.fly(t?"l":"r","+"+g,d);A.count(e,+e.dataset.t,{delay:d+.7})});
    const im=$("im");if(im){void im.offsetWidth;im.style.transform="scale(1)"}
    if(d>1&&$("pl")){const n=q(".ndl"),w=q(".trk")[0].clientWidth,G=A.G;G.from(n,{keyframes:[{x:-w*.4,duration:.01},{x:w*.35,duration:.45},{x:-w*.25,duration:.4},{x:w*.12,duration:.35},{x:0,duration:.35}],ease:"sine.inOut"});G.fromTo(q(".ntag b,.ntag small"),{opacity:0},{opacity:1,duration:.2,delay:1.55});G.from(q(".gap"),{scaleX:0,duration:.4,delay:1.6});A.rise(q(".gain div"),{delay:1.7})}
    else{A.rise(q(".gain div"),{delay:.1});A.pop(q(".pop1 b"),{delay:.3});if(A.on)A.all(app,".op .r").forEach(e=>A.G.fromTo(e,{scale:.95},{scale:1,duration:.7,ease:"elastic.out(1.3,.35)",clearProps:"transform"}));q(".op .w").forEach(e=>e.classList.add("shake"));A.pop(q(".who i"),{delay:.15});A.rise(q(".rk div"),{stagger:.12})}
    setTimeout(()=>{FX.sound(won?"good":"bad");FX.buzz&&FX.buzz(won?[30,40,30]:60)},d>1?1600:0)}
  if(s.phase==="done"&&A.on){const b=q(".bar"),t=A.G.timeline();q(".bar b").forEach(e=>{e.textContent=0;A.count(e,+e.dataset.t,{d:1.4})});FX.sound("drum");t.from(b,{y:i=>b[i].offsetHeight-58,duration:1.4,ease:"power2.inOut"},0).from(q(".cols .cp"),{scale:0,transformOrigin:"50% 100%",duration:.6,stagger:.12,ease:"back.out(2)",clearProps:"transform"},1.25).from("#ttl",{scale:2.4,opacity:0,duration:.35,ease:"power4.in"},1.4).call(()=>{const me=tOf(s,R.me.pid),d=s.ts[me]-s.ts[1-me];FX.sound(d<0?"bad":"win");if(d>=0)FX.confetti&&FX.confetti()})}
}
function tick(){const s=R&&R.st;if(!s)return skin("");const e=$("tm");if(!e)return;
  const ms=s.phase==="intro"?s.nextAt-(Date.now()+(R.isHost?0:R.L.off)):plays(s)?R.left():-1;if(ms<0&&!plays(s))return;
  const t=Math.max(0,Math.ceil(ms/1000));if(e.textContent!==String(t))e.textContent=t;if(!plays(s))return;
  const b=$("tb"),m=mode(s);if(b)b.style.strokeDashoffset=100-ms/(s.dur*1000)*100;e.parentNode.classList.toggle("hot",t<=3);
  if(t!==lastS){lastS=t;if(t<=3&&t>0&&R.inRound&&R.sent===undefined)FX.sound("tap")}
  if(m.tick)m.tick(s,R);if(m.step){const k=s.key+m.step(s,R);if(k!==lastStep){const was=lastStep;lastStep=k;if(was){R.render();FX.sound("tap");A.pop(A.all(app,".car li.on:last-of-type,.clues .now"),{duration:.3})}}}
  // كتب السعر وما ثبّته: نرسله عنه قبل يخلص الوقت بلحظة
  if(m.type&&m.type.num&&ms>0&&ms<900&&R.sent===undefined&&!kf.hidden){const v=m.type.check(ki.value);if(v){ki.blur();put(v)}}}
setInterval(()=>{tick();const s=R&&R.st;if(!active()&&!kf.hidden){kf.hidden=true;document.documentElement.classList.remove("typing","kb")}},100);
window.Koora={PIC:i=>PICS[i][0],get R(){return R},M,PL,isP,find,MORE,TB,LU,BD,WH,board}; // للاختبار
})();
