// الدخيل بدخيلين و3: جوالات حقيقية، تصويت على أكثر من واحد وتغييره، كل دخيل يخمّن، والنقاط. وبعدها الجوال الواحد.
//   mkdir -p /tmp/pt2; node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/bara-n.js [مجلد الصور]
const {chromium}=require('playwright');
const URL_="http://localhost:8765/bara/?broker="+encodeURIComponent("ws://localhost:9991"),OUT=process.argv[2];
const NAMES=["نواف","سعد","عبدالرحمن","فهد","خالد","ريم","نورة"];let fails=0;
const ok=(c,m)=>{if(!c)fails++;console.log((c?"✓ ":"✗ ")+m)};
const until=async(f,m,ms=9000)=>{const t=Date.now();while(Date.now()-t<ms){if(await f())return ok(1,m);await new Promise(r=>setTimeout(r,120))}ok(0,m)};
const T=p=>p.evaluate(()=>document.querySelector("#app").innerText),noSide=async(p,m)=>ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"بدون تمرير جانبي: "+m);
async function room(br,N){
  const P=[],shot=(p,n)=>OUT&&p.screenshot({path:`${OUT}/${N}-${n}.png`,fullPage:true}),tag=`[${N}] `;
  const mk=async i=>{const c=await br.newContext({viewport:i%2?{width:320,height:640}:{width:390,height:844}});await c.addInitScript(()=>{Object.defineProperty(window,"ROOMS_URL",{get:()=>"ws://localhost:99",set(){}});let tv;Object.defineProperty(window,"TV",{configurable:true,get:()=>tv,set(x){tv=x;const a=x.attach;x.attach=o=>{window.__o=o;a(o)}}})});
    const p=await c.newPage();p.setDefaultTimeout(12000);p.on("pageerror",e=>ok(0,tag+NAMES[i]+": "+e.message));P[i]=p;return p};
  const h=await mk(0);await h.goto(URL_);await h.click("#bCreate");await h.fill("#inName",NAMES[0]);await h.click("#fCreate button[type=submit]");const code=(await h.textContent(".code")).trim();
  const H=()=>h.evaluate(()=>JSON.parse(JSON.stringify(__o.H())));
  const join=async i=>{const p=await mk(i);await p.goto(URL_+"#"+code);await p.fill("#inName",NAMES[i]);await p.click("#fJoin button[type=submit]")};
  await Promise.all([1,2,3].map(join));await until(async()=>(await H()).players.length===4,tag+"4 دخلوا");
  ok(await h.$eval('[data-no="2"]',b=>b.disabled),tag+"دخيلين مقفول مع 4");const n=N*2+1;
  await Promise.all([...Array(n-4).keys()].map(i=>join(i+4)));await until(async()=>(await H()).players.length===n,tag+n+" دخلوا");
  await h.click(`[data-no="${N}"]`);await shot(h,"1-lobby");await noSide(h,"الإعدادات");await h.click("#bRound");let s=await H();ok(s.ds.length===N&&new Set(s.ds).size===N&&s.out===s.ds[0],tag+"عدد الدخلاء "+s.ds.length);
  const id=await Promise.all(P.map(p=>p.evaluate(()=>JSON.parse(localStorage.bs_me).pid))),pg=x=>P[id.indexOf(x)];
  const nm=x=>NAMES[id.indexOf(x)],good=id.filter(x=>!s.ds.includes(x));let secret=0;
  await Promise.all(P.map(async(p,i)=>{await p.click("#tapShow");const t=await T(p);if(t.includes("أنت دخيل")===s.ds.includes(id[i]))secret++;await p.waitForTimeout(400)}));ok(secret===n,tag+"كل واحد شاف دوره الصح");
  await shot(pg(s.ds[0]),"2-role-out");await shot(pg(good[0]),"2-role-in");
  await Promise.all(P.map(p=>p.click("#bReady")));await until(async()=>(await H()).phase==="vote",tag+"التصويت بدأ");
  const vote=(p,x)=>p.click(`[data-vote="${x}"]`);
  // أول واحد يختار غلط، يشيله، ويكمّل صح. الباقين يصوتون على أول دخيلين والأخير ينجو
  const g0=pg(good[0]);await vote(g0,good[1]);for(const d of s.ds.slice(1))await vote(g0,d);await until(async()=>((await H()).votes[good[0]]||[]).length===N,tag+"صوت كامل وصل");
  await vote(g0,good[1]);await until(async()=>!(await H()).votes[good[0]],tag+"شال واحد: صوته ما يكتمل");await shot(g0,"3-vote");await noSide(g0,"التصويت");await vote(g0,s.ds[0]);
  const safe=s.ds[N-1],decoy=good[0];
  for(const x of id.filter(x=>x!==good[0])){const want=[...s.ds.filter(d=>d!==safe&&d!==x),...[decoy,good[1],good[2],good[3]].filter(d=>d&&d!==x)].slice(0,N);for(const d of want)await vote(pg(x),d)}
  await until(async()=>(await H()).phase==="reveal",tag+"انكشفوا");s=await H();ok(s.ds.every(d=>s.cg[d]===(d!==safe)),tag+"انكشف الكل إلا واحد "+JSON.stringify(Object.values(s.cg)));
  await h.waitForTimeout(500);await shot(g0,"4-bet");for(const x of good)await pg(x).click('[data-bet="1"]');await until(async()=>!(await H()).betOn,tag+"خلص الرهان");
  await pg(s.ds[0]).click(`[data-guess="${s.word}"]`);await until(async()=>Object.keys((await H()).gu).length===1,tag+"أول تخمين وصل");
  ok((await H()).guess==null,tag+"ننتظر الباقي");const o2=pg(s.ds[1]);ok(!/✓|✗/.test((await o2.evaluate(()=>[...document.querySelectorAll(".opts,.chips")].map(x=>x.innerText).join()))),tag+"تخمين الأول ما انكشف");await shot(pg(s.ds[0]),"5-guessed");
  for(const d of s.ds.slice(1))await pg(d).click(`[data-guess="${s.options.find(i=>i!==s.word)}"]`);await until(async()=>(await H()).guess!=null,tag+"خلصت الجولة");s=await H();
  const exp={};for(const x of id)exp[x]=s.ds.includes(x)?(x===safe?2:0)+(x===s.ds[0]?2:0):s.votes[x].filter(t=>s.ds.includes(t)).length+1;
  ok(id.every(x=>s.delta[x]===exp[x]),tag+"النقاط "+id.map(x=>nm(x)+":"+s.delta[x]).join(" "));
  await g0.waitForTimeout(900);await shot(g0,"6-end");await shot(h,"6-end-host");await noSide(g0,"النهاية");for(const p of P){const t=await T(p);if(/undefined|null|NaN|[٠-٩]/.test(t))ok(0,tag+"كلام خربان")}
  // الجولة الثانية: لاعب يطلع وقت التصويت والأصوات عليه تنمسح، وبعدها دخيل يطلع وتنلغي
  await h.click("#bNext");await h.click("#bRound");s=await H();ok(s.ds.length===N,tag+"الاختيار باقي للجولة 2");
  await h.evaluate(()=>{const H=__o.H();H.phase="vote";__o.commit()});const g=id.filter(x=>!s.ds.includes(x)&&x!==id[0]),v=id.find(x=>x!==id[0]&&x!==g[0]);
  await vote(pg(v),g[0]);for(const d of id.filter(x=>x!==v&&x!==g[0]).slice(0,N-1))await vote(pg(v),d);await until(async()=>!!(await H()).votes[v],tag+"صوّت على اللي بيطلع");
  const out=s.ds.find(x=>x!==id[0]),kb=x=>h.evaluate(x=>document.querySelector(`[role=dialog] [data-p="${x}"]`).click(),x);
  await h.click("[data-lv-kick]");await kb(g[0]);await kb(g[0]);await until(async()=>{const a=await H();return!a.players.some(x=>x.pid===g[0])&&!a.votes[v]&&a.phase==="vote"},tag+"انطرد لاعب: صوت اللي صوّت عليه يرجع له واللعب مكمّل");await h.click("[data-lv-kick]");
  await kb(out);await kb(out);await until(async()=>{const a=await H();return a.vo==="out"&&a.guess===-1&&!Object.keys(a.delta).length},tag+"دخيل انطرد: الجولة ملغية بدون نقاط");await shot(h,"7-cancel");
  await Promise.all(P.map(p=>p.context().close()))}
