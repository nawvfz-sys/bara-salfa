// يجرب الوهميين محليا: جوال واحد حقيقي (المضيف) والباقي وهميين، لعبة كاملة لكل لعبة.
//   npm i ws (في أي مجلد فوقه) ثم  node .github/test-bots/test.js [لعبة,لعبة] [عدد الوهميين] [مجلد الصور]
const http=require("http"),fs=require("fs"),path=require("path"),{WebSocketServer}=require("ws"),{chromium}=require("playwright");
const SITE=process.env.SITE||path.join(__dirname,"../.."),OUT=process.argv[4]||"",PORT=8770+Math.floor(Math.random()*200);
const inject=eval(fs.readFileSync(__dirname+"/worker.js","utf8").match(/^const inject=(.*);$/m)[1]);
const T={html:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",svg:"image/svg+xml",png:"image/png",webp:"image/webp",woff2:"font/woff2",jpg:"image/jpeg"};
const srv=http.createServer((q,r)=>{let p=new URL(q.url,"http://x").pathname;if(p.endsWith("/"))p+="index.html";const f=p==="/__bots.js"?__dirname+"/bots.js":path.join(SITE,p),e=p.split(".").pop();
  try{let b=fs.readFileSync(f);if(e==="html")b=inject(String(b),"localhost:"+PORT).replaceAll("wss://localhost","ws://localhost");
    if(p==="/rooms/client.js")b=String(b).replace(/const HOSTED=\[[\s\S]*?\n  \];/,'const HOSTED=[{type:"cf"}];');
    r.writeHead(200,{"content-type":T[e]||"application/octet-stream"});r.end(b)}catch(x){r.writeHead(404);r.end()}}).listen(PORT);
const match=(f,t)=>{f=f.split("/");t=t.split("/");return f.length===t.length&&f.every((x,i)=>x==="+"||x===t[i])},rooms={};
new WebSocketServer({server:srv}).on("connection",(ws,q)=>{const n=decodeURIComponent(q.url.slice(6)),R=rooms[n]=rooms[n]||{k:new Map(),s:new Set()};R.s.add(ws);ws.f=[];
  ws.on("message",raw=>{const m=JSON.parse(raw);if(m.t==="ping")ws.send('{"t":"pong"}');if(m.t==="sub"){ws.f.push(...m.f);for(const[t,p]of R.k)if(m.f.some(f=>match(f,t)))ws.send(JSON.stringify({topic:t,p}))}
    if(m.t==="pub"){if(m.r)m.p===""?R.k.delete(m.topic):R.k.set(m.topic,m.p);for(const w of R.s)if(w.f.some(f=>match(f,m.topic)))w.send(JSON.stringify({topic:m.topic,p:m.p}))}});ws.on("close",()=>R.s.delete(ws))});
const w=ms=>new Promise(r=>setTimeout(r,ms)),SEC=+process.env.SEC||150;
// المضيف يلعب بأبسط شكل: نفس مخ الوهمي ما يشتغل عنده، فنضغط عنه أزرار المضيف ونجاوب أي شي
const HOST=()=>{const app=document.querySelector("#app"),vis=e=>e.getClientRects().length&&!e.disabled,pick=l=>l[Math.floor(Math.random()*l.length)],q=s=>[...app.querySelectorAll(s)].filter(vis),on=e=>e.classList.contains("on");
  const t=q("#tapShow")[0];if(t&&!/مرة ثانية/.test(t.textContent))return t.click();
  const g={};q("[data-sel]").forEach(b=>(g[b.dataset.sel]=g[b.dataset.sel]||[]).push(b));for(const k in g)if(k!=="mode"&&!g[k].some(on))return pick(g[k]).click();
  const v=q("[data-vote]");if(v.length&&!v.some(on))return pick(v).click();
  const d={};q('[data-c="s"]').forEach(b=>(d[b.dataset.i]=d[b.dataset.i]||[]).push(b));for(const k in d)if(!d[k].some(on))return pick(d[k]).click();
  if(q("#cIn")[0]&&!q("[data-num]").some(on))return q("[data-num]")[0].click();
  if(q("#bRev")[0]===undefined&&q("[data-w]:not([data-live])").length&&!q("[data-w].sel").length&&!q("#cIn").length)return pick(q("[data-w]")).click();
  const f=q("form input")[0];if(f&&!/عدّل/.test(f.form.textContent)){const n=/numeric|decimal/.test(f.inputMode);q("form input").forEach((i,j)=>{i.value=n?"50":pick(["قلم","سيف","فيل","نهر"])+(j?"ات":"");i.dispatchEvent(new Event("input",{bubbles:true}))});return f.form.requestSubmit()}
  const st3=q('[data-c="st"][data-i="3"]')[0],ok3=q('[data-c="ok"]')[0];if(st3){if(ok3)return ok3.click();st3.click();return pick(q('[data-c="put"]')).click()}
  const o4=q('.op [data-c="o"]');if(o4.length)return pick(o4).click();
  const b=q('#bReady,#bNight,#bRev,#bNext,#bVote,#bNightGo,#bOver,#bScore,[data-h="next"],#bGo2,[data-a="ok"],[data-guess],[data-win],[data-c="a"],[data-c="send"],[data-c="put"],[data-c="ok"],[data-c="sd"],[data-c="vote"],[data-c="pal"],[data-c="bid"],[data-c="me"],[data-c="rdy"],[data-c="inc"],[data-c="right"]')[0]||(Math.random()<.12&&q("[data-pick]")[0])||(Math.random()<.06&&q("#bOk,#bStage,#bReveal,#bNone,#bFunNo")[0]);if(b)return b.click();
  const s=q("#bStart")[0],o=q("g.can")[0];if(o&&Math.random()<.2)return o.dispatchEvent(new MouseEvent("click",{bubbles:true}));
  const no=window.__started;if(s&&no)return s.click()};
(async()=>{const br=await chromium.launch({args:["--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost"]}),list=(process.argv[2]||"saar,mafia,ghadr,bara,tabiqhum,top10,qool,wala,jaras,sitmiya,talmiha,laffiq,sabbaq,kilma,mazad,talmih,jawib,qaddir,daqqiq,bain,darb").split(",");let bad=0;
 const one=async G=>{const N=+process.argv[3]||5,[game,mode]=G.split(":"),c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});let ext=[];
  await c.route(u=>u.hostname!=="localhost",r=>{if(!/fonts\./.test(r.request().url()))ext.push((r.request().frame().parentFrame()?"وهمي ":"")+r.request().url());r.abort()});
  const p=await c.newPage(),err=[];p.setDefaultTimeout(9000);p.on("pageerror",e=>err.push(e.message));p.on("console",m=>/^bot/.test(m.text())&&err.push(m.text().slice(0,200)));
  await p.goto(`http://localhost:${PORT}/${game}/`);await p.click("#bCreate,[data-h=create]");await p.fill("#inName","نواف");await p.press("#inName","Enter");await p.waitForSelector(".code");
  if(mode)await p.click(`[data-cfg=mode][data-v="${mode}"],[data-set=mode][data-v="${mode}"]`);
  await p.click("[data-b=open]");for(let i=0;i<N;i++)await p.click('[data-b=add][data-n="1"]');await p.click('[data-b=fast]');
  if(OUT)await p.screenshot({path:`${OUT}/${game}-panel.png`});await p.click("button[data-b=close]");
  await w(5500);const joined=await p.evaluate(()=>(document.querySelector("#app").innerText.match(/🤖/g)||[]).length);if(OUT)await p.screenshot({path:`${OUT}/${game}-lobby.png`});
  if(game==="talmiha"){await p.click("#bCaps").catch(()=>{})}
  if(game==="bara")await p.click("[data-cat]:not([disabled]) >> nth=1");if(game==="mafia"||game==="ghadr")await p.click("#bSuggest");
  if(game==="wazzi3"){await p.click('[data-cfg=n][data-v="5"],[data-set=n][data-v="5"]').catch(()=>{});}
  if(game==="koora")for(const k of(process.env.MODES||"quiz,xo,bid").split(","))await p.click(`[data-cfg=tog][data-v="${k}"]`);
  const st=p.locator("#bStart,[data-h=begin],[data-h=start]").first();let started=game==="bara"?1:await st.click({timeout:9000}).then(()=>1,()=>0);
  const seen=[],t0=Date.now();let done=0,stall=Date.now(),last="",shot=0,who={};
  while(started&&Date.now()-t0<SEC*1000){await p.evaluate(HOST).catch(()=>{});await w(500);
    const x=await p.evaluate(()=>{const f=[...document.querySelectorAll("#bots iframe")].map(f=>{try{const w=f.contentWindow;return w.document.querySelector("#app").innerText.replace(/\d+/g,"")}catch(e){return""}});const a=document.querySelector("#app");return{t:a.innerText,f,win:/لعبة جديدة|لوحة جديدة|ابدأ اللعبة الجاية|الجولة الجاية|جولة جديدة/.test([...a.querySelectorAll("button")].map(b=>b.innerText).join("|"))&&!a.querySelector("#dSet")}}).catch(()=>null);if(!x)continue;
    const z=x.t;if(z!==last){last=z;stall=Date.now()}if(!shot&&Date.now()-t0>9000&&OUT){shot=1;await p.screenshot({path:`${OUT}/${game}-play.png`})}
    const m=x.t.match(/.{0,20}(undefined|NaN|\[object).{0,10}/);if(m)err.push(m[0]);
    if(x.win&&Date.now()-t0>4000){done=1;break}if(Date.now()-stall>45000)break}
  const txt=await p.evaluate(()=>document.querySelector("#app").innerText.replace(/\s*\n\s*/g," / ").slice(0,260));if(OUT)await p.screenshot({path:`${OUT}/${game}-end.png`});
  const did=await p.evaluate(()=>JSON.stringify(window.__bots.did).replace(/[{}"]/g,''));const bx=ext.filter(u=>/^وهمي/.test(u));
  console.log(`${done&&joined>=N&&!err.length&&!bx.length?"✓":"✗"} ${G}: دخلوا ${joined}/${N}، ${done?"خلصت":"ما خلصت"} في ${((Date.now()-t0)/1000).toFixed(0)}ث ${[...new Set(err)].slice(0,4).join(" | ")} ${bx.slice(0,2).join(" ")}\n    ${did}${done?"":"\n    "+txt}`);if(!done||err.length)bad++;await c.close()};
 // الجَمعة، تحديث صفحة المضيف، شاشة الوهمي، طلعته، وطلعة المضيف
 const flow=async()=>{const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)bad++},c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await c.route(u=>u.hostname!=="localhost",r=>r.abort());
  const p=await c.newPage();p.setDefaultTimeout(15000);p.on("pageerror",e=>ok(0,e.message));const B=`http://localhost:${PORT}/`,frames=()=>p.locator("#bots iframe").count(),pl=k=>p.evaluate(k=>(JSON.parse(localStorage.getItem(k)||"{}").players||[]).map(x=>x.pid),k);
  const until=async(f,n=24)=>{for(let i=0;i<n;i++){if(await f().catch(()=>0))return true;await w(500)}return false},add=async n=>{await p.click("[data-b=open]");await p.click(`[data-b=add][data-n="${n}"]`);await p.click("button[data-b=close]")};
  await p.goto(B+"party/");await p.click("[data-b=open]");ok(/سوّ غرفة أول/.test(await p.textContent(".bt-sh")),"بدون غرفة يقول سوّ غرفة أول");await p.click("button[data-b=close]");
  await p.click("#bNew");await p.fill("#inName","نواف");await p.click("#fCreate button[type=submit]");await p.waitForSelector(".code");await add(5);ok(await until(async()=>(await pl("pt_host")).length===6),"5 دخلوا الجَمعة");if(OUT)await p.screenshot({path:OUT+"/party.png"});
  const ids=(await pl("pt_host")).sort().join();await p.click('[data-g="saar"]');await p.waitForURL(/\/saar\//);ok(await until(async()=>(await pl("pr_host")).length===6,40),"انتقلوا مع المضيف للعبة");
  ok((await pl("pt_host")).sort().join()===ids,"نفس اللاعبين بالجَمعة، بدون تكرار");
  const gid=(await pl("pr_host")).sort().join();await p.reload();await w(5000);ok(await until(async()=>(await pl("pr_host")).sort().join()===gid&&await frames()===5),"حدّثت الصفحة ورجعوا نفسهم");
  await p.click("[data-b=open]");await p.locator("[data-b=rm]").first().click();await p.click("button[data-b=close]");ok(await until(async()=>(await pl("pr_host")).length===5&&(await pl("pt_host")).length===5),"طلّعت واحد من اللعبة ومن الجَمعة");
  await p.click("#bStart");await w(1500);await p.click(".pt-bar button");const y=await p.$('[data-a="yes"]');if(y)await y.click();else await p.click(".pt-bar button").catch(()=>{});
  const back=await p.waitForURL(/\/party\//,{timeout:9000}).then(()=>1,()=>0);ok(back&&await until(async()=>await frames()===4&&(await pl("pt_host")).length===5),"رجعوا للجَمعة");
  await p.evaluate(()=>{localStorage.clear();sessionStorage.clear()});await p.goto(B+"saar/");await p.click("#bCreate");await p.fill("#inName","نواف");await p.press("#inName","Enter");await p.waitForSelector(".code");await add(3);ok(await until(async()=>(await pl("pr_host")).length===4),"3 في غرفة عادية");
  await p.click("[data-b=open]");await p.click('[data-b=pause]');await p.locator("[data-b=see]").first().click();await w(500);if(OUT)await p.screenshot({path:OUT+"/see.png"});await p.click("[data-b=back]");
  await p.click("#bStart");await w(1500);const fr=p.frames().find(f=>/^__bot:/.test(f.name()));await w(6000);ok(await p.evaluate(()=>Object.keys(JSON.parse(localStorage.pr_host).done||{}).length)===0,"موقّفين: محد جاوب");
  await p.click("[data-b=open]");await p.locator("[data-b=see]").first().click();await p.frameLocator("#bots iframe.bt-see").locator("#inAns").fill("77");await p.frameLocator("#bots iframe.bt-see").locator("#fAns .go").click();ok(await until(async()=>await p.evaluate(()=>Object.keys(JSON.parse(localStorage.pr_host).done||{}).length)===1),"لعبت عن واحد منهم من شاشته");await p.click("[data-b=back]");
  await p.click("[data-b=open]");await p.locator("[data-b=rm]").first().click();ok(await until(async()=>(await pl("pr_host")).length===3&&await frames()===2),"طلّعت واحد وطلع من الغرفة");await p.click("button[data-b=close]");
  await p.fill("#inAns","12");await p.click("[data-b=open]");await p.click("[data-b=pause]");await p.click("button[data-b=close]");await p.focus("#inAns");await w(5000);ok(await p.evaluate(()=>document.activeElement&&document.activeElement.id==="inAns"),"ما أخذوا الكيبورد من المضيف");
  const kk=p.locator("[data-kick]").first();if(await kk.count()){await kk.click();await w(300);const k2=p.locator("[data-kick][data-sure]").first();if(await k2.count())await k2.click();ok(await until(async()=>await frames()===1),"المضيف طلّع واحد من القائمة فاختفى")}
  const fin=p.locator("#bFinish");if(await fin.count()){await fin.click();await fin.click()}await p.click("#bEnd");await p.click("#bEnd").catch(()=>{});ok(await until(async()=>await frames()===0,30),"انتهت الغرفة فاختفوا كلهم");
  await c.close()};
 if(list[0]==="flow"){await flow().catch(e=>{bad++;console.log("✗ "+e.message.split("\n").slice(0,4).join(" "))});await br.close();process.exit(bad?1:0)}
 const qx=list.slice();await Promise.all([1,2].map(async()=>{while(qx.length){const g=qx.shift();await one(g).catch(e=>{bad++;console.log("✗ "+g+" "+e.message.split("\n").slice(0,3).join(" "))})}}));
 await br.close();process.exit(bad?1:0)})();
