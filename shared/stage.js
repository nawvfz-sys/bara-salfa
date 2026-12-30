/* المسرح: الشاشات المشتركة للألعاب اللي لها رسومات خاصة (أسرع إجابة، التلميحات، جاوب عنه، قدّرها، دقّق، مزاد الكلمات، كلمة وحدة).
   الشكل في stage.css، وكل لعبة رسوماتها في art/ (مرسومة بـ FLUX.2 klein من هاجن فيس):
     card.webp المشهد، stage.webp الخلفية، m_{لون}.webp علامة اللاعب، m_off.webp المطفية

   const Z=Stage({ name,tagl,        الاسم والسطر اللي تحته
     players, ready                  عنوان قائمة اللاعبين، وكلام الانتظار (الاسم) => نص
     cd                              صورة العد (ثلاث منها تشتغل وحدة ورا وحدة)، وbar الصورة اللي على شريط الوقت
     q, fem                          اسم الدور: «سؤال»، وfem:1 لو مؤنث مثل «صورة»
     cup, win, wins                  صورة الفوز، و«بطل كذا» و«أبطال كذا»
     nSub                            (اختياري) (s) سطر تحت العدد
     mid                             (اختياري) إعدادات خاصة (s,R) بين طريقة اللعب والعدد
   })
   Z.bind(Rounds.start({ui:Z.ui,…})) أو حول Room.start عشان العد وشريط الوقت يتحركون، والباقي أدوات: Z.img, Z.mk, Z.stg, Z.stp, Z.seg… */
