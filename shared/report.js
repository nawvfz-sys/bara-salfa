/* بلاغ على السؤال: «الجواب غلط»، «السؤال سيء»، ولو السؤال له نقاط أو مستوى صعوبة: «أسهل من نقاطه» و«أصعب من نقاطه».
   Report.btn({
     g    مجلد اللعبة (sitmiya، jaras…)
     id   رقم السؤال لو له رقم ثابت (اختياري، وإلا ينحسب من النص)
     q    نص السؤال، a الجواب الصح (اختياري)، c فئته (اختياري)
     p    نقاطه 200|400|600، أو lv مستواه 1 سهل|2 وسط|3 صعب (وln اسم المستوى لو اللعبة تسميه غير). بدونهم ما يطلع خيار الصعوبة
     no   خيارات ما تناسب اللعبة، مثل ["wrong"] لو السؤال رأي وما له جواب صح
     unreal  خيار «الأجوبة مو واقعية» (فاميلي فيود: الأجوبة ونقاطها تقدير منا)
     m    "tv" لو من شاشة التلفزيون
   })  يرجّع زر صغير تحطه اللعبة جنب السؤال بعد ما ينكشف الجواب.
   الضغط يفتح نافذة الخيارات فوق الصفحة (برا #app، فرسم اللعبة من جديد ما يسكرها).
   كل جهاز له بلاغ واحد لكل سؤال، والبلاغ الثاني يغيّره. ينحفظ بالجوال وينعاد لين يستلمه السيرفر (reports/worker.js). */