async function local(br,N){
  const tag=`[جوال واحد ${N}] `,c=await br.newContext({viewport:{width:360,height:740}}),p=await c.newPage();p.setDefaultTimeout(8000);p.on("pageerror",e=>ok(0,tag+e.message));const S=()=>p.evaluate(()=>JSON.parse(localStorage.bs_local));
  const tap=async q=>{await p.waitForTimeout(370);await p.click(q)};
  await p.goto(URL_);await p.click("#bLocal");await p.fill("#lName",NAMES.join("،"));await p.click("#fLocal button");await tap('[data-l="toPick"]');if(N>1)await p.click(`[data-l="no"][data-n="${N}"]`);await tap('[data-l="start"]');
  let s=await S();ok(s.ds.length===N,tag+"عدد الدخلاء");for(let i=0;i<7;i++){await tap('[data-l="show"]');await tap('[data-l="hide"]')}await tap('[data-l="toVote"]');
  for(const v of s.inRound){await tap('[data-l="show"]');const l=[...s.ds.filter(x=>x!==v),...s.inRound.filter(x=>x!==v&&!s.ds.includes(x))].slice(0,N);if(N===1)await tap(`[data-l="vote"][data-p="${l[0]}"]`);else{for(const x of l)await p.click(`[data-l="vp"][data-p="${x}"]`);if(OUT&&v===s.inRound[0])await p.screenshot({path:`${OUT}/l${N}-vote.png`,fullPage:true});await tap('[data-l="vote"]')}}
  s=await S();ok(s.phase==="reveal"&&s.caught,tag+"انكشفوا كلهم");for(let i=0;i<N;i++){await tap('[data-l="gStart"]');await tap(`[data-l="guess"][data-g="${i?s.options.find(x=>x!==s.word):s.word}"]`)}
  s=await S();ok(s.guess===s.word&&s.ds.every((d,i)=>s.delta[d]===(i?0:2))&&s.inRound.every(x=>s.ds.includes(x)||s.delta[x]===N),tag+"النقاط "+Object.values(s.delta));await p.waitForTimeout(700);if(OUT)await p.screenshot({path:`${OUT}/l${N}-end.png`,fullPage:true});await noSide(p,tag);await c.close()}
(async()=>{const br=await chromium.launch();await Promise.all([room(br,2),room(br,3),local(br,1),local(br,2),local(br,3)].map(x=>x.catch(e=>ok(0,e.message.slice(0,400)))));
  await br.close();console.log(fails?`\n${fails} غلط`:"\nكله تمام");process.exit(fails?1:0)})();
