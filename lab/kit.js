/* عُدّة ألعاب التجربة: شاشة البداية (طريقة اللعب، اللاعبين، الإعدادات)، النقاط، الأدوار، المؤقت، والنهاية.
   كل اللعب على جهاز واحد: جوال يدور، أو جوال معروض على التلفزيون. */
(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={get(k,d){try{const v=localStorage.getItem("lab_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem("lab_"+k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=n=>Math.random()*n|0;
const COLS=["#e2462f","#2f6fe2","#1f9d55","#8e44ad","#e67e22","#16a085","#c0392b","#2c3e50","#d35400","#7f8c8d","#b8860b","#e84393"];
const fx=(n)=>{try{window.FX&&FX.sound(n)}catch(e){}};
const buzz=(p)=>{try{window.FX&&FX.buzz(p)}catch(e){}};

const K=window.K={esc,LS,shuffle,rnd,fx,buzz,act:{},P:[],turn:0,cfg:{},G:null};

/* مجموعة ما تتكرر: يحفظ وش طلع ولا يرجعه لين تخلص كلها */
K.deck=(id,items)=>{
  let used=new Set(LS.get("used_"+id,[]).filter(i=>i<items.length));
  let pool=shuffle([...items.keys()].filter(i=>!used.has(i)));
  return {left:()=>pool.length,next(){
    if(!pool.length){used=new Set();pool=shuffle([...items.keys()])}
    const i=pool.pop();used.add(i);LS.set("used_"+id,[...used]);return items[i]}};
};

/* الرسم */
K.show=(html)=>{const a=$("#app");a.innerHTML=html;a.classList.remove("fx-in");void a.offsetWidth;a.classList.add("fx-in");
  clearTimeout(K._fx);K._fx=setTimeout(()=>a.classList.remove("fx-in"),700);window.scrollTo({top:0})};
K.toast=(t)=>{document.querySelectorAll(".toast").forEach(e=>e.remove());const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1800)};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.disabled)return;const f=K.act[b.dataset.a];if(f)f(b.dataset.v,b,e)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("input[data-enter]")){e.preventDefault();const f=K.act[e.target.dataset.enter];f&&f(e.target.value,e.target)}});

