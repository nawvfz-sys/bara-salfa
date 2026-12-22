/* بيانات الجهة + الفوتر + نافذة «تواصل معنا». تنضاف في الصفحة الرئيسية وصفحات الشروط والخصوصية والباقات.
   كل بيانات الجهة في ENTITY تحت: عبّها مرة وحدة هنا وتتحدث في كل الصفحات.
   - أي حقل فاضي ما يطلع.
   - الحسابات (social): حط الرابط بس للحسابات اللي عندك، والباقي خلّه فاضي.
   - ما ينحط هنا أي رقم حساب بنكي أو آيبان. */
(function(){
const ENTITY={
  name:"Estraha",                // اسم الموقع فقط، بدون أي اسم شخصي
  docLabel:"رقم وثيقة العمل الحر",
  doc:"",                        // رقم وثيقة العمل الحر: فاضي = ما يطلع
  vat:"",                        // فاضي: ما يطلع
  address:"",                    // فاضي: ما يطلع
  email:"support@playestraha.com",
  social:{x:"https://x.com/NAWVFZ"}
};
const W3F="bed40d94-8f08-4b92-a219-8e41579409d8";
const REASONS=["اقتراح","ملاحظة","مشكلة تقنية","أخرى"];
const MAXLEN=1000;
window.ENTITY=ENTITY;

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ICON={
  x:'<path d="M4 4l16 16M20 4L4 20" stroke-width="2.4" stroke-linecap="round"/>',
  instagram:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>',
  tiktok:'<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.6 2.4 2.2 3.8 5 4"/>',
  snapchat:'<path d="M12 4c3 0 5 2.2 5 5v2.4l1.8.7-1.6 1.4c.6 1.6 1.7 2.4 3.3 2.8-1.2 1-2.6.8-3.4 1.6-.6.6-1.6 1-3.1 1s-2-.8-2.5-1c-.5.2-1 1-2.5 1s-2.5-.4-3.1-1c-.8-.8-2.2-.6-3.4-1.6 1.6-.4 2.7-1.2 3.3-2.8L4.2 12.1l1.8-.7V9c0-2.8 2-5 5-5z"/>',
  youtube:'<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor"/>'
};
const LABEL={x:"إكس",instagram:"إنستقرام",tiktok:"تيك توك",snapchat:"سناب شات",youtube:"يوتيوب"};

const css=`
.sfoot{margin:34px 0 0;background:#0e0d0c;color:#fff;border:3px solid var(--line,#1d1a16);border-radius:28px;padding:20px 22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 20px;box-shadow:5px 5px 0 var(--line,#1d1a16)}
.sfoot nav{display:flex;flex-wrap:wrap;gap:6px 18px;font-weight:800;font-size:16px}
.sfoot nav a,.sfoot nav button{color:#fff;text-decoration:none;background:none;border:0;padding:0;font:inherit;cursor:pointer}
.sfoot nav a:hover,.sfoot nav button:hover{text-decoration:underline}
.sfoot .legal-line{flex-basis:100%;order:3;font-size:13.5px;color:#d9d3c7;display:flex;flex-wrap:wrap;gap:2px 22px}
.sfoot .soc{display:flex;gap:8px;order:2}
.sfoot .soc a{width:40px;height:40px;border:2px solid #fff;border-radius:50%;display:grid;place-items:center;color:#fff}
.sfoot .soc svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}
@media(min-width:640px){.sfoot .legal-line{flex-basis:auto;order:1}.sfoot{display:grid;grid-template-columns:1fr auto}.sfoot .soc{grid-row:1/3;grid-column:2}}
.cdlg{border:3px solid #1d1a16;border-radius:24px;padding:0;width:min(460px,calc(100vw - 24px));background:#fff;color:#1d1a16;box-shadow:0 6px 0 #1d1a16;font:16px/1.5 Tajawal,system-ui,sans-serif;direction:rtl}
.cdlg::backdrop{background:rgba(0,0,0,.5)}
.cdlg form{margin:0}
.cdlg .hd{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:2px solid #eee4d4}
.cdlg h3{margin:0;font-size:21px;font-weight:800}
.cdlg .x{width:38px;height:38px;border:2.5px solid #1d1a16;border-radius:10px;background:#fff;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 2px 0 #1d1a16;color:#1d1a16}
.cdlg .bd{padding:14px 18px 6px}
.cdlg .lb{display:block;font-weight:700;margin:6px 0 8px}
.cdlg .lb small{color:#8a7d68;font-weight:500;margin-inline-start:6px}
.cdlg .chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.cdlg .chips label{cursor:pointer}
.cdlg .chips input{position:absolute;opacity:0;pointer-events:none}
.cdlg .chips span{display:inline-block;border:2.5px solid #1d1a16;border-radius:999px;padding:7px 16px;font-weight:700;box-shadow:0 3px 0 #1d1a16;background:#fff}
.cdlg .chips input:checked+span{background:#1d1a16;color:#fff}
.cdlg .chips input:focus-visible+span{outline:3px solid #e2462f;outline-offset:2px}
.cdlg .msg{border:2.5px solid #1d1a16;border-radius:18px;box-shadow:0 4px 0 #1d1a16;padding:10px 12px;margin-bottom:16px}
.cdlg textarea{width:100%;min-height:110px;border:0;resize:vertical;font:inherit;font-size:16px;background:transparent;color:inherit;outline:none}
.cdlg .cnt{display:flex;align-items:center;gap:10px;font-size:13.5px;color:#8a7d68}
.cdlg .bar{flex:1;height:10px;border:2px solid #1d1a16;border-radius:999px;overflow:hidden}
.cdlg .bar i{display:block;height:100%;width:0;background:#e2702f}
.cdlg .ph{display:flex;gap:8px;direction:ltr;margin-bottom:6px}
.cdlg .ph span{border:2.5px solid #1d1a16;border-radius:14px;padding:0 12px;display:grid;place-items:center;font-weight:700;background:#f4f1e4;box-shadow:0 3px 0 #1d1a16;white-space:nowrap}
.cdlg .ph input{flex:1;border:2.5px solid #1d1a16;border-radius:14px;padding:10px 12px;font:inherit;font-size:16px;box-shadow:0 3px 0 #1d1a16;min-width:0;background:#fff;color:#1d1a16}
.cdlg .st{min-height:1.5em;font-size:14.5px;font-weight:700;margin:6px 0 0}
.cdlg .st.bad{color:#c0321e}.cdlg .st.ok{color:#1b7a3c}
.cdlg .ft{padding:12px 18px 18px;border-top:2px solid #eee4d4}
.cdlg .send{width:100%;min-height:54px;border:3px solid #1d1a16;border-radius:16px;background:#e2702f;color:#fff;font:800 18px Tajawal,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 0 #1d1a16}
.cdlg .send[disabled]{opacity:.6}
.ent{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:6px}
.ent li b{display:block;font-size:14px;opacity:.7;font-weight:700}
`;

function base(){ // رابط جذر الموقع، عشان الروابط تشتغل من أي صفحة
  const s=document.currentScript||document.querySelector('script[src*="shared/site.js"]');
  const u=s&&s.src||"";return u?u.replace(/shared\/site\.js.*$/,""):"/";
}
const ROOT=base();
const ext=/\/index\.html$/.test(location.pathname)?"index.html":""; // في المعاينة نحتاج اسم الملف

function legalLine(){
  const parts=[];
  if(ENTITY.name)parts.push(`<span>© 2026 ${esc(ENTITY.name)}</span>`);
  if(ENTITY.doc)parts.push(`<span>${esc(ENTITY.docLabel)}: ${esc(ENTITY.doc)}</span>`);
  if(ENTITY.vat)parts.push(`<span>الرقم الضريبي: ${esc(ENTITY.vat)}</span>`);
  return parts.join("");
}
function footer(){
  const soc=Object.entries(ENTITY.social).filter(([k,u])=>u&&ICON[k]).map(([k,u])=>
    `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${LABEL[k]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg></a>`).join("");
  return `<footer class="sfoot">
<nav aria-label="روابط الموقع"><a href="${ROOT}terms/${ext}">الشروط والأحكام</a><a href="${ROOT}privacy/${ext}">سياسة الخصوصية</a><button type="button" data-contact>تواصل معنا</button></nav>
<div class="soc">${soc}</div>
<div class="legal-line">${legalLine()}</div>
</footer>`;
}
function entityBlock(){
  const rows=[["الموقع","ألعاب الاستراحة (playestraha.com)"],["التشغيل","عامل حر مستقل بموجب وثيقة عمل حر"],[ENTITY.docLabel,ENTITY.doc],["الرقم الضريبي",ENTITY.vat],["العنوان الوطني",ENTITY.address],["البريد الإلكتروني",ENTITY.email]]
    .filter(r=>r[1]).map(([k,v])=>`<li><b>${esc(k)}</b>${esc(v)}</li>`).join("");
  return `<ul class="ent">${rows}</ul><p><button type="button" class="buy" data-contact>أرسل لنا رسالة</button></p>`;
}

let dlg=null;
function dialog(){
  if(dlg)return dlg;
  dlg=document.createElement("dialog");dlg.className="cdlg";dlg.setAttribute("aria-labelledby","cdlgT");
  dlg.innerHTML=`<form novalidate>
<div class="hd"><h3 id="cdlgT">تواصل معنا</h3><button type="button" class="x" aria-label="إغلاق">×</button></div>
<div class="bd">
  <span class="lb" id="cdlgR">سبب التواصل</span>
  <div class="chips" role="radiogroup" aria-labelledby="cdlgR">${REASONS.map((r,i)=>`<label><input type="radio" name="reason" value="${r}"${i?"":" checked"}><span>${r}</span></label>`).join("")}</div>
  <label class="lb" for="cdlgM">رسالتك</label>
  <div class="msg"><textarea id="cdlgM" maxlength="${MAXLEN}" required></textarea>
    <div class="cnt"><span class="bar"><i></i></span><span class="n">0/${MAXLEN} حرف</span></div></div>
  <label class="lb" for="cdlgP">رقم جوالك<small>اختياري</small></label>
  <div class="ph"><span>🇸🇦 +966</span><input id="cdlgP" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="5XXXXXXXX"></div>
  <p class="st" role="status"></p>
</div>
<div class="ft"><button type="submit" class="send">إرسال</button></div>
</form>`;
  document.body.append(dlg);
  const f=dlg.querySelector("form"),t=dlg.querySelector("textarea"),bar=dlg.querySelector(".bar i"),n=dlg.querySelector(".n"),st=dlg.querySelector(".st"),
    ph=dlg.querySelector("#cdlgP"),sb=dlg.querySelector(".send");
  const upd=()=>{const l=t.value.length;n.textContent=`${l}/${MAXLEN} حرف`;bar.style.width=(l/MAXLEN*100)+"%"};
  t.addEventListener("input",upd);
  ph.addEventListener("input",()=>{ph.value=ph.value.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g,"")});
  dlg.querySelector(".x").onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  f.onsubmit=async e=>{e.preventDefault();st.className="st";
    const msg=t.value.trim(),reason=(f.reason.value||REASONS[0]);let phone=ph.value.replace(/^0+/,"");
    if(!msg){st.className="st bad";st.textContent="اكتب رسالتك";t.focus();return}
    if(phone&&!/^5\d{8}$/.test(phone)){st.className="st bad";st.textContent="رقم الجوال لازم يبدأ بـ5 ويكون ٩ أرقام";ph.focus();return}
    sb.disabled=true;st.textContent="لحظة…";let ok=false;
    try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({access_key:W3F,subject:"تواصل معنا ("+reason+") - استراحة",from_name:"ألعاب الاستراحة",reason,message:msg,phone:phone?"+966"+phone:"",page:location.href})});
      ok=(await r.json()).success===true}catch(err){}
    sb.disabled=false;
    if(!ok){st.className="st bad";st.textContent=ENTITY.email&&!/^\[/.test(ENTITY.email)?"ما قدرنا نرسلها. جرّب مرة ثانية أو راسلنا على "+ENTITY.email:"ما قدرنا نرسلها، جرّب مرة ثانية";return}
    f.reset();upd();st.className="st ok";st.textContent="وصلتنا رسالتك، شكرًا لك 🫡";
    window.FX&&FX.track&&FX.track("contact-sent");setTimeout(()=>{if(dlg.open)dlg.close();st.textContent=""},1800)};
  return dlg;
}
function openContact(){const d=dialog();d.showModal();d.querySelector("textarea").focus();window.FX&&FX.track&&FX.track("contact-open")}
window.openContact=openContact;

function run(){
  if(!document.getElementById("siteCss")){const s=document.createElement("style");s.id="siteCss";s.textContent=css;document.head.append(s)}
  document.querySelectorAll("[data-footer]").forEach(el=>el.outerHTML=footer());
  document.querySelectorAll("[data-entity]").forEach(el=>el.innerHTML=entityBlock());
  document.querySelectorAll("[data-e]").forEach(el=>{const v=ENTITY[el.dataset.e];if(v)el.textContent=v});
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-contact]");if(!b)return;e.preventDefault();openContact()});
  if(location.hash==="#contact")openContact();
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run();
})();
