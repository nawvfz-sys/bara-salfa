/* شاشة العرض: تستقبل من المضيف اللي يجوز للكل يشوفه بس (shared/tv.js) وترسمه كبير. ما تدخل غرفة اللعبة، وكل اللي يوصلها نص ينتظف قبل ينعرض.
   مكتوبة بدون ?. و?? لأن متصفحات التلفزيون قديمة. */
(function(){
"use strict";
var NS=/\.workers\.dev$/.test(location.hostname)?"estv/v9/":"estv/v1/";
var Q=new URLSearchParams(location.search);
var BROKERS=Q.get("broker")?[Q.get("broker")]:["route:hosted","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
// اسم اللعبة ولونها ومشهدها. اللعبة اللي مو هنا ما تنعرض
var GAMES={
  saar:{n:"خمّن السعر",c:"#148a5b",a:"shared/card-art/saar",w:"shared/look-art/saar_win"},
  mafia:{n:"المافيا",c:"#7c1f2b",a:"shared/card-art/mafia",w:"shared/look-art/mafia_win"}
};
var app=document.getElementById("tv"),clients=[],code="",v=null,last={},heard=0,dl=0,sceneAt=0,scene="",prev={},rollT=0,err="",tried=0,shell="",hiT=0,offAt=0;
function EN(s){return String(s==null?"":s).replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)})}
function esc(s){return EN(s).slice(0,400).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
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
  heard=Date.now();if(!v||v.wait!==m.wait||v.g!==m.g)prev={};v=m;dl=m.ms>0?Date.now()+m.ms:0;draw()}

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
  var l=arr(v.rows,20);if(!l.length)return"";var two=l.length>7,many=l.length>14;
  return'<ul class="ps" style="--c:'+(two?2:1)+";--f:"+(many?2.7:two?3:4.2)+";--n:"+(many?1.4:two?1.5:2)+";--g:"+(many?.6:.8)+'">'+l.map(function(p){return'<li class="p '+(p.hi?"hi":"")+'">'+face(p)+'<div><div class="nm">'+esc(p.n)+"</div>"+(p.x?"<small>"+esc(p.x)+"</small>":"")+'</div><span class="v">'+esc(p.v)+"</span></li>"}).join("")+"</ul>"}
function big(t){var n=String(t||"").length;return'<div class="big" style="--fs:'+(n>70?3.4:n>40?4.4:n>22?5.4:6.6)+'">'+esc(t)+"</div>"}
function lobby(){
  var a="";try{var u=new URL(v.url);if(u.origin===location.origin){var q=qrcode(0,"M");q.addData(u.href);q.make();var n=q.getModuleCount(),d="",x,y;
    for(y=0;y<n;y++)for(x=0;x<n;x++)if(q.isDark(y,x))d+="M"+(x+3)+" "+(y+3)+"h1v1h-1z";
    a='<div class="qr"><svg viewBox="0 0 '+(n+6)+" "+(n+6)+'" shape-rendering="crispEdges"><path d="'+d+'"/></svg></div>'}}catch(e){}
  return'<div class="jn">'+a+'<div><p>صوّروا المربع، أو افتحوا</p><p class="ad">'+esc(location.host.replace(/^www\./,""))+'</p><p>واكتبوا كود الغرفة</p><div class="cd">'+esc(v.code)+"</div></div></div>"+(v.sub?'<p class="sub">'+esc(v.sub)+"</p>":"")}
function win(){
  var w=v.win,l=arr(w.pod,3),C=["#d99a10","#2f6fe2","#1f8f52"],o=l.length===3?[l[1],l[0],l[2]]:l,top=l.length?Math.max(1,+l[0].v||0):1;
  return big(w.t)+(w.s?'<p class="sub">'+esc(w.s)+"</p>":"")+(l.length?'<div class="pod">'+o.map(function(p){var i=l.indexOf(p);return"<div>"+face(p)+'<div class="b" style="--h:'+(9+Math.max(0,+p.v||0)/top*7).toFixed(1)+";--b:"+C[i]+'">'+num(p.v)+"<span>"+esc(p.n)+"</span></div></div>"}).join("")+"</div>":pic(w.art,"art"))}
function main(){
  if(v.win)return win();if(v.join)return lobby();
  var h=(v.kick?'<div class="kick">'+esc(v.kick)+"</div>":"")+(v.big?big(v.big):"")+(v.sub?'<p class="sub">'+esc(v.sub)+"</p>":"")+pic(v.img,"pic");
  arr(v.lines,5).forEach(function(t){h+='<p class="ln">'+esc(t)+"</p>"});
  if(v.price)h+='<div class="price"><span data-pr>'+esc(v.price.v)+"</span><small>"+esc(v.price.u)+"</small></div>";
  var b=arr(v.bars,12);if(b.length){var mx=Math.max.apply(null,b.map(function(x){return+x.v||0}).concat(1));
    h+='<div class="bars">'+b.map(function(x){return'<div class="bar '+(x.hi?"hi":"")+'"><b>'+esc(x.n)+'</b><i style="width:'+Math.round((+x.v||0)/mx*100)+'%"></i>'+num(x.v)+"</div>"}).join("")+"</div>"}
  if(v.cnt)h+='<div class="cnt">'+esc(v.cnt[2])+" "+num(v.cnt[0])+" من "+num(v.cnt[1])+"</div>";
  if(dl)h+='<div class="tm"><b class="num" data-t></b><div><i data-b></i></div></div>';
  return h}
