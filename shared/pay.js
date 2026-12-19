/* الدفع: دفعة وحدة تفتح كل الألعاب (Moyasar: مدى، فيزا، ماستركارد، STC Pay، وApple Pay)
   - اللي يسوي الغرفة (المضيف) بس هو اللي يحتاج يكون دافع. اللي يدخلون بالكود يلعبون مجانًا.
   - الدفع يصير في نافذة Moyasar داخل الموقع، والتأكد منه يصير في سيرفر صغير (worker/worker.js)
     لأن التأكد يحتاج المفتاح السري، وهذا ما ينحط في الموقع أبدًا.
   لتشغيل الدفع: عبّ PAY تحت وخل on:true */
(()=>{
const PAY={
  on:false,          // false = الموقع مجاني مثل قبل، ولا يتغير شي
  pk:"",             // المفتاح المنشور من Moyasar، يبدأ بـ pk_test_ أو pk_live_ (مو السري)
  api:"",            // رابط السيرفر الصغير على Cloudflare، مثل https://games-pay.xxx.workers.dev
  amount:1900,       // السعر بالهللة: 1900 = ١٩ ريال. لازم يطابق PRICE في السيرفر
  price:"١٩ ريال",   // السعر مثل ما يشوفه اللاعب
  devices:3,         // للعرض بس: نفس DEVICES في السيرفر
  applePay:false     // شغّله بعد ما تسجّل الدومين في Moyasar (Settings > Apple Pay Domains)
};
const LK="games_license",DK="games_device",DAY=864e5;
const BASE=(document.currentScript&&document.currentScript.src||"").replace(/pay\.js.*$/,"");
const get=()=>{try{return JSON.parse(localStorage.getItem(LK))}catch(e){return null}};
const put=v=>{try{v?localStorage.setItem(LK,JSON.stringify(v)):localStorage.removeItem(LK)}catch(e){}};
const device=()=>{let d=localStorage.getItem(DK);if(!d){d=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));localStorage.setItem(DK,d)}return d};
const call=(p,id)=>fetch(PAY.api.replace(/\/$/,"")+p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,device:device()})});
const MSG={bad_code:"الكود غلط، تأكد منه",not_paid:"الدفع ما تم. جرّب مرة ثانية",refunded:"هالدفعة انسحبت",
  limit:`الكود مستخدم على ${PAY.devices} أجهزة. تواصل معنا`,device_removed:"الجهاز هذا انشال من الكود"};

async function unlock(id){
  id=(id||"").trim();if(!id)return {err:"اكتب الكود"};
  const old=get();if(old&&old.id===id)return {ok:true};
  try{const r=await call("/unlock",id);const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok){put({id,t:Date.now()});return {ok:true}}
    return {err:MSG[j.error]||"صار خطأ، جرّب بعد شوي"}}
  catch(e){return {err:"تأكد من النت وجرّب مرة ثانية"}}
}
async function recheck(){ // مرة باليوم نتأكد إن الدفعة ما انسحبت. بدون نت نخليه مفتوح
  const l=get();if(!l||Date.now()-(l.t||0)<DAY)return;
  try{const r=await call("/check",l.id);if(r.ok){l.t=Date.now();put(l)}else if([402,403,404].includes(r.status))put(null)}catch(e){}
}
const paid=()=>!PAY.on||!!get();

function load(){ // مكتبة Moyasar تنحمّل بس لما تنفتح نافذة الدفع
  if(window.Moyasar)return Promise.resolve();
  return new Promise((ok,no)=>{const l=document.createElement("link");l.rel="stylesheet";l.href=BASE+"moyasar/moyasar.css";document.head.append(l);
    const s=document.createElement("script");s.src=BASE+"moyasar/moyasar.js";s.onload=ok;s.onerror=no;document.head.append(s)});
}

