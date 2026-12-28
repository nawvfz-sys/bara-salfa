/* هوية استراحة: الشعار، والمركى (مسند المجلس) اللي نقشته تطلع من اسم اللاعب.
     Brand.word({ink,dot})      شعار الكلمة svg
     Brand.mark({bg,ink})       الرمز: مركى عليه أسنان السين
     Brand.cushion(name,{flat}) مركى اللاعب svg. نفس الاسم = نفس النقشة دايم
     Brand.tea()                بيالة الشاهي
     Brand.mount(el,name)       المركى 3D داخل el (three.js يتحمّل لحاله بعد الصفحة). الجوال الضعيف يبقى على الرسمة. يرجّع {set(name)} */
(function(){
  const C={tea:"#d4142f",mint:"#8df0b4",ink:"#2a0710",milk:"#fff3e2",saf:"#ffb300",berry:"#ff86b8",sky:"#2f5bea"};
  const DARK={tea:"#8f0a20",mint:"#3fb878",ink:"#120206",milk:"#dcc7a8",saf:"#c97800",berry:"#c94a80",sky:"#1a38a6"};
  const BASE=new URL(".",document.currentScript.src).href;let uid=0;
  const CUSH="M12 12Q100 -5 188 12Q205 100 188 188Q100 205 12 188Q-5 100 12 12Z";
  const dia=(x,y,r,s=r)=>`M${x} ${y-s}L${x+r} ${y}L${x} ${y+s}L${x-r} ${y}Z`;
  const word=({ink="currentColor",dot=ink,cls=""}={})=>`<svg class="${cls}" viewBox="-76 20 1124 400" role="img" aria-label="استراحة"><path fill="${ink}" stroke="${ink}" stroke-width="18" stroke-linejoin="round" fill-rule="evenodd" d="M960 70L1030 50V300H960ZM935 300V232L895 130L850 232L810 130L765 232L725 130L680 232H650L650 128L586 146V232H562L558 168L488 184V268Q486 322 420 340L444 404Q556 380 562 300ZM364 70L434 50V300H364ZM338 300V226L206 100H146V152H178L262 236H112V204L26 118L-60 204V300ZM26 186L64 224L26 262L-12 224Z"/><path fill="${dot}" stroke="${dot}" stroke-width="12" stroke-linejoin="round" d="${dia(578,68,28)+dia(656,68,28)+dia(-13,54,28)+dia(65,54,28)}"/></svg>`;
  const mark=({bg=C.tea,ink=C.milk,edge="",cls=""}={})=>`<svg class="${cls}" viewBox="-8 -8 216 ${edge?226:216}" aria-hidden="true">${edge?`<path transform="translate(0 12)" d="${CUSH}" fill="${edge}" stroke="${edge}" stroke-width="12" stroke-linejoin="round"/>`:""}<path d="${CUSH}" fill="${bg}" stroke="${bg}" stroke-width="12" stroke-linejoin="round"/><path d="M34 152V116L61 56L87 112L100 56L126 112L142 56L166 116V152Z" fill="${ink}" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/></svg>`;

  const norm=n=>String(n||"").trim().toLowerCase().replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[\u064b-\u0652ـ]/g,"").replace(/\s+/g," ");
  function rng(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return()=>{h+=0x6d2b79f5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
  /* النقشات: كل وحدة ترسم صف عرضه 200 وارتفاعه h */
  const row=(n,f)=>{let s="";for(let i=0;i<n;i++)s+=f(i*200/n,200/n);return s};
  const M=[
    (y,h,n)=>row(n,(x,w)=>`M${x} ${y+h}L${x+w/2} ${y}L${x+w} ${y+h}Z`),
    (y,h,n)=>row(n,(x,w)=>`M${x} ${y}L${x+w/2} ${y+h}L${x+w} ${y}Z`),
    (y,h,n)=>row(n,(x,w)=>dia(x+w/2,y+h/2,w*.46,h/2)),
    (y,h,n)=>row(n,(x,w)=>`M${x} ${y}H${x+w}L${x+w/2} ${y+h/2}L${x+w} ${y+h}H${x}L${x+w/2} ${y+h/2}Z`),
    (y,h,n)=>row(n,(x,w)=>`M${x} ${y+h*.6}L${x+w/2} ${y}L${x+w} ${y+h*.6}V${y+h}L${x+w/2} ${y+h*.4}L${x} ${y+h}Z`),
    (y,h,n)=>row(n*2,(x,w)=>`M${x+w*.2} ${y}H${x+w*.8}V${y+h}H${x+w*.2}Z`),
    (y,h,n)=>row(n,(x,w)=>`M${x} ${y+h}V${y+h*.66}H${x+w*.17}V${y+h*.33}H${x+w*.33}V${y}H${x+w*.67}V${y+h*.33}H${x+w*.83}V${y+h*.66}H${x+w}V${y+h}Z`),
    (y,h,n)=>row(n,(x,w)=>`M${x} ${y}H${x+w/2}V${y+h/2}H${x+w}V${y+h}H${x+w/2}V${y+h/2}H${x}Z`)];
  const PAIR={tea:["milk","mint","saf","ink","berry"],mint:["tea","ink","sky","milk"],saf:["tea","ink","sky","milk"],berry:["tea","ink","milk","sky"],sky:["mint","milk","saf","berry"],milk:["tea","ink","sky"],ink:["mint","milk","saf","berry"]};
  function plan(name){const r=rng(norm(name)||"استراحة"),pick=a=>a[Math.floor(r()*a.length)];
    const base=pick(Object.keys(PAIR)),a=pick(PAIR[base]),b=pick(PAIR[base].filter(x=>x!==a)),band=pick(PAIR[b].filter(x=>x!==base&&x!==a).concat(a)),m=[...M.keys()].sort(()=>0),mm=[];while(mm.length<3)mm.push(m.splice(Math.floor(r()*m.length),1)[0]);
    return{base,a,b,band,mm,n:[pick([5,6,7,8]),pick([3,4,5]),pick([5,7,8])]}}
  function face(p){const mir=(s)=>`<g>${s}</g><g transform="translate(0 200) scale(1 -1)">${s}</g>`,f=c=>`fill="${C[c]}"`;
    return`<rect x="-10" y="-10" width="220" height="220" ${f(p.base)}/>`+mir(`<path d="${M[p.mm[0]](14,24,p.n[0])}" ${f(p.a)}/><rect x="-10" y="44" width="220" height="7" ${f(p.a)}/>`)+`<rect x="-10" y="58" width="220" height="84" ${f(p.b)}/><path d="${M[p.mm[1]](68,64,p.n[1])}" ${f(p.band)}/>`+mir(`<path d="${M[p.mm[2]](58,9,p.n[2]*2)}" ${f(p.base)}/>`)}
  function cushion(name,o={}){const p=plan(name),id="cu"+ ++uid;
    if(o.flat)return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="768" height="768">${face(p)}</svg>`;
    const d=DARK[p.base];
    return`<svg class="${o.cls||""}" viewBox="-14 -12 228 232" aria-hidden="true"><defs><clipPath id="${id}"><path d="${CUSH}"/></clipPath><radialGradient id="${id}s" cx=".42" cy=".3" r=".8"><stop offset=".35" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#2a0710" stop-opacity="0"/><stop offset="1" stop-color="#2a0710" stop-opacity=".34"/></radialGradient></defs><path transform="translate(0 13)" d="${CUSH}" fill="${d}" stroke="${d}" stroke-width="14" stroke-linejoin="round"/><path d="${CUSH}" fill="${C[p.a]}" stroke="${C[p.a]}" stroke-width="14" stroke-linejoin="round"/><g clip-path="url(#${id})">${face(p)}<rect width="200" height="200" fill="url(#${id}s)"/></g></svg>`}
  const tea=(cls="")=>`<svg class="${cls}" viewBox="0 0 200 230" aria-hidden="true"><path d="M18 196H182L164 220H36Z" fill="${C.milk}" stroke="${C.milk}" stroke-width="8" stroke-linejoin="round"/><path d="M44 40H156L140 190H60Z" fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M51 74H149L137 184H63Z" fill="${C.tea}" stroke="${C.tea}" stroke-width="6" stroke-linejoin="round"/><path d="M51 74H149L147 92H53Z" fill="#ff5a4d"/><path d="${dia(92,58,18,40)}" transform="rotate(-28 92 58)" fill="#3fb878" stroke="#3fb878" stroke-width="6" stroke-linejoin="round"/><path d="${dia(118,50,16,36)}" transform="rotate(24 118 50)" fill="${C.mint}" stroke="${C.mint}" stroke-width="6" stroke-linejoin="round"/></svg>`;
  /* الفكرة 2: الكيرم. الفكرة 3: المدّة، وw طول المدة */
  const K={bg:"#ff9fc6",ink:"#063d2e",red:"#e8222e",milk:"#fff6ea",sun:"#ffd23f"},T={bg:"#ff5c00",ink:"#1c0f3a",sky:"#bfe6ff",milk:"#fff"};
  const kword=({ink=K.ink,a=K.red,b=K.milk,cls=""}={})=>`<svg class="${cls}" viewBox="-12 16 1034 360" role="img" aria-label="استراحة"><g fill="none" stroke="${ink}" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"><path d="M990 62V275M915 175V215Q915 275 862 275Q812 275 812 220V195V220Q812 275 762 275Q712 275 712 215V175V215Q712 275 655 275H612V165M612 275H560Q510 275 510 205V180V235Q510 325 425 345M412 62V275M325 275Q322 142 222 142H206M325 275H75"/><circle cx="75" cy="215" r="60"/></g><circle cx="75" cy="215" r="17" fill="${a}"/><circle cx="574" cy="68" r="32" fill="${a}"/><circle cx="650" cy="68" r="32" fill="${b}"/><circle cx="37" cy="78" r="32" fill="${b}"/><circle cx="113" cy="78" r="32" fill="${a}"/></svg>`;
  const disc=(bg,ring,mid,cls="")=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="54" r="46" fill="#063d2e"/><circle cx="50" cy="48" r="46" fill="${bg}"/><g fill="none" stroke="${ring}"><circle cx="50" cy="48" r="35" stroke-width="7"/><circle cx="50" cy="48" r="22" stroke-width="3"/></g><circle cx="50" cy="48" r="${mid?12:0}" fill="${mid||ring}"/></svg>`;
  const kmark=(cls="")=>`<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="44" fill="${K.bg}"/><circle cx="84" cy="116" r="66" fill="${K.ink}"/><circle cx="84" cy="116" r="46" fill="none" stroke="${K.milk}" stroke-width="10"/><circle cx="84" cy="116" r="17" fill="${K.milk}"/><circle cx="153" cy="47" r="30" fill="${K.red}"/><circle cx="153" cy="47" r="16" fill="none" stroke="${K.milk}" stroke-width="6"/></svg>`;
  const tpath=w=>({teeth:`M${1165+w} 50V300M${1070+w} 150V265H${980+w}V170V265H${890+w}V150V265`,rest:`H610V150M611 265H520V170V275Q520 340 430 340M415 50V300M335 300V265L240 150H190M335 265H0`});
  const tword=({w=0,ink=T.ink,dot=T.sky,cls="",fit=0}={})=>{const p=tpath(w),R=1200+w;return`<svg class="${cls}" viewBox="${fit?R-fit:-4} 16 ${fit||R+8} 364" role="img" aria-label="استراحة"><path fill="none" stroke="${ink}" stroke-width="70" d="${p.teeth+p.rest}M35 266V170H125V265"/><path fill="${dot}" d="M530 40h62v62h-62zM610 40h62v62h-62zM8 40h62v62H8zM90 40h62v62H90z"/></svg>`};
  const tmark=(cls="")=>`<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true"><defs><clipPath id="tm${++uid}"><rect width="200" height="200" rx="44"/></clipPath></defs><g clip-path="url(#tm${uid})"><rect width="200" height="200" fill="${T.bg}"/><path d="M160 62V128H122V76V128H84V62V128H-10" fill="none" stroke="${T.ink}" stroke-width="28"/><path d="M18 58h28v28H18z" fill="${T.sky}"/></g></svg>`;
  /* اسم ممدود: نـــواف. n عدد المدات */
  const JOIN=/[بتثجحخسشصضطظعغفقكلمنهيئ]/;
  const madd=(s,n)=>{const i=[...s].findIndex((c,i,a)=>JOIN.test(c)&&i<a.length-1&&/[\u0620-\u064a]/.test(a[i+1]));return i<0?s:s.slice(0,i+1)+"ـ".repeat(n)+s.slice(i+1)};
  /* شريط سدو من أسنان السين، لأي حد بين قسمين */
  const strip=(a,b,n=24)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 28" width="48" height="28"><path d="M0 28L24 0L48 28Z" fill="${a}"/>${b?`<path d="M14 28L24 16L34 28Z" fill="${b}"/>`:""}</svg>`)}")`;

  const trim=p=>C[p.a==="mint"?"tea":p.a]; // القيطان ما يضيع على خلفية النعناع
  function mount(el,name){let api=null,cur=name;const flat=()=>{el.innerHTML=cushion(cur)};flat();
    const weak=(navigator.connection&&navigator.connection.saveData)||(navigator.deviceMemory&&navigator.deviceMemory<3)||new URLSearchParams(location.search).has("flat");
    const go=()=>import(BASE+"cushion3d.js").then(m=>{api=m.default(el,{colors:p=>C[p]});api.set(cushion(cur,{flat:1}),trim(plan(cur)))}).catch(e=>{api=null;flat()});
    if(!weak){const io=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)){io.disconnect();(window.requestIdleCallback||(f=>setTimeout(f,300)))(go,{timeout:1500})}},{rootMargin:"200px"});if(document.readyState==="complete")io.observe(el);else addEventListener("load",()=>io.observe(el))}
    return{set(n){cur=n;if(api){const p=plan(n);api.set(cushion(n,{flat:1}),trim(p))}else flat()},poke(){api&&api.poke()}}}
  window.Brand={K,T,kword,kmark,disc,tword,tmark,madd,C,DARK,word,mark,cushion,plan,tea,strip,mount,CUSH};
})();
