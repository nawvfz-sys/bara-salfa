// شاشة العرض (tv/): لعبة كاملة لخمّن السعر والمافيا، ونفتش كل رسالة وصلت لشاشة التلفزيون عن أي سر.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/tv.js [مجلد الصور]
const {chromium}=require('playwright');
const base="http://localhost:8765/",Q="?broker="+encodeURIComponent("ws://localhost:9991"),OUT=process.argv[2]||"";
const w=ms=>new Promise(r=>setTimeout(r,ms));let fails=0;
const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fails++};
(async()=>{
  const br=await chromium.launch();
  const mk=async(name,vp)=>{const c=await br.newContext({viewport:vp||{width:390,height:844}});await c.addInitScript(()=>Object.defineProperty(window,'ROOMS_URL',{get:()=>'ws://localhost:99',set(){}}));
    const p=await c.newPage();p._n=name;p._rx=[];p._sock=new Set();p.setDefaultTimeout(15000);p.on('pageerror',e=>ok(0,'خطأ '+name+': '+e.message));
    p.on('websocket',s=>{p._sock.add(decodeURIComponent(s.url()));s.on('framereceived',f=>p._rx.push(String(f.payload)))});return p};
  const ls=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||"null"),k);
  const shot=(p,n)=>OUT?p.screenshot({path:`${OUT}/${n}.png`}):0;
  const fit=async(t,n)=>{const r=await t.evaluate(()=>{const o=[];for(const s of[".mn",".sd"]){const e=document.querySelector(s);if(e&&(e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3))o.push(s+" "+e.scrollHeight+">"+e.clientHeight)}const x=document.body.innerText;const m=x.match(/.{0,15}(undefined|NaN|\[object|[٠-٩]).{0,15}/);if(m)o.push(m[0]);return o});ok(!r.length,"الشاشة مرتبة: "+n+" "+r)};
  const waitPh=(h,k,ph)=>h.waitForFunction(([k,ph])=>(JSON.parse(localStorage.getItem(k)||"{}")).phase===ph,[k,ph]);
  const room=async(dir,key,names)=>{const h=await mk(names[0]);await h.goto(base+dir+"/"+Q);await h.click("#bCreate");await h.fill("#inName",names[0]);await h.click("#fCreate button[type=submit]");
    const code=(await h.textContent(".code")).trim(),P=[h];
    for(const n of names.slice(1)){const p=await mk(n);await p.goto(base+dir+"/"+Q+"#"+code);await p.fill("#inName",n);await p.click("#bGo");P.push(p)}
    await h.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).players.length===n,[key,names.length]);return{h,P,code}};
  const tvOn=async(h,vp)=>{await h.click('[data-tv=on]');const c=(await h.textContent(".tvc .n")).trim(),t=await mk("الشاشة",vp||{width:1920,height:1080});
    await t.goto(base+"tv/"+Q);if(!vp)await shot(t,"tv-code");await t.fill("#c",c);await t.click("button");await t.waitForSelector(".mn");return t};
  const seen=t=>t._rx.map(x=>{try{const m=JSON.parse(x);return m.p?JSON.parse(m.p):{}}catch(e){return{}}});
  const pure=(t,ns)=>ok([...t._sock].every(u=>/estv\//.test(u)||/localhost:99\//.test(u))&&!t._rx.some(x=>x.includes(ns)),"الشاشة ما اتصلت بغرفة اللعبة أبداً: "+[...t._sock].filter(u=>!/localhost:99\//.test(u)).join(" "));

  /* ---------- خمّن السعر ---------- */
  if(!process.env.ONLY||process.env.ONLY==="saar"){
    const{h,P}=await room("saar","pr_host",["نواف","سعد","ريم","فهد","عبدالرحمن الطويل","نورة"]);const t=await tvOn(h);
    await w(1200);await shot(t,"saar-1-lobby");await fit(t,"اللوبي");ok(/الشاشة شغالة/.test(await h.textContent(".tvc")),"المضيف يشوف إن الشاشة شغالة");await shot(h,"saar-host");
    await h.click('[data-cfg=total][data-v="5"]');await h.click("#bStart");await waitPh(h,"pr_host","answer");await w(800);
    const q0=await t.textContent(".mn .big");await h.click("#bSwap");await w(700);ok(q0!==await t.textContent(".mn .big"),"تغيير السؤال وصل للشاشة");
    for(let i=0;i<4;i++){await P[i].fill("#inAns",String(777001+i));await P[i].click("#fAns .go")}
    await w(900);await shot(t,"saar-2-ask");await fit(t,"السؤال");
    ok(await t.locator(".p.y").count()===4&&await t.locator(".p.w").count()===2,"4 خمّنوا و2 باقي");
    ok(!t._rx.some(x=>/77700/.test(x)),"ولا تخمين وصل للشاشة قبل الكشف");
    await t.reload();await t.waitForSelector(".tm");await w(500);ok(await t.locator(".p.y").count()===4,"حدّثنا الشاشة ورجعت لنفس السؤال");
    for(const p of P.slice(4)){await p.fill("#inAns","50");await p.click("#fAns .go")}
    await waitPh(h,"pr_host","reveal");await w(1300);await shot(t,"saar-3-rolling");ok(await t.locator("[data-late]").evaluate(e=>getComputedStyle(e).visibility)==="hidden","الترتيب مخفي لين يوقف السعر");
    await w(3200);await shot(t,"saar-4-reveal");await fit(t,"الكشف");ok(await t.locator(".p").count()===6,"ترتيب الستة طلع");
    // المضيف يطلع والغرفة تنتقل، والشاشة تكمل بنفس الكود
    await h.close();await t.waitForFunction(()=>1);let nh=null;for(let i=0;i<70&&!nh;i++){await w(1000);for(const p of P.slice(1)){const o=await ls(p,"pr_host");if(o&&o.host===(await ls(p,"pr_me")).pid)nh=p}}
    ok(!!nh,"انتقلت الغرفة لـ"+(nh&&nh._n));if(nh){await w(5000);await nh.click("#bNext");await w(1500);ok(await t.locator(".tm").count()===1,"المضيف الجديد كمّل على نفس الشاشة");
      await nh.click("#bFinish");await nh.click("#bFinish");await w(1800);await shot(t,"saar-5-win");await fit(t,"الفوز");
      await nh.click("#bEnd");await nh.click("#bEnd");await w(1500);ok(/ننتظر اللعبة الجاية/.test(await t.textContent("#tv")),"انتهت الغرفة والشاشة تنتظر");
      await nh.goto(base+"mafia/"+Q);await nh.click("#bCreate");await nh.fill("#inName","سعد");await nh.click("#fCreate button[type=submit]");await w(3500);ok(/المافيا/.test(await t.textContent("#tv")),"فتح لعبة ثانية والشاشة لحقته بدون كود جديد")}
    pure(t,"saar/v1");for(const p of P.slice(1))await p.close();await t.close()}

  /* ---------- المافيا ---------- */
  if(!process.env.ONLY||process.env.ONLY==="mafia"){
    const{h,P}=await room("mafia","mf_host",["نواف","سعد","ريم","فهد","نورة","خالد","سارة","تركي"]);const t=await tvOn(h);
    await w(800);await shot(t,"mafia-1-lobby");await fit(t,"اللوبي");await h.click("#bSuggest");await h.click("#bStart");await waitPh(h,"mf_host","roles");
    const H=()=>ls(h,"mf_host");let s=await H();const R=s._s.roles,by={};for(const p of P)by[(await ls(p,"mf_me")).pid]=p;
    await w(500);await shot(t,"mafia-2-roles");await fit(t,"الأدوار");
    const night=async()=>{s=await H();const al=s.inGame.filter(p=>s.alive[p]);for(const [i,id] of al.entries()){const p=by[id];await p.waitForFunction(()=>document.body.dataset.ph==="night");
        for(let g=0;g<5&&!await p.locator("#bNight:not([disabled])").count();g++){const ks=await p.locator("[data-sel]").evaluateAll(a=>[...new Set(a.map(x=>x.dataset.sel))]);for(const k of ks){await p.locator(`[data-sel="${k}"]`).last().click();await w(60)}}
        if(i===al.length-1){await w(500);await shot(t,"mafia-3-night");await fit(t,"الليل");ok(await t.locator(".p.y,.p.w").count()===0,"بالليل العدد بس، بدون مين خلّص")}
        await p.click("#bNight:not([disabled])")}};
    for(const p of P){await p.click("#tapShow");await p.click("#bReady")}await waitPh(h,"mf_host","night");await night();await waitPh(h,"mf_host","morning");
    await w(1800);await shot(t,"mafia-4-morning");await fit(t,"الصبح");s=await H();const dead=s.inGame.filter(p=>!s.alive[p]);ok(await t.locator(".p.x").count()===dead.length,"الأموات على الشاشة: "+dead.length);
    const pre=seen(t);
    if(!s.winner){await h.click("#bVote");await waitPh(h,"mf_host","vote");s=await H();const al=s.inGame.filter(p=>s.alive[p]),tgt=al[1];
      for(const [i,id] of al.entries()){await by[id].click(id===tgt?`[data-vote="${al[0]}"]`:`[data-vote="${tgt}"]`);if(i===al.length-3){await w(500);await shot(t,"mafia-5-vote");await fit(t,"التصويت");ok(await t.locator(".p.y").count()===al.length-2,"مين صوّت ومين باقي")}}
      const vote=seen(t);await waitPh(h,"mf_host","verdict");await w(1000);await shot(t,"mafia-6-verdict");await fit(t,"نتيجة التصويت");
      // قبل النهاية: أي اسم دور لازم يكون دور واحد مات وانكشف
      s=await H();const NM={mafia:"مافيا",godfather:"زعيم المافيا",doctor:"الطبيب",detective:"المحقق",sniper:"القناص",citizen:"مواطن"};
      const bad=vote.filter(v=>(v.ppl||[]).some(p=>p.r&&Object.values(NM).includes(p.r)&&p.s!=="x"));ok(!bad.length,"ولا دور لاعب حي وصل للشاشة");
      const raw=vote.map(v=>JSON.stringify(v)).join("\n");ok(!/"(roles|picks|votes|_s|role|pid)"/.test(raw)&&!Object.keys(by).some(id=>raw.includes(id)),"ولا رقم لاعب ولا دور ولا صوت في الرسايل");}
    await h.click("#bStop");await h.click("#bStop");await waitPh(h,"mf_host","over");await w(1300);await shot(t,"mafia-7-over");await fit(t,"النهاية");
    await t.evaluate(()=>document.fullscreenElement&&document.exitFullscreen());await t.setViewportSize({width:820,height:1180});await w(500);await shot(t,"mafia-8-portrait");
    await h.click('[data-tv=off]');await w(900);ok(/طفى الشاشة/.test(await t.textContent("#tv")),"المضيف طفى الشاشة");
    pure(t,"mafiasa/v1")}
  /* ---------- زحمة وكلام طويل ومحاولة حقن ---------- */
  if(!process.env.ONLY||process.env.ONLY==="fit"){
    const s=await mk("مرسل"),t=await mk("الشاشة",{width:1920,height:1080});await t.goto(base+"tv/"+Q+"#11111");await s.goto(base+"tv/"+Q);
    let q=0;const send=v=>s.evaluate(([v,u])=>{const c=window._c=window._c||mqtt.connect(u);const go=()=>c.publish("estv/v1/11111/v",JSON.stringify(v));c.connected?go():c.on("connect",()=>{c.subscribe("estv/v1/11111/x");setTimeout(go,900)})},[{i:"z",q:++q,g:"saar",k:"k"+q,code:"11111",...v},"ws://localhost:9991"]);
    const N=Array.from({length:20},(_,i)=>({n:"عبدالرحمن الطويل "+(i+1),f:i%16,s:i%3?1:0,r:i%4?"":"زعيم المافيا"})),L="تلفزيون سوني برافيا مقاس كبير مرة مع ضمان سنتين ".repeat(3);
    const sizes=[[1920,1080],[1280,720],[1024,768],[390,844],[2560,1080]];
    for(const[a,b]of sizes){await t.setViewportSize({width:a,height:b});
      await send({tag:"السؤال 10 من 10",kick:"إلكترونيات",big:L,sub:L,cnt:[13,20,"خمّن"],ms:20000,dur:30000,ppl:N});await w(1500);await shot(t,"fit-ask-"+a);await fit(t,"20 لاعب "+a+"×"+b);
      await send({big:L,line:{v:25999,u:"ريال",wait:0,p:N.map((x,i)=>({...x,v:9000+i*1700}))},rows:N.map(p=>({...p,x:"25,999 ريال · قريب مرة",v:"+3"}))});await w(700);await fit(t,"ترتيب 20 "+a+"×"+b)}
    await send({big:"<img src=x onerror=window.X=1>",img:'x" onerror="window.X=1',bg:"../../x",ppl:[{n:"<b>هلا</b>",f:"9",r:"<script>"}]});await w(600);ok(!await t.evaluate(()=>window.X)&&!await t.locator(".nm b").count(),"الكلام ينعرض نص، ما فيه حقن")}
  console.log(fails?`فشل ${fails}`:"كل شي نجح");await br.close();process.exit(fails?1:0);
})().catch(e=>{console.log("FAIL",e.message);process.exit(1)});