window.Stage=o=>{
"use strict";
const U=window.Rounds,COL=["pink","blue","orange","green","purple","red","cyan","yellow"];
const src=n=>n[0]==="/"?`../shared/card-art/${n.slice(1)}.webp`:`art/${n}.webp`;
// اسم يبدأ بـ / يعني من الرسومات المشتركة shared/card-art
const img=(n,c="",x="")=>`<img class="z ${c}" src="${src(n)}" alt="" draggable="false" ${x}>`;
// علامة اللاعب بلونه، ولون الفريق في لعب الفرق
const team=(s,p)=>o.teams||U.teams(s)?U.tOf(s,p):null;
const mk=(s,p,c="",x="")=>{const t=team(s,p),i=s.players.findIndex(y=>y.pid===p);return img("m_"+(t!=null?["red","blue"][t]:COL[Math.max(0,i)%8]),"bz "+c,x)};
const off=(c="")=>img("m_off","bz "+c);
const stg=(inner,c="",h="")=>`<div class="stg ${c}" ${h?`style="--h:${h}"`:""}>${img(c==="hero"?"card":"stage","bgi")}${inner}</div>`;
// الأقل والأكثر: كل زر يحمل القيمة اللي بعده
const stp=(k,v,l,u)=>{const i=l.indexOf(v),b=(d,t,a)=>`<button data-cfg="${k}" data-v="${l[i+d]}" ${l[i+d]===undefined?"disabled":""} aria-label="${a}">${t}</button>`;
  return`<div class="stp">${b(-1,"−","أقل")}<b class="num" aria-live="polite">${v}${u?`<i>${u}</i>`:""}</b>${b(1,"+","أكثر")}</div>`};
const row=(t,x,sub)=>`<div class="set"><b>${t}${sub?`<small>${sub}</small>`:""}</b>${x}</div>`;
const col=(t,x)=>`<div class="set col"><b>${t}</b>${x}</div>`;
const sw=(k,on,t,dis)=>`<button class="sw ${on?"on":""}" role="switch" aria-checked="${!!on}" aria-label="${t}" data-cfg="${k}" data-v="${on?0:1}" ${dis?"disabled":""}></button>`;
const modes=(k,v,l)=>`<div class="modes">${l.map(([x,t,g])=>`<button data-cfg="${k}" data-v="${x}" class="${v===x?"on":""}" aria-pressed="${v===x}">${img(g)}<span>${t}</span></button>`).join("")}</div>`;
const SOLO=[["solo",o.solo||"كل واحد لحاله","/solo"],["teams","فريقين","/team"]];
const hd=(t,n)=>`<p class="t1">${t}</p><div class="big gt gd">${n}</div>`;
const how=l=>`<div class="how">${l.map(([g,t,d])=>`<div>${img(g)}<p><b>${t}</b><span>${d}</span></p></div>`).join("")}</div>`;
const left=(s,R)=>s.goAt-(Date.now()+(R.isHost?0:R.L.off));
const lit=(n,k)=>`<div class="chg">${[3,2,1].map(i=>`<i data-l="${i}" class="${n<=i?"on":""}">${img(k)}</i>`).join("")}</div>`;
const tb=(s,R,ic)=>{if(!s.end)return"";const ms=R.left(),T=s.dur*1000;return`<div class="tw2 ${ms<5500?"hot":""}"><b class="num" data-tm>${Math.ceil(ms/1000)}</b><div class="pw ${ms<5500?"hot":""}" data-pw style="--p:${Math.max(0,Math.min(1,ms/T)).toFixed(3)}"><i><s></s></i><u>${img(ic||o.bar)}</u></div></div>`};
const ui={
  hero:()=>stg("","hero",o.heroH||"min(66vw,390px)")+`<div class="hz"><h1 class="gt">${o.name}</h1></div><p class="tagl">${o.tagl}</p>`,
  top:t=>stg(`<h1 class="gt">${t}</h1>`,"low"),
  waiting:(s,R)=>stg(`<p class="t1">${o.ready(R.esc(R.nameOf(R.me.pid)))}</p><p>${R.waitT()}</p>${mk(s,R.me.pid,"me press")}`,"","270px"),
  grid:(s,R)=>`<div class="card"><h2>${o.players} (${s.players.length})</h2><div class="slots">${s.players.map((x,i)=>`<div class="${x.pid===R.me.pid?"me":""}">${mk(s,x.pid,"press",`style="animation-delay:-${i*.27}s"`)}<strong>${x.pid===s.host?"👑 ":""}${R.esc(x.name)}${x.pid===R.me.pid?"<em>أنت</em>":""}</strong>${R.isHost&&x.pid!==R.me.pid?`<span class="hb"><button data-give="${R.esc(x.pid)}" aria-label="سلّم الغرفة لـ${R.esc(x.name)}">سلّمه</button><button data-kick="${R.esc(x.pid)}" aria-label="طلّع ${R.esc(x.name)}">طلّع</button></span>`:""}</div>`).join("")}</div></div>`,
  settings(s,R,p){const st=s.set;
    return modes("mode",st.mode,SOLO)+(o.mid?o.mid(s,R):"")+row(o.nName||"عدد الأسئلة",stp("n",st.n,p.nDef[1]),o.nSub?o.nSub(s):"")+row(o.durName||"وقت الجواب",stp("dur",st.dur,p.dDef[1],"ث"))
      +(o.diff?col("الصعوبة",R.seg("diff",[[0,"منوّع"],[1,"سهل"],[2,"وسط"],[3,"صعب"]])):"")
      +row(`${o.q} الذهب`,sw("gold",st.gold,o.q+" الذهب"),`${o.q} ${o.fem?"مفاجئة نقاطها":"مفاجئ نقاطه"} دبل`)
      +(o.cats?`<details class="more"><summary>الفئات: ${p.catN} ▾</summary>${p.chips()}</details>`:"")},
  cd(s,R,ms){const g=U.isGold(s),n=Math.min(3,Math.max(1,Math.ceil(ms/1000)));
    return stg(lit(n,o.cd)+`<p class="pl"><span class="pill ${g?"n":""}">${s.tb?o.q+" الحسم ⚔️":g?`${o.q} الذهب! النقاط دبل`:`${o.q} ${s.round} من ${s.total}`}</span></p><div class="cdn gt ${g?"gd":""}" data-cd>${n}</div>${s.tb&&s.who&&!U.teams(s)?`<p>${s.who.map(p=>R.esc(R.nameOf(p))).join(" ضد ")}</p>`:o.cdNote?o.cdNote(s,R)||"":""}${s.pr===R.me.pid?img("m_pink","bz me press"):mk(s,R.me.pid,"me press")}`,"cd","min(76vh,570px)")},
  timer:(s,R)=>tb(s,R),
  tie:(s,R)=>stg(`<p class="t1">${U.teams(s)?"الفريقين متساوين":s.who.map(p=>R.esc(R.nameOf(p))).join(" و")}</p><div class="big gt gd">تعادل!</div>${img(o.cup,"cup")}<p>${o.q} ${o.fem?"وحدة تحسمها":"واحد يحسمها"}</p>`,"fin tie"),
  finale(s,R){const e=R.esc;
    if(o.teams||U.teams(s)){const[a,b]=s.ts,w=a===b?null:a>b?0:1,l=w==null?s.players.map(x=>x.pid):U.mem(s,w);
      return stg(hd(w==null?"وصلتوا مع بعض":o.wins,w==null?"تعادل!":`فاز ${U.TN[w]}!`)+img(o.cup,"cup")+`<div class="tw">${l.map(p=>`<div>${mk(s,p)}<p>${e(R.nameOf(p))}</p></div>`).join("")}</div>`,"fin")+U.tug(s,R)}
    const rows=Object.entries(s.scores||{}).filter(([p,v])=>v>0&&R.nameOf(p)).sort((x,y)=>y[1]-x[1]);
    if(!rows.length)return`<div data-nowin>${stg(hd("هالمرة","محد سجّل!")+off("cup"),"fin")}</div>`;
    const top=rows.filter(r=>r[1]===rows[0][1]),place=v=>rows.filter(r=>r[1]>v).length+1,p3=rows.slice(0,3),H=[0,140,120,106],C=["","#ffd23f","#d9dde6","#eda768"];
    return stg(hd(top.length>1?o.wins:o.win,top.length>2?"كلكم أبطال":top.map(r=>e(R.nameOf(r[0]))).join(" و"))+img(o.cup,"cup")+`<div class="pz">${[p3[1],p3[0],p3[2]].filter(Boolean).map(([p,v])=>{const n=Math.min(3,place(v));return`<div>${mk(s,p)}<div class="bk" style="--h:${H[n]}px;--c:${C[n]}"><b class="num">${place(v)}</b><span>${e(R.nameOf(p))}</span><small>${U.fmt(v)}</small></div></div>`}).join("")}</div>`,"fin")},
  move(s,app){const A=window.Arena,G=A.G;if(!A.on)return;const q=x=>A.all(app,x);
    if(s.phase==="cd"){G.from(q(".chg"),{y:-150,duration:.5,ease:"back.out(1.4)",clearProps:"transform"});G.from(q(".stg .me"),{y:240,duration:.55,ease:"back.out(1.3)",clearProps:"y"})}
    if(s.phase==="play")G.from(q(".pw"),{scaleX:.7,duration:.4,ease:"back.out(2)",clearProps:"transform"});
    if(s.phase==="reveal"){G.from(q(".ln .tr i"),{scaleX:0,transformOrigin:"100% 50%",duration:.7,ease:"power3.out",stagger:.1,clearProps:"transform"});A.pop(q(".ln .hit"),{delay:.45});A.pop(q(".ln em"),{delay:.6})}
    if(s.phase==="tie")A.pop(q(".cup"),{duration:.6});
    if(s.phase==="done"){A.pop(q(".cup"),{delay:.5,duration:.7});G.from(q(".bk"),{scaleY:0,transformOrigin:"50% 100%",duration:.5,stagger:.14,ease:"back.out(1.3)",clearProps:"transform"});A.pop(q(".pz .bz,.tw .bz"),{delay:.45})}
    o.move&&o.move(s,app,A)}
};
// الصور اللي تلف ورا العد وشريط الوقت تتحرك بدون ما تنرسم الشاشة من جديد
let RR=null;
setInterval(()=>{const R=RR,s=R&&R.st;if(!s)return;
  if(s.phase==="cd"){const n=Math.ceil(left(s,R)/1000);document.querySelectorAll(".chg i").forEach(e=>e.classList.toggle("on",n<=+e.dataset.l))}
  pw()},120);
// الشحنة ما تقصر عن 28px. وdata-t: جاوب بعد كذا ملي ثانية، فشريطه يوقف عندها (sabbaq)
const back=p=>`translateX(${(p-1)*100}%)`,go=p=>`translateX(${p*100}%)`;
function pw(){const R=RR,s=R&&R.st,b=document.querySelector("[data-pw]");if(!b||!s||!s.end)return;const ms=R.left(),h=ms<5500,T=s.dur*1000,v=b.dataset.t,l=v?Math.max(0,T-v):ms,c=b.querySelector("s");
  b.classList.toggle("hot",h);b.parentNode.classList.toggle("hot",h);if(!window.FX)return;
  FX.bar(c,l,T,!v,back,c._m=c._m||28/Math.max(56,c.clientWidth));FX.bar(b.querySelector("u"),l,T,!v,go)}
return{bind(R){RR=R;const f=R.bar;R.bar=()=>{f();pw()};return R},ui,img,mk,off,stg,stp,row,col,sw,modes,how,hd,lit,tb,left,SOLO}};
