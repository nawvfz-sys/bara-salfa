/* الدفع: دفعة وحدة تفتح كل الألعاب (Dodo Payments + كود تفعيل)
   - اللي يسوي الغرفة (المضيف) بس هو اللي يحتاج يكون دافع. اللي يدخلون بالكود يلعبون مجانًا.
   - الموقع ثابت بدون سيرفر: نتحقق من الكود مباشرة من Dodo (روابط عامة ما تحتاج مفتاح سري).
   لتشغيل الدفع: عبّ PAY تحت وخل on:true */
(()=>{
const PAY={
  on:false,                 // false = الموقع مجاني مثل قبل، ولا يتغير شي
  mode:"test",              // "test" للتجربة، "live" للبيع الحقيقي
  product:"",               // رقم المنتج من Dodo، يبدأ بـ pdt_
  price:"",                 // يظهر للاعب، مثل: "١٩ ريال، مرة وحدة"
  devices:3                 // للعرض بس: نفس الرقم اللي تحطه في Dodo (حد الأجهزة لكل كود)
};
const API=PAY.mode==="live"?"https://live.dodopayments.com":"https://test.dodopayments.com";
const BUY=(PAY.mode==="live"?"https://checkout.dodopayments.com":"https://test.checkout.dodopayments.com")+"/buy/"+PAY.product;
const LK="games_license",DAY=864e5;
const get=()=>{try{return JSON.parse(localStorage.getItem(LK))}catch(e){return null}};
const put=v=>{try{v?localStorage.setItem(LK,JSON.stringify(v)):localStorage.removeItem(LK)}catch(e){}};
const post=(p,b)=>fetch(API+p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});
const devName=()=>{const u=navigator.userAgent;return (/iPhone|iPad/.test(u)?"iPhone":/Android/.test(u)?"Android":/Mac/.test(u)?"Mac":/Windows/.test(u)?"Windows":"جهاز")+" "+new Date().toISOString().slice(0,10)};

async function activate(key){
  key=(key||"").trim();if(!key)return {err:"اكتب الكود"};
  const old=get();if(old&&old.key===key&&old.inst)return {ok:true};
  try{
    const r=await post("/licenses/activate",{license_key:key,name:devName()});
    if(r.ok){const j=await r.json();put({key,inst:j.id,t:Date.now()});return {ok:true}}
    if(r.status===404)return {err:"الكود غلط، تأكد منه من الإيميل"};
    if(r.status===403)return {err:"الكود موقوف. تواصل معنا"};
    if(r.status===422)return {err:`الكود مستخدم على ${PAY.devices} أجهزة. افصله من جهاز قديم أو تواصل معنا`};
    return {err:"صار خطأ، جرّب بعد شوي"};
  }catch(e){return {err:"تأكد من النت وجرّب مرة ثانية"}}
}
async function recheck(){ // نتأكد مرة باليوم إن الكود ما انلغى (استرجاع فلوس مثلًا). بدون نت نخليه مفتوح
  const l=get();if(!l||Date.now()-(l.t||0)<DAY)return;
  try{const r=await post("/licenses/validate",{license_key:l.key,license_key_instance_id:l.inst});
    if(!r.ok)return;const j=await r.json();if(j.valid){l.t=Date.now();put(l)}else put(null)}catch(e){}
}
const paid=()=>!PAY.on||!!get();

/* نافذة الدفع */
const css=`.pay-bg{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px;animation:payIn .2s}
.pay{width:100%;max-width:440px;background:#fff;color:#1d1a16;border:3px solid #1d1a16;border-radius:22px;padding:20px 18px 18px;font:17px/1.55 Tajawal,system-ui,sans-serif;direction:rtl;text-align:right;box-shadow:0 6px 0 #1d1a16;margin-bottom:max(8px,env(safe-area-inset-bottom))}
.pay h3{font:400 30px/1.1 Lalezar,Tajawal,sans-serif;margin:0 0 6px}.pay p{margin:4px 0 12px}.pay small{color:#5b4e3a;font-size:14px}
.pay button,.pay input{font:800 18px Tajawal,sans-serif;width:100%;border-radius:14px;min-height:52px;border:3px solid #1d1a16}
.pay .buy{background:#ffc93c;color:#1d1a16;cursor:pointer;box-shadow:0 4px 0 #1d1a16;margin-bottom:12px}
.pay .row{display:flex;gap:8px}.pay input{padding:0 12px;font-weight:500;direction:ltr;text-align:left;background:#fff;color:#1d1a16}
.pay .row button{width:auto;padding:0 16px;background:#1d1a16;color:#fff;cursor:pointer}
.pay .x{all:unset;float:left;font-size:26px;line-height:1;cursor:pointer;padding:4px 8px}
.pay .err{color:#c0321e;font-weight:700;min-height:1.4em;margin:6px 0 0;font-size:15px}
@keyframes payIn{from{opacity:0}}`;
function wall(after){
  if(!document.getElementById("payCss")){const s=document.createElement("style");s.id="payCss";s.textContent=css;document.head.append(s)}
  const back=location.origin+location.pathname;
  const bg=document.createElement("div");bg.className="pay-bg";
  bg.innerHTML=`<div class="pay" role="dialog" aria-modal="true"><button class="x" aria-label="سكّر">×</button>
<h3>افتح كل الألعاب 🎉</h3>
<p>دفعة وحدة وتفتح لك كل الألعاب للأبد${PAY.price?`: <b>${PAY.price}</b>`:""}.<br><small>بس اللي يسوي الغرفة يحتاج يدفع، والباقين يدخلون بالكود مجانًا.</small></p>
<button class="buy">ادفع وافتح الألعاب</button>
<p><small>دفعت قبل؟ حط الكود اللي وصلك بالإيميل:</small></p>
<form class="row"><input placeholder="الكود" autocomplete="off" spellcheck="false"><button>فعّل</button></form>
<p class="err"></p></div>`;
  const close=()=>bg.remove(),err=bg.querySelector(".err");
  bg.addEventListener("click",e=>{if(e.target===bg||e.target.closest(".x"))close()});
  bg.querySelector(".buy").onclick=()=>{window.FX&&FX.track&&FX.track("pay-click");location.href=BUY+"?quantity=1&redirect_url="+encodeURIComponent(back)};
  bg.querySelector("form").onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector("button");b.disabled=true;err.textContent="";
    const r=await activate(e.target.querySelector("input").value);b.disabled=false;
    if(r.ok){close();window.FX&&FX.sound&&FX.sound("good");after&&after()}else err.textContent=r.err};
  document.body.append(bg);
}

