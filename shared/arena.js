/* حركة تحدي 1v1 (1v1/ و quick/) بمكتبة GSAP. كل الحركات زينة: لو ما تحمّلت المكتبة أو الجوال مختار «تقليل الحركة»
   تطلع الشاشة على شكلها الأخير على طول. الأزرار ما تختفي وقت الحركة، عشان ما تأخر جواب أحد */
(function(){
  const G=window.gsap,calm=matchMedia("(prefers-reduced-motion: reduce)").matches,on=!!G&&!calm;
  const BASE=new URL("duel-art/",document.currentScript.src).href,V="8725c7b1";
  const all=(r,s)=>r?[...r.querySelectorAll(s)]:[];
  const art=(n,w,c="")=>`<img class="art ${c}" src="${BASE}${n}.webp?v=${V}" width="${w}" height="${w}" alt="" draggable="false">`;
  // القفاز الأحمر أنت (يمين)، والأزرق خصمك (يسار)
  const face=me=>me?"red":"blue";
  const n=(v,c="")=>`<b class="num ${c}">${v}</b>`;
  const stage=(inner,h)=>`<div class="stage" style="height:${h}"><div class="rays"></div><div class="seam"></div><div class="red"></div>${inner}</div>`;

  function count(el,to,o={}){
    if(!el)return;const from=+el.dataset.v||0;el.dataset.v=to;
    if(!on||from===to){el.textContent=to;return}
    const x={v:from};G.killTweensOf(el);
    G.to(x,{v:to,duration:o.d||.7,delay:o.delay||0,ease:"power2.out",onUpdate(){if(+el.dataset.v===to)el.textContent=Math.round(x.v)}});
    G.fromTo(el,{scale:1.3},{scale:1,duration:.6,delay:o.delay||0,ease:"back.out(3)",clearProps:"transform"});
  }
  // قطع تدخل ورا بعض. بدون شفافية، عشان تنضغط من أول لحظة
  function rise(els,o={}){if(!on||!els.length)return;G.from(els,Object.assign({y:26,scale:.94,duration:.38,ease:"back.out(1.7)",stagger:.045,clearProps:"transform"},o))}
  function pop(els,o={}){if(!on||!els.length)return;G.from(els,Object.assign({scale:0,duration:.55,ease:"back.out(2)",stagger:.08,clearProps:"transform"},o))}
  // المواجهة: يدخلون من الجهتين ويصطدمون بالنص
  function clash(r){
    if(!on||!r)return;const w=innerWidth;
    const t=G.timeline();
    t.from(all(r,".f.r"),{x:w*.7,duration:.45,ease:"power3.in"},0).from(all(r,".f.l"),{x:-w*.7,duration:.45,ease:"power3.in"},0)
     .fromTo(all(r,".f"),{scaleX:.86},{scaleX:1,duration:.5,ease:"elastic.out(1.2,.4)"},.45)
     .from(all(r,".mid"),{scale:3.2,opacity:0,duration:.3,ease:"power4.in"},.25)
     .fromTo(r,{x:-9},{x:0,duration:.5,ease:"elastic.out(1.6,.2)",clearProps:"transform"},.5)
     .from(all(r,".tagn"),{y:50,duration:.4,ease:"back.out(2)",stagger:.08},.6);
    return t;
  }
  function fly(side,txt,delay){
    const h=document.getElementById("hud");if(!h||!on)return;const e=document.createElement("b");e.className="fly out g num "+side;e.textContent=txt;h.append(e);
    G.timeline({delay,onComplete(){e.remove()}}).fromTo(e,{y:46,scale:0},{y:16,scale:1,duration:.35,ease:"back.out(2.4)"}).to(e,{y:-34,scale:.4,opacity:0,duration:.35,ease:"power2.in"},"+=.35");
  }
  window.Arena={G,on,art,face,num:n,stage,count,rise,pop,clash,fly,all,BASE,V};
  // سفاري ما يشغّل :active بالأزرار إلا كذا
  document.addEventListener("touchstart",()=>{},{passive:true});
})();
