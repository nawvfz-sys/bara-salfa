/* QR كود للانضمام: أي مكان فيه كود غرفة أو جَمعة يطلع له زر QR، واللي يصوّره يدخل على طول.
   يتحمّل لحاله من shared/fx.js، فما يحتاج أي إضافة في صفحات الألعاب. يلقى الأماكن هذي داخل #app:
     .sharerow فيها #bShare        زر «QR» جنب نسخ الرابط (المضيف)
     .top .tag مكتوب فيها «غرفة 12345»  البطاقة نفسها تنضغط، عند الكل وطول اللعبة
     .code بدون أزرار مشاركة        زر «QR» تحت الكود (اللاعبين في صفحة الجَمعة)
     .pt-bar .pt-tag                 شريط الجَمعة فوق الألعاب
   ولأي تصميم جديد: حط data-qr على أي زر، أو data-qr="12345" لكود محدد، أو نادِ QR.open(الرابط, الكود, العنوان).
   لما تكون اللعبة داخل جَمعة، الكود يودّي للجَمعة نفسها عشان اللي يدخل يمشي مع الشلة. */
(()=>{
if(window.QR)return;
const ICON=`<svg class="qr-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 21v-1" stroke-linecap="round"/></svg>`;
const css=document.createElement("style");css.textContent=`
.qr-ic{width:1.15em;height:1.15em;vertical-align:-.2em;flex:none}
button.qr-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
.sharerow button.qr-b{flex:none;margin-top:6px}
.sharerow:has(.qr-b):has(#bSend){flex-wrap:wrap}
.sharerow:has(.qr-b):has(#bSend) #bShare{flex:1 1 100%}
.sharerow:has(#bSend) button.qr-b,.sharerow:has(.qr-b) #bSend{flex:1 1 0}
.qr-tag{cursor:pointer;-webkit-tap-highlight-color:transparent}
.qr-tag .qr-ic{margin-inline-start:7px}
.qr-tag:focus-visible{outline:3px solid currentColor;outline-offset:2px}
.qr-ov{position:fixed;inset:0;z-index:9990;display:grid;place-items:center;overflow:auto;padding:14px;background:rgba(10,6,20,.82);direction:rtl}
.qr-box{width:min(100%,720px,66vh);min-width:min(100%,270px);background:#fff;color:#1d1a16;border-radius:26px;padding:18px 18px 14px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.5);font:17px/1.5 Tajawal,system-ui,sans-serif}
.qr-box h2{font:400 clamp(26px,4.4vh,34px)/1.15 Lalezar,Tajawal,sans-serif;color:#1d1a16;margin:0}
.qr-box p{margin:2px 0 0;font-size:15.5px;color:#5a5348}
.qr-box .qr-img{display:block;width:100%;height:auto}
.qr-box .qr-n{font:400 clamp(44px,8vh,64px)/1 Lalezar,Tajawal,sans-serif;letter-spacing:.12em;direction:ltr;color:#1d1a16;margin:0 0 10px}
.qr-box button{width:100%;min-height:50px;margin:0;border:0;border-radius:14px;background:#1d1a16;color:#fff;font:800 18px Tajawal,sans-serif;box-shadow:none;cursor:pointer}
.qr-box button:focus-visible{outline:3px solid #2f6fe2;outline-offset:2px}
@media(prefers-reduced-motion:no-preference){.qr-box{animation:qrIn .22s cubic-bezier(.2,.9,.3,1.2) both}@keyframes qrIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}}`;
document.head.append(css);

const inParty=()=>!!(window.Party&&Party.code&&!window.PARTY_LOBBY);
const partyLink=()=>new URL("../party/#"+Party.code,location.href).href;
const pageLink=c=>location.origin+location.pathname+"#"+c;
function target(c){
  if(inParty())return[partyLink(),Party.code,"كود الجَمعة"];
  return c?[pageLink(c),c,window.PARTY_LOBBY?"كود الجَمعة":"كود الغرفة"]:null;
}
// الكود المعروض في الصفحة الحين
function current(){
  if(window.PARTY_LOBBY&&window.Party&&Party.code)return Party.code;
  const app=document.getElementById("app");if(!app)return"";
  for(const el of app.querySelectorAll(".code,.top .tag")){const m=(el.textContent||"").match(/(?:^|\D)(\d{5})(?:\D|$)/);if(m)return m[1]}
  return"";
}

let ov=null,back=null;
function close(){if(!ov)return;ov.remove();ov=null;const b=back;back=null;if(b&&b.isConnected)b.focus({preventScroll:true})}
function svg(text){
  const q=qrcode(0,"M");q.addData(text);q.make();
  const n=q.getModuleCount(),m=4;let d="";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x)){let w=1;while(x+w<n&&q.isDark(y,x+w))w++;d+=`M${x+m} ${y+m}h${w}v1h-${w}z`;x+=w-1}
  return`<svg class="qr-img" viewBox="0 0 ${n+2*m} ${n+2*m}" shape-rendering="crispEdges" role="img" aria-label="QR كود الدخول"><path fill="#fff" d="M0 0h${n+2*m}v${n+2*m}H0z"/><path fill="#000" d="${d}"/></svg>`;
}
function open(link,code,label){
  close();back=document.activeElement;
  ov=document.createElement("div");ov.className="qr-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","QR كود الدخول");
  ov.innerHTML=`<div class="qr-box"><h2>صوّر وادخل</h2><p>افتح كاميرا جوالك ووجّهها على المربع</p>${svg(link)}<p></p><div class="qr-n"></div><button type="button">تم</button></div>`;
  ov.querySelectorAll("p")[1].textContent=label||"كود الغرفة";ov.querySelector(".qr-n").textContent=code||"";
  ov.addEventListener("click",e=>{if(e.target===ov||e.target.closest("button"))close()});
  document.body.append(ov);ov.querySelector("button").focus({preventScroll:true});
}
window.QR={open,close,svg};