/* شريط أعلى الشاشة */
const BK=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`;
K.topbar=(right)=>`<div class="top"><a href="../index.html">${BK}ألعاب التجربة</a>${right||`<button type="button" data-a="snd">${window.FX&&!FX.on?"🔇":"🔊"}</button>`}</div>`;
K.act.snd=(v,b)=>{if(!window.FX)return;FX.on=!FX.on;localStorage.setItem("games_sound",FX.on?"1":"0");b.textContent=FX.on?"🔊":"🔇"};
K.gamebar=(info)=>`<div class="top"><button type="button" data-a="quit">✕ إنهاء</button><span class="tag">${info||""}</span></div>`;
K.act.quit=(v,b)=>{if(b.dataset.sure){K.stopTimer();K.end()}else{b.dataset.sure=1;b.textContent="متأكد؟ اضغط مرة ثانية";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="✕ إنهاء"}},2500)}};

/* اللاعبين */
const pkey=()=>"players";
K.loadP=()=>{const p=LS.get(pkey(),null);return Array.isArray(p)&&p.length?p:["فريق ١","فريق ٢"]};
K.color=i=>COLS[i%COLS.length];
K.av=(i,n)=>`<span class="av" style="background:${K.color(i)}">${esc((n||"?").trim().slice(0,1))}</span>`;

/* شاشة البداية */
K.game=(G)=>{K.G=G;document.title=G.title+" · تجربة";
  K.names=K.loadP();K.cfg={};(G.settings||[]).forEach(s=>K.cfg[s.k]=LS.get(G.id+"_"+s.k,s.def));
  K.home();};
K.home=()=>{const G=K.G;const min=G.min??2;
  const sets=(G.settings||[]).map(s=>`<div class="lbl">${s.label}</div>${s.help?`<p class="help">${s.help}</p>`:""}<div class="seg">${
    s.opts.map(([v,t])=>`<button type="button" class="${String(K.cfg[s.k])===String(v)?"on":""}" data-a="set" data-v="${esc(s.k+"|"+v)}">${t}</button>`).join("")}</div>`).join("");
  K.show(`${K.topbar()}
  <div class="hero"><div class="em">${G.emoji}</div><h1>${esc(G.title)}</h1>
   <div><span class="tag">${esc(G.tag)}</span> <span class="tag labtag">تجربة</span></div></div>
  <div class="card"><h2>طريقة اللعب</h2><ol class="how">${G.how.map(h=>`<li>${h}</li>`).join("")}</ol></div>
  ${G.noPlayers?"":`<div class="card"><h2>${G.pLabel||"اللاعبين أو الفرق"}</h2><p class="help">${G.pHelp||"اكتب أسماء اللاعبين، أو أسماء الفرق إذا تلعبون فرق."}</p>
   <ul class="list">${K.names.map((n,i)=>`<li>${K.av(i,n)}<span class="nm">${esc(n)}</span><button type="button" class="x" data-a="rmP" data-v="${i}" aria-label="شيل ${esc(n)}">✕</button></li>`).join("")}</ul>
   <div class="row"><input id="pIn" maxlength="18" placeholder="اسم لاعب أو فريق" data-enter="addP" autocomplete="off"><button type="button" style="flex:none" data-a="addP">+ أضف</button></div>
   <div class="seg"><button type="button" data-a="preset" data-v="2">فريقين</button><button type="button" data-a="preset" data-v="3">٣ فرق</button><button type="button" data-a="preset" data-v="0">امسح الكل</button></div></div>`}
  ${sets?`<div class="card"><h2>الإعدادات</h2>${sets}</div>`:""}
  <button type="button" class="go" data-a="start" ${!G.noPlayers&&K.names.length<min?"disabled":""}>يلا نبدأ</button>
  ${!G.noPlayers&&K.names.length<min?`<p class="mute c">تحتاجون ${min} على الأقل</p>`:""}`);
};
K.act.set=(v)=>{const [k,val]=v.split("|");const s=K.G.settings.find(x=>x.k===k);const o=s.opts.find(o=>String(o[0])===val);K.cfg[k]=o[0];LS.set(K.G.id+"_"+k,o[0]);K.home()};
K.act.addP=()=>{const i=$("#pIn");const n=(i.value||"").trim();if(!n)return;if(K.names.length>=12)return K.toast("الحد ١٢");if(K.names.includes(n))return K.toast("الاسم موجود");
  K.names.push(n);LS.set(pkey(),K.names);K.home();setTimeout(()=>$("#pIn")&&$("#pIn").focus(),50)};
K.act.rmP=(v)=>{K.names.splice(+v,1);LS.set(pkey(),K.names);K.home()};
K.act.preset=(v)=>{K.names=v==="0"?[]:v==="2"?["الفريق الأحمر","الفريق الأزرق"]:["الفريق الأحمر","الفريق الأزرق","الفريق الأخضر"];LS.set(pkey(),K.names);K.home()};
K.act.start=()=>{K.P=K.names.map((n,i)=>({n,i,p:0,out:false}));K.turn=0;K.round=1;fx("go");K.G.start(K.cfg)};

/* الأدوار والنقاط */
K.cur=()=>K.P[K.turn];
K.nextTurn=()=>{const live=K.P.filter(p=>!p.out);if(!live.length)return;let t=K.turn;do{t=(t+1)%K.P.length}while(K.P[t].out);if(t<=K.turn)K.round++;K.turn=t};
K.add=(i,d)=>{K.P[i].p+=d;if(d>0){fx("good");buzz(30)}else if(d<0){fx("bad");buzz([40,40,40])}};
K.sb=(opt={})=>`<div class="sb">${K.P.map((p,i)=>`<div class="${!opt.noTurn&&i===K.turn?"now":""} ${p.out?"out":""}" style="border-color:${K.color(i)}"><b>${esc(p.n)}</b><div class="pts">${p.p}</div></div>`).join("")}</div>`;
K.turnLine=(txt)=>`<div class="turn">${txt||"الدور على"} <span>${esc(K.cur().n)}</span></div>`;
/* اختيار مين جاب النقطة (أكثر من واحد) */
K.whoPick=(act,label)=>`<p class="lbl c">${label||"مين جابها؟ اختار، وبعدين التالي"}</p><div class="who">${K.P.map((p,i)=>`<button type="button" data-a="whoT" data-v="${i}">${esc(p.n)}</button>`).join("")}</div>
  <div class="grid2"><button type="button" data-a="${act}" data-v="none">ولا أحد</button><button type="button" class="go" style="margin:0" data-a="${act}" data-v="pick">التالي ←</button></div>`;
K.act.whoT=(v,b)=>b.classList.toggle("on");
K.picked=()=>[...document.querySelectorAll('[data-a="whoT"].on')].map(b=>+b.dataset.v);

/* مؤقت */
K.timer=(sec,onEnd,onTick)=>{K.stopTimer();let left=sec,paused=false;const draw=()=>{const b=$("#tb");if(b)b.style.width=(left/sec*100)+"%";const t=$("#tt");if(t)t.textContent=Math.ceil(left)};
  draw();K._tm=setInterval(()=>{if(paused)return;left-=.25;if(left<=3&&left>0&&Math.abs(left-Math.round(left))<.01)fx("tap");draw();onTick&&onTick(left);if(left<=0){K.stopTimer();fx("alert");buzz([80,60,80]);onEnd&&onEnd()}},250);
  K._tmc={pause(){paused=!paused;return paused}};};
K.stopTimer=()=>{clearInterval(K._tm);K._tm=null};
K.tbar=()=>`<div class="tbar"><i id="tb" style="width:100%"></i></div>`;

/* النهاية */
K.end=(title)=>{K.stopTimer();const r=K.P.slice().sort((a,b)=>b.p-a.p);const top=r[0];const tie=r.length>1&&r[1].p===top.p;
  setTimeout(()=>{try{FX.confetti()}catch(e){}fx("win")},200);
  let place=0,last=null;
  K.show(`${K.topbar()}<div class="hero"><div class="em">🏆</div><h1>${tie?"تعادل!":esc(top.n)}</h1><p class="mute">${title||(tie?"نفس النقاط بالمركز الأول":"هو الفايز")}</p></div>
  <div class="card"><ol class="list rank">${r.map((p,k)=>{if(p.p!==last){place=k+1;last=p.p}return `<li><b style="width:26px">${["🥇","🥈","🥉"][place-1]||place}</b>${K.av(p.i,p.n)}<span class="nm">${esc(p.n)}</span><span class="pts">${p.p}</span></li>`}).join("")}</ol></div>
  <button type="button" class="go" data-a="again">العب مرة ثانية</button><button type="button" class="wide" data-a="toHome">الإعدادات واللاعبين</button>`)};
K.act.again=()=>K.act.start();
K.act.toHome=()=>K.home();

/* شاشة "مرر الجوال" */
K.pass=(name,act,sub)=>`<div class="pass"><div class="mute">مرّر الجوال لـ</div><div class="big">${esc(name)}</div>${sub?`<p class="mute">${sub}</p>`:""}<button type="button" class="go" data-a="${act}">أنا ${esc(name)}، كمّل</button></div>`;
})();
