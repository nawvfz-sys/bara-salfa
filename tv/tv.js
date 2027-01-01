/* شاشة العرض: تستقبل من المضيف اللي يجوز للكل يشوفه بس (shared/tv.js) وترسمه كبير. ما تدخل غرفة اللعبة، وكل اللي يوصلها نص ينتظف قبل ينعرض.
   مكتوبة بدون ?. و?? لأن متصفحات التلفزيون قديمة. */
(function(){
"use strict";
var NS=/\.workers\.dev$/.test(location.hostname)?"estv/v9/":"estv/v1/";
var Q=new URLSearchParams(location.search);
var BROKERS=Q.get("broker")?[Q.get("broker")]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
// اسم اللعبة ولونها ومشهدها. اللعبة اللي مو هنا ما تنعرض
var GAMES={
  party:{n:"الجَمعة",c:"#c2267a",a:"shared/card-art/burst"},
  bara:{n:"الدخيل",c:"#c98a00",a:"shared/card-art/bara"},
  ghadr:{n:"ليلة الغدر",c:"#7a1f3d",a:"shared/card-art/ghadr"},
  top10:{n:"توب 10",c:"#0f8f7a",a:"shared/card-art/top10"},
  jaras:{n:"الجرس",c:"#355fd6",a:"shared/card-art/jaras"},
  sitmiya:{n:"سؤال وجواب",c:"#2583b5",a:"shared/card-art/sitmiya"},
  talmiha:{n:"كود نيمز",c:"#a87a10",a:"shared/card-art/talmiha"},
  tabiqhum:{n:"طابق أو اختلف",c:"#2f9440",a:"shared/card-art/tabiqhum"},
  qool:{n:"قول بس لا تقول",c:"#6a49e6",a:"shared/card-art/qool"},
  wala:{n:"مثّلها",c:"#d2611a",a:"shared/card-art/wala"},
  laffiq:{n:"لفّقها",c:"#d6225f",a:"shared/card-art/laffiq"},
  darb:{n:"خلية الحروف",c:"#4338ca",a:"shared/card-art/darb"},
  sabbaq:{n:"أسرع إجابة",c:"#5c9a12",a:"sabbaq/art/card"},
  talmih:{n:"التلميحات",c:"#2f7fc4",a:"talmih/art/card"},
  jawib:{n:"جاوب عنه",c:"#d02f80",a:"jawib/art/card"},
  qaddir:{n:"قدّرها",c:"#c97a12",a:"qaddir/art/card"},
  daqqiq:{n:"دقّق",c:"#5b2fb8",a:"daqqiq/art/card"},
  mazad:{n:"مزاد الكلمات",c:"#173a8a",a:"mazad/art/card"},
  kilma:{n:"كلمة وحدة",c:"#c8692c",a:"kilma/art/card"},
  ardi:{n:"خذ أرضه",c:"#0e7c86",a:"ardi/art/card"},
  wazzi3:{n:"وزّع فلوسك",c:"#0a7d50",a:"wazzi3/art/card"},
  feud:{n:"فاميلي فيود",c:"#0b7285",a:"feud/art/card"},
  bain:{n:"بين بين",c:"#9a1f8f",a:"bain/art/card"},
  saar:{n:"خمّن السعر",c:"#148a5b",a:"shared/card-art/saar"},
  mafia:{n:"المافيا",c:"#7c1f2b",a:"shared/card-art/mafia"},
  kaddab:{n:"كذّاب المجلس",c:"#9c3d12",a:"kaddab/art/card"},
  ihsibha:{n:"احسبها",c:"#c5261c",a:"ihsibha/art/card"},
  koora:{n:"طور الكورة",c:"#157a35",a:"koora/art/card"}
};
var mnH="",sdH="",app=document.getElementById("tv"),clients=[],code="",v=null,last={},heard=0,dl=0,sceneAt=0,scene="",prev={},rollT=0,err="",tried=0,shell="",hiT=0,offAt=0;
function EN(s){return String(s==null?"":s).replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)})}
// «+3» وسط كلام عربي: بدون العلامة هذي تنقلب «3+»
function esc(s){return EN(s).replace(/(^|[\s(])([+\-]\d)/g,"$1\u200e$2").slice(0,400).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function num(x){return'<b class="num">'+esc(x)+"</b>"}
// أرقام داخل نص عادي: نعزلها عشان «3 من 10» ما تنقلب
function pic(p,c){return/^[a-z0-9][\w\/-]*$/i.test(p||"")?'<img class="'+c+'" src="../'+p+'.webp" alt="">':""}
function hash(s){var x=7,i;s=String(s);for(i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))>>>0;return x%16}
function face(p){var i=typeof p.f==="number"&&p.f>=0&&p.f<16?p.f|0:hash(p.n);return'<span class="fc" style="--x:'+i%4+";--y:"+(i/4|0)+'"></span>'}
function snd(n){try{window.FX&&FX.sound&&FX.sound(n)}catch(e){}}
function arr(a,n){return Array.isArray(a)?a.slice(0,n):[]}

/* ---------- الشبكة ---------- */
function connect(c){stop();code=c;v=null;last={};heard=0;tried=Date.now();shell="";
  try{localStorage.setItem("tv_code",JSON.stringify({c:c,t:Date.now()}))}catch(e){}
  BROKERS.forEach(function(u){var x;try{x=mqtt.connect(u,{clientId:"tv_"+Math.random().toString(36).slice(2,12),clean:true,reconnectPeriod:4000,connectTimeout:8000,keepalive:30})}catch(e){return}
    x.on("connect",function(){x.subscribe([NS+c+"/v"],{qos:1});hi()});
    x.on("message",function(t,p){var m;if(code!==c||!/\/v$/.test(t))return;try{m=JSON.parse(p.toString())}catch(e){return}take(m)});
    x.on("error",function(){});clients.push(x)});
  draw()}
function stop(){clients.forEach(function(x){try{x.end(true)}catch(e){}});clients=[]}
function hi(){hiT=Date.now();clients.forEach(function(x){if(x.connected)x.publish(NS+code+"/hi","1",{qos:0})})}
function take(m){
  if(!m||typeof m!=="object"||!Object.prototype.hasOwnProperty.call(GAMES,m.g)||typeof m.i!=="string")return;
  if(last[m.i]>=m.q)return;last[m.i]=m.q; // نفس الرسالة تجي من أكثر من سيرفر
  heard=Date.now();if(!v||v.wait!==m.wait||v.g!==m.g)prev={};v=m;if(/^[a-z0-9][\w\/-]*$/i.test(m.pre||""))(new Image()).src="../"+m.pre+".webp"; // تتحمل قبل وقتها
  dl=m.ms>0?Date.now()+m.ms:0;draw()}

/* ---------- الرسم ---------- */
function people(){
  var l=arr(v.ppl,24);if(!l.length)return"";
  var two=l.length>7,h=l.map(function(p){
    var s=p.s==="x"?"x":p.s===1?"y":p.s===0?"w":"",key=p.n+"|"+s,isNew=scene&&prev[p.n]!==undefined&&prev[p.n]!==s&&s!=="w";prev[p.n]=s;
    if(isNew&&s==="y")snd("tick");
    return'<li class="p '+s+(isNew?" new":"")+'">'+face(p)+'<div><div class="nm">'+esc(p.n)+"</div>"+(p.r||p.off?"<small>"+(p.off?"📵 غير متصل":esc(p.r))+"</small>":"")+"</div>"+(s?'<span class="mk">'+(s==="y"?"✓":s==="x"?"✕":"")+"</span>":"<i></i>")+"</li>"}).join("");
  var many=l.length>14;
  return'<ul class="ps" style="--c:'+(two?2:1)+";--f:"+(many?2.7:two?3.4:4.4)+";--n:"+(many?1.45:two?1.6:2.1)+";--g:"+(many?.6:.9)+'">'+h+"</ul>"}
function rows(){
  var l=arr(v.rows,20);if(!l.length)return"";var two=l.length>(v.tr?4:7),many=l.length>(v.tr?4:14);
  return'<ul class="ps" style="'+(v.tr?"margin-top:calc(var(--u)*1.2);":"")+'--c:'+(two?2:1)+";--f:"+(many?2.7:two?3:4.2)+";--n:"+(many?1.4:two?1.5:2)+";--g:"+(many?.6:.8)+'">'+l.map(function(p){return'<li class="p '+(p.hi?"hi":"")+'">'+face(p)+'<div><div class="nm">'+esc(p.n)+"</div>"+(p.x?"<small>"+esc(p.x)+"</small>":"")+(p.c?'<i class="cl" style="background:'+hex(p.c)+'"></i>':"")+'</div><span class="v">'+esc(p.v)+"</span></li>"}).join("")+"</ul>"}
function big(t){var n=String(t||"").length;return'<div class="big" style="--fs:'+(n>70?3.4:n>40?4.4:n>22?5.4:6.6)+'">'+esc(t)+"</div>"}
function lobby(){
  var a="";try{var u=new URL(v.url);if(u.origin===location.origin){var q=qrcode(0,"M");q.addData(u.href);q.make();var n=q.getModuleCount(),d="",x,y;
    for(y=0;y<n;y++)for(x=0;x<n;x++)if(q.isDark(y,x))d+="M"+(x+3)+" "+(y+3)+"h1v1h-1z";
    a='<div class="qr"><svg viewBox="0 0 '+(n+6)+" "+(n+6)+'" shape-rendering="crispEdges"><path d="'+d+'"/></svg></div>'}}catch(e){}
  return'<div class="jn">'+a+'<div><p>صوّروا المربع، أو افتحوا</p><p class="ad">'+esc(location.host.replace(/^www\./,""))+'</p><p>واكتبوا كود '+(v.g==="party"?"الجَمعة":"الغرفة")+'</p><div class="cd">'+esc(v.code)+"</div></div></div>"+(v.sub?'<p class="sub">'+esc(v.sub)+"</p>":"")}
function win(){
  var w=v.win,l=arr(w.pod,3),C=["#d99a10","#2f6fe2","#1f8f52"],o=l.length===3?[l[1],l[0],l[2]]:l,top=l.length?Math.max(1,+l[0].v||0):1;
  return big(w.t)+(w.s?'<p class="sub">'+esc(w.s)+"</p>":"")+(l.length?'<div class="pod">'+o.map(function(p){var i=l.indexOf(p);return"<div>"+(p.c?"":face(p))+'<div class="b" style="--h:'+(9+Math.max(0,+p.v||0)/top*7).toFixed(1)+";--b:"+hex(p.c,C[i])+'">'+(p.x?'<b class="num rt">'+esc(p.x)+"</b>":num(p.v))+"<span>"+esc(p.n)+"</span></div></div>"}).join("")+"</div>":pic(w.art,"art"))}
function hex(c,d){return/^#[0-9a-f]{6}$/i.test(c||"")?c:d||"#8a7f9a"}
function f1(x){return(+x||0).toFixed(1)}
function clamp(x,a,b){x=+x||0;return Math.max(a,Math.min(b,x))}
// تغيّر شي وسط نفس المشهد (ظرف انفتح، خانة انكشفت): يتحرك هو بس
function nw(k,x){k=v.k+"/"+k;var o=prev[k];prev[k]=x;return o!==undefined&&o!==x}
function fcs(l,n){l=arr(l,24);n=n||4;return l.slice(0,l.length>n?n-1:n).map(face).join("")+(l.length>n?'<b class="num mr">+'+(l.length-n+1)+"</b>":"")}
/* عناصر الشاشة الكبيرة. كل وحدة تاخذ بيانات بسيطة من المضيف، والسر ما يكون فيها أصلا */
var CO=["#e2462f","#2f6fe2","#d99a10","#1f8f52"],PC=["#ff5a5f","#38bdf8","#a78bfa","#f472b6","#fb923c","#4ade80","#facc15","#22d3ee","#e879f9","#f87171"],LT=["أ","ب","ج","د"];
var B={
  // صورة لعبة من ألعابنا باسمها هنا (الجَمعة تعرض وش اللعبة الجاية)
  gm:function(id){var g=Object.prototype.hasOwnProperty.call(GAMES,id)?GAMES[id]:null;return g?pic(g.a,"gmp"):""},
  // شخص واحد كبير: اللي يوصف، اللي ضغط الجرس
  who:function(o){return'<div class="who'+(o.b?" bz":"")+'">'+face(o)+'<div>'+(o.k?"<small>"+esc(o.k)+"</small>":"")+"<b>"+esc(o.n)+"</b>"+(o.c?'<i style="background:'+hex(o.c)+'">'+esc(o.t)+"</i>":"")+"</div></div>"},
  // سؤال يطلع كلمة كلمة. الرقم كلمة ما طلعت، وطولها بس
  ws:function(l){return'<div class="big ws" style="--fs:'+(l.length>14?3.6:l.length>8?4.4:5.4)+'">'+arr(l,60).map(function(w,i){return typeof w==="number"?'<i style="width:'+clamp(w,1,14)*.42+'em"></i>':"<span"+(nw("w"+i,1+(typeof w))?' class="new"':"")+">"+esc(w)+"</span>"}).join(" ")+"</div>"},
  // بار السعر: المؤشر يتأرجح ثم يوقف على الجواب، والوجوه على مكان تخميناتهم. idle يتأرجح بدون ولا رقم
  line:function(o){
    var tk="",i;for(i=0;i<21;i++)tk+='<span class="tk" style="left:'+i*5+'%"></span>';
    if(o.idle)return'<div class="lin idle" dir="ltr">'+tk+'<span class="rail"></span><span class="ndl"><b>؟</b></span></div>';
    var P0=+o.v||0,g=arr(o.p,20).filter(function(x){return isFinite(x.v)}),mn=Math.min(P0,Math.min.apply(null,g.map(function(x){return+x.v}).concat(P0)));
    // الفرق الكبير له مقياس لوغاريتمي، والتخمين الشاذ ينحط على الطرف
    var pos=mn>0||P0>0,vs=[P0].concat(g.map(function(x){return+x.v})).filter(function(x){return!pos||x>=P0/20&&x<=P0*20||x===P0}),lg=pos&&Math.min.apply(null,vs)>0&&Math.max.apply(null,vs)/Math.min.apply(null,vs)>6,
      tf=function(x){return lg?Math.log(Math.max(x,P0/1e3)):x},lo=Math.min.apply(null,vs.map(tf)),hi=Math.max.apply(null,vs.map(tf)),pad=(hi-lo)*.14||(lg?.3:Math.abs(P0)*.25||10);lo-=pad;hi+=pad;
    var at=function(x){return clamp((tf(+x)-lo)/(hi-lo)*100,3,97)},P=at(P0),age=Date.now()-sceneAt,wait=clamp(o.wait,0,9000),on=age>=wait,
      path=[50,8,92,20,80,P-18,P+10,P-4,P].map(function(x){return f1(clamp(x,3,97))}),nm="sw"+Math.round(P*10);
    var pts=g.map(function(x,i){return{o:x,x:at(x.v),c:PC[i%10]}}).sort(function(a,b){return a.x-b.x}),sm=pts.length>10,W=sm?7:18,ln;
    var lay=function(){ln=[];pts.forEach(function(p){var c=clamp(p.x,W/2,100-W/2),k;for(k=0;k<ln.length&&c-ln[k]<W;k++);if(k>=3){k=ln.indexOf(Math.min.apply(null,ln));c=Math.min(100-W/2,Math.max(c,ln[k]+W))}ln[k]=c;p.l=c;p.k=k})};
    lay();if(!sm&&ln.length>2){sm=true;W=7;lay()}
    var fm=function(x){return o.y?String(x):(+x).toLocaleString("en-US",{maximumFractionDigits:2})};
    return"<style>@keyframes "+nm+"{"+path.map(function(x,i){return Math.round(i/8*100)+"%{left:"+x+"%}"}).join("")+'}</style><div class="lin'+(on?" on":"")+(sm?" sm":"")+'" dir="ltr" data-lin style="--ln:'+Math.max(1,ln.length)+'">'+tk+'<span class="rail"></span>'+
      pts.slice().sort(function(a,b){return Math.abs(b.x-P)-Math.abs(a.x-P)}).map(function(p){return'<span class="gp" style="background:'+p.c+";left:"+f1(Math.min(p.x,P))+"%;width:"+f1(Math.abs(p.x-P))+"%;transform-origin:"+(p.x<P?100:0)+'% 50%"></span>'}).join("")+
      pts.map(function(p){return'<span class="dt" style="background:'+p.c+";left:"+f1(p.x)+'%"></span><span class="tg" style="--c:'+p.c+";left:"+f1(p.l)+"%;--k:"+p.k+'">'+face(p.o)+(sm?"":'<b class="num">'+esc(fm(p.o.v))+"</b>")+"</span>"}).join("")+
      '<span class="ndl" style="left:'+f1(P)+"%;"+(on?"":"animation:"+nm+" "+wait+"ms ease-in-out both;animation-delay:-"+age+"ms")+'"><b class="q">؟</b><b class="a">'+num(fm(P0))+(o.u?"<small>"+esc(o.u)+"</small>":"")+"</b></span></div>"},
  // مقياس بين شيئين. الهدف ما يجي إلا بعد الكشف
  dial:function(o){
    var xy=function(a,r){a=a*Math.PI/180;return f1(200+r*Math.cos(a))+" "+f1(206-r*Math.sin(a))},arc=function(a,b,r){a=clamp(a,0,180);b=clamp(b,0,180);return'<path d="M200 206L'+xy(a,r)+"A"+r+" "+r+" 0 0 0 "+xy(b,r)+'Z"'},t="",n="",i,l="",tk="",sp="";
    if(typeof o.x==="number")[[-23,-14,"#4fd1c0",2],[14,23,"#4fd1c0",2],[-14,-5,"#ff9a3d",3],[5,14,"#ff9a3d",3],[-5,5,"#ff4f7b",4]].forEach(function(z){var m=o.x+(z[0]+z[1])/2;t+=arc(o.x+z[0],o.x+z[1],152)+' fill="'+z[2]+'" stroke="#1d1a16" stroke-width="2.5"/>';if(m>2&&m<178)n+='<text x="'+xy(m,134).replace(" ",'" y="')+'">'+z[3]+"</text>"});
    for(i=0;i<13;i++)l+='<circle class="lt" style="animation-delay:-'+(i%3)*.4+'s" cx="'+xy(6+i*14,180).replace(" ",'" cy="')+'" r="6.5"/>';
    for(i=0;i<17;i++)tk+='<path d="M'+xy(10+i*10,152)+"L"+xy(10+i*10,i%2?138:144)+'" stroke="#c9b98f" stroke-width="3"/>';
    for(i=0;i<9;i++)sp+=arc(i*20+5,i*20+15,152)+' fill="#fff" fill-opacity=".13"/>';
    var nd=arr(o.nd,20),one=nd.length===1;
    return'<div class="dw"><svg class="dial'+(t?" open":"")+'" viewBox="0 0 400 236"><defs><linearGradient id="cvg"><stop offset="0" stop-color="#ff8420"/><stop offset=".5" stop-color="#a02ab0"/><stop offset="1" stop-color="#19b5d1"/></linearGradient><linearGradient id="rmg" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#e09a00"/></linearGradient><clipPath id="up"><rect width="400" height="206"/></clipPath></defs><path d="M4 206A196 196 0 0 1 396 206V218Q396 232 382 232H18Q4 232 4 218Z" fill="url(#rmg)" stroke="#1d1a16" stroke-width="5"/><path d="M36 206A164 164 0 0 1 364 206Z" fill="#1d1a16"/>'+l+'<g clip-path="url(#up)"><path d="M46 206A154 154 0 0 1 354 206Z" fill="#fbf1dc"/>'+tk+t+'<g class="cv" style="animation-delay:-'+(Date.now()-sceneAt)+'ms"><path d="M46 206A154 154 0 0 1 354 206Z" fill="url(#cvg)" stroke="#1d1a16" stroke-width="4"/>'+sp+'<path d="M160 206A40 40 0 0 1 240 206Z" fill="#1d1a16" fill-opacity=".28"/></g></g>'+
      nd.map(function(z,i){return'<g class="nd" '+(one?"data-nd":"")+' style="transform:rotate('+f1(90-clamp(z.v,0,180))+'deg)"><path d="M192 206L196 66L200 52L204 66L208 206Z" fill="'+hex(z.c,"#e2462f")+'" stroke="#1d1a16" stroke-width="4" stroke-linejoin="round"/></g>'}).join("")+(n?'<g class="nm">'+n+"</g>":"")+'<circle cx="200" cy="206" r="23" fill="url(#rmg)" stroke="#1d1a16" stroke-width="5"/></svg><div class="ends"><b>'+esc(o.a)+"</b><b>"+esc(o.b)+"</b></div></div>"},
  // لوحة الكلمات: s لون المكشوفة (0 الشمس، 1 القمر، 2 محايدة، 3 القاتلة). اللي ما انكشفت ما يجي لونها
  cells:function(l){return'<div class="cells">'+arr(l,25).map(function(c,i){var s=c.s===0||c.s>0&&c.s<4?c.s:-1;return'<div class="c'+(s<0?"":" s"+s)+(c.g?" gh":"")+(nw("c"+i,s)?" new":"")+'"><span>'+(s===3?"💀 ":"")+esc(c.t)+"</span>"+(c.p?'<em>'+fcs(c.p,6)+"</em>":"")+"</div>"}).join("")+"</div>"},
  hex:function(o){
    var N=5,r=40,w=r*Math.sqrt(3),p=26,W=w*5.5+p*2,H=r*8+p*2,h="";
    arr(o.l,25).forEach(function(b,i){var y0=i/N|0,x0=i%N,x=p+w/2+x0*w+(y0%2?w/2:0),y=p+r+y0*r*1.5,k,q=[];for(k=0;k<6;k++){var a=Math.PI/180*(60*k-90);q.push(f1(x+r*Math.cos(a))+","+f1(y+r*Math.sin(a)))}
      h+='<g class="'+(b.o===0||b.o===1?"o"+b.o:"")+(o.now===i?" now":"")+(arr(o.path,25).indexOf(i)>=0?" pt":"")+(nw("h"+i,b.o==null?-1:b.o)?" new":"")+'"><polygon points="'+q.join(" ")+'"/><text x="'+f1(x)+'" y="'+f1(y+12)+'">'+esc(b.l)+"</text></g>"});
    W=W.toFixed(0);H=H.toFixed(0);
    return'<svg class="hx" style="--h:'+(o.s?19:34)+'" viewBox="0 0 '+W+" "+H+'"><rect x="22" y="2" width="'+(W-44)+'" height="40" rx="12" fill="#0e7490"/><rect x="22" y="'+(H-42)+'" width="'+(W-44)+'" height="40" rx="12" fill="#0e7490"/><rect x="2" y="30" width="48" height="'+(H-60)+'" rx="12" fill="#c8361f"/><rect x="'+(W-50)+'" y="30" width="48" height="'+(H-60)+'" rx="12" fill="#c8361f"/>'+h+"</svg>"},
  // لوحة الفئات والنقاط: الخانة 0 باقية، أو لون الفريق اللي أخذها، أو x
  bd:function(o){var c=arr(o.c,8),val=arr(o.v,8);return'<div class="qb" style="grid-template-columns:repeat('+c.length+',minmax(0,1fr))">'+c.map(function(x,i){return'<div><h3'+(x.p?' class="p">'+pic(x.p,"")+"<b>":"><i>"+esc(x.e)+"</i><b>")+esc(x.n)+"</b></h3>"+val.map(function(n,j){var s=arr(x.s,8)[j];return'<span class="t'+(s?" dn":"")+(nw("b"+i+"."+j,s||0)?" new":"")+'"'+(s&&s!=="x"?' style="background:'+hex(s)+'"':"")+">"+(s?s==="x"?"—":"✓":num(n))+"</span>"}).join("")+"</div>"}).join("")+"</div>"},
  // خيارات: g 1 الصح و0 الغلط بعد الكشف، n كم واحد اختارها، p وجوههم
  opts:function(l){l=arr(l,16);var tf=l.length===2,m=l.length>4;return'<div class="ops'+(m?" m":"")+'">'+l.map(function(o,i){return'<div class="op'+(o.g===1?" g":o.g===0?" b":"")+'" style="--b:'+(m?"#3b3150":tf?["#1f8f52","#c8361f"][i]:CO[i%4])+";--i:"+i+'">'+(tf||m?"":"<i>"+LT[i]+"</i>")+"<span>"+(o.g===1?"✓ ":"")+esc(o.t)+"</span>"+(o.n!=null&&!arr(o.p).length?num(o.n):"")+(arr(o.p,1).length?'<em>'+fcs(o.p,4)+"</em>":"")+"</div>"}).join("")+"</div>"},
  // قائمة توب 10: t للي انكشفت بس
  top:function(l){return'<ol class="t10">'+arr(l,10).map(function(x,i){return'<li class="'+(x.t?x.m?"ms":"ok":"")+(nw("t"+i,x.t||"")?" new":"")+'"><b class="num">'+(i+1)+"</b><span>"+(x.t?esc(x.t):"")+"</span>"+(x.x?'<em style="background:'+hex(x.c)+'">'+esc(x.x)+"</em>":"")+"</li>"}).join("")+"</ol>"},
  // ظروف التلميحات: 0 يعني مختوم
  env:function(l){return'<div class="env">'+arr(l,5).map(function(h,i){return'<div class="'+(h?"o":"")+(nw("e"+i,h?1:0)?" new":"")+'"><b class="num">'+(i+1)+"</b>"+pic("talmih/art/"+(h?"open":"env"),"ev")+"<span>"+(h?esc(h):"ظرف مختوم")+"</span></div>"}).join("")+"</div>"},
  // بطاقات: كلام، ومين، وعدد
  cards:function(l){l=arr(l,16);return'<div class="cds'+(l.length>6?" m":"")+'">'+l.map(function(c,i){return'<div class="cd1'+(c.g===1?" g":c.g===0?" b":"")+(c.hi?" hi":"")+'" style="--i:'+i+'">'+(c.n!=null?num(c.n):"")+"<div><b>"+esc(c.t)+"</b>"+(c.x?"<small>"+esc(c.x)+"</small>":"")+"</div>"+(arr(c.p,1).length?"<em>"+fcs(c.p,5)+"</em>":"")+"</div>"}).join("")+"</div>"},
  // أبواب «وزّع فلوسك». قبل الكشف: كلام الخيارات بس. وبعده: v كم عليه، h كم رزمة، p وجوه، at متى ينفتح الباب بالملي ثانية (الصح ما له at)، w متى يطلع الصح، f معلومة
  box:function(o){var C=["#d63a24","#2f6fe2","#b86400","#7a45d6"],l=arr(o.l,4),age=Date.now()-sceneAt,W=clamp(o.wait,0,12000),an=W>age;
    return'<div class="bxs'+(o.wait?" rv":"")+(an?" an":"")+'" data-box style="--ag:'+(an?age:0)+"ms;--w:"+W+'ms">'+l.map(function(b,i){var r=o.wait&&b.at==null,k="",n;for(n=0;n<clamp(b.h,0,5);n++)k+='<img src="../wazzi3/art/cash.webp" alt="" style="--n:'+n+'">';
      return'<div class="bx'+(o.wait?r?" r":" w":"")+'" style="--b:'+C[i]+";--at:"+clamp(b.at,0,12000)+'ms">'+(o.wait&&!r?'<div class="hl"><img src="../wazzi3/art/door.webp" alt=""><s>'+esc(b.t)+"</s>"+(b.v?"<b>طار "+esc(b.v)+"</b>":"")+"</div>":"")+
        '<div class="fr">'+(o.wait?"":"<i>"+LT[i]+"</i>")+"<span>"+esc(b.t)+"</span>"+(o.wait?'<div class="mo">'+(k?'<div class="sk">'+k+"</div>":"")+"<b>"+esc(b.v||"محد حط")+"</b>"+(arr(b.p,1).length?"<em>"+fcs(b.p,3)+"</em>":"")+"</div>":"")+"</div></div>"}).join("")+"</div>"+(o.f?'<p class="fc2" data-late'+(an?' style="visibility:hidden"':"")+">💡 "+esc(o.f)+"</p>":"")},
  // مربعات دقّق
  sq:function(o){return'<div class="sq" style="grid-template-columns:repeat('+clamp(o.c,2,6)+',auto)">'+arr(o.l,24).map(function(x){var n=x&&x[2]?'<b class="num">'+esc(x[2])+"</b>":"";return x&&x[0]?'<i'+(n?' class="hit"':"")+' style="background:'+hex(x[1])+'">'+esc(x[0])+n+"</i>":"<i"+(n?' class="hit"':"")+">"+n+"</i>"}).join("")+"</div>"},
  // صورة تبعد شوي شوي: z التكبير، وx وy مكان الوجه بالمية، وi من n وين وصلنا. الصورة ثلاث طبقات عشان تبقى واضحة وهي مقرّبة
  zm:function(o){if(!/^[a-z0-9][\w\/-]*$/i.test(o.p||""))return"";var x=clamp(o.x,0,100),y=clamp(o.y,0,100),h="",i;
    [["",1],["m",2.6],["n",5.1]].forEach(function(l){var k=l[1];h+='<img src="../'+o.p+l[0]+'.webp" alt="" style="width:'+f1(100/k)+"%;height:"+f1(100/k)+"%;left:"+f1(x*(1-1/k))+"%;top:"+f1(y*(1-1/k))+'%">'});
    var b="";for(i=0;i<clamp(o.n,0,12);i++)b+="<i"+(i<o.i?' class="on"':"")+"></i>";
    return'<div class="zm"><div class="z" data-z="'+clamp(o.z,1,9)+'" style="transform-origin:'+x+"% "+y+"%;transform:scale("+clamp(o.z,1,9)+')">'+h+'</div><div class="zb">'+b+"</div></div>"},
  // ملعب وتشكيلة، من الهجوم للحارس: q ناقص، c لون الفريق اللي عرفه، m محد عرفه
  pch:function(l){return'<div class="pch"><u></u>'+arr(l,6).map(function(r,y){return"<div>"+arr(r,6).map(function(p,x){var s=p.q?"q":p.c?"c":p.m?"m":"";return'<span class="'+s+(nw("p"+y+"."+x,s)?" new":"")+'"'+(p.c?' style="--c:'+hex(p.c)+'"':"")+"><i>"+(p.q?"؟":"")+"</i><b>"+(p.q?"ناقص":esc(p.t))+"</b></span>"}).join("")+"</div>"}).join("")+"</div>"},
  // إكس أو: r الصفوف، c الأعمدة، b المربعات [الاسم، الفريق]، l الخط الفايز
  xo:function(o){var b=arr(o.b,9),w=arr(o.l,3);return'<div class="xo"><span></span>'+arr(o.c,3).map(function(c){return"<b>"+esc(c)+"</b>"}).join("")+arr(o.r,3).map(function(r,y){return"<b>"+esc(r)+"</b>"+[0,1,2].map(function(x){var i=y*3+x,v=b[i];return'<div class="'+(v?"t"+(v[1]?1:0):"")+(w.indexOf(i)>=0?" w":"")+(nw("x"+i,v?1:0)?" new":"")+'">'+(v?"<i>"+(v[1]?"O":"X")+"</i><small>"+esc(v[0])+"</small>":"")+"</div>"}).join("")}).join("")+"</div>"},
  // سطور مرقّمة: [رقم، كلام أو 0 لو ما طلع، قيمة]
  clu:function(l){return'<div class="clu">'+arr(l,6).map(function(c,i){return'<div class="'+(c[1]?"up":"")+(nw("u"+i,c[1]?1:0)?" new":"")+'">'+num(c[0])+"<span>"+(c[1]?esc(c[1]):"؟")+"</span>"+(c[2]!=null?num(c[2]):"")+"</div>"}).join("")+"</div>"},
  // مباراة: فريقين والنتيجة بينهم
  mt:function(o){return'<div class="mt"><b>'+esc(o.a)+"</b><i>"+num(arr(o.s,2)[0])+"<u>-</u>"+num(arr(o.s,2)[1])+"</i><b>"+esc(o.b)+"</b></div>"},
  // المزايدات: كل رقم على لوحة بلون فريقه
  lad:function(l){return'<div class="lad">'+arr(l,9).map(function(x,i,a){return'<b class="num'+(i===a.length-1?" new":"")+'" style="background:'+hex(x[1])+'">'+esc(x[0])+"</b>"}).join("")+"</div>"},
  // لوحة «فاميلي فيود»: l كل لوح {t الجواب، v نقاطه، c لون الفريق، m محد عرفه} أو 0 لو مقلوب، x غلطات، b نقاط اللوحة
  fam:function(o){var x="",i;for(i=0;i<3;i++)x+='<i class="'+(i<o.x?"on":"")+(i===o.x-1&&nw("fx",o.x)?" new":"")+'">✗</i>';
    return'<ol class="fam">'+arr(o.l,8).map(function(a,i){var n=nw("f"+i,a?1:0);return a?'<li class="'+(a.m?"ms":"ok")+(n?" new":"")+'"'+(a.c?' style="--c:'+hex(a.c)+'"':"")+"><span>"+esc(a.t)+'</span><b class="num">'+esc(a.v)+"</b></li>":'<li class="hid"><b class="num">'+(i+1)+"</b></li>"}).join("")+'</ol><div class="fmb"><span>على اللوحة '+num(o.b)+'</span><span class="fx3">'+x+"</span></div>"},
  // كذّاب المجلس: t الورقة المطلوبة، n كم ورقة بالكومة، l كم منها توها نزلت، c [النوع، صح] بعد الكشف، u الفناجيل اللي انشربت، p اللي يشربه الحين، b مالح أو لا
  kd:function(o){var N=[["ka","إكه","#1d1a16"],["kk","شايب","#c2241c"],["kq","بنت","#a3278f"],["kj","جوكر","#1f8f52"]],i,h="",
      cd=function(t,c,x){t=N[clamp(t,0,3)|0];return'<span class="kc '+(c||"")+'" style="--c:'+t[2]+";"+(x||"")+'"><img src="../kaddab/art/'+t[0]+'.webp" alt=""><b>'+t[1]+"</b></span>"};
    if(o.u)return'<div class="kcu">'+arr(o.u,6).map(function(u,i){var p=o.p===i;return'<div class="'+(p?o.b==null?"sp":o.b?"bad":"ok":u?"u":"")+'"><img src="../kaddab/art/'+(p&&o.b?"salt":u&&!p?"m_off":"m_yellow")+'.webp" alt="">'+num(i+1)+"</div>"}).join("")+"</div>";
    if(o.c)return'<div class="kcr">'+arr(o.c,3).map(function(c,i){return'<div class="'+(c[1]?"y":"n")+'">'+cd(c[0],"in","--d:"+i*.35+"s")+"<i>"+(c[1]?"✓":"✕")+"</i></div>"}).join("")+"</div>";
    var n=clamp(o.n,0,40),l=clamp(o.l,0,3),a=Math.max(0,n-12);for(i=a;i<n;i++)h+='<span class="kc bk'+(i>=n-l?" nw":"")+'" style="--r:'+((i*47)%50-25)+"deg;--x:"+((i*31)%44-22)/9+";--y:"+((i*17)%26-13)/12+'"><i></i></span>';
    return'<div class="kdt">'+(n?'<div class="pl">'+h+"</div>":"")+"<div><small>المطلوب</small>"+cd(o.t)+"</div></div>"},
  dots:function(l){return'<div class="dots">'+arr(l,40).map(function(x){return'<i class="'+(x===1?"y":x===0?"n":"")+'"></i>'}).join("")+"</div>"},
  ans:function(t){return'<div class="ans"><small>'+esc(v.ansK||"الجواب")+'</small><b>'+esc(t)+"</b></div>"},
  // أرضية «خذ أرضه»: r كم مربع بكل صف، c المربعات {t الموضوع، n صاحبه، c لونه، a صورته، h يلمع}
  floor:function(o){var c=arr(o.c,48),i=0;return'<div class="flr" style="--rw:'+arr(o.r,12).length+'">'+arr(o.r,12).map(function(k){var h="",j;for(j=0;j<clamp(k,0,4)&&i<c.length;j++,i++){var x=c[i];h+='<div class="'+(x.h?"h":"")+(nw("f"+i,x.n)?" new":"")+'" style="background:'+hex(x.c)+'">'+(arr(o.r,12).length<5?pic(x.a,""):"")+"<b>"+esc(x.t)+"</b><small>"+esc(x.n)+"</small></div>"}return"<div>"+h+"</div>"}).join("")+"</div>"},
  // وقتين: واحد يمشي (on) والثاني واقف
  clk:function(o){return'<div class="clk">'+arr(o.l,2).map(function(x){return'<div class="'+(x.on?"on":"")+'" style="background:'+hex(x.c)+'" data-ck="'+(x.on?Date.now()+clamp(x.ms,0,2e5):"")+'"><span>'+esc(x.n)+"<small>"+esc(x.x)+' صح</small></span><b class="num">'+f1(clamp(x.ms,0,2e5)/1000)+"</b></div>"}).join("")+"</div>"},
  n:function(x){return'<div class="bn">'+num(x)+"</div>"}
};
var ORD=["gm","kd","clk","dots","art","ws","sub","img","lines","n","line","dial","cells","hex","box","bd","env","sq","zm","pch","xo","mt","floor","clu","cards","opts","top","fam","lad","ans"];
function teams(){
  var l=arr(v.teams,4);if(!l.length)return"";var big=0;l.forEach(function(t){big=Math.max(big,arr(t.m,20).length)});
  return'<div class="tms" style="--f:'+(big>6||l.length>2?2.1:2.7)+'">'+l.map(function(t,i){return'<div class="te'+(t.on?" on":"")+'" style="--b:'+hex(t.c)+'"><div class="h"><b>'+esc(t.n)+"</b>"+(t.v!=null?'<b class="num'+(nw("s"+i,t.v)?" new":"")+'">'+esc(t.v)+"</b>":"")+"</div>"+(t.x?"<p>"+esc(t.x)+"</p>":"")+(arr(t.m,20).length?'<ul>'+arr(t.m,20).map(function(p){return'<li class="'+(p.s===1?"y":p.s===0?"w":"")+(p.off?" of":"")+(nw("m"+i+p.n,p.s==null?2:p.s)?" new":"")+'">'+face(p)+"<span>"+esc(p.n)+"</span>"+(p.s===1?"<i>✓</i>":"")+"</li>"}).join("")+"</ul>":"")+"</div>"}).join("")+"</div>"}
function main(){
  if(v.win)return win();if(v.join)return lobby();
  var h=(v.kick?'<div class="kick'+(v.kp?" kp":"")+'">'+pic(v.kp,"")+esc(v.kick)+"</div>":"")+(v.who?B.who(v.who):"")+(v.big?big(v.big):"");
  ORD.forEach(function(k){if(v[k]==null||v[k]==="")return;
    h+=k==="sub"?'<p class="sub">'+esc(v.sub)+"</p>":k==="img"?arr(v.mk,3).length?'<div class="pmk">'+pic(v.img,"pic xl")+v.mk.slice(0,3).map(function(m,i){m=arr(m,4);return m.length<4?"":'<i class="mk" style="left:'+clamp(m[0]-m[2],-20,100)+"%;top:"+clamp(m[1]-m[3],-20,100)+"%;width:"+clamp(m[2]*2,1,120)+"%;height:"+clamp(m[3]*2,1,120)+'%"><b class="num">'+(i+1)+"</b></i>"}).join("")+"</div>":pic(v.img,"pic"+(v.imgb?" xl":"")):k==="art"?pic(v.art,"cut"):k==="lines"?arr(v.lines,5).map(function(t){return'<p class="ln">'+esc(t)+"</p>"}).join(""):B[k](v[k])});
  var b=arr(v.bars,12);if(b.length){var mx=Math.max.apply(null,b.map(function(x){return+x.v||0}).concat(1));
    h+='<div class="bars">'+b.map(function(x){return'<div class="bar '+(x.hi?"hi":"")+'"><b>'+esc(x.n)+'</b><i style="width:'+Math.round((+x.v||0)/mx*100)+'%"></i>'+num(x.v)+"</div>"}).join("")+"</div>"}
  if(v.cnt)h+='<div class="cnt">'+esc(v.cnt[2])+" "+num(v.cnt[0])+" من "+num(v.cnt[1])+"</div>";
  if(v.credit)h+='<p class="crd">'+esc(v.credit)+"</p>";
  if(v.cd&&dl)h+='<div class="cdn" data-cd></div>';
  else if(dl&&v.ring)h+='<div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="a" data-r cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="326.7"/></svg><b class="num" data-t></b></div>';
  else if(dl)h+='<div class="tm"><b class="num" data-t></b><div><i data-b></i></div></div>';
  else if(v.pau)h+='<div class="cnt">⏸ المؤقت واقف</div>';
  return h}
function draw(){
  if(!code)return form();
  if(!v||v.wait){scene="";
    return put("w"+(v?1:0)+(v&&v.off?1:0),'<div class="st"><h1 class="o">'+(v?"ننتظر اللعبة الجاية":"ننتظر المضيف")+"</h1><p>"+(v&&v.off?"المضيف طفى الشاشة.":v?"أول ما يفتح المضيف لعبة، تطلع هنا لحالها.":"خلّ المضيف يفتح الغرفة ويضغط «📺 اعرضوا اللعبة على التلفزيون»، وتأكدوا إن الكود "+num(code)+" هو كود الشاشة اللي عنده.")+'</p><button id="bk">غيّر الكود</button></div>')}
  var g=GAMES[v.g],key=v.g+"|"+v.k,fresh=key!==scene;if(fresh){scene=key;sceneAt=Date.now();clearTimeout(rollT);mnH=sdH=""}
  app.style.setProperty("--hc",g.c);
  var lw=v.line&&v.line.wait||v.box&&v.box.wait,wait=lw?Math.max(0,Math.min(12000,+lw)-(Date.now()-sceneAt)):0;
  var side=v.rows?'<div data-late'+(wait?' style="visibility:hidden"':"")+">"+(v.tr?teams():"")+rows()+"</div>":teams()||people(),bg=v.bg||g.a;
  // الخلفية والإطار ما ينرسمون من جديد إلا لو تغيّر المشهد، عشان ما ترمش الشاشة
  if(fresh||shell!=="g"){shell="g";app.className="play";app.innerHTML=pic(bg,"bgi")+'<div class="shade"></div><div class="fr in"><div class="hd"></div><div class="bd"><section class="mn"></section><aside class="sd"></aside></div></div>'}
  var $=function(s){return app.querySelector(s)};
  $(".hd").innerHTML='<h1 class="o">'+esc(g.n)+"</h1>"+(v.tag?'<span class="pill tg">'+esc(v.tag)+"</span>":"<i></i>")+'<i class="sp"></i>'+(v.join||!v.code?"<i></i>":'<span class="pill">الكود '+num(v.code)+"</span>");
  $(".bd").className="bd"+(side?v.wide?" wide":"":" full");$(".mn").className="mn"+(v.win?" dk wn":v.dark?" dk":"")+(v.cls==="spl"?" spl":v.cls==="col"?" cl":"");
  // ما نرسم من جديد إلا اللي تغيّر، عشان الحركة ما تنقطع
  var mh=main();$(".mn").style.setProperty("--age",Date.now()-sceneAt+"ms");
  if(mh!==mnH){mnH=mh;$(".mn").innerHTML=mh;turn()}
  if(side!==sdH){sdH=side;$(".sd").innerHTML=side}
  tick();fit($(".mn"));fit($(".sd"));
  if(fresh&&v.win)snd("win");else if(fresh)snd("good");
  if(wait)settle(wait)}
// كلام طويل أو لعيبة كثير: نصغّر المقاس شوي شوي لين تكفي الشاشة
function fit(e){var U=Math.min(innerWidth/100,innerHeight*.017778),i;if(innerWidth<=innerHeight)U=innerWidth*.0175;e.style.removeProperty("--u");
  for(i=1;i<14&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2);i++)e.style.setProperty("--u",U*(1-i*.05)+"px")}
// المؤشر يوقف على السعر مع جوالاتهم بنفس اللحظة، وبعدها يطلع الترتيب
function settle(ms){var k=scene;clearTimeout(rollT);rollT=setTimeout(function(){if(scene!==k)return;var e=app.querySelector("[data-lin]"),x=app.querySelector("[data-box]"),l=app.querySelectorAll("[data-late]"),i;
  if(x)x.className="bxs rv";
  if(e){e.className+=" on";e.querySelector(".ndl").style.animation="none"}for(i=0;i<l.length;i++){l[i].style.visibility="";l[i].className+=" late"}snd("good")},ms)}
// مؤشر «بين بين» يمشي من مكانه القديم للجديد
var lastN=null,lastZ=null;
// الصورة المقرّبة تبعد بنعومة من آخر تكبير، والصورة الجديدة تبدا من مكانها
function zoomOut(){var e=app.querySelector("[data-z]"),t=e&&e.style.transform,o=e&&e.firstChild.src;if(e&&lastZ&&lastZ[0]===o&&lastZ[1]!==t){e.style.transform=lastZ[1];e.getBoundingClientRect();e.style.transform=t}lastZ=e?[o,t]:null}
function turn(){zoomOut();var e=app.querySelector("[data-nd]"),t=e&&e.style.transform;if(!e){lastN=null;return}if(lastN&&lastN!==t){e.style.transform=lastN;e.getBoundingClientRect();e.style.transform=t}lastN=t}
function put(k,h){if(shell===k)return;shell=k;app.className="";app.innerHTML=h}
function form(){app.style.setProperty("--hc","#2f6fe2");
  put("f"+err,'<form class="st"><h1 class="o">شاشة العرض</h1><p>المضيف يضغط «📺 اعرضوا اللعبة على التلفزيون» بجواله، واكتبوا هنا الكود اللي يطلع له.</p><input id="c" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12345" aria-label="كود الشاشة"><button>اعرض</button><p class="er">'+err+"</p></form>");
  var i=document.getElementById("c");if(i)i.focus()}
var lastS=-1;
function tick(){
  if(dl){var ms=Math.max(0,dl-Date.now()),e=app.querySelector("[data-t]"),b=app.querySelector("[data-b]"),s=Math.ceil(ms/1000);
    if(e){var pc=Math.min(100,ms/(v.dur||ms||1)*100),r=app.querySelector("[data-r]");var tx=s>99?(s/60|0)+":"+("0"+s%60).slice(-2):String(s);if(e.textContent!==tx)e.textContent=tx;if(b)b.style.transform="translateX("+(100-pc)+"%)";if(r)r.style.strokeDashoffset=(326.7*(1-pc/100)).toFixed(1);e.parentNode.className=(r?"ring":"tm")+(s<=5?" low":"");if(s!==lastS){lastS=s;if(s<=5&&s>0)snd("tap")}}}
  var ck=app.querySelector('[data-ck]:not([data-ck=""])');if(ck){var cl=Math.max(0,ck.getAttribute("data-ck")-Date.now()),cb=ck.querySelector("b");cb.textContent=f1(cl/1000);ck.className="on"+(cl<6000?" low":"")}
  var cd=app.querySelector("[data-cd]");if(cd&&dl){var c=String(Math.max(1,Math.min(3,Math.ceil((dl-Date.now())/1000))));if(cd.textContent!==c){cd.textContent=c;cd.className="cdn";cd.getBoundingClientRect();cd.className="cdn new";snd("tap")}}
  if(!code)return;var now=Date.now();
  if(now-hiT>(v?20000:4000))hi();
  var n=app.querySelector(".net"),bad=v&&!v.wait&&now-heard>50000;
  if(bad&&!n){n=document.createElement("div");n.className="net";n.textContent="المضيف مو متصل، ننتظره يرجع";app.appendChild(n)}else if(!bad&&n)n.parentNode.removeChild(n)}
setInterval(tick,250);

/* ---------- البداية ---------- */
var wl=null;function wake(){try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(function(x){wl=x},function(){})}catch(e){}}
function full(){var d=document.documentElement;try{if(!document.fullscreenElement&&d.requestFullscreen){var p=d.requestFullscreen();p&&p.catch&&p.catch(function(){})}}catch(e){}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&code){wake();hi()}});
app.addEventListener("submit",function(e){e.preventDefault();var c=EN(document.getElementById("c").value).replace(/\D/g,"");
  if(c.length!==5){err="الكود 5 أرقام";return form()}err="";full();wake();history.replaceState(null,"","#"+c);connect(c)});
app.addEventListener("click",function(e){if(e.target.id==="bk"){stop();code="";v=null;try{localStorage.removeItem("tv_code")}catch(x){}history.replaceState(null,"",location.pathname+location.search);return form()}
  if(code)full()});
addEventListener("hashchange",start);
try{document.fonts.ready.then(function(){if(v&&!v.wait)draw()})}catch(e){}
addEventListener("resize",function(){if(v&&!v.wait)draw()});
function start(){
  if(typeof mqtt==="undefined"){app.innerHTML='<div class="st"><h1 class="o">ما قدرنا نحمّل الشاشة</h1><p>حدّث الصفحة.</p></div>';return}
  var h=location.hash.replace(/\D/g,""),s=null;try{s=JSON.parse(localStorage.getItem("tv_code"))}catch(e){}
  if(h.length!==5&&s&&Date.now()-s.t<6*3600e3)h=s.c;
  if(h.length===5){if(h!==code){wake();connect(h)}}else form()}
start();
})();
