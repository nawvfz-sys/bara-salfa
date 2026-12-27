/* الشريط الجانبي للعيبة: مين متصل ومين طالع. ينضاف بعد shared/live.js لأي لعبة تنادي Live.attach، ويشتغل لحاله:
     <script src="../shared/side.js"></script>
   الحالات من Live.people(): on متصل، hid جواله مقفول أو في تطبيق ثاني، away قال «راجع لكم»، weak نبضته تأخرت، off غير متصل.
   على الجوال شريط نحيف يمين الشاشة وينفتح بضغطة، وعلى الشاشة العريضة لوحة كاملة جنب اللعبة.
   يطلع في غرف الكود مع الأصحاب بس، لأن Live ما يشتغل مع العشوائيين. */
(function(){
"use strict";
if(!window.Live||!Live.people)return;
const EN=s=>String(s??"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const TXT={on:"متصل",hid:"مو فاتح اللعبة",away:"راجع لكم",weak:"نته ضعيف",off:"غير متصل"},ICO={hid:"🌙",away:"☕",weak:"⏳",off:"📵"};
const css=`
.sd{--w:58px;position:fixed;z-index:20;top:50%;right:0;transform:translateY(-50%);width:var(--w);max-height:min(76vh,620px);max-height:min(76dvh,620px);box-sizing:border-box;display:flex;flex-direction:column;direction:rtl;
 background:var(--card,#272019);color:var(--ink,#fbefd9);border:3px solid var(--line,#f7efe2);border-right:0;border-radius:20px 0 0 20px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-family:Tajawal,system-ui,sans-serif;overflow:hidden;cursor:pointer;transition:width .28s cubic-bezier(.3,1.3,.5,1)}
.sd[hidden]{display:none}
.sd .sd-h{all:unset;box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:6px 4px;font:800 16px Tajawal,sans-serif;cursor:pointer;border-bottom:2px solid color-mix(in srgb,var(--line,#f7efe2) 22%,transparent)}
.sd .sd-h:focus-visible{outline:3px solid var(--acc,#ffc93c);outline-offset:-4px;border-radius:16px 0 0 0}
.sd-h i{flex:none;width:9px;height:9px;border-radius:50%;background:#35d07f}
.sd-h.miss i{background:#ff9f43}
.sd-h span{display:none}
.sd ul{list-style:none;margin:0;padding:6px 0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.sd ul::-webkit-scrollbar{display:none}
.sd li{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 3px}
.sd .f{position:relative;flex:none;width:38px;height:38px}
.sd .f .lk-f{width:38px;height:38px;box-sizing:border-box;border-width:2px;transition:filter .45s,opacity .45s}
.sd .d{position:absolute;left:-3px;bottom:-3px;width:13px;height:13px;box-sizing:border-box;border-radius:50%;background:#35d07f;border:2px solid var(--card,#272019);display:grid;place-items:center;font-size:12px;line-height:1;transition:background .3s}
.sd li:not([data-s=on]) .d{width:20px;height:20px;left:-6px;bottom:-5px;font-size:11px;background:#2a1206;border-color:#ffb84d}
.sd li[data-s=off] .d{background:#2b2830;border-color:#8d8795}
.sd .c{position:absolute;top:-9px;right:-5px;font-size:14px;line-height:1;transform:rotate(14deg)}
.sd .n{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;font-weight:700;line-height:1.35;transition:opacity .45s}
.sd .t{display:none;font-size:13.5px;font-weight:700;line-height:1.3;color:#5fe3a1}
.sd li[data-s=hid] .lk-f,.sd li[data-s=away] .lk-f,.sd li[data-s=weak] .lk-f{filter:saturate(.45) brightness(.72)}
.sd li[data-s=off] .lk-f{filter:grayscale(1) brightness(.6);opacity:.5}
.sd li[data-s=off] .n{opacity:.62}
.sd li:is([data-s=hid],[data-s=away],[data-s=weak]) .t{color:#ffc772}
.sd li[data-s=off] .t{color:inherit;opacity:.72}
.sd.open{--w:216px}
.sd.open .sd-h{justify-content:flex-start;padding:6px 14px}.sd.open .sd-h span{display:inline}
.sd.open li{flex-direction:row;gap:12px;padding:7px 14px}
.sd.open .b{min-width:0;flex:1}.sd.open .n{font-size:17px}.sd.open .t{display:block}
.sd .b{max-width:100%;text-align:center}.sd.open .b{text-align:start}
@media(max-width:699px){html.sd-on body{padding-right:52px}html.sd-on main{padding-inline-start:12px}}
@media(max-width:359px){.sd{--w:48px}.sd .f,.sd .f .lk-f{width:32px;height:32px}html.sd-on body{padding-right:44px}html.sd-on main{padding-inline:10px}}
@media(min-width:1060px){.sd{right:auto;left:calc(50% + 296px);border-right:3px solid var(--line,#f7efe2);border-radius:20px;cursor:default}.sd .sd-h{cursor:default}}
@media(prefers-reduced-motion:no-preference){
.sd li.back .f{animation:sd-back .6s cubic-bezier(.3,1.6,.5,1)}.sd li.back .f::after{content:"";position:absolute;inset:0;border-radius:50%;animation:sd-ring .9s ease-out}
.sd li.gone .f{animation:sd-gone .5s ease-out}
@keyframes sd-back{0%{transform:scale(.7)}60%{transform:scale(1.15)}100%{transform:none}}
@keyframes sd-ring{from{box-shadow:0 0 0 0 #35d07f}to{box-shadow:0 0 0 14px transparent}}
@keyframes sd-gone{0%,100%{transform:none}30%{transform:translateX(-4px)}60%{transform:translateX(4px)}}}
@media(prefers-reduced-motion:reduce){.sd,.sd *{transition:none!important}}`;
const wide=matchMedia("(min-width:1060px)");
let el=null,head=null,ul=null,open=false,key="";const rows=new Map();
function make(){
  const c=document.createElement("style");c.textContent=css;document.head.append(c);
  el=document.createElement("aside");el.className="sd";el.hidden=true;el.setAttribute("aria-label","حالة اللعيبة");
  el.innerHTML=`<button type="button" class="sd-h"><i></i><b dir="ltr"></b><span>متصلين</span></button><ul></ul>`;
  head=el.firstChild;ul=el.lastChild;document.body.append(el);
  el.addEventListener("click",()=>{if(!wide.matches)set(!open)});
  document.addEventListener("click",e=>{if(open&&!wide.matches&&!el.contains(e.target))set(false)},true);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open&&!wide.matches)set(false)});
  wide.addEventListener("change",()=>set(false));set(false)}
