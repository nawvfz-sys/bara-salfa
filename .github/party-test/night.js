// سهرة كاملة: ٥ جوالات، سيرفرات بطيئة وتضيع رسائل، تحديث صفحات، جوال يقفل، زر الرجوع، لاعب يتأخر
const {chromium}=require('playwright');
const Q="?broker="+encodeURIComponent("ws://localhost:9991")+"&pbroker="+encodeURIComponent("ws://localhost:9991,ws://localhost:9992,ws://localhost:9993");
const base="http://localhost:8765/";
const T=45000;let fails=0;
const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fails++};
(async()=>{
  const br=await chromium.launch();
  const ctxs=[];
  const mk=async(name)=>{const c=await br.newContext({viewport:{width:390,height:844}});ctxs.push(c);
    await c.addInitScript(()=>Object.defineProperty(window,'ROOMS_URL',{get:()=>'ws://localhost:99',set(){}}));
    const p=await c.newPage();await p.addLocatorHandler(p.locator(".pt-how"),async()=>{await p.locator(".pt-how .go").click()});p._n=name;p._nav=0;p.on('framenavigated',f=>{if(f===p.mainFrame())p._nav++});
    p.on('pageerror',e=>console.log('  ERR',name,e.message));p._c=c;return p};
  const ls=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||"null"),k);
  const all=async(ps,re,what)=>{const t0=Date.now();const r=await Promise.all(ps.map(p=>p.waitForURL(re,{timeout:T}).then(()=>true,()=>false)));ok(r.every(Boolean),`${what} (${((Date.now()-t0)/1000).toFixed(1)}ث) ${ps.filter((p,i)=>!r[i]).map(p=>p._n).join(",")}`);};
  const inRoom=async(host,key,n,what)=>{const t0=Date.now();const r=await host.waitForFunction(([k,n])=>{const h=JSON.parse(localStorage.getItem(k)||"null");return h&&h.players&&h.players.length>=n},[key,n],{timeout:T}).then(()=>true,()=>false);
    const h=await ls(host,key);ok(r,`${what}: ${h&&h.players?h.players.length:0} من ${n} داخل الغرفة (${((Date.now()-t0)/1000).toFixed(1)}ث)`)};
  const back2=async(host)=>{await host.click(".pt-bar button");const q=await host.$('[data-a="yes"]');if(q)return q.click();await host.click(".pt-bar button")}; // لعبة ما خلصت والنتيجة شغالة: يسأل

  const host=await mk("المضيف");const P=[];for(const n of ["سعد","فهد","ريم","نورة"])P.push(await mk(n));
  await host.goto(base+"party/"+Q);await host.click("#bNew");await host.fill("#inName","نواف");await host.click("#fCreate button[type=submit]");
  await host.waitForSelector(".code");const code=(await host.textContent(".code")).trim();
  const join=async p=>{await p.goto(base+"party/"+Q+"#"+code);await p.fill("#inName",p._n);await p.click("#fJoin button[type=submit]")};
  for(const p of P.slice(0,3))await join(p);
  const lobbyN=async n=>host.waitForFunction(n=>document.querySelectorAll(".list li").length===n,n,{timeout:T}).then(()=>true,()=>false);
  ok(await lobbyN(4),"٤ في الجَمعة");
  // ١: لعبة الدخيل
  await host.click('[data-g="bara"]');
  await all([host,...P.slice(0,3)],/\/bara\/\?.*party=/,"الكل دخل الدخيل");
  await inRoom(host,"bs_host",4,"الدخيل");
  // لاعب يتأخر ويدخل الجَمعة واللعبة شغالة
  await join(P[3]);await all([P[3]],/\/bara\/\?.*party=/,"نورة دخلت متأخرة وانسحبت للعبة الشغالة");
  await inRoom(host,"bs_host",5,"الدخيل بعد نورة");
  // المضيف يحدث الصفحة وسط اللعبة
  await host.reload();await host.waitForTimeout(3000);
  const hs=await ls(host,"bs_host");ok(hs&&hs.players.length===5&&await host.$(".pt-bar button"),"المضيف حدّث وما زال مضيف وفيه زر الرجوع");
  // لاعب يحدث
  await P[0].reload();await P[0].waitForTimeout(3000);ok(P[0].url().includes("/bara/"),"سعد حدّث وبقى في اللعبة");
  // جوال فهد يقفل (بدون نت) والمضيف يرجعهم للجَمعة
  await P[1]._c.setOffline(true);
  await back2(host);
  await all([host,P[0],P[2],P[3]],/\/party\//,"الكل رجع للجَمعة");
  await host.waitForTimeout(2000);await P[1]._c.setOffline(false);
  await P[1].evaluate(()=>document.dispatchEvent(new Event("visibilitychange"))).catch(()=>{}); // ممكن ينتقل وإحنا نناديها
  await all([P[1]],/\/party\//,"فهد رجع للجَمعة بعد ما رجع النت");
  // ثبات: ما فيه أحد يتنطط
  const navs=[host,...P].map(p=>p._nav);await host.waitForTimeout(6000);
  ok([host,...P].every((p,i)=>p._nav===navs[i]&&p.url().includes("/party/")),"ما أحد رجع للعبة القديمة من سيرفر فيه حالة قديمة (٦ث)");
  // ٢: نتيجة تراكمية + قول بس لا تقول
  await host.click("#bLgOn");await host.waitForSelector("#bLgLock");await host.click("#bLgLock");await host.click("#bLgLock");await host.waitForSelector("#bFinal",{timeout:T});
  await host.click('[data-g="qool"]');
  await all([host,...P],/\/qool\/\?.*party=/,"الكل دخل قول بس لا تقول");
  await inRoom(host,"qb_host",5,"قول بس");
  const qh=await ls(host,"qb_host"),pt=await ls(host,"pt_host");ok(qh.players.every(x=>x.team===pt.league.teams[x.pid]),"الفرق في اللعبة نفس فرق الجَمعة");
  // ريم تطلع لحالها للجَمعة وترجع
  await P[2].click(".pt-bar button");await all([P[2]],/\/party\//,"ريم طلعت للجَمعة لحالها");
  await P[2].waitForTimeout(3000);ok(P[2].url().includes("/party/"),"ريم ما انسحبت غصب للعبة");
  await P[2].click("#bJoinGame");await all([P[2]],/\/qool\//,"ريم رجعت للعبة بزر ادخل اللعبة");
  // المضيف يضغط رجوع المتصفح من اللعبة
  await host.evaluate(()=>{const r=JSON.parse(localStorage.getItem("pt_res"));r.r={kind:"team",t:[7,3]};localStorage.setItem("pt_res",JSON.stringify(r))});
  await host.goto(base+"party/"+Q+"#"+code);await host.waitForSelector("#bAllLobby",{timeout:T});ok(true,"المضيف فتح الجَمعة واللعبة شغالة: يشوف بطاقة اللعبة الشغالة");
  await host.click("#bAllLobby");await host.click("#bAllLobby");{const q=await host.waitForSelector('[data-a="yes"]',{timeout:3000}).catch(()=>null);if(q)await q.click()}{const q=await host.$('[data-a="yes"]');if(q)await q.click()}
  await all(P,/\/party\//,"زر «رجّع الكل» من صفحة الجَمعة رجّع الكل");
  const L=(await ls(host,"pt_host")).league;ok(L.t[0]===1&&L.t[1]===0,"نقاط قول بس انحسبت "+JSON.stringify(L.t));
  // ٣: توب ١٠ والمضيف يغير لعبة مباشرة
  await host.click('[data-g="top10"]');await all([host,...P],/\/top10\/\?.*party=/,"الكل دخل توب ١٠");
  await inRoom(host,"t10_host",5,"توب ١٠");
  await back2(host);await all([host,...P],/\/party\//,"رجعوا من توب ١٠");
  await host.waitForTimeout(1500);await host.click("#bFinal");await host.waitForTimeout(500);console.log("  host phase",(await ls(host,"pt_host")).phase, "host has podium",!!await host.$(".podium"));const f=await Promise.all(P.map(p=>p.waitForSelector(".fin",{timeout:T}).then(()=>true,()=>false)));ok(f.every(Boolean),"النتيجة النهائية طلعت عند الكل");if(!f.every(Boolean))for(const p of P)console.log("  ",p._n,p.url().slice(22,60),JSON.stringify((await ls(p,"pt_seen"))),(await p.evaluate(()=>window.Party&&Party.state&&Party.state.phase+" "+Party.state.seq)));
  console.log("stats",require('fs').readFileSync('/tmp/pt2/stats.json','utf8'));
  console.log(fails?`فشل ${fails}`:"كل شي نجح");
  await br.close();process.exit(fails?1:0);
})().catch(e=>{console.log("FAIL",e.message);process.exit(1)});