function draw(){
  if(!code)return form();
  if(!v||v.wait){scene="";
    return put("w"+(v?1:0)+(v&&v.off?1:0),'<div class="st"><h1 class="o">'+(v?"ننتظر اللعبة الجاية":"ننتظر المضيف")+"</h1><p>"+(v&&v.off?"المضيف طفى الشاشة.":v?"أول ما يفتح المضيف لعبة، تطلع هنا لحالها.":"خلّ المضيف يفتح الغرفة ويضغط «📺 اعرضوا اللعبة على التلفزيون»، وتأكدوا إن الكود "+num(code)+" هو كود الشاشة اللي عنده.")+'</p><button id="bk">غيّر الكود</button></div>')}
  var g=GAMES[v.g],key=v.g+"|"+v.k,fresh=key!==scene;if(fresh){scene=key;sceneAt=Date.now();clearInterval(rollT)}
  app.style.setProperty("--hc",g.c);
  var wait=v.price&&v.price.wait?Math.max(0,Math.min(9000,+v.price.wait)-(Date.now()-sceneAt)):0;
  var side=v.rows?'<div data-late'+(wait?' style="visibility:hidden"':"")+">"+rows()+"</div>":people(),bg=v.bg||g.a;
  // الخلفية والإطار ما ينرسمون من جديد إلا لو تغيّر المشهد، عشان ما ترمش الشاشة
  if(fresh||shell!=="g"){shell="g";app.innerHTML=pic(bg,"bgi")+'<div class="shade"></div><div class="fr in"><div class="hd"></div><div class="bd"><section class="mn"></section><aside class="sd"></aside></div></div>'}
  var $=function(s){return app.querySelector(s)};
  $(".hd").innerHTML='<h1 class="o">'+esc(g.n)+"</h1>"+(v.tag?'<span class="pill tg">'+esc(v.tag)+"</span>":"<i></i>")+'<i class="sp"></i>'+(v.join||!v.code?"<i></i>":'<span class="pill">الكود '+num(v.code)+"</span>");
  $(".bd").className="bd"+(side?"":" full");$(".mn").className="mn"+(v.win?" dk wn":v.dark?" dk":"");$(".mn").innerHTML=main();$(".sd").innerHTML=side;
  tick();fit($(".mn"));fit($(".sd"));
  if(fresh&&v.win)snd("win");else if(fresh)snd("good");
  if(wait)roll(wait)}
// كلام طويل أو لعيبة كثير: نصغّر المقاس شوي شوي لين تكفي الشاشة
function fit(e){var U=Math.min(innerWidth/100,innerHeight*.017778),i;if(innerWidth<=innerHeight)U=innerWidth*.0175;e.style.removeProperty("--u");
  for(i=1;i<14&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2);i++)e.style.setProperty("--u",U*(1-i*.05)+"px")}
// السعر يلف ثم يوقف مع جوالاتهم بنفس اللحظة
function roll(ms){var end=Date.now()+ms,t=String(v.price.v),k=scene;clearInterval(rollT);
  var f=function(){var e=app.querySelector("[data-pr]"),l=app.querySelector("[data-late]");if(!e||scene!==k)return clearInterval(rollT);
    var done=Date.now()>=end;e.parentNode.className="price"+(done?"":" roll");e.textContent=done?EN(t):EN(t).replace(/\d/g,function(){return Math.random()*10|0});
    if(done){clearInterval(rollT);if(l){l.style.visibility="";l.className="late"}snd("good")}};
  rollT=setInterval(f,80);f()}
function put(k,h){if(shell===k)return;shell=k;app.innerHTML=h}
function form(){app.style.setProperty("--hc","#2f6fe2");
  put("f"+err,'<form class="st"><h1 class="o">شاشة العرض</h1><p>المضيف يضغط «📺 اعرضوا اللعبة على التلفزيون» بجواله، واكتبوا هنا الكود اللي يطلع له.</p><input id="c" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="12345" aria-label="كود الشاشة"><button>اعرض</button><p class="er">'+err+"</p></form>");
  var i=document.getElementById("c");if(i)i.focus()}
var lastS=-1;
function tick(){
  if(dl){var ms=Math.max(0,dl-Date.now()),e=app.querySelector("[data-t]"),b=app.querySelector("[data-b]"),s=Math.ceil(ms/1000);
    if(e){if(e.textContent!==String(s))e.textContent=s;b.style.width=Math.min(100,ms/(v.dur||ms||1)*100)+"%";e.parentNode.className="tm"+(s<=5?" low":"");if(s!==lastS){lastS=s;if(s<=5&&s>0)snd("tap")}}}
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