function set(v){open=v;const o=v||wide.matches;el.classList.toggle("open",o);head.setAttribute("aria-expanded",String(o))}
function row(p){
  const li=document.createElement("li");li.innerHTML=`<span class="f">${window.Look?Look.face(p.n):""}<span class="c" aria-hidden="true"></span><span class="d" aria-hidden="true"></span></span><span class="b"><div class="n"></div><div class="t"></div></span>`;
  const q=s=>li.querySelector(s);return{li,c:q(".c"),d:q(".d"),n:q(".n"),t:q(".t"),f:q(".lk-f"),s:"",nm:""}}
function paint(){
  const a=Live.people();
  if(!a||a.length<2){if(el&&!el.hidden){el.hidden=true;key="";rows.clear();ul.textContent="";set(false);document.documentElement.classList.remove("sd-on")}return}
  const k=JSON.stringify(a);if(k===key)return;key=k;if(!el)make();
  if(el.hidden){el.hidden=false;document.documentElement.classList.add("sd-on")}
  const ids=new Set(a.map(x=>x.p));for(const [p,r] of rows)if(!ids.has(p)){r.li.remove();rows.delete(p)}
  a.forEach((x,i)=>{
    let r=rows.get(x.p);if(!r)rows.set(x.p,r=row(x));
    if(ul.children[i]!==r.li)ul.insertBefore(r.li,ul.children[i]||null);
    if(r.nm!==x.n){r.nm=x.n;r.n.textContent=EN(x.n);if(r.f)r.f.style.cssText=Look.xy(x.n)}
    r.c.textContent=x.host?"👑":"";
    if(r.s!==x.s){
      if(r.s){r.li.classList.remove("back","gone");void r.li.offsetWidth;if(x.s==="on")r.li.classList.add("back");else if(x.s==="off")r.li.classList.add("gone")}
      r.s=x.s;r.li.dataset.s=x.s;r.d.textContent=ICO[x.s]||""}
    r.t.textContent=TXT[x.s]+(x.me?" (أنت)":"")});
  const n=a.filter(x=>x.s==="on").length;
  head.querySelector("b").textContent=n+"/"+a.length;head.classList.toggle("miss",n<a.length);
  head.setAttribute("aria-label",`${n} من ${a.length} متصلين. حالة اللعيبة`)}
setInterval(paint,400);
})();
