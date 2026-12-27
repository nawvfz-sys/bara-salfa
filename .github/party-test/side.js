// الشريط الجانبي (shared/side.js) في الدخيل بخمس جوالات: قفل الجوال، تسكير الصفحة، قطع النت فجأة، «راجع لكم»، والرجوع. والمضيف نفسه لو طلع.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/side.js [مجلد الصور]
const {chromium}=require('playwright');
const URL_="http://localhost:8765/bara/?broker="+encodeURIComponent("ws://localhost:9991"),OUT=process.argv[2];
const NAMES=["نواف","سعد","عبدالرحمن","فهد","خالد"],SIZE=[[390,844],[320,568],[390,844],[1366,768],[820,1100]];let fails=0;
const w=ms=>new Promise(r=>setTimeout(r,ms)),ok=(c,m)=>{if(!c)fails++;console.log((c?"✓ ":"✗ ")+m)};
(async()=>{
  const br=await chromium.launch(),P=[];
  const open=async i=>{const c=P[i]?P[i].context():await br.newContext({viewport:{width:SIZE[i][0],height:SIZE[i][1]},deviceScaleFactor:2});
    if(!P[i])await c.addInitScript(()=>{window.LIVE_BEAT=3000;window.HAND_T={beat:2500};Object.defineProperty(window,"ROOMS_URL",{get:()=>"ws://localhost:99",set(){}})});
    const p=await c.newPage();p.setDefaultTimeout(15000);p.on("pageerror",e=>ok(0,NAMES[i]+": "+e.message));P[i]=p;return p};
  const S=(p,n)=>p.evaluate(n=>{const l=[...document.querySelectorAll(".sd li")].find(l=>l.querySelector(".n").textContent===n);return l&&l.dataset.s},n);
  const all=async(n,s,who,ms=12000)=>{const t=Date.now();let r;do{r=await Promise.all(who.map(i=>S(P[i],n)));if(r.every(x=>x===s))return(Date.now()-t)/1000||.1;await w(100)}while(Date.now()-t<ms);console.log("   ",r.join());return 0};
  const check=async(n,s,who,m)=>{const t=await all(n,s,who);ok(t,`${m} (${t} ث)`)};
  const vis=(p,v)=>p.evaluate(v=>{Object.defineProperty(document,"visibilityState",{value:v,configurable:true});document.dispatchEvent(new Event("visibilitychange"))},v);
  const shot=(i,n)=>OUT&&P[i].screenshot({path:`${OUT}/${n}.png`});
  const h=await open(0);await h.goto(URL_);ok(!await h.$(".sd"),"ما يطلع في الصفحة الرئيسية");
  await h.click("#bCreate");await h.fill("#inName",NAMES[0]);await h.click("#fCreate button[type=submit]");const code=(await h.textContent(".code")).trim();
  for(let i=1;i<5;i++){const p=await open(i);await p.goto(URL_+"#"+code);await p.fill("#inName",NAMES[i]);await p.click("#fJoin button[type=submit]");await p.waitForSelector(".sd li")}
  for(const n of NAMES)await check(n,"on",[0,1,2,3,4],n+" متصل عند الكل");await w(700);for(let i=0;i<5;i++)await shot(i,"lobby-"+SIZE[i][0]+"-"+i);
  await h.click('[data-cat="0"]');await P[1].waitForSelector("#tapShow");
  await vis(P[2],"hidden");await check(NAMES[2],"hid",[0,1,3,4],"قفل جواله: يخفت على طول");
  await w(4000);await check(NAMES[2],"hid",[0,1,3,4],"ويبقى كذا مع النبضات");
  // نته انقطع فجأة: ما يوصل منه شي
  await P[4].evaluate(()=>{const o=WebSocket.prototype.send;window.back=()=>{WebSocket.prototype.send=o};WebSocket.prototype.send=()=>{}});
  await check(NAMES[4],"weak",[0,1,3],"انقطع بدون ما يسكّر: ضعيف أول");await check(NAMES[4],"off",[0,1,3],"وبعدها غير متصل");
  await P[3].click("[data-lv-away]");await P[3].click('[data-aw="1"]');await check(NAMES[3],"away",[0,1],"راجع لكم");
  await w(900);await shot(0,"play-390");await shot(1,"play-320");await shot(3,"away-1366");
  await h.click(".sd");await w(400);await shot(0,"open-390");ok(await h.evaluate(()=>document.querySelector(".sd").classList.contains("open")),"ينفتح بضغطة");
  await h.click(".top .tag");await w(400);ok(!await h.evaluate(()=>document.querySelector(".sd").classList.contains("open")),"وينقفل لو ضغطت بره");
  await P[3].click('[data-aw="0"]');await check(NAMES[3],"on",[0,1],"رجع من «راجع لكم»");
  await vis(P[2],"visible");await check(NAMES[2],"on",[0,1,3],"فتح جواله: يرجع يلمع");await w(700);await shot(3,"play-1366");
  await P[4].evaluate(()=>back());await check(NAMES[4],"on",[0,1,3],"رجع نته");await w(700);await shot(4,"play-820");
  await P[1].close({runBeforeUnload:true});await check(NAMES[1],"off",[0,2,3,4],"سكّر الصفحة: غير متصل عند الكل");
  await open(1);await P[1].goto(URL_+"#"+code);await check(NAMES[1],"on",[0,2,3,4],"رجع بالرابط");
  for(const i of [0,1,2,3,4]){const o=await P[i].evaluate(()=>[document.documentElement.scrollWidth-innerWidth,Math.round(document.querySelector("#app").getBoundingClientRect().right-parseFloat(getComputedStyle(document.querySelector("#app")).paddingRight)-document.querySelector(".sd").getBoundingClientRect().left)]);ok(o[0]<=0&&(o[1]<=0||SIZE[i][0]>=1060),`${SIZE[i][0]}: ما يغطي اللعبة ولا فيه تمرير جانبي (${o})`)}
  await P[0].close({runBeforeUnload:true});await check(NAMES[0],"off",[1,2,3,4],"المضيف سكّر: يبان عند الباقين");
  await br.close();console.log(fails?`\n${fails} غلط`:"\nكله تمام");process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