const css=`.pay-bg{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px;animation:payIn .2s;overflow-y:auto}
.pay{width:100%;max-width:440px;background:#fff;color:#1d1a16;border:3px solid #1d1a16;border-radius:22px;padding:20px 18px 18px;font:17px/1.55 Tajawal,system-ui,sans-serif;direction:rtl;text-align:right;box-shadow:0 6px 0 #1d1a16;margin:auto 0 max(8px,env(safe-area-inset-bottom))}
.pay h3{font:400 30px/1.1 Lalezar,Tajawal,sans-serif;margin:0 0 6px}.pay p{margin:4px 0 12px}.pay small{color:#5b4e3a;font-size:14px}
.pay>button:not(.x),.pay .row button,.pay .row input{font:800 18px Tajawal,sans-serif;width:100%;border-radius:14px;min-height:52px;border:3px solid #1d1a16}
.pay .buy{background:#ffc93c;color:#1d1a16;cursor:pointer;box-shadow:0 4px 0 #1d1a16;margin-bottom:12px}
.pay .row{display:flex;gap:8px}.pay .row input{padding:0 12px;font-weight:500;direction:ltr;text-align:left;background:#fff;color:#1d1a16}
.pay .row button{width:auto;padding:0 16px;background:#1d1a16;color:#fff;cursor:pointer}
.pay .x{all:unset;float:left;font-size:26px;line-height:1;cursor:pointer;padding:4px 8px}
.pay .err{color:#c0321e;font-weight:700;min-height:1.4em;margin:6px 0 0;font-size:15px}
.pay .mysr-form{margin:4px 0 12px;direction:ltr}
.pay code{direction:ltr;display:block;background:#fff3cf;border:2px dashed #1d1a16;border-radius:12px;padding:10px;font:600 12.5px ui-monospace,monospace;word-break:break-all;text-align:center;user-select:all}
@keyframes payIn{from{opacity:0}}`;
function sheet(html){
  if(!document.getElementById("payCss")){const s=document.createElement("style");s.id="payCss";s.textContent=css;document.head.append(s)}
  const bg=document.createElement("div");bg.className="pay-bg";bg.innerHTML=`<div class="pay" role="dialog" aria-modal="true"><button class="x" aria-label="سكّر">×</button>${html}</div>`;
  bg.addEventListener("click",e=>{if(e.target===bg||e.target.closest(".x"))bg.remove()});
  document.body.append(bg);return bg;
}
function wall(after){
  const bg=sheet(`<h3>افتح كل الألعاب 🎉</h3>
<p>دفعة وحدة وتفتح لك كل الألعاب للأبد: <b>${PAY.price}</b>.<br><small>بس اللي يسوي الغرفة يحتاج يدفع، والباقين يدخلون بالكود مجانًا.</small></p>
<button class="buy">ادفع بمدى أو Apple Pay أو البطاقة</button>
<div class="mysr-form"></div>
<p><small>دفعت قبل؟ حط كود الشراء:</small></p>
<form class="row"><input placeholder="كود الشراء" autocomplete="off" spellcheck="false"><button>فعّل</button></form>
<p class="err"></p>`);
  const err=bg.querySelector(".err"),buy=bg.querySelector(".buy");
  buy.onclick=async()=>{window.FX&&FX.track&&FX.track("pay-click");buy.disabled=true;buy.textContent="لحظة…";
    try{await load()}catch(e){err.textContent="ما قدرنا نفتح الدفع، تأكد من النت";buy.disabled=false;return}
    buy.remove();
    const methods=["creditcard","stcpay"];if(PAY.applePay)methods.unshift("applepay");
    Moyasar.init({element:bg.querySelector(".mysr-form"),amount:PAY.amount,currency:"SAR",language:"ar",
      description:"فتح كل الألعاب",publishable_api_key:PAY.pk,callback_url:location.origin+location.pathname,
      methods,supported_networks:["mada","visa","mastercard"],metadata:{item:"unlock-all"},
      apple_pay:{country:"SA",label:"ألعاب الجلسات",validate_merchant_url:"https://api.moyasar.com/v1/applepay/initiate"}})};
  bg.querySelector("form").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector("button");b.disabled=true;err.textContent="";
    const r=await unlock(e.target.querySelector("input").value);b.disabled=false;
    if(r.ok){bg.remove();window.FX&&FX.sound&&FX.sound("good");after&&after()}else err.textContent=r.err};
}

/* بعد الدفع، Moyasar يرجّع اللاعب للصفحة ومعه رقم الدفعة: نتأكد منه ونفتح */
async function fromReturn(){
  const q=new URLSearchParams(location.search),id=q.get("id");
  if(!id||!(q.has("status")||q.has("message")||/^[0-9a-f-]{36}$/i.test(id)))return;
  history.replaceState(null,"",location.pathname+location.hash);
  if(q.get("status")&&q.get("status")!=="paid"){sheet(`<h3>الدفع ما تم</h3><p>${(q.get("message")||"").replace(/[<>&"]/g,"")}</p><p><small>ما انخصم منك شي. جرّب مرة ثانية.</small></p>`);return}
  const r=await unlock(id);
  if(r.ok){window.FX&&FX.track&&FX.track("pay-done");window.FX&&FX.confetti&&FX.confetti();
    const bg=sheet(`<h3>تم الدفع ✓</h3><p>كل الألعاب مفتوحة لك. احفظ كود الشراء عشان تفتح فيه على جهاز ثاني (لين ${PAY.devices} أجهزة):</p><code></code><p></p><button class="buy">يلا نلعب</button>`);
    bg.querySelector("code").textContent=id;bg.querySelector(".buy").onclick=()=>bg.remove()}
  else{const bg=sheet(`<h3>ما قدرنا نتأكد من الدفع</h3><p class="err"></p><p><small>لو انخصم منك، حط هالكود في "دفعت قبل؟" بعد شوي، أو تواصل معنا:</small></p><code></code>`);
    bg.querySelector(".err").textContent=r.err;bg.querySelector("code").textContent=id}
}

/* نقفل زر "سوّ غرفة" بس. دخول الغرفة بالكود يبقى مجاني */
document.addEventListener("click",e=>{
  if(paid())return;const b=e.target.closest&&e.target.closest("#bCreate");if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();wall(()=>b.click());
},true);

window.PAY={paid,wall,unlock,forget:()=>put(null)};
if(PAY.on){const run=()=>{fromReturn();recheck()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run()}
})();
