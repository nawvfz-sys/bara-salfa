/* نافذة «تواصل معنا». أي زر فيه data-contact يفتحها، وكذلك ‎#contact في الرابط. الشكل في site.css.
   الرسالة تروح لإيميل الموقع عن طريق Web3Forms (المفتاح عام وآمن). لو ما وصلت نعرض الإيميل للي يبي يراسلنا مباشرة */
(()=>{
const EMAIL="playestraha@gmail.com",W3F="bed40d94-8f08-4b92-a219-8e41579409d8",MAX=1000;
const REASONS=["اقتراح","ملاحظة","مشكلة تقنية","أخرى"];
const ROOT=new URL("../",document.currentScript.src).href;
const track=n=>{try{window.FX&&FX.track&&FX.track(n)}catch(e){}};
let dlg=null;
function build(){
  dlg=document.createElement("dialog");dlg.className="cdlg";dlg.setAttribute("aria-labelledby","cdT");
  dlg.innerHTML=`<form novalidate>
<div class="hd"><h2 id="cdT">تواصل معنا</h2><button type="button" class="x" aria-label="إغلاق">✕</button></div>
<div class="bd">
<span class="lb" id="cdR">سبب التواصل</span>
<div class="chips" role="radiogroup" aria-labelledby="cdR">${REASONS.map((r,i)=>`<label><input type="radio" name="reason" value="${r}"${i?"":" checked"}><span>${r}</span></label>`).join("")}</div>
<label class="lb" for="cdM">رسالتك</label>
<textarea id="cdM" maxlength="${MAX}" required></textarea><span class="n" dir="ltr">0/${MAX}</span>
<label class="lb" for="cdP">رقم جوالك<small>اختياري، لو تبينا نرد عليك</small></label>
<div class="ph"><span>+966</span><input id="cdP" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="5XXXXXXXX"></div>
<p class="pv">أو راسلنا على <a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>. وش يصير برسالتك؟ في <a href="${ROOT}privacy/">سياسة الخصوصية</a>.</p>
<p class="st" role="status"></p>
<button type="submit" class="send">أرسل</button>
</div></form>`;
  document.body.append(dlg);
  const $=s=>dlg.querySelector(s),f=$("form"),t=$("textarea"),n=$(".n"),st=$(".st"),ph=$("#cdP"),sb=$(".send");
  const say=(c,x)=>{st.className="st "+c;st.textContent=x},count=()=>{n.textContent=t.value.length+"/"+MAX};
  t.addEventListener("input",count);
  ph.addEventListener("input",()=>{ph.value=ph.value.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g,"")});
  $(".x").onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  f.onsubmit=async e=>{e.preventDefault();if(sb.disabled)return;
    const message=t.value.trim(),reason=f.elements.reason.value,phone=ph.value.replace(/^0/,"");
    if(!message){say("bad","اكتب رسالتك أول");t.focus();return}
    if(phone&&!/^5\d{8}$/.test(phone)){say("bad","رقم الجوال يبدأ بـ 5 وبعده 8 أرقام");ph.focus();return}
    sb.disabled=true;say("","جاري الإرسال...");let ok=false;
    try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({access_key:W3F,subject:`تواصل معنا (${reason}) - استراحة`,from_name:"ألعاب الاستراحة",reason,message,...(phone&&{phone:"+966"+phone}),page:location.origin+location.pathname})});
      ok=(await r.json()).success===true}catch(err){}
    sb.disabled=false;
    if(!ok){say("bad","ما قدرنا نرسلها. جرّب مرة ثانية أو راسلنا على الإيميل");return}
    f.reset();count();say("ok","وصلتنا رسالتك، شكرًا لك 🫡");track("contact-sent");
    setTimeout(()=>{if(dlg.open)dlg.close();say("","")},1800)};
}
function open(){if(!dlg)build();if(!dlg.open)dlg.showModal();track("contact-open")}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-contact]");if(b){e.preventDefault();open()}});
if(location.hash==="#contact")open();
})();
