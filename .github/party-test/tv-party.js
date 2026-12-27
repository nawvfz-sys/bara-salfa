// شاشة العرض مع الجَمعة: كود واحد على التلفزيون، ينتقل من الجَمعة للعبة ويرجع ويكمل للعبة الثانية.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/tv-party.js [مجلد الصور]
const {chromium}=require("playwright");const OUT=process.argv[2]||"",Q="?broker="+encodeURIComponent("ws://localhost:9991"),B="http://localhost:8765/";let bad=0;
const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)bad++},w=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const br=await chromium.launch();try{
  const mk=async(vp,n)=>{const c=await br.newContext({viewport:vp});await c.addInitScript(()=>Object.defineProperty(window,"ROOMS_URL",{get:()=>"ws://localhost:99",set(){}}));const p=await c.newPage();p.setDefaultTimeout(15000);p.on("pageerror",e=>ok(0,"خطأ "+n+": "+e.message));return p};
  const ph={width:390,height:844},h=await mk(ph,"المضيف"),a=await mk(ph,"سعد"),d=await mk(ph,"ريم"),t=await mk({width:1280,height:720},"الشاشة");
  await h.goto(B+"party/"+Q);await h.click("#bNew");await h.fill("#inName","نواف");await h.click("#fCreate button.go");const code=(await h.textContent(".ticket .code")).trim();
  const join=async(p,n)=>{await p.goto(B+"party/"+Q+"#"+code);await p.fill("#inName",n);await p.click("#fJoin button.go")};
  await h.click("[data-tv=on]");const c=(await h.textContent(".tvc .n")).trim();ok(c.length===5,"زر التلفزيون في الجَمعة، والكود "+c);
  await t.goto(B+"tv/"+Q+"#"+c);await t.waitForSelector(".mn");await Promise.all([join(a,"سعد"),join(d,"ريم")]);
  const see=(x,m,ms)=>t.waitForFunction(x=>document.body.innerText.includes(x),x,{timeout:ms||20000}).then(()=>ok(1,m),async()=>ok(0,m+" | "+(await t.innerText("body")).replace(/\s+/g," ").slice(0,200)));
  const shot=async(p,n)=>{if(OUT){await w(700);await p.screenshot({path:`${OUT}/party-${n}.jpg`,type:"jpeg",quality:80})}};
  await see("ريم","اللي دخلوا الجَمعة يطلعون على الشاشة");ok((await t.innerText("body")).includes(code),"كود الجَمعة على الشاشة");await shot(t,"1");await h.evaluate(()=>scrollTo(0,250));await shot(h,"host");
  const game=async(id,name,btn,seen)=>{await h.click(`[data-g=${id}]`);await see(name,"الشاشة لحقت لعبة "+name);await h.waitForURL("**/"+id+"/**");await shot(t,id+"-a");
    await h.waitForSelector(".tvc");ok(1,"بطاقة الشاشة موجودة داخل "+name);await shot(h,id+"-host");
    const x=await h.$(".pt-how .go");if(x)await x.click();await h.waitForFunction(b=>{const e=document.querySelector(b);return e&&!e.disabled},btn);await w(800);await h.click(btn);await see(seen,name+" تشتغل على الشاشة");await shot(t,id+"-b")};
  const back=async()=>{await h.click(".pt-bar button");await h.click(".pt-bar button");const y=await h.waitForSelector("[data-a=no]",{timeout:1500}).catch(()=>null);if(y)await y.click();await h.waitForURL("**/party/**");await see("كود الجَمعة","رجعت الشاشة للجَمعة")};
  await game("saar","خمّن السعر","#bStart","السؤال 1");await back();
  await game("bara","الدخيل",'[data-cat="0"]',"سولفوا");
  ok(!(await t.innerText("body")).includes("أنت"),"ولا دور على الشاشة");
  await h.click("[data-tv=off]");await see("المضيف طفى الشاشة","انطفت من داخل اللعبة");
  await h.click(".pt-bar button");await h.click(".pt-bar button");await h.waitForURL("**/party/**");await h.waitForSelector("[data-tv=on]");await w(1500);ok(await h.$("[data-tv=on]"),"تبقى مطفية بعد الرجوع للجَمعة");
  // النتيجة التراكمية، ثم المضيف يسلّم الجَمعة ويطلع والشاشة تكمل
  await h.click("[data-tv=on]");await see("سعد","انفتحت مرة ثانية بنفس الكود");
  await h.click("#bLgOn");await h.click("#bLgLock");await h.click("#bLgLock");await see("النتيجة التراكمية","فرق الجَمعة على الشاشة");await shot(t,"league");
  await h.click("#bFinal");await see("نتيجة السهرة","النتيجة النهائية على الشاشة");await shot(t,"final");await h.click("#bFinalBack");await see("كود الجَمعة","كمّلوا اللعب");
  await h.click("#bGiveOut");await h.click("[role=dialog] [data-p]");await w(4000);const nh=(await a.$(".tvc"))?a:d;ok(await nh.$(".tvc"),"المضيف الجديد عنده الشاشة");
  await nh.click("[data-g=saar]");await see("خمّن السعر","الشاشة كملت مع المضيف الجديد",25000);
}catch(e){ok(0,e.message.slice(0,400))}await br.close();console.log(bad?bad+" غلط":"كل شي نجح");process.exit(bad?1:0)})()
