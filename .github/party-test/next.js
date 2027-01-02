// «وش تلعبون بعدها؟» بجوالات حقيقية: غرفة عادية تخلص، المضيف يضغط لعبة، والكل ينتقل لها بدون كود. وبعدها من داخل الجَمعة، و«كل الألعاب»، وجوال كان مقفول.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/next.js <مجلد الصور أو -> [لعبة …]
const {chromium}=require('playwright');
const S=encodeURIComponent("ws://localhost:9991"),Q="?broker="+S+"&pbroker="+S,base="http://localhost:8765/",OUT=process.argv[2]&&process.argv[2]!=="-"?process.argv[2]:"";
const GAMES={sabbaq:["sq","done"],saar:["pr","done"],mafia:["mf","over"]}; // شبكة room.js، وشبكتها الخاصة، وأدوار سرية
const NAMES=["نواف","سعد","ريم","فهد"],w=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;
async function run(br,id){
  const [key,end]=GAMES[id],own=id!=="sabbaq",log=[],ok=(c,m)=>{if(!c)fails++;log.push((c?"  ✓ ":"  ✗ ")+m)},P=[];
  try{
    for(const n of NAMES){const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:OUT?2:1});await c.addInitScript(()=>Object.defineProperty(window,"ROOMS_URL",{get:()=>"ws://localhost:99",set(){}}));
      const p=await c.newPage();p.setDefaultTimeout(20000);p.on("pageerror",e=>ok(0,n+": "+e.message));p._n=n;P.push(p)}
    const [h,...R]=P,late=R[2],until=async(f,ms=25000)=>{for(const t=Date.now();Date.now()-t<ms;await w(200))if(await f().catch(()=>0))return true;return false};
    const seg=p=>new URL(p.url()).pathname.split("/").filter(Boolean).pop(),inRoom=p=>p.evaluate(()=>{const r=window.Live&&Live.room();return r?Live.people().map(x=>x.n).sort().join():""});
    const all=async(ps,g)=>{const want=ps.map(p=>p._n).sort().join();for(const p of ps)if(seg(p)!==g||await inRoom(p)!==want)return false;return true};
    // الجولة نفسها تختبرها tv-games.js، هنا نوصل للنهاية على طول
    const finish=async()=>{await h.evaluate(()=>{const b=document.querySelector(".pt-how .go");b&&b.click()});if(await h.$("[data-h=start]")){await h.click("[data-h=start]");await h.waitForFunction(()=>Live.room().H.phase!=="lobby")}await h.evaluate(e=>{const r=Live.room();if(r.H.phase!==undefined){r.H.phase=e.end;if(e.id==="saar")r.H.round=r.H.total;if(e.id==="mafia")Object.assign(r.H,{winner:"town",win:"town"});r.commit()}},{end:GAMES[seg(h)]?GAMES[seg(h)][1]:"done",id:seg(h)})};
    await h.goto(base+id+"/"+Q);await h.click(own?"#bCreate":"[data-h=create]");await h.fill("#inName",h._n);await h.click(own?"#fCreate button[type=submit]":"form button.go");const code=(await h.textContent(".code")).trim();
    for(const p of R){await p.goto(base+id+"/"+Q+"#"+code);await p.fill("#inName",p._n);await p.click(own?"#fJoin button[type=submit]":"form button.go")}
    ok(await until(()=>all(P,id)),"4 في الغرفة");
    ok(!await h.$(".pt-next"),"ما يطلع قبل ما تخلص");
    await finish();await h.waitForSelector(".pt-next");
    ok(!await R[0].$(".pt-next"),"يطلع للمضيف بس");
    if(OUT){await w(900);await (await h.$(".pt-next")).scrollIntoViewIfNeeded();await h.screenshot({path:`${OUT}/next-${id}.png`,fullPage:true})}
    ok(await h.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"بدون تمرير جانبي");
    // جوال مقفول وقت النقل
    const back=late.url();await late.goto("about:blank");await w(300);
    // نختار لعبة على room.js عشان نقدر ننهيها بنفس الطريقة
    await h.evaluate(()=>{document.querySelector(".pt-next [data-nx]").dataset.nx="qaddir"});await h.click('.pt-next [data-nx=qaddir]');
    ok(await until(()=>all([h,R[0],R[1]],"qaddir")),"انتقلوا كلهم بدون كود، والأسماء نفسها");
    ok(await h.evaluate(k=>!localStorage.getItem(k+"_host")&&!localStorage.getItem(k+"_last"),key),"الغرفة القديمة ما بقت محفوظة عند المضيف");
    await late.goto(back.split("#")[0]);
    ok(await until(()=>all(P,"qaddir"),35000),"واللي جواله كان مقفول لحقهم");
    // من داخل الجَمعة
    await h.waitForFunction(()=>Party.state.phase==="game");await finish();await h.waitForSelector(".pt-next");
    ok(!(await h.$$eval(".pt-next .ng [data-nx]",b=>b.map(x=>x.dataset.nx))).some(x=>x===id||x==="qaddir"),"ما نقترح اللي لعبوه");
    await h.evaluate(()=>{document.querySelector(".pt-next [data-nx]").dataset.nx="daqqiq"});await h.click('.pt-next [data-nx=daqqiq]');
    ok(await until(()=>all(P,"daqqiq"),35000),"ومن داخل الجَمعة انتقلوا للي بعدها");
    // كل الألعاب
    await h.waitForFunction(()=>Party.state.phase==="game");await finish();await h.click('.pt-next .al');
    ok(await until(async()=>{for(const p of P)if(seg(p)!=="party"||await p.evaluate(()=>Party.state.players.length)!==4)return false;return true}),"«كل الألعاب» رجعتهم كلهم للجَمعة");
    if(OUT)await h.screenshot({path:`${OUT}/next-${id}-party.png`});
  }catch(e){fails++;log.push("  ✗ توقف: "+e.message.slice(0,300));if(OUT)await P[0].screenshot({path:`${OUT}/next-${id}-stuck.png`}).catch(()=>{})}
  console.log(id+"\n"+log.join("\n"));await Promise.all(P.map(p=>p.context().close()))}
(async()=>{const br=await chromium.launch(),q=process.argv.slice(3);if(!q.length)q.push(...Object.keys(GAMES));
  while(q.length)await run(br,q.shift());await br.close();console.log(fails?`\n${fails} غلط`:"\nكله تمام");process.exit(fails?1:0)})();
