/* بلاغ على السؤال: «الجواب غلط»، «السؤال سيء»، ولو السؤال له نقاط أو مستوى صعوبة: «أسهل من نقاطه» و«أصعب من نقاطه».
   Report.btn({
     g    مجلد اللعبة (sitmiya، jaras…)
     id   رقم السؤال لو له رقم ثابت (اختياري، وإلا ينحسب من النص)
     q    نص السؤال، a الجواب الصح (اختياري)، c فئته (اختياري)
     p    نقاطه 200|400|600، أو lv مستواه 1 سهل|2 وسط|3 صعب (وln اسم المستوى لو اللعبة تسميه غير). بدونهم ما يطلع خيار الصعوبة
     no   خيارات ما تناسب اللعبة، مثل ["wrong"] لو السؤال رأي وما له جواب صح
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
function opts(o){const r=[],no=o.no||[];
  if(!no.includes("wrong")&&o.a!=null&&o.a!=="")r.push(["wrong","❌","الجواب غلط"]);
  if(!no.includes("bad"))r.push(["bad","👎","السؤال سيء"]);
  if(PTS.includes(o.p)){if(o.p>200)r.push(["easy","😴",`أسهل من ${o.p} نقطة`]);if(o.p<600)r.push(["hard","🥵",`أصعب من ${o.p} نقطة`])}
  else if(LV[o.lv]){const n=o.ln||LV[o.lv];if(o.lv>1)r.push(["easy","😴",`أسهل من مستوى «${n}»`]);if(o.lv<3)r.push(["hard","🥵",`أصعب من مستوى «${n}»`])}
  return r}
const said=(o,d)=>{const x=opts(o).find(y=>y[0]===d);return x?x[2]:""};
const label=k=>{const o=INFO[k],d=done[k];return d&&said(o,d)?`✓ بلّغت: ${esc(said(o,d))}`:"⚠️ بلّغ عن السؤال"};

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
  close();toast("سجلنا بلاغك، شكراً 🫡");
}

let sheet=null,back=null;
function open(k){
  const o=INFO[k];if(!o)return;close();back=document.activeElement;
  sheet=document.createElement("div");sheet.className="rpt-bg";
  sheet.innerHTML=`<div class="rpt-s" role="dialog" aria-modal="true" aria-labelledby="rpt-h"><h3 id="rpt-h">وش المشكلة في السؤال؟</h3><p class="rpt-q">${esc(o.q)}${o.a!=null&&o.a!==""&&!(o.no||[]).includes("wrong")?`<br><small>الجواب: ${esc(o.a)}</small>`:""}</p>
<div class="rpt-o">${opts(o).map(([d,i,t])=>`<button type="button" data-rpd="${d}" class="${done[k]===d?"on":""}">${i} ${esc(t)}</button>`).join("")}</div><button type="button" class="rpt-x" data-rpd="">إلغاء</button></div>`;
  sheet.dataset.k=k;document.body.append(sheet);const f=sheet.querySelector("[data-rpd]");f&&f.focus();
}
function close(){if(!sheet)return;sheet.remove();sheet=null;if(back&&back.isConnected)try{back.focus()}catch(e){}back=null}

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
.rpt-w{text-align:center;margin:6px 0}
.rpt-w button.rpt-b{display:inline-block;width:auto;margin:0;background:transparent;border:2px solid rgba(247,239,226,.35);border-radius:999px;box-shadow:none;color:var(--mute,#b9b3c7);font:inherit;font-size:14px;font-weight:700;min-height:36px;padding:4px 14px;cursor:pointer;text-decoration:none}
.rpt-bg{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px}
.rpt-s{background:var(--card,#2a2340);color:var(--ink,#fff);border:3px solid #f7efe2;border-radius:20px;width:100%;max-width:420px;padding:16px;text-align:center;box-shadow:0 6px 0 rgba(0,0,0,.35);max-height:90vh;overflow:auto}
.rpt-s h3{margin:0 0 6px;font-size:1.25em}
.rpt-q{margin:0 0 12px;opacity:.9;font-size:.95em;line-height:1.5}.rpt-q small{opacity:.8}
.rpt-o{display:grid;gap:8px}
.rpt-s .rpt-o button,.rpt-s button.rpt-x{font:inherit;font-weight:800;min-height:48px;border-radius:14px;cursor:pointer;width:100%;margin:0;box-shadow:none}
.rpt-s .rpt-o button{background:#f7efe2;color:#1d1630;border:3px solid #1d1630;text-decoration:none}
.rpt-s .rpt-o button.on{background:var(--acc,#ffc93c)}
.rpt-s button.rpt-x{background:none;border:0;color:inherit;opacity:.85;margin-top:6px;text-decoration:underline}
.rpt-t{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:10000;background:#1d1630;color:#fff;border:2px solid #f7efe2;border-radius:999px;padding:10px 18px;font-weight:800;max-width:90vw;text-align:center}
`;document.head.append(s)}

window.Report={btn,flush};
})();