function hit(e){
  const el=e.target.closest&&e.target.closest("[data-qr]");if(!el)return;
  e.preventDefault();e.stopPropagation();
  const t=target(/^\d{5}$/.test(el.dataset.qr)?el.dataset.qr:current());if(t)open(...t);
}
document.addEventListener("click",hit,true);
document.addEventListener("keydown",e=>{
  if(ov){if(e.key==="Escape")close();else if(e.key==="Tab"){e.preventDefault();ov.querySelector("button").focus()}return}
  if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("qr-tag"))hit(e);
},true);

function btn(){const b=document.createElement("button");b.type="button";b.className="qr-b";b.dataset.qr="";b.setAttribute("aria-label","اعرض QR كود الدخول");b.innerHTML=ICON+"QR";return b}
function tag(el){
  el.classList.add("qr-tag");el.dataset.qr="";el.tabIndex=0;el.setAttribute("role","button");
  el.setAttribute("aria-label",el.textContent.trim()+"، اعرض QR كود الدخول");el.insertAdjacentHTML("beforeend",ICON);
}
let last;
function scan(){
  const app=document.getElementById("app");if(!app)return;
  const share=app.querySelector(".sharerow #bShare");
  if(!app.querySelector("button[data-qr]")){
    if(share)share.after(btn());
    else{const c=app.querySelector(".code");if(c&&/^\s*\d{5}\s*$/.test(c.textContent))c.after(btn())}
  }
  app.querySelectorAll(".top .tag:not([data-qr])").forEach(t=>{if(/^\s*غرفة \d{5}\s*$/.test(t.textContent))tag(t)});
  const pt=document.querySelector(".pt-bar .pt-tag:not([data-qr])");if(pt)tag(pt);
  // الكود اختفى أو تغيّر (بدأت لعبة ثانية أو انتهت الغرفة): النافذة ما لها داعي
  const c=inParty()?Party.code:current();if(ov&&last&&c!==last)close();last=c;
}
function start(){
  const app=document.getElementById("app");if(!app)return;
  new MutationObserver(scan).observe(app,{childList:true,subtree:true});
  scan();
  // لو تغيّرت مرحلة اللعبة والنافذة مفتوحة نقفلها، عشان ما يفوته دوره
  if(window.FX&&FX.change){const f=FX.change;FX.change=function(){close();return f.apply(this,arguments)}}
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start();
})();
