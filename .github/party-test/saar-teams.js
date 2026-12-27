// خمّن السعر بالفريقين: التقسيم، وجمع نقاط الفريق، والرجوع لنفس الفريق، وشاشة العرض، والجَمعة بفرق ثابتة.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/saar-teams.js [مجلد الصور]   (ONLY=room أو ONLY=party لجزء واحد)
const {chromium}=require("playwright"),OUT=process.argv[2]||"",Q="?broker="+encodeURIComponent("ws://localhost:9991"),B="http://localhost:8765/";
const src=require("fs").readFileSync(__dirname+"/../../saar/index.html","utf8"),QS=new Function(src.slice(src.indexOf("const QS=["),src.indexOf("const NS="))+";return QS")();let bad=0;
const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)bad++},w=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const br=await chromium.launch();try{
  const mk=async(n,vp)=>{const c=await br.newContext({viewport:vp||{width:390,height:844}});await c.addInitScript(()=>Object.defineProperty(window,"ROOMS_URL",{get:()=>"ws://localhost:99",set(){}}));const p=await c.newPage();p._n=n;p._rx=[];p.setDefaultTimeout(15000);p.on("pageerror",e=>ok(0,"خطأ "+n+": "+e.message));p.on("websocket",s=>s.on("framereceived",f=>p._rx.push(String(f.payload))));return p};
  const shot=async(p,n,full)=>{if(OUT)await p.screenshot({path:`${OUT}/${n}.png`,fullPage:!!full})};
  const H=p=>p.evaluate(()=>JSON.parse(localStorage.getItem("pr_host")));
  const ph=(h,x,r)=>h.waitForFunction(([x,r])=>{const H=JSON.parse(localStorage.getItem("pr_host"));return H.phase===x&&(!r||H.round===r)},[x,r]);
  const fits=async(p,n)=>ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"بدون تمرير جانبي: "+n+" "+p._n);
  const join=async(p,code)=>{await p.goto(B+"saar/"+Q+"#"+code);await p.fill("#inName",p._n);await p.click("#bGo")};
  const guess=async(p,v)=>{await p.fill("#inAns",String(v));await p.click("#fAns .go")};
  if(process.env.ONLY!=="party"){
  const h=await mk("نواف"),a=await mk("سعد"),b=await mk("ريم",{width:320,height:568}),c=await mk("عبدالرحمن الطويل"),P=[h,a,b,c];
  await h.goto(B+"saar/"+Q);await h.click("#bCreate");await h.fill("#inName","نواف");await h.click("#fCreate button[type=submit]");const code=(await h.textContent(".code")).trim();
  await h.click("[data-mode=teams]");ok(await h.locator("#bStart").isDisabled()&&/لاعبين اثنين/.test(await h.textContent("#app")),"لاعب واحد ما يقدر يبدأ");
  for(const p of P.slice(1))await join(p,code);await h.waitForFunction(()=>JSON.parse(localStorage.getItem("pr_host")).players.length===4);
  let s=await H(h);ok([0,1].every(t=>s.players.filter(x=>x.team===t).length===2),"اللي يدخلون يتوزعون بالتساوي");
  const id=n=>s.players.find(x=>x.name===n).pid,tOf=n=>s.players.find(x=>x.name===n).team;
  // نواف وسعد مع بعض: كل واحد ينقل نفسه
  await a.waitForSelector(".tms");ok(await a.locator(".tms button:enabled").count()===1,"اللاعب ينقل نفسه بس");
  while(new Set(["نواف","سعد"].map(tOf)).size>1){await a.click(".tms button:enabled");await w(700);s=await H(h)}
  for(const n of ["ريم","عبدالرحمن الطويل"])if(tOf(n)===tOf("نواف")){await h.click(`[data-team="${id(n)}"]`);await w(300);s=await H(h)}
  ok(tOf("نواف")===tOf("سعد")&&tOf("ريم")===tOf("عبدالرحمن الطويل")&&tOf("ريم")!==tOf("سعد"),"التقسيم باليد يشتغل");
  // فريق فاضي يمنع البداية
  for(const n of ["ريم","عبدالرحمن الطويل"])await h.click(`[data-team="${id(n)}"]`);ok(await h.locator("#bStart").isDisabled(),"فريق فاضي: ما يبدأ");
  for(const n of ["ريم","عبدالرحمن الطويل"])await h.click(`[data-team="${id(n)}"]`);
  await h.click("[data-tv=on]");const tc=(await h.textContent(".tvc .n")).trim(),t=await mk("الشاشة",{width:1920,height:1080});await t.goto(B+"tv/"+Q+"#"+tc);await t.waitForSelector(".te");
  const tfit=async n=>{const r=await t.evaluate(()=>[".mn",".sd"].filter(s=>{const e=document.querySelector(s);return e&&(e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3)}));ok(!r.length&&!/undefined|NaN|\[object|[٠-٩]/.test(await t.innerText("body")),"الشاشة مرتبة: "+n+" "+r)};
  await w(700);await shot(h,"1-lobby",1);await shot(b,"1-lobby-320",1);await shot(t,"1-tv");await tfit("اللوبي");for(const p of P)await fits(p,"اللوبي");
  await h.click('[data-cfg=total][data-v="5"]');await h.click('[data-cfg=dur][data-v="0"]');await h.click("#bStart");
  const A=tOf("نواف"),want=[0,0];
  for(let r=1;r<=2;r++){await ph(h,"answer",r);s=await H(h);await b.waitForFunction(r=>new RegExp("السؤال "+r).test(document.body.innerText),r);
    if(r===1){await h.click("#bSwap");await w(500);s=await H(h)}
    const price=QS[s.q][2];await w(500);await shot(b,"2-ask-320");await shot(h,"2-ask");
    if(r===1){const y=await b.evaluate(()=>{const e=document.querySelector("#fAns .go").getBoundingClientRect();return[e.bottom,innerHeight]});console.log("  زر التثبيت بشاشة 320×568:",y.join(" / "));}
    // نواف بالضبط (3+3)، ريم الثانية، سعد الثالث، عبدالرحمن بعيد مرة
    const n0=t._rx.length;await guess(h,price);await guess(b,+(price*1.2).toFixed(2));await guess(a,+(price*1.4).toFixed(2));await w(600);
    if(r===2){await a.evaluate(()=>location.reload());await a.waitForSelector(".mine");}
    await shot(t,"2-tv");await tfit("السؤال");ok(await t.locator(".te li.y").count()===3,"الشاشة: 3 خمّنوا داخل فرقهم");
    ok(!t._rx.slice(n0).some(x=>x.includes(String(+(price*1.4).toFixed(2)))),"ولا تخمين وصل للشاشة قبل الكشف");
    await guess(c,price*50+7);await ph(h,"reveal",r);s=await H(h);want[A]+=7;want[1-A]+=2;
    ok(s.ts.join()===want.join()&&s.td[A]===7&&s.td[1-A]===2,`السؤال ${r}: مجموع الفريقين ${s.ts} والمتوقع ${want}`);
    await w(900);ok(await t.locator("[data-late]").evaluate(e=>getComputedStyle(e).visibility)==="hidden","النقاط مخفية على الشاشة لين يوقف السعر");
    await w(3600);await shot(h,"3-reveal",1);await shot(b,"3-reveal-320",1);await shot(t,"3-tv");await tfit("الكشف");for(const p of P)await fits(p,"الكشف");
    ok(await t.locator(".te").count()===2&&await t.locator(".ps .p").count()===4,"الشاشة: الفريقين فوق الترتيب");await h.click("#bNext")}
  // المضيف طلّعهم ورجعوا بالكود: نفس الفريق، حتى لو فريقه مو الأصغر
  await ph(h,"answer",3);await w(500);for(const n of ["عبدالرحمن الطويل","ريم"]){const q=`[data-kick="${id(n)}"]`;await h.click(q);await h.click(q);await w(500)}s=await H(h);ok(s.players.length===2,"طلعوا اثنين");
  for(const p of [b,c]){await p.click("#bJoin");await p.fill("#inCode",code);await p.fill("#inName",p._n);await p.click("#bGo")}await h.waitForFunction(()=>JSON.parse(localStorage.getItem("pr_host")).players.length===4);s=await H(h);ok(tOf("ريم")===1-A&&tOf("عبدالرحمن الطويل")===1-A&&s.ts.join()===want.join(),"رجعوا لنفس فريقهم والنقاط محفوظة");
  await h.click("#bFinish");await h.click("#bFinish");await ph(h,"done");await w(1800);await shot(h,"4-done",1);await shot(t,"4-tv");await tfit("الفوز");for(const p of P)await fits(p,"الفوز");
  ok(/فاز/.test(await b.textContent(".lk-win"))&&/نواف/.test(await b.textContent(".lk-win .s"))&&/سعد/.test(await b.textContent(".lk-win .s")),"شاشة الفوز باسم الفريق ولاعبينه");
  // فردي مثل قبل
  await h.click("#bAgain");await h.click("[data-mode=solo]");ok(!await h.locator(".tms").count(),"فردي: بدون فرق");await h.click("#bStart");await ph(h,"answer",1);await w(400);
  ok(!await h.locator(".vsb,.tdot,.lk-av.tm").count(),"فردي: بدون نقاط فرق");for(const p of P)await guess(p,10);await ph(h,"reveal",1);await w(4200);s=await H(h);ok(s.ts.join()==="0,0"&&Object.keys(s.scores).length===4,"فردي: النقاط لكل واحد");await shot(t,"5-tv-solo");await shot(h,"5-solo",1);
  for(const p of [...P,t])await p.context().close()}

  /* ---------- الجَمعة بفرق ثابتة ---------- */
  if(process.env.ONLY!=="room"){let s;const g=await mk("نواف"),x=await mk("سعد"),y=await mk("ريم");await g.goto(B+"party/"+Q);await g.click("#bNew");await g.fill("#inName","نواف");await g.click("#fCreate button.go");const pc=(await g.textContent(".ticket .code")).trim();
  for(const p of [x,y]){await p.goto(B+"party/"+Q+"#"+pc);await p.fill("#inName",p._n);await p.click("#fJoin button.go")}
  await g.waitForFunction(()=>JSON.parse(localStorage.getItem("pt_host")).players.length===3);await g.click("#bLgOn");await g.click("#bLgLock");await g.click("#bLgLock");await w(500);
  await g.click("[data-g=saar]");await g.waitForURL("**/saar/**");const hw=await g.waitForSelector(".pt-how .go",{timeout:4000}).catch(()=>null);if(hw)await hw.click();
  await g.waitForFunction(()=>{const H=JSON.parse(localStorage.getItem("pr_host"));return H&&H.players.length===3&&H.phase==="lobby"},null,{timeout:30000});await w(800);s=await H(g);
  const L=(await g.evaluate(()=>JSON.parse(localStorage.getItem("pt_host")))).league.teams;ok(s.mode==="teams"&&s.players.every(p=>p.team===L[p.pid]),"الجَمعة: تبدأ فريقين وبنفس فرق الجَمعة");await shot(g,"6-party",1);
  await g.click("#bStart");await ph(g,"answer",1);const pr=QS[(await H(g)).q][2];for(const p of [x,y]){await p.click(".pt-how .go",{timeout:2500}).catch(()=>{})}
  await guess(g,pr);await guess(x,pr*1.3);await guess(y,pr*1.5);await ph(g,"reveal",1);s=await H(g);const R=await g.evaluate(()=>JSON.parse(localStorage.getItem("pt_res")));
  ok(R.r.kind==="team"&&R.r.t.join()===s.ts.join()&&s.ts[0]+s.ts[1]===9,"الجَمعة: النتيجة تنحسب للفريق "+s.ts)}
}catch(e){ok(0,e.message.slice(0,500))}await br.close();console.log(bad?bad+" غلط":"كل شي نجح");process.exit(bad?1:0)})()
