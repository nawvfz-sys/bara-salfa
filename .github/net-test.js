// يجرب كل سيرفر في HOSTED: مضيف يسوي غرفة توب ١٠ وضيف يدخل بالكود، والاثنين لازم يشوفون بعض.
// الأسماء ما تكون جزء من كلام الصفحة نفسها: «مضيف» و«ضيف» كانوا يطلعون في رسالة الخطأ وينجح الاختبار بالغلط.
// BASE=https://playestraha.com يجرب الموقع نفسه بدل الملفات المحلية (العدّادات مقفولة عشان ما تتغير الأرقام).
// ONLY=ably,supabase يجرب هذي الأنواع بس.
const BASE=process.env.BASE||'';
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),SITE='https://playestraha.com';
// نقدّم ملفات الفرع على عنوان الموقع نفسه، لأن سيرفر Cloudflare ما يقبل إلا عنوانه
const files=r=>{let p=decodeURIComponent(new URL(r.request().url()).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
  return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404,body:''})};
(async()=>{
  const block=fs.readFileSync(path.join(root,'rooms/client.js'),'utf8').split('const HOSTED=[')[1].split('\n  ];')[0];
  const lines=block.split('\n').filter(l=>/^\s*\{type:"/.test(l)),types=lines.map(l=>l.match(/type:"(\w+)"/)[1]);
  const only=process.env.ONLY;let bad=0;const b=await chromium.launch();
  for(let via=0;via<types.length;via++){
    if(/\boff:true/.test(lines[via])){console.log(`OFF  via=${via} ${types[via]}`);continue}
    if(only&&!only.split(',').includes(types[via]))continue;
    const c1=await b.newContext(),c2=await b.newContext(),quiet=await Promise.all([c1,c2].map(c=>c.route(/gc\.zgo\.at|goatcounter|posthog|googletagmanager|google-analytics/,r=>r.abort()))),local=BASE?0:await Promise.all([c1,c2].map(c=>c.route(SITE+'/**',files))),h=await c1.newPage(),g=await c2.newPage();
    const why=new Set();for(const p of [h,g])p.on('console',m=>{if(m.text().includes('room server refused'))why.add(m.text())});for(const p of [h,g])p.on('websocket',w=>w.on('socketerror',e=>why.add(new URL(w.url()).host+' '+e)));
    const url=(BASE||SITE)+'/top10/?broker=route:hosted&via='+via;
    await h.goto(url);await h.click('#bCreate');await h.fill('#inName','سالم');await h.click('text=سوّ الغرفة');
    let code;for(let i=0;i<30&&!code;i++){await h.waitForTimeout(500);code=((await h.evaluate(()=>document.body.innerText)).match(/\b\d{5}\b/)||[])[0]}
    await g.goto(url);await g.click('#bJoin');const ins=await g.$$('#fJoin input');await ins[0].fill(code||'');await ins[1].fill('خالد');await g.click('#bGo');
    let ok=false;const t0=Date.now();
    while(!ok&&Date.now()-t0<20000){await g.waitForTimeout(500);ok=(await h.evaluate(()=>document.body.innerText)).includes('خالد')&&(await g.evaluate(()=>document.body.innerText)).includes('سالم')}
    // الفحص يفشل بس لو السيرفر الأساسي ما اشتغل، لأن الغرف كلها عليه. الاحتياط الواقف نكتبه تنبيه بدون فشل
    const backup=/overflow:true/.test(lines[via]),res=ok?'PASS':backup?'DOWN':'FAIL',info=ok?((Date.now()-t0)/1000).toFixed(1)+'s':[...why].join(' | ');
    console.log(`${res} via=${via} ${types[via]} ${backup?'(backup)':'(main)'} code=${code} ${info}`);
    if(!ok&&backup)console.log(`::warning title=Backup server down: ${types[via]}::${info||'no answer'}`);
    if(!ok&&!backup)bad++;
    await c1.close();await c2.close();
  }
  await b.close();process.exit(bad?1:0);
})();
