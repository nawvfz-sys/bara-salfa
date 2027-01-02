/* اختيار الباقة وزر الاشتراك. الدفع ما انربط للحين: الزر يطلع تنبيه بس */
const PLANS=[{n:"شهر",p:"8.99"},{n:"3 شهور",p:"23.99"},{n:"سنة",p:"59.99"}];
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let ac;const snd=(f,t=.09,d=0)=>{try{ac=ac||new AudioContext;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+d;o.type="triangle";o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*1.5,s+t);g.gain.setValueAtTime(.16,s);g.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+t)}catch(e){}};
const pop=el=>{if(!el)return;el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")};
function burst(el,src){if(still||!el)return;const r=el.getBoundingClientRect();for(let i=0;i<12;i++){const m=new Image;m.src=src;m.className="bit";m.style.left=r.left+r.width/2-17+"px";m.style.top=r.top+r.height/2-17+"px";document.body.append(m);const a=i/12*6.28+Math.random()*.4,d=90+Math.random()*90;m.animate([{transform:"scale(.2)"},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-50}px) scale(1) rotate(${d*2}deg)`,opacity:1,offset:.5},{transform:`translate(${Math.cos(a)*d*1.2}px,${Math.sin(a)*d+160}px) scale(.6) rotate(${d*4}deg)`,opacity:0}],{duration:1000,easing:"cubic-bezier(.2,.7,.5,1)"}).onfinish=()=>m.remove()}}
function toast(){document.querySelector(".toast")?.remove();const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent="هذا تصميم للتجربة، والدفع ما اشتغل للحين";document.body.append(t);setTimeout(()=>t.remove(),2600)}
function plans(start,on){const B=[...document.querySelectorAll("[data-p]")],cta=document.querySelector(".cta");let cur=-1;
  const pick=(i,quiet)=>{const was=cur;cur=i;document.body.dataset.plan=i;B.forEach(b=>{const s=+b.dataset.p===i;b.setAttribute("aria-checked",s);b.tabIndex=s?0:-1});
    if(cta&&!cta.dataset.fix)cta.innerHTML=`<b>اشترك ${PLANS[i].n}</b><i>${PLANS[i].p} ريال</i>`;
    if(!quiet){snd([420,560,720][i]);if(i===2)snd(980,.16,.09)}on&&on(i,was,quiet)};
  B.forEach(b=>{b.setAttribute("role","radio");b.onclick=()=>pick(+b.dataset.p)});
  addEventListener("keydown",e=>{const d={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(!d||!B.includes(document.activeElement))return;e.preventDefault();const i=(cur+d+3)%3;pick(i);B.find(b=>+b.dataset.p===i).focus()});
  if(cta)cta.onclick=()=>{snd(660);snd(880,.1,.08);snd(1180,.18,.16);burst(cta,"../art/star.webp");toast()};
  pick(start,true);return pick}