(function(){
"use strict";
const URL_=new URLSearchParams(location.search).get("report")||"https://rooms.playestraha.com/report";
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const LV={1:"سهل",2:"وسط",3:"صعب"},PTS=[200,400,600];
const hash=s=>{let h=5381;for(const ch of s)h=(h*33+ch.codePointAt(0))>>>0;return"h"+h.toString(36)};

let me=ls.get("rpt_u","");
if(!/^[a-z0-9]{6,20}$/.test(me)){me=(Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g,"").slice(0,12);ls.set("rpt_u",me)}
let done=ls.get("rpt_done",{}),queue=ls.get("rpt_q",[]),busy=false;
// بلاغات سؤال وجواب القديمة اللي ما وصلت للحين
const old=ls.get("b6_repq",null);if(Array.isArray(old)&&old.length){queue=queue.concat(old).slice(-100);ls.set("rpt_q",queue)}if(old)try{localStorage.removeItem("b6_repq")}catch(e){}
const oldDone=ls.get("b6_rep",null);if(oldDone){Object.keys(oldDone).forEach(q=>{done["sitmiya|"+q]=oldDone[q]});ls.set("rpt_done",done);try{localStorage.removeItem("b6_rep")}catch(e){}}

async function flush(){
  if(busy||!queue.length)return;busy=true;
  while(queue.length){const x=queue[0];let ok=false;
    // text/plain عشان المتصفح يرسله على طول. البلاغ الغلط (4xx) ما نعيده، والزحمة (429) نعيدها
    try{const f=await fetch(URL_,{method:"POST",body:JSON.stringify(x),keepalive:true});ok=f.ok||f.status>=400&&f.status<500&&f.status!==429}catch(e){}
    if(!ok)break;queue=queue.filter(y=>y!==x);ls.set("rpt_q",queue)}
  busy=false;
}
setInterval(flush,60000);addEventListener("online",flush);setTimeout(flush,1500);

const INFO={};
const keyOf=o=>o.g+"|"+(o.id||hash(o.q));
// الخيارات حسب السؤال. خيار الصعوبة ما يطلع للي ما فيه أقل منه أو أعلى منه
// [النوع، الإيموجي، العنوان، سطر يشرحه، لونه]
function opts(o){const r=[],no=o.no||[];
  // «الجواب غلط» شلناه (31 ديسمبر): الأجوبة متأكدين منها بمصادر، فالبلاغ عن السؤال نفسه وصعوبته بس
  if(!no.includes("bad"))r.push(["bad","👎","السؤال سيء","مو واضح، أو فيه خطأ، أو ما له طعم","#8b5cf6"]);
  if(o.unreal)r.push(["unreal","🤔","الأجوبة مو واقعية","الناس ما يقولون كذا، أو ناقص جواب مشهور","#0ea5a4"]);
  const pts=PTS.includes(o.p),n=pts?o.p+" نقطة":LV[o.lv]?"مستوى «"+(o.ln||LV[o.lv])+"»":"",lo=pts?o.p>200:o.lv>1,hi=pts?o.p<600:o.lv<3;
  if(n&&lo)r.push(["easy","😴","أسهل من "+n,pts?"يستاهل نقاط أقل":"مستواه أسهل من كذا","#2f9be2"]);
  if(n&&hi)r.push(["hard","🥵","أصعب من "+n,pts?"يستاهل نقاط أكثر":"مستواه أصعب من كذا","#f08a24"]);
  return r}
const said=(o,d)=>{const x=opts(o).find(y=>y[0]===d);return x?x[2]:""};
// الإيموجي على يسار الكلام (آخر السطر بالعربي)
const label=k=>{const o=INFO[k],d=done[k];return d&&said(o,d)?`<span>بلّغت: ${esc(said(o,d))}</span><i aria-hidden="true">✓</i>`:`<span>بلّغ عن السؤال</span><i aria-hidden="true">🚩</i>`};

function btn(o){
  if(!o||!o.g||!o.q)return"";
  const k=keyOf(o);INFO[k]=o;css();
  return`<div class="rpt-w"><button type="button" class="rpt-b" data-rpt="${esc(k)}">${label(k)}</button></div>`}

function send(k,d){
  const o=INFO[k];if(!o)return;
  const p=PTS.includes(o.p)?o.p:LV[o.lv]?o.lv:0;
  done[k]=d;const ks=Object.keys(done);if(ks.length>400)ks.slice(0,ks.length-400).forEach(x=>delete done[x]);ls.set("rpt_done",done);
  queue=queue.filter(y=>!(y.g===o.g&&y.q===o.q)).concat({g:o.g,id:String(o.id||hash(o.q)).slice(0,40),q:o.q,a:o.a==null?"":String(o.a),c:o.c||"",p,d,u:me,m:o.m==="tv"?"tv":"room"}).slice(-100);ls.set("rpt_q",queue);
  window.FX&&FX.track("بلاغ سؤال · "+o.g+" · "+d);flush();
  document.querySelectorAll(".rpt-b").forEach(b=>{if(b.dataset.rpt===k)b.innerHTML=label(k)});
  close();toast("وصلنا بلاغك، شكراً لك 🫡");
}

let sheet=null,back=null,gone=0;
function open(k){
  const o=INFO[k];if(!o)return;close();back=document.activeElement;
  sheet=document.createElement("div");sheet.className="rpt-bg";
  const ans=o.a!=null&&o.a!==""&&!(o.no||[]).includes("wrong");
  sheet.innerHTML=`<div class="rpt-s" role="dialog" aria-modal="true" aria-labelledby="rpt-h"><div class="rpt-hd"><h3 id="rpt-h">وش المشكلة في السؤال؟</h3><button type="button" class="rpt-c" data-rpd="" aria-label="سكّر">✕</button></div>
<div class="rpt-q"><p>${esc(o.q)}</p>${ans?`<p class="rpt-a"><small>الجواب</small> ${esc(o.a)}</p>`:""}</div>
<div class="rpt-o">${opts(o).map(([d,i,t,sub,c])=>`<button type="button" data-rpd="${d}" style="--c:${c}" class="${done[k]===d?"on":""}"><span><b>${esc(t)}</b><small>${esc(sub)}</small></span><i aria-hidden="true">${done[k]===d?"✓":i}</i></button>`).join("")}</div>
${done[k]?`<p class="rpt-n">بلاغك الحين: ${esc(said(o,done[k]))}. تقدر تغيّره</p>`:""}<button type="button" class="rpt-x" data-rpd="">إلغاء</button></div>`;
  sheet.dataset.k=k;gone=0;document.body.append(sheet);const f=sheet.querySelector("[data-rpd]");f&&f.focus();
}
function close(){if(!sheet)return;sheet.remove();sheet=null;if(back&&back.isConnected)try{back.focus()}catch(e){}back=null}

// السؤال راح وجا غيره (زره اختفى من الصفحة): نسكّر النافذة عشان ما تغطي السؤال الجاي ووقته يمشي. مرتين ورا بعض، لأن اللعبة ترسم الصفحة من جديد
setInterval(()=>{if(!sheet)return;const k=sheet.dataset.k;if([...document.querySelectorAll(".rpt-b")].some(b=>b.dataset.rpt===k)){gone=0;return}
  if(++gone>1){close();toast("سكّرنا البلاغ لأن اللعبة كملت")}},200);

// الضغط يوصل هنا قبل اللعبة، عشان ما تحسبه حركة فيها
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-rpt],[data-rpd],.rpt-bg");if(!b)return;
  if(b.dataset.rpt!=null){e.stopPropagation();e.preventDefault();return open(b.dataset.rpt)}
  e.stopPropagation();
  if(b.dataset.rpd!=null){const k=sheet&&sheet.dataset.k;return b.dataset.rpd?send(k,b.dataset.rpd):close()}
  if(b.classList.contains("rpt-bg")&&e.target===b)close();
},true);
document.addEventListener("keydown",e=>{if(sheet&&e.key==="Escape"){e.stopPropagation();close()}},true);

