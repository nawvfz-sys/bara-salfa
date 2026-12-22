/* أبواب الاستراحة: كل لعبة لها باب حديد مدهون، والنقشة نفسها تحكي عن اللعبة.
   الباب ينرسم مرة وحدة وينقص نصين (درفتين) عشان ينفتح.
     Doors.html("bara")      باب كامل
     Doors.of("bara")        بيانات اللعبة (الاسم والألوان)
   لإضافة لعبة: سطر في D فيه الألوان، ودالة ترسم النقشة داخل 200×300. */
(()=>{
const W="#f6f3e9",K="#1b2024",R="#d8392b",Y="#f2b21b",B="#2456c4",T="#12968c",O="#ef7a2b",P="#f390a6",G="#2c9a53",S="#8fd0ee";
// قطعة ملحومة على الباب: ظل تحتها ولمعة من فوق
const pl=(d,f)=>`<path d="${d}" fill="#000" opacity=".26" transform="translate(1.8 2.6)"/><path d="${d}" fill="${f}"/>`;
const rect=(x,y,w,h,f)=>pl(`M${x} ${y}h${w}v${h}h${-w}z`,f);
const dia=(x,y,a,b,f)=>pl(`M${x} ${y-b}l${a} ${b}l${-a} ${b}l${-a} ${-b}z`,f);
const circ=(x,y,r,f)=>pl(`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`,f);
const tri=(x,y,w,h,f)=>pl(`M${x} ${y}l${w/2} ${-h}l${w/2} ${h}z`,f);
const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
// نقشات تتكرر فوق وتحت أغلب الأبواب
const teeth=(y,f,h=16)=>row(8,i=>tri(10+i*22.5,y,22.5,h,f));
const D={
bara:{n:"الدخيل",k:"bs",c:"#12968c",d:"#0b5f59",i:"#ffe9b8",
  art:()=>row(24,i=>{const x=31+(i%4)*46,y=40+(i/4|0)*44;return i===14?dia(x,y,18,18,R)+circ(x,y,5,W):dia(x,y,18,18,W)})},
top10:{n:"توب 10",k:"t10",c:"#d8392b",d:"#8d1d14",i:"#ffe3a8",
  art:()=>row(10,i=>{const w=24+i*16.4;return rect(100-w/2,22+i*26.4,w,19,i===0?Y:i<3?W:i%2?"#f58f7d":W)})},
mafia:{n:"المافيا",k:"mf",c:"#23212b",d:"#0c0b10",i:"#ffb3a6",
  art:()=>rect(12,18,176,8,R)+rect(12,274,176,8,R)
    +pl("M58 116c2-44 14-66 26-70q8-3 16 5q8-8 16-5c12 4 24 26 26 70z",R)+rect(57,100,86,13,W)+pl("M18 118q82-22 164 0l-10 16q-72-18-144 0z",R)
    +pl("M44 160h42l-8 18h-26z",Y)+pl("M156 160h-42l8 18h26z",Y)+circ(68,168,5,K)+circ(132,168,5,K)
    +row(6,i=>tri(14+i*28.8,262,28.8,46,i%2?"#3d3946":R))},
qool:{n:"قول بس لا تقول",k:"qb",c:"#6a46d6",d:"#3c2490",i:"#ffd9ec",
  art:()=>row(4,i=>rect(14,20+i*13,172,6,i%2?W:"#a78cf5"))+circ(100,152,70,W)+circ(100,152,61,R)+rect(54,138,92,28,W)
    +row(4,i=>rect(14,238+i*13,172,6,i%2?"#a78cf5":W))},
wala:{n:"مثّلها",k:"wk",c:"#ef7a2b",d:"#a4460d",i:"#fff0c2",
  art:()=>teeth(40,K)+pl("M100 62a78 84 0 0 0 0 168z",W)+pl("M100 62a78 84 0 0 1 0 168z",K)
    +pl("M48 132q16-20 32 0z",K)+pl("M120 124q16 20 32 0z",W)+pl("M100 196q-34 0-44-32q22 14 44 14z",R)+pl("M100 178q34 0 44 26q-22-10-44-10z",Y)
    +row(8,i=>pl(`M${10+i*22.5} 258l11.25 18l11.25-18z`,K))},
sitmiya:{n:"سؤال وجواب",k:"b6",c:"#4fb3df",d:"#1b6f98",i:"#fff3cf",
  art:()=>row(20,i=>{const c=i%4,r=i/4|0;return rect(14+c*45,20+r*53.5,37,45,[W,Y,O,W,"#1d4f6b"][(r+(c>1?3-c:c)*2)%5])})
    +`<text x="77.500" y="161" text-anchor="middle" font-family="Kufam" font-weight="900" font-size="34" fill="${K}">؟</text>`},
jaras:{n:"الجرس",k:"jr",c:"#2456c4",d:"#122f76",i:"#ffe7a0",
  art:()=>row(4,i=>{const r=92-i*15;return pl(`M${100-r} 166a${r} ${r*1.45} 0 0 1 ${2*r} 0z`,i%2?"#2456c4":W)})
    +pl("M62 166a38 56 0 0 1 76 0z",Y)+rect(16,172,168,20,R)+circ(100,218,17,Y)+row(8,i=>tri(10+i*22.5,276,22.5,24,W))},
tabiqhum:{n:"طابقهم",k:"mw",c:"#2c9a53",d:"#155c2e",i:"#e9ffd0",
  art:()=>row(3,i=>{const y=60+i*90,c=[P,W,Y][i],q=[W,P,W][i];return circ(100,y,40,c)+circ(100,y,22,q)+circ(100,y,9,"#155c2e")
    +pl(`M12 ${y-40}a40 40 0 0 1 0 80z`,c)+pl(`M188 ${y-40}a40 40 0 0 0 0 80z`,c)})},
ghadr:{n:"ليلة الغدر",k:"lg",c:"#7d2146",d:"#3f0c21",i:"#ffd2b0",
  art:()=>pl("M118 34a46 46 0 1 0 34 78a56 56 0 0 1-34-78z",Y)+dia(150,58,8,12,W)+dia(38,50,6,9,W)+dia(48,110,5,8,W)
    +row(5,i=>{const x=16+i*35;return i===3?pl(`M${x} 160h28l-14 108z`,R):pl(`M${x} 268h28v-72a14 20 0 0 0-28 0z`,W)+circ(x+14,196,5,"#3f0c21")})},
talmiha:{n:"تلميحة",k:"sh",c:"#e9ac16",d:"#8f6200",i:"#fffbe0",
  art:()=>row(9,i=>{const a=Math.PI*(1+i/9),b=Math.PI*(1+(i+1)/9),f=t=>`${(100+176*Math.cos(t)).toFixed(1)} ${(232+212*Math.sin(t)).toFixed(1)}`;
      return`<path d="M100 232L${f(a)}L${f(b)}z" fill="${i%2?"#e9ac16":i%4?T:W}"/>`})
    +pl("M58 232a42 46 0 0 1 84 0z",K)+pl("M74 232a26 29 0 0 1 52 0z",R)+rect(12,238,176,12,K)+row(8,i=>tri(10+i*22.5,280,22.5,20,T))},
saar:{n:"خمّن السعر",k:"pr",c:"#ea6f8d",d:"#9c2c49",i:"#fff0d6",
  art:()=>teeth(38,W)+pl("M100 60l66 58v116h-132v-116z",W)+circ(100,102,12,"#9c2c49")+row(3,i=>rect(56,140+i*26,88-i*22,13,[G,Y,B][i]))+row(8,i=>pl(`M${10+i*22.5} 260l11.250 16l11.250-16z`,W))},
party:{n:"الجَمعة",k:"pt",c:"#12968c",d:"#0b5f59",i:"#fff0c2",
  art:()=>row(10,i=>{const f=[R,Y,W,B,O][i%5];return rect(14,18+i*26.8,82,19,f)+rect(104,18+i*26.8,82,19,[O,B,W,Y,R][i%5])})},
};
const of=id=>D[id]||D.party;
const memo={};
function body(id){if(memo[id])return memo[id];const g=of(id);
  return memo[id]=`<path d="M0 0h200v300H0z" fill="${g.c}"/><path d="M4 4h92v292H4zM104 4h92v292h-92z" fill="none" stroke="${g.d}" stroke-width="5"/>${g.art()}
<path d="M2 2h96M102 2h96M2 2v296M102 2v296" stroke="#fff" stroke-opacity=".28" stroke-width="1.600" fill="none"/>
<path d="M98.900 0h2.200v300h-2.200z" fill="#000" opacity=".55"/>
<g fill="none" stroke="#000" stroke-opacity=".35" stroke-width="4"><circle cx="86.500" cy="187.500" r="7"/><circle cx="116.500" cy="187.500" r="7"/></g>
<g fill="none" stroke="#e8e3d2" stroke-width="3.600"><circle cx="85" cy="185" r="7"/><circle cx="115" cy="185" r="7"/></g>
<g fill="#e8e3d2"><circle cx="85" cy="177" r="3.600"/><circle cx="115" cy="177" r="3.600"/></g>`}
function html(id,cls){const g=of(id),b=body(id);
  return`<span class="door ${cls||""}" data-door="${id}" style="--dc:${g.c};--dd:${g.d};--di:${g.i}" aria-hidden="true"><span class="din"></span><svg class="leaf r" viewBox="100 0 100 300">${b}</svg><svg class="leaf l" viewBox="0 0 100 300">${b}</svg></span>`}
window.Doors={D,of,html,body};
})();