/* بعد الدفع، Dodo يرجّع اللاعب مع الكود في الرابط: نفعّله على طول */
async function fromReturn(){
  const q=new URLSearchParams(location.search),key=(q.get("license_key")||"").split(",")[0];
  if(!q.has("payment_id")&&!key)return;
  history.replaceState(null,"",location.pathname+location.hash);
  if(!key)return;const r=await activate(key);
  const m=document.createElement("div");m.style.cssText="position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9999;background:#1d1a16;color:#fff;padding:10px 18px;border-radius:999px;font:700 16px Tajawal,sans-serif";
  m.textContent=r.ok?"تم الدفع ✓ كل الألعاب مفتوحة":r.err;document.body.append(m);setTimeout(()=>m.remove(),4500);
  if(r.ok){window.FX&&FX.track&&FX.track("pay-done");window.FX&&FX.confetti&&FX.confetti()}
}

/* نقفل زر "سوّ غرفة" بس. دخول الغرفة بالكود يبقى مجاني */
document.addEventListener("click",e=>{
  if(paid())return;const b=e.target.closest&&e.target.closest("#bCreate");if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();wall(()=>b.click());
},true);

window.PAY={paid,wall,activate,forget:()=>put(null)};
if(PAY.on){const run=()=>{fromReturn();recheck()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run()}
})();