let tt;
function toast(t){let el=document.querySelector(".rpt-t");if(!el){el=document.createElement("div");el.className="rpt-t";el.setAttribute("role","status");document.body.append(el)}el.textContent=t;clearTimeout(tt);tt=setTimeout(()=>el.remove(),2600)}

let styled=false;
function css(){if(styled)return;styled=true;const s=document.createElement("style");s.textContent=`
.rpt-w{text-align:center;margin:8px 0 4px}
.rpt-w button.rpt-b{display:inline-flex;align-items:center;gap:8px;width:auto;margin:0;background:rgba(0,0,0,.22);border:2px solid rgba(247,239,226,.28);border-radius:999px;box-shadow:none;color:var(--ink,#fff);opacity:.85;font:inherit;font-size:14px;font-weight:700;min-height:38px;padding:4px 16px;cursor:pointer;text-decoration:none;transition:opacity .15s,border-color .15s}
.rpt-w button.rpt-b:hover{opacity:1;border-color:#f7efe2}
.rpt-w button.rpt-b i{font-style:normal;font-size:15px}
.rpt-bg{position:fixed;inset:0;z-index:9999;background:rgba(8,6,20,.6);display:flex;align-items:flex-end;justify-content:center;padding:12px;animation:rpt-f .18s ease-out}
.rpt-s{position:relative;background:var(--card,#2a2340);color:var(--ink,#fff);border:3px solid #f7efe2;border-radius:24px;width:100%;max-width:440px;padding:18px 16px 12px;text-align:start;box-shadow:0 8px 0 #f7efe2,0 18px 40px rgba(0,0,0,.45);max-height:88vh;overflow:auto;margin-bottom:8px;animation:rpt-u .24s cubic-bezier(.2,.9,.3,1.2)}
.rpt-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.rpt-s h3{margin:0;font:400 23px/1.3 Lalezar,Tajawal,sans-serif;color:var(--ink,#fff)}
.rpt-s button.rpt-c{flex:none;width:38px;height:38px;min-height:0;padding:0;margin:0;border-radius:50%;border:2px solid rgba(247,239,226,.35);background:rgba(0,0,0,.2);color:inherit;font:700 16px/1 sans-serif;box-shadow:none;cursor:pointer}
.rpt-q{background:rgba(0,0,0,.25);border-radius:16px;padding:12px 14px;margin:0 0 14px;border-inline-start:5px solid #ffc93c}
.rpt-q p{margin:0;font-weight:700;font-size:16px;line-height:1.6}
.rpt-q .rpt-a{margin-top:6px;font-weight:800;color:#7ee0a1}.rpt-q .rpt-a small{color:var(--ink,#fff);opacity:.65;font-weight:700;margin-inline-end:4px}
.rpt-o{display:grid;gap:10px}
.rpt-s .rpt-o button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:0;min-height:62px;padding:8px 14px;border-radius:16px;cursor:pointer;text-align:start;font:inherit;text-decoration:none;background:#f7efe2;color:#1d1630;border:3px solid #1d1630;box-shadow:inset 0 -5px 0 rgba(29,22,48,.14);transition:transform .08s}
.rpt-s .rpt-o button:active{transform:translateY(2px);box-shadow:inset 0 -2px 0 rgba(29,22,48,.14)}
.rpt-s .rpt-o button span{display:flex;flex-direction:column;gap:2px;min-width:0}
.rpt-s .rpt-o button b{font-size:17px;font-weight:800;line-height:1.35}
.rpt-s .rpt-o button small{font-size:13px;font-weight:600;opacity:.7;line-height:1.35}
.rpt-s .rpt-o button i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:12px;font-style:normal;font-size:22px;background:color-mix(in srgb,var(--c) 22%,#fff);border:2px solid var(--c)}
.rpt-s .rpt-o button.on{background:color-mix(in srgb,var(--c) 18%,#f7efe2);border-color:var(--c)}
.rpt-s .rpt-o button.on i{background:var(--c);color:#fff;font-weight:900}
.rpt-n{margin:10px 0 0;text-align:center;font-size:13px;opacity:.75}
.rpt-s button.rpt-x{display:block;width:100%;min-height:44px;margin:6px 0 0;padding:0;background:none;border:0;box-shadow:none;color:inherit;opacity:.75;font:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.rpt-t{position:fixed;left:50%;top:20px;white-space:nowrap;transform:translateX(-50%);z-index:10000;background:#1d1630;color:#fff;border:2px solid #f7efe2;border-radius:999px;padding:10px 18px;font-weight:800;max-width:90vw;text-align:center;box-shadow:0 4px 0 #f7efe2}
@keyframes rpt-u{from{transform:translateY(40px);opacity:0}}@keyframes rpt-f{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.rpt-bg,.rpt-s{animation:none}}
`;document.head.append(s)}

window.Report={btn,flush};
})();
