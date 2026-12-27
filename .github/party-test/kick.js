// الطرد من الجَمعة بجوالات حقيقية: المضيف يطرد من نص اللعبة، فيطلع اللاعب من اللعبة والجَمعة سوا وما يرجع لحاله، ويرجع لو كتب الكود. ومن صفحة الجَمعة واللعبة شغالة بعد.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/kick.js <مجلد الصور أو -> [لعبة …]
const {chromium}=require('playwright');
const S=encodeURIComponent("ws://localhost:9991"),Q="?broker="+S+"&pbroker="+S,base="http://localhost:8765/",OUT=process.argv[2]&&process.argv[2]!=="-"?process.argv[2]:"";
const GAMES={bara:["bs",'[data-cat="0"]'],saar:["pr","#bStart"],mafia:["mf","#bStart","#bSuggest"],sabbaq:["sq","[data-h=start]"],laffiq:["lf","[data-h=start]"],sitmiya:["b6","#bStart"]};
const NAMES=["نواف","سعد","ريم","فهد","نورة","خالد"],w=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;
async function run(br,id){
  const [key,start,pre]=GAMES[id],log=[],ok=(c,m)=>{if(!c)fails++;log.push((c?"  ✓ ":"  ✗ ")+m)},P=[];
  try{
  for(const n of NAMES){const c=await br.newContext({viewport:{width:390,height:844}});await c.addInitScript(()=>Object.defineProperty(window,"ROOMS_URL",{get:()=>"ws://localhost:99",set(){}}));
    const p=await c.newPage();p.setDefaultTimeout(20000);p.on("pageerror",e=>ok(0,n+": "+e.message));p._n=n;P.push(p)}
  const h=P[0],ls=k=>h.evaluate(k=>JSON.parse(localStorage.getItem(k)||"null"),k),names=async k=>((await ls(k)).players||[]).map(x=>x.name),inG=async p=>(await names(key+"_host")).includes(p._n),inP=async p=>(await names("pt_host")).includes(p._n);
  const until=async(f,ms=15000)=>{for(const t=Date.now();Date.now()-t<ms;await w(200))if(await f())return true;return false};
  await h.goto(base+"party/"+Q);await h.click("#bNew");await h.fill("#inName",h._n);await h.click("#fCreate button[type=submit]");const code=(await h.textContent(".code")).trim();
  const join=async p=>{await p.fill("#inName",p._n);await p.click("#fJoin button[type=submit]")};
  for(const p of P.slice(1)){await p.goto(base+"party/"+Q+"#"+code);await join(p)}
  ok(await until(async()=>(await names("pt_host")).length===6),"6 في الجَمعة");
  await h.click(`[data-g="${id}"]`);await h.waitForURL("**/"+id+"/**");ok(await until(async()=>((await ls(key+"_host"))||{players:[]}).players.length===6,30000),"6 داخل اللعبة");
  const how=()=>h.evaluate(()=>{const b=document.querySelector(".pt-how .go");b&&b.click()});await w(500);await how();
  if(pre)await h.click(pre);await h.click(start);await h.waitForSelector("[data-lv-kick]");
  // طرد من نص اللعبة
  const v=P[2];await h.click("[data-lv-kick]");const btn=p=>h.locator(`[role=dialog] [aria-label="اطرد ${p._n}"]`),row=btn(v);if(OUT)await h.screenshot({path:`${OUT}/party-${id}-1.png`});
  await row.click();if(OUT)await h.screenshot({path:`${OUT}/party-${id}-2.png`});ok(await inG(v),"ضغطة وحدة ما تطرد");await row.click();
  ok(!await inG(v)&&!await inP(v),"طلع من اللعبة والجَمعة سوا");
  ok(await v.waitForURL(/\/party\//).then(()=>1,()=>0)&&await v.waitForSelector("#bJoin").then(()=>1,()=>0),"جواله راح لبداية الجَمعة");
  ok(/طلّعك/.test(await v.textContent("body")),"قلنا له إن المضيف طلّعه");if(OUT)await v.screenshot({path:`${OUT}/party-${id}-out.png`});
  await v.reload();await w(6000);ok(!await inG(v)&&!await inP(v)&&/\/party\//.test(v.url()),"حدّث الصفحة وانتظر، وما رجع لحاله");
  ok((await names(key+"_host")).length===5,"الباقين كلهم في اللعبة");if(OUT)await h.screenshot({path:`${OUT}/party-${id}-3.png`});
  // المضيف يحدّث، وبعدها أول شي يسويه طرد
  await h.reload();await h.waitForSelector("[data-lv-kick]");await h.click("[data-lv-kick]");const u=P[5],r2=btn(u);await r2.click();await r2.click();
  ok(await until(async()=>!await inG(u)&&!await inP(u),4000),"طرد بعد تحديث صفحة المضيف");
  // كتب الكود من جديد: يرجع
  await v.click("#bJoin");await v.fill("#inCode",code);await join(v);ok(await until(async()=>await inP(v)&&await inG(v),25000),"كتب الكود ورجع للجَمعة واللعبة");
  await w(3000);ok(await inP(v)&&await inG(v),"وبقى فيها");
  // من صفحة الجَمعة واللعبة شغالة
  const x=P[1];await h.goto(base+"party/"+Q+"#"+code);const li=h.locator(".list li",{hasText:x._n}).locator("[data-kick]");await li.click();await li.click();
  ok(await until(async()=>!await inP(x),3000),"طرد من صفحة الجَمعة");ok(await x.waitForSelector("#bJoin").then(()=>1,()=>0),"طلع من اللعبة");
  await h.click("#bBackGame");await h.waitForURL("**/"+id+"/**");ok(await until(async()=>!await inG(x),12000),"وانشال من اللعبة لما رجع لها المضيف");
  }catch(e){fails++;log.push("  ✗ توقف: "+e.message.slice(0,300));if(OUT)await P[0].screenshot({path:`${OUT}/party-${id}-stuck.png`}).catch(()=>{})}
  console.log(id+"\n"+log.join("\n"));await Promise.all(P.map(p=>p.context().close()))}
(async()=>{const br=await chromium.launch(),q=process.argv.slice(3);if(!q.length)q.push(...Object.keys(GAMES));
  await Promise.all([0,1].map(async()=>{while(q.length)await run(br,q.shift())}));await br.close();console.log(fails?`\n${fails} غلط`:"\nكله تمام");process.exit(fails?1:0)})();
